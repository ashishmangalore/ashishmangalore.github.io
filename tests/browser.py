"""A small driver for headless Chrome, using only the Python standard library."""
import base64, json, os, shutil, socket, struct, subprocess, tempfile, threading, time, urllib.request
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


class Handler(SimpleHTTPRequestHandler):
    """Serves the site, and plays the part of the contact form's receiver."""
    received = []

    def do_POST(self):
        body = self.rfile.read(int(self.headers.get('Content-Length', 0)))
        Handler.received.append(json.loads(body))
        self.send_response(200 if self.path in ('/form-ok', '/form-refused') else 500)
        self.send_header('Content-Type', 'application/json')
        self.end_headers()
        self.wfile.write(json.dumps({'success': self.path == '/form-ok'}).encode())

    def log_message(self, *args):
        pass


def serve():
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=ROOT))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    return server, 'http://127.0.0.1:%d/' % server.server_port


class Chrome:
    def __init__(self):
        path = os.environ.get('CHROME') or next(filter(None, map(shutil.which, ('google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'))), None)
        if not path:
            raise RuntimeError('Chrome was not found. Install it, or set CHROME to its path.')
        self.profile = tempfile.mkdtemp(prefix='site-tests-')
        flags = ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + self.profile, '--no-first-run', '--disable-extensions', '--mute-audio']
        if os.environ.get('CI'):
            flags += ['--no-sandbox', '--disable-dev-shm-usage']
        self.process = subprocess.Popen([path, *flags, 'about:blank'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        self.count, self.events, self.socket = 0, [], None
        try:
            self._connect()
        except Exception:
            self.close()
            raise

    def _connect(self):
        note, end = os.path.join(self.profile, 'DevToolsActivePort'), time.time() + 30
        while True:
            try:
                with open(note) as f:
                    port = int(f.readline())
                with urllib.request.urlopen('http://127.0.0.1:%d/json' % port, timeout=5) as r:
                    page = next(t for t in json.load(r) if t['type'] == 'page')
                break
            except (OSError, ValueError, StopIteration):
                if time.time() > end or self.process.poll() is not None:
                    raise RuntimeError('Chrome did not start')
                time.sleep(.1)
        self.socket = socket.create_connection(('127.0.0.1', port), timeout=30)
        key = base64.b64encode(os.urandom(16)).decode()
        self.socket.sendall(('GET %s HTTP/1.1\r\nHost: 127.0.0.1:%d\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Key: %s\r\nSec-WebSocket-Version: 13\r\n\r\n'
                             % (page['webSocketDebuggerUrl'].split(str(port), 1)[1], port, key)).encode())
        self.stream = self.socket.makefile('rb')
        while self.stream.readline() != b'\r\n':
            pass
        for domain in ('Page', 'Runtime', 'Log', 'Network'):
            self.call(domain + '.enable')
        self.call('Network.setCacheDisabled', cacheDisabled=True)

    def _receive(self):
        data = b''
        while True:
            head = self.stream.read(2)
            if len(head) < 2:
                raise RuntimeError('Chrome closed the connection')
            size = head[1] & 127
            if size == 126:
                size = struct.unpack('>H', self.stream.read(2))[0]
            elif size == 127:
                size = struct.unpack('>Q', self.stream.read(8))[0]
            part = self.stream.read(size)
            if head[0] & 15 in (0, 1):
                data += part
                if head[0] & 128:
                    return json.loads(data)

    def call(self, method, **params):
        self.count += 1
        data, mask = json.dumps({'id': self.count, 'method': method, 'params': params}).encode(), os.urandom(4)
        size = bytes([128 | len(data)]) if len(data) < 126 else b'\xfe' + struct.pack('>H', len(data))
        self.socket.sendall(b'\x81' + size + mask + bytes(c ^ mask[i & 3] for i, c in enumerate(data)))
        while True:
            message = self._receive()
            if message.get('id') == self.count:
                if 'error' in message:
                    raise RuntimeError('%s: %s' % (method, message['error']))
                return message['result']
            self.events.append(message)

    def js(self, code):
        result = self.call('Runtime.evaluate', expression=code, awaitPromise=True, returnByValue=True)
        if 'exceptionDetails' in result:
            raise RuntimeError('%s\n%s' % (code, result['exceptionDetails']))
        return result['result'].get('value')

    def until(self, code, seconds=8):
        """Waits for something to become true, so tests need no fixed pauses."""
        end = time.time() + seconds
        while time.time() < end:
            if self.js(code):
                return True
            time.sleep(.05)
        return False

    def open(self, url, width=1280, height=900, calm=False):
        self.call('Page.navigate', url='about:blank')
        self.call('Emulation.setDeviceMetricsOverride', width=width, height=height, deviceScaleFactor=1, mobile=False)
        self.call('Emulation.setEmulatedMedia', features=[{'name': 'prefers-reduced-motion', 'value': 'reduce' if calm else 'no-preference'}])
        self.events.clear()
        self.call('Page.navigate', url=url)
        if not self.until("location.href !== 'about:blank' && document.readyState === 'complete'", 20):
            raise RuntimeError('The page did not finish loading')
        self.js("document.documentElement.style.scrollBehavior = 'auto'")

    def problems(self):
        """Script errors, console errors and files that failed to load since the page was opened."""
        self.js('1')   # collects anything still on its way
        found = []
        for e in self.events:
            p = e.get('params', {})
            if e.get('method') == 'Runtime.exceptionThrown':
                d = p['exceptionDetails']
                found.append(d.get('exception', {}).get('description') or d['text'])
            elif e.get('method') == 'Runtime.consoleAPICalled' and p['type'] in ('error', 'assert'):
                found.append('console: %s' % [a.get('value') for a in p['args']])
            elif e.get('method') == 'Log.entryAdded' and p['entry']['level'] == 'error':
                found.append('%s %s' % (p['entry']['text'], p['entry'].get('url', '')))
        return found

    def requests(self):
        return [e['params']['request']['url'] for e in self.events if e.get('method') == 'Network.requestWillBeSent']

    def close(self):
        if self.socket:
            self.socket.close()
        self.process.terminate()
        try:
            self.process.wait(10)
        except subprocess.TimeoutExpired:
            self.process.kill()
            self.process.wait()
        shutil.rmtree(self.profile, ignore_errors=True)
