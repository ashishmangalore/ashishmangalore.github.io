"""Checks on the running page, in a real browser."""
import base64
import json
import random
import io
import struct
import wave as wavelib
import re, time, unittest
from browser import Chrome, Handler, serve

PROBLEMS = ('control', 'motion', 'graph', 'opt', 'comp')
RECORD = ('publications', 'patents', 'speaking', 'background')
PICTURE = "document.getElementById('%s').toDataURL()"
TEXTS = """(() => { const out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode, t = n.data.replace(/\\s+/g, ' ').trim(); if (t && !n.parentElement.closest('script,style,#lang,#simple,.tongues [lang]')) out.push(t); } return out; })()"""


class Site(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server, cls.url = serve()
        cls.addClassCleanup(cls.server.server_close)
        cls.addClassCleanup(cls.server.shutdown)
        cls.chrome = Chrome()
        cls.addClassCleanup(cls.chrome.close)

    def setUp(self):
        self.chrome.call('Storage.clearDataForOrigin', origin=self.url.rstrip('/'), storageTypes='local_storage')

    def tearDown(self):
        self.assertEqual(self.chrome.problems(), [])

    def click(self, selector):
        self.chrome.js("document.querySelector(%r).click()" % selector)

    def show(self, selector):
        self.chrome.js("document.querySelector(%r).scrollIntoView({block: 'center'})" % selector)

    def moves(self, canvas):
        self.chrome.js("window.before = " + PICTURE % canvas)
        return self.chrome.until("window.before !== " + PICTURE % canvas, 4)

    # ---- loading

    def test_nothing_is_requested_from_other_sites(self):
        self.chrome.open(self.url)
        for s in ('.lab', '#start', '#mind', '#vyoma', '#record', '#yantraalaya', '#contact'):
            self.show(s)
            time.sleep(.1)
        requests = self.chrome.requests()
        self.assertGreater(len(requests), 5)
        self.assertEqual([r for r in requests if not r.startswith((self.url, 'data:', 'blob:', 'about:'))], [])

    def test_all_images_load(self):
        self.chrome.open(self.url)
        self.chrome.js("document.getElementById('vyoma').open = true; document.querySelectorAll('img').forEach(i => i.loading = 'eager')")
        self.assertTrue(self.chrome.until("[...document.images].every(i => i.complete && i.naturalWidth)"))

    def test_page_fits_every_screen(self):
        for lang in ('', '?lang=de', '?simple=1', '?simple=1&lang=de'):
            for width in (360, 390, 768, 1024, 1440, 1920):
                with self.subTest(lang=lang, width=width):
                    self.chrome.open(self.url + lang, width)
                    for k in PROBLEMS:
                        self.click('#t-' + k)
                        self.assertLessEqual(self.chrome.js("document.documentElement.scrollWidth - document.documentElement.clientWidth"), 0, k)
                    self.assertTrue(self.chrome.js("['simple', 'lang'].every(i => { const r = document.getElementById(i).getBoundingClientRect(); return r.left >= 0 && r.right <= document.documentElement.clientWidth && r.top + scrollY < 80; })"), 'a switch is not at the top')
                    self.assertTrue(self.chrome.js("document.querySelector('.switches').getBoundingClientRect().bottom <= document.querySelector('.portrait').getBoundingClientRect().top"), 'the buttons sit on the photo')
                    self.assertLessEqual(self.chrome.js("(() => { const n = document.querySelector('nav'); return n.scrollWidth - n.clientWidth; })()"), 0, 'the menu is cut off')

    # ---- the illustrations

    def test_every_problem_shows_and_moves(self):
        self.chrome.open(self.url)
        self.show('.lab')
        for k in PROBLEMS:
            with self.subTest(k):
                self.click('#t-' + k)
                self.assertEqual(self.chrome.js("[...document.querySelectorAll('.panels > div')].filter(p => !p.hidden).map(p => p.id)"), ['p-' + k])
                self.assertTrue(self.moves('problem'), 'the problem stands still')
                self.assertTrue(self.moves('chip'), 'the chip stands still')

    def test_pause_and_play(self):
        self.chrome.open(self.url)
        self.show('.lab')
        self.assertTrue(self.moves('problem'))
        self.click('#pause')
        self.assertEqual(self.chrome.js("document.getElementById('pause').textContent"), 'Play')
        time.sleep(.15)
        self.chrome.js("window.before = " + PICTURE % 'problem')
        time.sleep(.4)
        self.assertTrue(self.chrome.js("window.before === " + PICTURE % 'problem'), 'still moving after Pause')
        self.click('#pause')
        self.assertTrue(self.moves('problem'))

    def test_still_for_visitors_who_turn_animations_off(self):
        self.chrome.open(self.url, calm=True)
        for canvas, place in (('problem', '.lab'), ('chip', '.lab'), ('flight', '#vyoma'), ('waves', '#mind'), ('vibe', '#vibe'), ('circuit', '#circuit'), ('die', '.testbed')):
            self.chrome.js("document.getElementById('mind').open = true")
            with self.subTest(canvas):
                self.show(place)
                time.sleep(.6)
                self.chrome.js("window.before = " + PICTURE % canvas)
                time.sleep(.4)
                self.assertTrue(self.chrome.js("window.before === " + PICTURE % canvas))
                self.assertTrue(self.chrome.js("(() => { const c = document.getElementById(%r); return c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some(v => v); })()" % canvas), 'nothing is drawn')

    def test_hand_brain_and_planes_move(self):
        self.chrome.open(self.url)
        self.show('#start')
        self.assertTrue(self.moves('cloud'))
        self.show('.testbed')
        self.assertTrue(self.moves('die'))
        self.show('#mind')
        self.assertTrue(self.moves('waves'))
        self.chrome.js("document.getElementById('mind').open = true")
        for canvas in ('vibe', 'circuit'):
            self.show('#' + canvas)
            self.assertTrue(self.moves(canvas))
        self.show('#vyoma')
        self.assertTrue(self.moves('flight'))

    def test_portrait_effect_runs_and_ends(self):
        self.chrome.open(self.url)
        faded = "getComputedStyle(document.querySelector('.portrait img')).opacity"
        self.click('#see')
        self.assertTrue(self.chrome.until(faded + " < .1", 5))
        self.assertTrue(self.chrome.until(faded + " > .9", 15), 'the photo does not come back')

    def test_rhythm_plays_and_stops(self):
        self.chrome.open(self.url)
        self.show('#beat')
        self.chrome.js("(() => { const r = AudioBufferSourceNode.prototype.start; window.notes = 0; AudioBufferSourceNode.prototype.start = function (...a) { notes++; return r.apply(this, a); }; })()")
        self.chrome.call('Runtime.evaluate', expression="document.getElementById('beat').click()", userGesture=True)
        self.assertEqual(self.chrome.js("document.querySelector('#beat span').textContent"), 'Stop')
        self.assertTrue(self.chrome.until("window.notes >= 8 && !!document.querySelector('#grid .now')"), 'no sound is played')
        self.click('#beat')
        self.assertEqual(self.chrome.js("[document.querySelector('#beat span').textContent, document.querySelectorAll('#grid .now').length]"), ['Play the milonga', 0])
        self.chrome.js('window.notes = 0')
        time.sleep(.5)
        self.assertEqual(self.chrome.js('window.notes'), 0, 'still playing after Stop')

    def test_notes_go_exactly_where_they_are_put(self):
        cell = lambda row, col: self.click(f'#grid > :nth-child({row * 9 + col + 1})')   # row 0 is the milonga
        notes = "[...document.querySelectorAll('#layers .live i')].map(i => Math.round(parseFloat(i.style.left) / 100 * 128 - 2)).sort((a, b) => a - b)"
        self.chrome.open(self.url, 390, 900)
        self.assertEqual(self.chrome.js("[document.querySelectorAll('#grid button').length, Math.min(...[...document.querySelectorAll('#grid button')].map(b => b.getBoundingClientRect().width)) >= 26]"), [56, True])
        cell(7, 3)
        self.assertEqual(self.chrome.js(notes), [8, 40, 72, 104], 'one tap fills all four bars')
        cell(7, 3)
        self.assertEqual(self.chrome.js(notes), [], 'a second tap clears it')
        self.click('#mode :nth-child(2)')
        self.click('#bars button:nth-child(3)')
        cell(5, 1)
        self.click('#notes :nth-child(3)')
        self.click('#grid > :nth-child(168)')
        self.assertEqual(self.chrome.js(notes), [32, 33])
        self.assertTrue(self.chrome.js("document.documentElement.scrollWidth <= innerWidth"), 'the fine grid must scroll inside itself')

    def test_the_game_is_the_same_in_every_version(self):
        """One session, played in both languages, plain and simple, on a phone and a PC, must end in the same beat."""
        state = """(() => { const q = s => [...document.querySelectorAll(s)]; return JSON.stringify([q('#layers li').map(l => [l.className, ...[...l.querySelectorAll('i')].map(i => i.style.left + i.style.top).sort()]),
            q('#grid button').map(b => +(b.getAttribute('aria-pressed') === 'true') + b.className.trim()), q('.band [role=group] [aria-pressed]:not(#grid *)').map(b => b.getAttribute('aria-pressed')), q('.band button').map(b => b.disabled), document.querySelector('.head') && q('.head').map(h => h.classList.contains('base'))]); })()"""
        cell = lambda row, col, wide=8: self.click(f'#grid > :nth-child({row * (wide + 1) + col + 1})')
        def session():
            yield cell(7, 2)
            yield self.click('#plus')
            yield cell(3, 5)
            yield self.click('#sound :nth-child(2)')
            yield self.click('#style :nth-child(3)')
            yield self.click('#layers li:first-child .track')
            yield cell(7, 2)
            yield self.click('#undo')
            yield self.click('#layers li:last-child button')
            yield self.click('#mode :nth-child(2)')
            yield self.click('#bars :nth-child(4)')
            yield self.click('#notes :nth-child(2)')
            yield cell(5, 4, 16)
            yield self.click('#mode :nth-child(1)')
            yield self.click('#post')
        seen = {}
        for query in ('?lang=en', '?lang=de', '?lang=en&simple=1', '?lang=de&simple=1'):
            for width in (390, 1280):
                with self.subTest(version=query, width=width):
                    self.chrome.open(self.url + query, width, 900)
                    self.chrome.js("window.random = Math.random; Math.random = () => .5")
                    self.chrome.js("window.errors = []; addEventListener('error', e => errors.push(e.message))")
                    self.assertEqual(self.chrome.js("document.documentElement.lang + (simple === true)"), query[6:8] + ('true' if 'simple' in query else 'false'))
                    steps = [self.chrome.js(state) for _ in session()] + [self.chrome.js("document.getElementById('form').dataset.beat")]
                    self.click('#more')
                    steps.append(self.chrome.js("[document.querySelectorAll('#layers li').length, document.querySelector('#beat').classList.contains('playing')]"))
                    before = self.chrome.js(state)
                    self.click('#lang')
                    self.assertEqual(self.chrome.js(state), before, 'changing the language changes the beat')
                    self.assertEqual(self.chrome.js('errors'), [])
                    self.assertEqual(steps, seen.setdefault('steps', steps))
                    self.assertTrue(self.chrome.js("document.documentElement.scrollWidth <= innerWidth"), 'the page scrolls sideways')

    def test_switches_glide_to_the_chosen_button(self):
        off = """[...document.querySelectorAll('.gliding')].filter(g => g.offsetWidth).map(g => { const a = g.querySelector('.mark').getBoundingClientRect(), b = g.querySelector('[aria-pressed=true],[aria-selected=true]').getBoundingClientRect();
            return Math.max(...['x', 'y', 'width', 'height'].map(k => Math.abs(a[k] - b[k]))); }).filter(d => d > 1).length"""
        for query in ('', '?lang=de'):
            for width in (360, 390, 1280):
                with self.subTest(version=query, width=width):
                    self.chrome.open(self.url + query, width, 900)
                    self.assertTrue(self.chrome.until(off + ' === 0', 2), 'a mark is not on its button at the start')
                    self.assertEqual(self.chrome.js("[...document.querySelectorAll('.set [role=group]')].filter(g => g.scrollWidth > g.clientWidth).map(g => g.id)"), [], 'the buttons do not fit')
                    self.assertEqual(self.chrome.js("document.querySelectorAll('.mark').length"), 8)
                    self.chrome.js("""(() => { const m = document.querySelector('#speed .mark'); window.path = []; document.querySelector('#speed button').click();
                        const look = () => { path.push(Math.round(m.getBoundingClientRect().x)); if (path.length < 200 && performance.now() - t < 600) requestAnimationFrame(look); }, t = performance.now(); look(); })()""")
                    self.assertTrue(self.chrome.until("new Set(path).size > 3", 2), 'it jumps')
                    for button in ('#sound :nth-child(3)', '#mode :nth-child(2)', '#bars :nth-child(4)', '#t-opt', '#r-speaking', '#lang'):
                        self.click(button)
                    self.assertTrue(self.chrome.until(off + ' === 0', 3), 'a mark did not arrive')
        self.chrome.open(self.url, 390, 900, calm=True)
        self.click('#mode :nth-child(2)')
        self.assertTrue(self.chrome.until(off + ' === 0', .3), 'no gliding for people who asked for less motion')

    def test_what_expands_grows_and_shrinks_smoothly(self):
        watch = """(() => { const e = document.querySelector('%s'), t = performance.now(); window.path = []; window.done = false; document.querySelector('%s').click();
            const look = () => { path.push(e.getBoundingClientRect().height); if (performance.now() - t < 900) requestAnimationFrame(look); else done = true; }; requestAnimationFrame(look); })()"""
        self.chrome.open(self.url, 1280, 900)
        for box, button in (('#mind', '#mind summary'), ('#vyoma', '#vyoma summary'), ('#panel', '#mode :nth-child(2)'), ('#panel', '#mode :nth-child(1)'), ('#vyoma', '#vyoma summary'), ('#mind', '#mind summary')):
            with self.subTest(box=box, button=button):
                self.show(button)
                self.chrome.js(watch % (box, button))
                self.assertTrue(self.chrome.until('done', 4))
                path = self.chrome.js('path')
                self.assertGreater(len(set(round(h) for h in path)), 5, 'it jumps')
                step = max(abs(a - b) for a, b in zip(path, path[1:]))
                self.assertLess(step, .6 * abs(path[-1] - path[0]) + 2, 'most of it happens at once')
                self.assertLess(abs(path[-1] - path[-2]), 1)
        self.assertEqual(self.chrome.js("[document.querySelectorAll('details[open]').length, document.getElementById('panel').hidden]"), [0, True])
        for button in ('#mode :nth-child(2)', '#more', '#more', '#mode :nth-child(1)', '#layers .drop', '#mode :nth-child(2)', '#undo', '#mode :nth-child(1)'):
            self.click(button)   # quickly, while everything still moves
        self.assertTrue(self.chrome.until("document.getElementById('panel').hidden", 3), 'the expert controls stay')
        self.chrome.js("document.querySelector('#mind summary').click()")
        time.sleep(.15)
        self.chrome.js("document.querySelector('#mind summary').click()")
        self.assertTrue(self.chrome.until("!document.getElementById('mind').open && !document.querySelector('.shutting')", 3), 'turned round halfway, it must close')
        self.click('#mind summary')
        self.assertTrue(self.chrome.until("document.getElementById('mind').open && !document.getElementById('mind').getAnimations().length && getComputedStyle(document.querySelector('#mind > :nth-child(2)')).opacity === '1'", 3))

    def test_the_landing_points_to_the_drums(self):
        for query in ('', '?lang=de', '?simple=1', '?lang=de&simple=1'):
            for width, height in ((360, 740), (390, 844), (1280, 800)):
                with self.subTest(version=query, width=width):
                    self.chrome.open(self.url + query, width, height, calm=True)
                    self.assertTrue(self.chrome.js("(() => { const r = document.getElementById('toplay').getBoundingClientRect(); return r.height >= 44 && r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight; })()"), 'not in view on arrival')
                    self.click('#toplay')
                    self.assertTrue(self.chrome.until("(() => { const r = document.getElementById('kit').getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight; })()", 3), 'it does not lead to the drums')

    def test_every_sound_is_heard_and_none_is_too_loud(self):
        """Each drum of each sound is rendered for a second and its loudest point measured."""
        self.chrome.open(self.url, 1280, 900)
        for kind in range(1, 5):
            levels = self.chrome.js("""(async () => { const levels = []; const Real = window.AudioContext;
                for (let i = 0; i < 7; i++) {
                    const f = document.createElement('iframe'); f.style.cssText = 'width:1280px;height:900px;position:absolute;left:-9999px'; f.src = location.pathname; document.body.append(f); await new Promise(r => f.onload = r); const w = f.contentWindow; let off;
                    w.AudioContext = function () { off = new w.OfflineAudioContext(1, 44100, 44100); off.resume = () => {}; return off; };
                    w.document.querySelector('#sound :nth-child(%d)').click(); while (!(w.document.getElementById('drums').dataset.kits || '').includes(%d)) await new Promise(r => setTimeout(r, 20)); w.document.querySelectorAll('#grid .name')[i].click(); const b = await off.startRendering(); let top = 0; for (const x of b.getChannelData(0)) top = Math.max(top, Math.abs(x)); levels.push(+top.toFixed(3)); f.remove();
                } return levels; })()""" % (kind, kind - 1))
            with self.subTest(sound=kind, levels=levels):
                self.assertEqual(len(levels), 7)
                self.assertGreater(min(levels), .02, 'a drum is silent')
                self.assertLess(max(levels), 1, 'it clips')
        self.chrome.open(self.url + '?beat=3159-0033', 390, 900)
        self.assertEqual(self.chrome.js("document.querySelector('#sound [aria-pressed=true]').textContent"), 'Metal', 'a metal beat must travel in a link')

    def test_each_layer_keeps_its_own_sound(self):
        look = "[[...document.querySelectorAll('#whose, #which')].find(e => e.getClientRects().length).textContent, document.querySelector('#sound [aria-pressed=true]').textContent, document.querySelector('#style [aria-pressed=true]').textContent]"
        pick, tap = lambda n: self.click('#sound :nth-child(%d)' % n), lambda n: self.click('#layers li:nth-child(%d) .track' % n)
        self.chrome.open(self.url, 390, 900)
        self.assertEqual(self.chrome.js(look), ['Your beat', 'Studio', 'Studio'])
        pick(3)
        self.click('#grid > :nth-child(11)')
        self.assertEqual(self.chrome.js(look), ['Layer 1', 'Jazz', 'Studio'], 'the first layer takes the sound already chosen')
        self.click('#plus')
        self.click('#grid > :nth-child(20)')
        pick(4)
        self.assertEqual(self.chrome.js(look), ['Layer 2', 'Metal', 'Studio'])
        kits = "[...document.querySelectorAll('#layers .kit')].map(e => e.textContent)"
        self.assertEqual(self.chrome.js(kits), ['1 · Jazz', '2 · Metal'], 'each layer says its sound')
        self.click('#layers li:nth-child(1) button:first-child')
        self.assertEqual(self.chrome.js(look), ['Layer 1', 'Jazz', 'Studio'], 'touching any part of a layer selects it')
        self.click('#layers li:nth-child(1) button:first-child')
        for first, second in ((4, 1), (2, 3), (3, 4)):   # there and back, again and again
            tap(1)
            pick(first)
            tap(2)
            pick(second)
            names = ['Studio', 'Club', 'Jazz', 'Metal']
            self.assertEqual(self.chrome.js(kits), ['1 · ' + names[first - 1], '2 · ' + names[second - 1]])
            tap(1)
            self.assertEqual(self.chrome.js(look), ['Layer 1', names[first - 1], 'Studio'])
        self.assertEqual(self.chrome.js(look), ['Layer 1', 'Jazz', 'Studio'], 'a new sound for one layer changes another')
        pick(2)
        self.click('#undo')
        self.assertEqual(self.chrome.js(look), ['Layer 1', 'Jazz', 'Studio'], 'undo must bring the sound back')
        self.click('#post')
        link = self.chrome.js("document.getElementById('form').dataset.beat")
        self.assertRegex(link, r'beat=2159-\w+-P\w+#')
        self.chrome.open(self.url + link.split('.io/')[1], 390, 900)
        self.assertEqual(self.chrome.js(look), ['Layer 1', 'Jazz', 'Studio'])
        tap(2)
        self.assertEqual(self.chrome.js(look), ['Layer 2', 'Metal', 'Studio'])
        self.click('#lang')
        self.assertEqual(self.chrome.js(look), ['Spur 2', 'Metal', 'Studio'])
        # what is heard: which kit is played at which place in its file
        self.assertTrue(self.chrome.until("['0', '2', '3'].every(k => (document.getElementById('drums').dataset.kits || '').includes(k))", 5))
        self.chrome.js("(() => { window.heard = new Set(); const start = AudioBufferSourceNode.prototype.start, ids = new Map(); AudioBufferSourceNode.prototype.start = function (t, at, d) { if (!ids.has(this.buffer)) ids.set(this.buffer, ids.size); heard.add(ids.get(this.buffer) + ':' + at.toFixed(1)); return start.call(this, t, at, d); }; })()")
        self.chrome.call('Runtime.evaluate', expression="document.getElementById('beat').click()", userGesture=True)
        self.assertTrue(self.chrome.until("new Set([...heard].map(x => x[0])).size === 3", 5), 'three kits must sound together')

    def test_a_missing_recording_is_said_not_hidden(self):
        self.chrome.open(self.url, 1280, 900)
        self.chrome.js("window.fetch = () => Promise.reject(new Error('offline'))")
        self.assertTrue(self.chrome.js("!document.getElementById('drums').dataset.kits"), 'a visitor who never scrolls to the drums must not download them')
        self.click('#beat')
        self.assertTrue(self.chrome.until("document.getElementById('tip').textContent.startsWith('The drums did not load')", 3))
        self.assertFalse(self.chrome.js("document.getElementById('beat').classList.contains('playing')"))

    def test_a_beat_can_be_saved(self):
        self.chrome.open(self.url + '?beat=3159-00v6-857a')
        self.chrome.js("""window.files = []; HTMLAnchorElement.prototype.click = function () { fetch(this.href).then(r => r.arrayBuffer()).then(b => { let s = ''; const u = new Uint8Array(b); for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); files.push([this.download, btoa(s)]); }); }""")
        self.click('#audio')
        self.assertTrue(self.chrome.until('files.length === 1', 20))
        name, wave = self.chrome.js('files[0]')
        self.assertEqual(name, 'milonga-beat.wav')
        with wavelib.open(io.BytesIO(base64.b64decode(wave))) as f:
            self.assertEqual((f.getnchannels(), f.getsampwidth(), f.getframerate()), (1, 2, 44100))
            count = f.getnframes()
            samples = struct.unpack('<%dh' % count, f.readframes(count))
        self.assertAlmostEqual(count / 44100, 4 * 32 * .155, 2)
        self.assertGreater(max(samples), 20000)
        round_ = count // 4
        rough = lambda a: sum(abs(samples[i] - samples[i - 1]) for i in range(a + 1500, a + 6000))   # the crash on the last step rings on into the next round
        self.assertAlmostEqual(rough(0) / rough(round_), 1, delta=.25, msg='what rings on at the end is missing at the start')
        self.assertLess(abs(samples[0] - samples[-1]), 6000, 'a click where it repeats')
        self.click('#mode :nth-child(2)')
        self.click('#midi')
        self.assertTrue(self.chrome.until('files.length === 2', 5))
        name, score = self.chrome.js('files[1]')
        data = base64.b64decode(score)
        self.assertEqual((name, data[:4], struct.unpack('>IHHH', data[4:14])), ('milonga-beat.mid', b'MThd', (6, 1, 4, 480)))
        at, notes = 14, []
        while at < len(data):
            self.assertEqual(data[at:at + 4], b'MTrk')
            size = struct.unpack('>I', data[at + 4:at + 8])[0]
            body = data[at + 8:at + 8 + size]
            self.assertEqual(body[-3:], b'\xff\x2f\x00')
            notes.append(body.count(b'\x99'))
            at += 8 + size
        self.assertEqual(notes, [0, 32 + 16, 2, 2])
        self.chrome.call('Runtime.evaluate', expression="document.querySelector('#beat').click()", userGesture=True)
        self.assertTrue(self.chrome.until("!!document.querySelector('#grid .now')", 4), 'after saving it must still play')

    def test_the_milonga_changes_its_drum_kit_not_its_beat(self):
        beats = "[...document.querySelectorAll('#grid .head')].map((d, i) => d.classList.contains('base') ? i + 1 : 0).filter(Boolean)"
        for style in range(4):
            with self.subTest(style=style):
                self.chrome.open(self.url + '?beat=%x159-00v3' % (style * 4 + 1))
                self.assertEqual(self.chrome.js("['style', 'sound'].map(i => [...document.querySelectorAll('#' + i + ' button')].findIndex(b => b.getAttribute('aria-pressed') === 'true'))"), [style, 1])
                self.assertEqual(self.chrome.js(beats), [1, 4, 5, 7])
                self.click('#post')
                self.assertIn('?beat=%x159-00v3#' % (style * 4 + 1), self.chrome.js("document.getElementById('form').dataset.beat"))
                self.chrome.js("window.files = []; HTMLAnchorElement.prototype.click = function () { fetch(this.href).then(r => r.arrayBuffer()).then(b => files.push([...new Uint8Array(b)])); }; document.querySelector('#midi').click()")
                self.assertTrue(self.chrome.until('files.length', 5))
                data = bytes(self.chrome.js('files[0]'))
                self.assertEqual((struct.unpack('>H', data[10:12])[0], data.count(b'MTrk')), (3, 3))

    def test_the_switches_fill_the_space_below_the_drums(self):
        box = "(q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; })('%s')"
        for width, query in ((1280, ''), (1280, '?lang=de'), (800, '?lang=de'), (390, ''), (360, '?lang=de')):
            for mode in (1, 2):
                with self.subTest(width=width, query=query, mode=mode):
                    self.chrome.open(self.url + query, width, 900, calm=True)
                    self.click('#mode :nth-child(%d)' % mode)
                    for tracks in range(6):
                        stand, desk, mix, out = (self.chrome.js(box % q) for q in ('.stand', '.desk', '.mix', '.out'))
                        self.assertGreaterEqual(mix[1], stand[3])
                        self.assertEqual(bool(out[3]), tracks > 0, 'there is nothing to send yet')
                        if tracks:
                            self.assertGreaterEqual(out[1], desk[3])
                        if width > 760:
                            self.assertLess(mix[2], desk[0], 'the switches belong beside the grid')
                            self.assertLess(mix[1] - stand[3], 40)
                        else:
                            self.assertGreaterEqual(mix[1], desk[3])
                            if tracks:
                                self.assertGreaterEqual(out[1], mix[3])
                        self.assertEqual(self.chrome.js("[...document.querySelectorAll('.mix [role=group]')].filter(g => g.scrollWidth > g.clientWidth || g.getBoundingClientRect().right > g.closest('.mix').getBoundingClientRect().right + 1).length"), 0)
                        self.click('#more')

    def test_brain_section_is_evenly_spaced(self):
        gaps = """(() => { const all = [...document.querySelectorAll('#mind .story :is(p,figure)')], apart = list => { const b = list.map(e => { const r = document.createRange(); r.selectNodeContents(e); const t = r.getBoundingClientRect(), o = e.getBoundingClientRect(); return e.matches('p') ? [o.top, o.top + Math.max(0, Math.round(t.height)), o.bottom] : [o.top, o.bottom, o.bottom]; }).sort((a, b) => a[0] - b[0]); return b.slice(1).map((x, i) => Math.round(x[0] - b[i][2])).concat(b.map(x => Math.round(x[2] - x[1]) > 8 ? 999 : 0).filter(Boolean)); };
            return innerWidth > 1000 ? ['.words', '.sights'].map(q => apart(all.filter(e => e.closest(q)))) : [apart(all)]; })()"""
        for query in ('', '?lang=de', '?simple=1', '?lang=de&simple=1'):
            for width in (1920, 1440, 1280, 1010, 800, 390):
                self.chrome.open(self.url + query, width, 900, calm=True)
                self.chrome.js("document.getElementById('mind').open = true")
                time.sleep(.15)
                for column in self.chrome.js(gaps):
                    with self.subTest(query=query, width=width, gaps=column):
                        self.assertLessEqual(max(column) - min(column), 2)
                        self.assertGreaterEqual(min(column), 20)
                        self.assertLessEqual(max(column), 80)

    def test_the_fullest_beat_still_fits_in_a_link(self):
        """GitHub refuses addresses beyond about 8000 letters. Whatever is sent must open as exactly the same beat."""
        letters = '0123456789abcdefghijklmnopqrstuv'
        every = [a + b for a in letters for b in letters[:28]]
        some = lambda seed, share: ''.join(random.Random(seed).sample(every, int(len(every) * share)))
        look = "[...document.querySelectorAll('#layers .track')].map(t => [...t.querySelectorAll('i')].map(i => i.style.left + i.style.top).sort().join()).join('|')"
        bar = lambda notes, bars='0123': ''.join(letters[int(b) * 8 + int(n[0])] + n[1] for b in bars for n in notes.split())
        shuffled = [some(i, s) for i, s in enumerate((.9, .5, .11, .1, .05, .01))]
        fine = lambda seed: (lambda one: ''.join(letters[b * 8 + letters.index(h[0])] + h[1] for b in range(4) for h in one))(random.Random(seed).sample(every[:224], 60))
        beats = {'full': ([''.join(every)] * 6, 300), 'no pattern at all': ([some(i, .5) for i in range(6)], 1110), 'mixed': (shuffled, 900), 'first and last': (['000r', 'vr', 'v0', some(9, .3)], 250),
                 'a bar that repeats': ([bar('05 35 65'), bar('03 13 23 33 43 53 63 73')], 16), 'a fill in the last bar': ([bar('03 43') + bar('51 61 71', '3')], 16),
                 'two bars that repeat': ([bar('03 43', '02') + bar('13 53', '13')], 16), 'a bar left out': ([bar('01 21 41 61', '012')], 24),
                 'fine bars that repeat': ([fine(1), fine(2), fine(3)], 160)}
        for name, (tracks, most) in beats.items():
            code = '-'.join(tracks)
            with self.subTest(name):
                pairs = [set(re.findall('..', part)) for part in code.split('-')]
                self.chrome.open(self.url + '?beat=0159-' + '-'.join(''.join(sorted(p)) for p in pairs))
                before = self.chrome.js(look)
                self.assertEqual(self.chrome.js("document.querySelectorAll('#layers i').length"), sum(map(len, pairs)))
                self.click('#post')
                link = self.chrome.js("document.getElementById('form').dataset.beat")
                self.assertLess(len(link.split('=')[1].split('#')[0]), most + 5, link)
                self.chrome.open(self.url + '?' + link.split('?')[1])
                self.assertEqual(self.chrome.js(look), before, 'the beat changed on the way')

    def test_background_runs_from_newest_to_oldest_in_each_column(self):
        for width in (1280, 390):
            self.chrome.open(self.url, width, 900)
            self.click('[aria-controls=q-background]')
            self.assertLess(abs(self.chrome.js("document.querySelector('#q-background .half').getBoundingClientRect().left - document.querySelector('.tabs').getBoundingClientRect().left")), 1, 'the columns start further in than the tabs')
            columns = self.chrome.js("[...document.querySelectorAll('#q-background .half')].map(h => [h.querySelector('h3').textContent, [...h.querySelectorAll('li > span')].map(s => [s.textContent, s.getBoundingClientRect().top])])")
            self.assertEqual([(name, len(rows)) for name, rows in columns], [('Experience', 5), ('Education', 3)])
            for name, rows in columns:
                starts = [int(text[:4]) for text, _ in rows]
                self.assertEqual(starts, sorted(starts, reverse=True), name)
                self.assertEqual([top for _, top in rows], sorted(top for _, top in rows))

    def test_the_words_of_the_drum_link_dance(self):
        moving = "document.getElementById('toplay').getAnimations({subtree: true}).filter(a => a.animationName === 'milonga').length"
        for query, words in (('', 'Dance to a milonga'), ('?lang=de', 'Zur Milonga tanzen')):
            self.chrome.open(self.url + query, 390, 900)
            self.assertEqual(self.chrome.js("document.getElementById('toplay').textContent.trim()"), words)
            self.assertEqual(self.chrome.js(moving), 3)
        self.click('#toplay')
        self.assertEqual(self.chrome.js(moving), 0, 'once found, it can rest')
        self.chrome.open(self.url, 390, 900, calm=True)
        self.assertEqual(self.chrome.js(moving), 0)

    def test_drums_have_plain_names_for_beginners(self):
        names = "[...document.querySelectorAll('#grid .name')].map(e => e.textContent)"
        for query, plain, real in (('', 'Boom', 'Kick'), ('?lang=de', 'Bumm', 'Bassdrum')):
            with self.subTest(version=query):
                self.chrome.open(self.url + query, 390, 900)
                self.assertEqual((len(self.chrome.js(names)), self.chrome.js(names)[-1]), (7, plain))
                self.show('#kit')
                self.chrome.js("window.before = " + PICTURE % 'kit')
                self.click('#grid .name:nth-last-child(9)')
                self.assertTrue(self.chrome.until("window.before !== " + PICTURE % 'kit', 2), 'the drum does not light up')
                self.assertEqual(self.chrome.js("document.querySelectorAll('#layers li').length"), 0)
                self.click('#mode :nth-child(2)')
                self.assertEqual(self.chrome.js(names)[-1], real)
                self.click('#mode :nth-child(1)')
                self.assertEqual(self.chrome.js(names)[-1], plain)

    def test_beginners_see_little_and_experts_find_the_rest(self):
        shown = "[...document.querySelectorAll('.band button:not(#grid button)')].filter(b => b.getClientRects().length).map(b => b.textContent)"
        self.chrome.open(self.url, 390, 900)
        self.assertEqual(self.chrome.js(shown), ['Play the milonga', 'Surprise me', 'Beginner', 'Expert', 'Studio', 'Club', 'Jazz', 'Metal', 'Studio', 'Club', 'Jazz', 'Metal', 'Slow', 'Medium', 'Fast'])
        self.click('#sound :nth-child(4)')
        self.assertEqual(self.chrome.js("document.querySelector('#style [aria-pressed=true]').textContent"), 'Studio', 'the milonga keeps its own kit')
        self.click('#sound :nth-child(1)')
        self.show('#kit')
        self.chrome.js("window.before = " + PICTURE % 'kit')
        self.chrome.call('Runtime.evaluate', expression="(() => { const k = document.getElementById('kit'), r = k.getBoundingClientRect(); k.dispatchEvent(new MouseEvent('click', {clientX: r.x + r.width / 2, clientY: r.y + r.height * .7, bubbles: true})); })()", userGesture=True)
        self.assertTrue(self.chrome.until("window.before !== " + PICTURE % 'kit', 2), 'the drum does not light up')
        self.assertEqual(self.chrome.js("document.querySelectorAll('#layers li').length"), 0, 'striking a drum must only be heard')
        self.click('#more')
        self.assertEqual(self.chrome.js("[document.querySelectorAll('#layers li').length, document.querySelectorAll('#grid [aria-pressed=true]').length > 1, document.querySelectorAll('#grid .ghost').length > 0, document.querySelector('#layers').getClientRects().length]"), [2, True, True, 1], 'a surprise is two tracks, all to be seen')
        self.assertEqual(self.chrome.js(shown)[4:], ['Undo', 'Start over'] + self.chrome.js("[...document.querySelectorAll('#layers button')].map(b => b.textContent)") + ['+ Add layer', 'Studio', 'Club', 'Jazz', 'Metal', 'Studio', 'Club', 'Jazz', 'Metal', 'Slow', 'Medium', 'Fast', 'Send me your beat', 'Save as audio'])
        for _ in range(4):
            self.click('#more')
        self.assertEqual(self.chrome.js("[document.querySelectorAll('#layers li').length, document.getElementById('more').disabled]"), [6, True])
        self.assertTrue(self.moves('kit'))
        self.click('#mode :nth-child(2)')
        self.assertGreater(len(self.chrome.js(shown)), 18)
        self.click('#notes :nth-child(3)')
        self.assertEqual(self.chrome.js("document.querySelectorAll('#grid button').length"), 224)
        self.click('#mode :nth-child(1)')
        self.assertEqual(self.chrome.js("document.querySelectorAll('#grid button').length"), 56)
        self.chrome.open(self.url + '?beat=2059-00v3-857a', 390, 900)
        look = "[document.getElementById('panel').hidden, document.querySelectorAll('#grid button').length]"
        self.assertEqual(self.chrome.js(look), [True, 56], 'even a link to a finer beat opens for beginners')
        self.click('#mode :nth-child(2)')
        self.assertEqual(self.chrome.js(look), [False, 224], 'experts see every note of it')

    def test_text_is_evenly_spaced(self):
        """No words pulled apart, no paragraph with empty room below it, in any version."""
        words = '''(() => { const out = [], r = document.createRange();
            for (const e of document.querySelectorAll('.intro p, main p, .off p, figcaption, .privacy')) { if (!e.getClientRects().length) continue; const w = document.createTreeWalker(e, 4);
                while (w.nextNode()) for (let n = w.currentNode, i = 0; i < n.data.length; i++) if (n.data[i] === ' ') { r.setStart(n, i); r.setEnd(n, i + 1); const q = r.getClientRects(); if (q.length === 1 && q[0].width > .4 * parseFloat(getComputedStyle(e).fontSize)) { out.push([e.textContent.trim().slice(0, 40), q[0].width]); break; } } }
            return out; })()'''
        room = '''[...document.querySelectorAll(':is(.gist, .top, .panels, .about, .tour, .dream) :is(p, h2, h3)')].filter(e => e.getClientRects().length).map(e => { const r = document.createRange(); r.selectNodeContents(e); const s = getComputedStyle(e);
            return [e.textContent.trim().slice(0, 40), Math.round(e.getBoundingClientRect().height - parseFloat(s.paddingTop) - r.getBoundingClientRect().height)]; }).filter(x => x[1] > 16)'''
        for query in ('', '?lang=de', '?simple=1', '?simple=1&lang=de'):
            for width in (1440, 1280, 1000, 390):
                with self.subTest(query=query, width=width):
                    self.chrome.open(self.url + query, width, 900, calm=True)
                    self.chrome.js("document.querySelectorAll('details').forEach(d => d.open = true)")
                    time.sleep(.15)
                    self.assertEqual(self.chrome.js(words), [])
                    for name in RECORD:
                        self.click('#r-' + name)
                        time.sleep(.03)
                        self.assertEqual(self.chrome.js("[...document.querySelectorAll('.list li > div > *')].filter(e => getComputedStyle(e).display === 'block' && e.getClientRects().length).map(e => { const r = document.createRange(); r.selectNodeContents(e); return [e.textContent.trim().slice(0, 40), Math.round(e.getBoundingClientRect().height - r.getBoundingClientRect().height)]; }).filter(x => x[1] > 12)"), [], name)
                    for name in PROBLEMS:
                        self.click('#t-' + name)
                        time.sleep(.03)
                        self.assertEqual(self.chrome.js(room), [], name)

    def test_the_simple_story_is_a_row_of_cards(self):
        look = """(() => { const row = document.getElementById('cards'), box = row.getBoundingClientRect(), on = [...row.children].filter(c => c.matches('.on')), r = on[0].getBoundingClientRect();
            return [on.length, [...row.children].indexOf(on[0]), r.left >= box.left - 1 && r.right <= box.right + 1, getComputedStyle(document.getElementById('count'), '::after').content, document.getElementById('back').disabled, document.getElementById('next').disabled]; })()"""
        want = lambda i: [1, i, True, '"%d / 6"' % (i + 1), i == 0, i == 5]
        reached = lambda i: self.chrome.until('JSON.stringify(%s) === JSON.stringify(%s)' % (look, json.dumps(want(i))), 3)
        for query, calm in (('?simple=1', False), ('?simple=1&lang=de', True)):
            for width in (1280, 800, 390, 320):
                with self.subTest(query=query, width=width):
                    self.chrome.open(self.url + query, width, 900, calm=calm)
                    self.assertTrue(reached(0), self.chrome.js(look))
                    top = self.chrome.js("document.getElementById('next').getBoundingClientRect().top + scrollY")
                    for i in range(1, 6):
                        self.click('#next')
                        self.assertTrue(reached(i), (i, self.chrome.js(look)))
                    self.assertEqual(self.chrome.js("document.getElementById('next').getBoundingClientRect().top + scrollY"), top, 'the buttons move')
                    self.click('#back')
                    self.assertTrue(reached(4))
                    self.chrome.js("document.getElementById('cards').scrollTo({left: 0, behavior: 'instant'})")   # as a finger would
                    self.assertTrue(reached(0), 'a swipe is not noticed')
                    self.click('#cards > :nth-child(2)')
                    self.assertTrue(reached(1), 'a tap on the next card does nothing')
                    self.assertTrue(self.chrome.js("[...document.querySelectorAll('#cards > div')].every(c => c.scrollWidth <= c.clientWidth && c.scrollHeight <= c.clientHeight + 1)"), 'text runs out of its card')
        self.chrome.open(self.url)
        self.assertEqual(self.chrome.js("['cards', 'next'].map(i => document.getElementById(i).getClientRects().length)"), [0, 0])

    def test_map_shows_munich_in_bavaria_in_germany(self):
        for width in (1280, 390, 320):
            self.chrome.open(self.url, width, 900, calm=True)
            self.assertTrue(self.chrome.js('''(() => { const box = q => document.querySelector('.place ' + q).getBoundingClientRect(), within = (a, b) => a.left > b.left && a.right <= b.right + 1 && a.top > b.top && a.bottom <= b.bottom + 1;
                return within(box('.mu'), box('.by')) && within(box('.by'), box('svg')) && box('svg').right <= innerWidth && box('.mu').width >= 5 && box('svg').height >= 150; })()'''), f'at {width}')

    def test_every_change_to_a_beat_can_be_taken_back(self):
        self.chrome.open(self.url + '?beat=00d9-00v3-85', 390, 900)
        look = "[...document.querySelectorAll('#layers li')].map(l => [...l.querySelectorAll('i')].map(i => i.style.left + i.style.top).sort().join()).join('/') + [...document.querySelectorAll('#layers li button:first-child')].map(b => b.getAttribute('aria-pressed')).join()"
        seen = [self.chrome.js(look)]
        steps = ["document.querySelector('#grid > :nth-child(20)').click()", "document.querySelector('#layers button').click()", "document.querySelector('#layers .drop').click()", "document.getElementById('more').click()", "document.getElementById('fresh').click()"]
        for step in steps:
            self.chrome.js('{%s}' % step)
            seen.append(self.chrome.js(look))
            self.assertNotEqual(*seen[-2:], step)
        self.assertEqual(self.chrome.js("[document.querySelectorAll('#layers li').length, document.getElementById('fresh').disabled]"), [0, True])
        for was in reversed(seen[:-1]):
            self.click('#undo')
            self.assertEqual(self.chrome.js(look), was)
        self.assertTrue(self.chrome.js("document.getElementById('undo').disabled"))

    def test_a_beat_travels_with_the_message_and_plays_from_its_link(self):
        self.chrome.open(self.url + '?beat=2059-00v3-85-7a7h7o#drums', 390, 900)
        look = "[...document.querySelectorAll('#layers i')].map(i => i.style.left + i.style.top).join() + [...document.querySelectorAll('.band [aria-pressed]')].map(b => +(b.getAttribute('aria-pressed') === 'true')).join('')"
        before = self.chrome.js(look)
        self.assertEqual(self.chrome.js("[...document.querySelectorAll('#layers li')].map(l => l.querySelectorAll('i').length)"), [2, 1, 3])
        self.click('#post')
        self.assertFalse(self.chrome.js("document.getElementById('tape').hidden"))
        self.chrome.js("window.fetch = async (u, o) => { window.sent = JSON.parse(o.body); return {ok: true, json: async () => ({success: true})}; }; const f = document.getElementById('form'); f.elements.name.value = 'A'; f.email.value = 'a@example.com'; f.dispatchEvent(new Event('input')); const now = Date.now; Date.now = () => now() + 9000; f.requestSubmit()")
        self.assertTrue(self.chrome.until("!!window.sent", 3))
        link = self.chrome.js('sent.beat')
        self.assertEqual(link, 'https://ashishmangalore.github.io/?beat=2059-00v3-85-7a7h7o#drums')
        self.assertTrue(self.chrome.until("document.getElementById('tape').hidden", 3))
        self.chrome.open(self.url + link.split('.io/')[1], 390, 900)
        self.assertEqual(self.chrome.js(look), before)
        for bad in ('<img>', '9999-00', '2091-zz', '2091' + '-00' * 9, '0159-A', '0159-Av3', '0159-D00', '0159-D12k', '0159-D12ka00a', '0159-Zv', '0159-Q00', '0159-M', '0159-MM00', '0159-00M', '0159-A00C00B', '0159-00-D'):
            self.chrome.open(self.url + '?beat=' + bad, 390, 900)
            self.assertEqual(self.chrome.js("document.querySelectorAll('#layers li').length"), 0)

    def test_the_milonga_is_always_the_base(self):
        beats = "[...document.querySelectorAll('#grid .head')].map((d, i) => d.classList.contains('base') ? i + 1 : 0).filter(Boolean)"
        for query in ('', '?beat=0000-00'):
            self.chrome.open(self.url + query)
            self.assertEqual(self.chrome.js(beats), [1, 4, 5, 7])
            self.assertEqual(self.chrome.js("document.querySelectorAll('#grid button.head').length"), 0, 'the milonga looks like something to press')
            self.chrome.js("document.querySelectorAll('#grid button, #grid .head').forEach(d => d.click())")
            self.assertEqual(self.chrome.js(beats), [1, 4, 5, 7])
        self.chrome.open(self.url + '?beat=00db-00')
        self.assertEqual(self.chrome.js("document.querySelectorAll('#layers i').length"), 9, 'a step added to the milonga in an older link is lost')

    def test_captions_sit_under_their_drawings(self):
        for width in (390, 820, 1280):
            self.chrome.open(self.url, width, 900, calm=True)
            self.chrome.js("document.getElementById('mind').open = true")
            wrong = self.chrome.js('''[...document.querySelectorAll('#mind figure')].map(f => {
                const c = f.querySelector('figcaption').getBoundingClientRect(), g = f.firstElementChild.getBoundingClientRect(), d = c.top - g.bottom;
                return (innerWidth > 760 ? Math.abs(c.left - g.left) < 1 : getComputedStyle(f.querySelector('figcaption')).textAlign === 'center') && d >= 6 && d <= 20 ? '' : `${f.className}: ${c.left - g.left}, ${d}`; }).filter(Boolean)''')
            self.assertEqual(wrong, [], f'at {width}')
            if width > 1000:
                self.assertLess(self.chrome.js("Math.abs(document.querySelector('#mind .under').getBoundingClientRect().left - document.getElementById('waves').getBoundingClientRect().left)"), 1)

    def test_stories_use_the_full_width(self):
        self.chrome.open(self.url, 1280, 900, calm=True)
        self.chrome.js("document.getElementById('mind').open = true")
        rows = self.chrome.js('''[...document.querySelectorAll('#mind .story')].map(s => {
            const all = s.getBoundingClientRect(), r = [...s.children].map(e => e.getBoundingClientRect());
            return [r.some(x => x.left - all.left < 1 && x.top - all.top < 1), r.some(x => x.left - all.left > 300 && x.top - all.top < 1 && all.right - x.right < 100)]; })''')
        self.assertEqual(rows, [[True, True]])

    def test_circuit_has_room_for_its_labels(self):
        for width in (390, 1010, 1130, 1280):
            self.chrome.open(self.url, width, 900, calm=True)
            self.chrome.js("document.getElementById('mind').open = true")
            w, h = self.chrome.js("(() => { const c = document.getElementById('circuit'); return [c.clientWidth, c.clientHeight]; })()")
            self.assertGreaterEqual(h, 190 if w >= 560 else 320, f'at {width}')

    def test_phone_shows_every_tab_and_centres_the_end(self):
        for query in ('', '?lang=de', '?simple=1', '?lang=de&simple=1'):
            for width in (360, 390):
                self.chrome.open(self.url + query, width, 800, calm=True)
                hidden = self.chrome.js("[...document.querySelectorAll('[role=tab]')].filter(t => { const r = t.getBoundingClientRect(); return r.left < 0 || r.right > innerWidth || r.height < 44; }).map(t => t.textContent)")
                self.assertEqual(hidden, [], f'{query} at {width}')
                off = self.chrome.js('''['.dream svg', '.dream h2', '.build', '.foot h2', '#kit', '.keys', '#grid', '#form [type=submit]'].filter(q => {
                    const r = document.querySelector(q).getBoundingClientRect(); return Math.abs(r.left + r.right - document.documentElement.clientWidth) > 4; })''')
                self.assertEqual(off, [], f'not centred: {query} at {width}')

    def test_control_drawing_is_square_on_a_phone(self):
        shape = "(() => { const c = document.getElementById('problem'); return +(c.clientWidth / c.clientHeight).toFixed(1); })()"
        self.chrome.open(self.url, 390, 800, calm=True)
        self.assertEqual(self.chrome.js(shape), 1)
        self.click('#t-comp')
        self.assertEqual(self.chrome.js(shape), 1.6)
        self.chrome.open(self.url, 1280, 800, calm=True)
        self.assertEqual(self.chrome.js(shape), 1.6)

    def test_text_starts_at_the_left_and_is_centred_on_phones(self):
        look = "[...document.querySelectorAll('.intro p, .top p, #mind .story p, .dream p, .off p:not(#tip)')].map(p => getComputedStyle(p)).map(s => s.textAlign)"
        for width, align in ((1280, 'start'), (390, 'center')):
            self.chrome.open(self.url, width, 800, calm=True)
            self.assertEqual(set(self.chrome.js(look)), {align}, f'at {width}')

    def test_sections_share_one_middle_line(self):
        for width in (1100, 1280, 1600):
            self.chrome.open(self.url, width, 900, calm=True)
            self.chrome.js("document.querySelectorAll('details').forEach(d => d.open = true)")
            edges = self.chrome.js('''['.top p', '#chip', '.scan h2', '#waves', '#mind .under', '#vibe', '#circuit', '#flight', '.tour > p', '.list li:nth-child(2)', '.dream h2', '#form'].map(q => {
                const r = document.querySelector(q).getBoundingClientRect(); return [q, Math.round(r.left), Math.round(r.right)]; })''')
            self.assertTrue(self.chrome.js('''(() => { const box = q => document.querySelector(q).getBoundingClientRect(), p = box('.testbed p');
                return Math.abs(p.left - box('.top h2').left) < 1 && Math.abs(p.right - box('#cloud').right) < 1 && box('#die').left > p.right; })()'''), f'testbed text is not the left column at {width}')
            for name, left, right in edges:
                self.assertAlmostEqual(left, edges[0][1], delta=1, msg=f'{name} starts elsewhere at {width}')
                if name not in ('#waves', '#flight', '.dream h2', '.scan h2'):
                    self.assertAlmostEqual(right, edges[0][2], delta=1, msg=f'{name} ends elsewhere at {width}')

    def test_replay_button_and_steps_never_overlap(self):
        for query in ('', '?lang=de', '?simple=1', '?simple=1&lang=de'):
            self.chrome.open(self.url + query, 1280, 900, calm=True)
            for width in (320, 390, 600, 760, 761, 800, 860, 900, 960, 1000, 1024, 1100, 1280, 1920):
                self.chrome.call('Emulation.setDeviceMetricsOverride', width=width, height=900, deviceScaleFactor=1, mobile=False)
                time.sleep(.06)
                with self.subTest(query=query, width=width):
                    self.assertTrue(self.chrome.js("""(() => { const box = q => document.querySelector(q).getBoundingClientRect(), a = box('#replay'), b = box('.steps'), s = box('.stage');
                        return (b.left >= a.right + 8 || b.top >= a.bottom) && b.right <= s.right + 1 && a.left >= s.left - 1 && b.bottom <= s.bottom + 1; })()"""))

    def test_hand_goes_from_events_to_phase_to_depth(self):
        # fringes first, the point cloud only after processing: several orange lines at once, then none
        for width in (1280, 390):
            self.chrome.open(self.url, width, 900)
            self.chrome.js("document.getElementById('start').scrollIntoView({behavior: 'instant'}); document.getElementById('replay').click()")
            seen = {}
            until = time.time() + 14
            while time.time() < until and 'Depth' not in seen:
                step, lines, names, sensor = self.chrome.js('''(() => {
                    const cv = document.getElementById('cloud'), g = cv.getContext('2d'), said = [], fill = g.fillText;
                    g.fillText = (t, x) => said.push([t, x >= 0 && x + g.measureText(t).width <= cv.width]);
                    document.dispatchEvent(new Event('language')); g.fillText = fill;
                    const d = g.getImageData(0, 0, cv.width, cv.height).data, rows = [];
                    for (let y = cv.height * .25 | 0; y < cv.height; y++) { let n = 0; for (let x = 0; x < cv.width; x++) { const i = (y * cv.width + x) * 4; n += d[i] > 200 && d[i + 2] < 120 && d[i + 3] > 200; } rows.push(n > 8); }
                    // the opened camera, right of the middle: share of it that is lit
                    const e = Math.min(cv.width / 360, cv.height / 270), box = g.getImageData(cv.width / 2 + 46 * e, cv.height / 2 - 34 * e, 121 * e, 90 * e).data;
                    let lit = 0; for (let i = 0; i < box.length; i += 4) lit += box[i] > 90 && box[i + 3] > 90; const sensor = lit * 4 / box.length;
                    return [document.querySelector('.steps .now').textContent, rows.filter((r, i) => r && !rows.slice(Math.max(0, i - 4), i).some(Boolean)).length, said, sensor]; })()''')
                seen.setdefault(step, []).append((lines, names, sensor))
                time.sleep(.25)
            self.assertEqual(list(seen), ['Events', 'Phase', 'Depth'], f'at {width}')
            self.assertGreaterEqual(max(l for l, *_ in seen['Events']), 3, f'only one line of light at {width}')
            lit = [s for *_, s in seen['Events'][1:]]
            self.assertTrue(0 < max(lit) < .25, f'the sensor is not sparse at {width}: {lit}')
            self.assertEqual(seen['Depth'][-1][0], 0, f'light still on the finished hand at {width}')
            self.assertEqual(seen['Events'][0][1], [['projector', True], ['event camera', True]])

    def test_simple_button_looks_pressable_and_beckons_until_used(self):
        moving = "document.getElementById('simple').getAnimations({subtree: true}).filter(a => a.animationName).length"
        self.chrome.open(self.url, 390, 900)
        self.assertEqual(self.chrome.js(moving), 2)
        self.assertTrue(self.chrome.js("(() => { const b = document.getElementById('simple'), r = b.getBoundingClientRect(); return r.height >= 44 && getComputedStyle(b).boxShadow !== 'none' && !!b.querySelector('.finger') && b.scrollWidth <= Math.ceil(r.width); })()"))
        self.click('#simple')
        self.assertEqual(self.chrome.js(moving), 0)

    def test_camera_button_is_marked_as_a_control_and_explains_itself(self):
        moving = "document.getElementById('see').getAnimations({subtree: true}).filter(a => a.animationName).length"
        for query in ('', '?lang=de'):
            self.chrome.open(self.url + query, 390, 900)
            self.assertEqual(self.chrome.js(moving), 12)
            self.assertTrue(self.chrome.js("(() => { const b = document.getElementById('see'), r = b.getBoundingClientRect(); return r.height >= 44 && getComputedStyle(b.lastElementChild).textDecorationLine === 'underline' && getComputedStyle(document.querySelector('.seen')).visibility === 'hidden' && b.scrollWidth <= Math.ceil(r.width) && r.right <= innerWidth; })()"))
            self.click('#see')
            self.assertEqual(self.chrome.js(moving), 0)
            self.assertEqual(self.chrome.js("getComputedStyle(document.querySelector('.seen')).visibility"), 'visible')

    def test_nothing_moves_when_the_language_changes(self):
        boxes = '''[...document.querySelectorAll('body *')].filter(e => !['inline', 'none', 'contents'].includes(getComputedStyle(e).display) && !e.closest('svg,.slide') && !e.parentElement?.closest('.story, .gist, .top, .panels > div, .about, .tour, .dream .wrap > div, .list li > div, #toplay') && e.getClientRects().length).map(e => {
            const r = e.getBoundingClientRect(); return [e.tagName + ' ' + e.textContent.trim().slice(0, 30), r.left, r.top + scrollY, r.width, r.height]; }).filter(b => b[1] > -900)'''
        for query in ('', '?simple=1'):
            for width in (1440, 1100, 390, 360):
                self.chrome.open(self.url + query, width, 900, calm=True)
                self.chrome.js("document.querySelectorAll('details').forEach(d => d.open = true); document.querySelector('[aria-controls=q-background]').click()")
                time.sleep(.2)
                before = self.chrome.js(boxes)
                self.chrome.js("document.getElementById('lang').click()")
                time.sleep(.2)
                after = self.chrome.js(boxes)
                self.assertEqual(len(before), len(after))
                moved = [(a, b) for a, b in zip(before, after) if max(abs(x - y) for x, y in zip(a[1:], b[1:])) > 1]
                self.assertEqual(moved[:4], [], f'{len(moved)} moved at {width}{query}')
                self.chrome.js('localStorage.clear()')

    def test_language_button_shows_both_flags(self):
        for width in (1280, 390, 320):
            self.chrome.open(self.url, width, 900, calm=True)
            flags = self.chrome.js('''[...document.querySelectorAll('.slide b')].map(b => { const f = b.querySelector('svg').getBoundingClientRect(), o = b.getBoundingClientRect();
                return [b.textContent, f.width >= 14 && f.height === f.width && f.left >= o.left && f.right < o.right && b.scrollWidth <= Math.ceil(o.width)]; })''')
            self.assertEqual(flags, [['EN', True], ['DE', True]], f'at {width}')

    def test_sections_open_with_a_real_button(self):
        for query in ('', '?lang=de'):
            for width in (1280, 390):
                self.chrome.open(self.url + query, width, 900, calm=True)
                sizes = self.chrome.js('''[...document.querySelectorAll('.vyoma i')].flatMap(i => { const size = () => { const r = i.getBoundingClientRect(); return [r.width, r.height, parseFloat(getComputedStyle(i).borderTopWidth)]; };
                    const shut = size(); i.click(); const open = i.closest('details').open; return [[...shut, open], [...size(), open]]; })''')
                self.assertEqual(len(sizes), 4)
                for w, h, line, is_open in sizes:
                    self.assertTrue(w >= 140 and h >= 44 and line >= 1 and is_open, f'{(w, h, line, is_open)} at {width}{query}')

    def test_sound_asks_to_play_on_a_silent_phone(self):
        self.chrome.open(self.url)
        self.chrome.js("Object.defineProperty(navigator, 'audioSession', {value: {type: 'auto'}, configurable: true})")
        self.click('#beat')
        self.assertEqual(self.chrome.js('navigator.audioSession.type'), 'playback')

    # ---- finding your way

    def test_topic_buttons_look_like_buttons_and_stay_readable_under_a_pointer(self):
        """A real pointer presses each one and stays there, as a phone does after a tap: the text must stand out from what is behind it."""
        contrast = """(() => { const b = document.getElementById('%s'), c = s => s.match(/[\\d.]+/g).map(Number), light = s => { const v = c(s).slice(0, 3).map(x => (x /= 255) <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
            const own = getComputedStyle(b), clear = c(own.backgroundColor)[3] === 0, back = clear ? getComputedStyle(b.parentNode.querySelector('.mark')).backgroundColor : own.backgroundColor, [x, y] = [light(own.color), light(back)].sort((p, q) => q - p); return (x + .05) / (y + .05); })()"""
        for query, width in (('', 1280), ('', 390), ('?simple=1&lang=de', 1280), ('?simple=1&lang=de', 390)):
            self.chrome.open(self.url + query, width, 900, calm=True)
            for prefix, names in (('t-', PROBLEMS), ('r-', RECORD)):
                for name in names:
                    with self.subTest(query=query, width=width, button=prefix + name):
                        self.chrome.js("document.documentElement.style.scrollBehavior = 'auto'")
                        self.show('#' + prefix + name)
                        self.chrome.js("window.drawn = 0; requestAnimationFrame(() => requestAnimationFrame(() => { drawn = 1; }))")
                        self.assertTrue(self.chrome.until('drawn === 1', 2))   # a pointer only meets what has been drawn
                        self.assertGreater(self.chrome.js(contrast % (prefix + name)), 4.5, 'before')
                        x, y = self.chrome.js("(() => { const r = document.getElementById('%s').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; })()" % (prefix + name))
                        for kind in ('mouseMoved', 'mousePressed', 'mouseReleased'):
                            self.chrome.call('Input.dispatchMouseEvent', type=kind, x=x, y=y, button='none' if kind == 'mouseMoved' else 'left', clickCount=0 if kind == 'mouseMoved' else 1)
                        self.assertTrue(self.chrome.until("document.getElementById('%s').matches('[aria-selected=true]:hover')" % (prefix + name), 2), 'the press did not arrive')
                        self.assertTrue(self.chrome.until(contrast % (prefix + name) + ' > 4.5', 1), 'its text cannot be read once chosen')
                        self.assertLess(abs(self.chrome.js("(() => { const r = document.getElementById('%s').getBoundingClientRect(); return r.y + r.height / 2; })()" % (prefix + name)) - y), 1, 'it jumps away from the finger')
                        self.assertGreater(self.chrome.js("parseFloat(getComputedStyle(document.querySelector('#%s').parentNode.querySelector('[aria-selected=false]')).borderTopWidth)" % (prefix + name)), 0, 'no outline')

    def test_nothing_in_the_drums_jumps_away_from_the_finger(self):
        """Whatever is tapped stays under the finger and the page does not scroll, wherever on the screen it is."""
        where = "(() => { const r = document.querySelector(%r).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, scrollY]; })()"
        taps = ['#grid button:nth-of-type(9)', '#sound :nth-child(4)', '#sound :nth-child(2)', '#plus', '#grid button:nth-of-type(12)', '#sound :nth-child(3)', '#sound :nth-child(1)', '#style :nth-child(2)', '#speed :nth-child(3)', '#undo', '#mode :nth-child(2)', '#bars :nth-child(3)', '#sound :nth-child(4)', '#mode :nth-child(1)']
        for query, width in (('', 390), ('?lang=de', 360), ('?simple=1', 390), ('?simple=1&lang=de', 390), ('?simple=1&lang=de', 1280)):
            self.chrome.open(self.url + query, width, 760, calm=True)
            self.chrome.js("document.documentElement.style.scrollBehavior = 'auto'")
            for i, tap in enumerate(taps):
                with self.subTest(query=query, width=width, tap=tap, step=i):
                    self.chrome.js("document.querySelector(%r).scrollIntoView({block: %r})" % (tap, ('center', 'start', 'end')[i % 3]))
                    self.chrome.js("window.drawn = 0; requestAnimationFrame(() => requestAnimationFrame(() => { drawn = 1; }))")
                    self.assertTrue(self.chrome.until('drawn === 1', 2))
                    before = self.chrome.js(where % tap)
                    self.click(tap)
                    time.sleep(.12)
                    after = self.chrome.js(where % tap)
                    if tap == '#plus':   # the new layer appears above this button; the page itself must stay
                        before, after = before[2:], after[2:]
                    if tap == '#mode :nth-child(1)' and self.chrome.js('scrollY + innerHeight >= document.documentElement.scrollHeight - 1'):
                        continue   # closing the panel at the very end makes the page shorter for good
                    self.assertLess(max(abs(p - q) for p, q in zip(before, after)), 1.5, (before, after))

    def test_tabs_work_with_the_keyboard(self):
        self.chrome.open(self.url)
        for prefix, names in (('t-', PROBLEMS), ('r-', RECORD)):
            self.chrome.js("document.getElementById(%r).focus()" % (prefix + names[0]))
            for key, want in (('ArrowRight', names[1]), ('End', names[-1]), ('ArrowRight', names[0]), ('ArrowLeft', names[-1]), ('Home', names[0])):
                self.chrome.js("document.activeElement.dispatchEvent(new KeyboardEvent('keydown', {key: %r, bubbles: true, cancelable: true}))" % key)
                self.assertEqual(self.chrome.js("[document.activeElement.id, document.activeElement.getAttribute('aria-selected')]"), [prefix + want, 'true'])

    def test_links_open_the_right_tab(self):
        self.chrome.open(self.url)
        self.click('#t-graph')
        self.click('#p-graph [data-open=patents]')
        self.assertFalse(self.chrome.js("document.getElementById('q-patents').hidden"))
        self.click('#r-background')
        for place in ('vyoma', 'mind'):
            self.click('#q-background a[href="#%s"]' % place)
            self.assertTrue(self.chrome.js("document.getElementById('%s').open" % place))

    # ---- languages

    def test_language_switch(self):
        self.chrome.open(self.url)
        english = self.chrome.js(TEXTS)
        word = "document.querySelector('#lang span').textContent"
        self.assertEqual(self.chrome.js(word), 'Language')
        self.click('#lang')
        self.assertEqual(self.chrome.js(word), 'Sprache')
        self.assertEqual(self.chrome.js("[document.documentElement.lang, location.search]"), ['de', '?lang=de'])
        self.assertNotEqual(self.chrome.js(TEXTS), english)
        self.chrome.open(self.url)
        self.assertEqual(self.chrome.js("document.documentElement.lang"), 'de', 'the choice is not remembered')
        self.click('#lang')
        self.assertEqual(self.chrome.js("[document.documentElement.lang, location.search]"), ['en', ''])
        self.assertEqual(self.chrome.js(TEXTS), english)

    def test_everything_has_a_german_version(self):
        """Fails when an English text was changed and its line in lang.js was not."""
        self.chrome.open(self.url)
        texts = self.chrome.js(TEXTS)
        titles = self.chrome.js("[...document.querySelectorAll('#q-publications li > div > a, #q-publications x-line > a, #q-patents li > div, #q-speaking li > div, #start a')].map(e => (e.matches('a') ? e : e.querySelector('a') || e.querySelector('x-line') || e).firstChild.data.trim())")
        german = set(self.chrome.js("Object.keys(GERMAN)"))
        same = {'Ashish Rao Mangalore', 'Yantraalaya', 'MLIR', 'LinkedIn', 'Google Scholar', 'GitHub', 'US 12,731,017 B2', 'Indian Institute of Science, Bengaluru', 'Robert Bosch, Bengaluru',
                'R.V. College of Engineering, Bengaluru', 'IEEE Robotics & Automation Magazine', 'IEEE Signal Processing Letters.', 'Journal of Computational and Theoretical Nanoscience'}
        authors = set(self.chrome.js("[...document.querySelectorAll('#q-publications li > div > p:first-of-type')].flatMap(p => [...p.childNodes].map(n => n.textContent.replace(/\\s+/g, ' ').trim()))"))
        missing = [t for t in texts if t not in german and t not in titles and t not in same and t not in authors and re.search('[A-Za-z]', t)]
        self.assertEqual(missing, [])

    def test_no_german_line_is_left_over(self):
        self.chrome.open(self.url)
        used = set(self.chrome.js(TEXTS)) | set(self.chrome.js("[...document.querySelectorAll('[aria-label],[alt]')].flatMap(e => [e.getAttribute('aria-label'), e.getAttribute('alt')])"))
        script = ''
        for name in ('chip.js', 'main.js'):
            with open(__file__.replace('tests/test_page.py', name), encoding='utf-8') as f:
                script += f.read()
        self.assertEqual([k for k in self.chrome.js("[...Object.keys(GERMAN), ...Object.keys(SIMPLE)]") if k not in used and "'%s'" % k not in script], [])

    def test_simple_version(self):
        self.chrome.open(self.url)
        technical, lede = self.chrome.js(TEXTS), "document.querySelector('.lede').textContent"
        self.click('#simple')
        self.assertTrue(self.chrome.js("!!document.querySelector('.wave')"), 'the animation does not start')
        self.assertTrue(self.chrome.until(lede + ".startsWith('I work on a little brain')"))
        self.assertTrue(self.chrome.until("!document.querySelector('.wave')"), 'the animation does not end')
        self.assertEqual(self.chrome.js("getComputedStyle(document.querySelector('.plain')).display"), 'block')
        self.click('#lang')
        self.assertTrue(self.chrome.js(lede).startswith('Ich arbeite an einem kleinen'))
        self.assertEqual(self.chrome.js("[...new URLSearchParams(location.search)].map(p => p.join('=')).sort()"), ['lang=de', 'simple=1'])
        self.chrome.open(self.url)
        self.assertTrue(self.chrome.js(lede).startswith('Ich arbeite an einem kleinen'), 'the choice is not remembered')
        self.click('#lang')
        self.click('#simple')
        self.assertTrue(self.chrome.until("location.search === '' && !document.querySelector('.wave')"))
        self.assertEqual(self.chrome.js(TEXTS), technical)

    def test_simple_version_without_animation(self):
        self.chrome.open(self.url, calm=True)
        self.click('#simple')
        self.assertEqual(self.chrome.js("[document.documentElement.classList.contains('easy'), !!document.querySelector('.wave')]"), [True, False])

    def test_simple_version_tells_the_whole_story_first(self):
        shown = "[...document.querySelectorAll('.gist > div')].filter(d => d.getClientRects().length).map(d => d.querySelector('h3').textContent.trim())"
        for query, parts in (('', []), ('?lang=de', []), ('?simple=1', ['What is hard', 'The idea', 'My part', 'What it is good for', 'Do these robots have a will of their own?', 'Why these five puzzles']), ('?simple=1&lang=de', ['Was schwierig ist', 'Die Idee', 'Mein Beitrag', 'Wozu das gut ist', 'Haben diese Roboter einen eigenen Willen?', 'Warum gerade diese fünf Rätsel'])):
            self.chrome.open(self.url + query, 390, 900)
            self.assertEqual(self.chrome.js(shown), parts, query)
            for tab in ('control', 'motion', 'graph', 'opt', 'comp'):   # each problem says why it is hard and why it matters
                self.click('#t-' + tab)
                self.assertEqual(self.chrome.js("[...document.querySelectorAll('#p-%s .why')].filter(p => p.getClientRects().length).length" % tab), 2 if parts else 0, query + tab)

    def test_simple_version_has_no_technical_words(self):
        """Titles of papers, patents, talks and the thesis are official names and stay."""
        for lang, words in (('en', r"chips?|drones?|quadrotors?|fixed-wing|compilers?|exoskeletons?|algorithms?|neuromorphic|prototyp\w*|circuits?|EEG|avionics|pixels?|autonomous|AI|simulat\w*"),
                            ('de', r"Chips?|Drohnen?|Quadrokopter\w*|Starrfl\w*|Compilern?|Exoskelett\w*|Algorithm\w*|neuromorph\w*|Prototyp\w*|Schaltkreis\w*|EEG|Avionik|Pixel|autonom\w*|KI|Simulation\w*")):
            self.chrome.open(self.url + '?simple=1&lang=' + lang)
            shown = self.chrome.js("""[...document.querySelectorAll('header, .intro, .research, #mind, #vyoma, #yantraalaya, #contact, .game, #q-background')].flatMap(e => { const out = [], w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
                while (w.nextNode()) { const n = w.currentNode, p = n.parentElement; if (!p.closest('script,style,a[href^="https://doi"]')) out.push(n.data.replace(/\\u00ad/g, '').replace(/\\s+/g, ' ').trim()); } return out; }).filter(Boolean)""")
            self.assertGreater(len(shown), 80)
            hard = [x for x in shown if re.search(r'\b(%s)\b' % words, x) and 'Neuromorphic Systems' not in x]
            self.assertEqual(hard, [], lang)

    def test_simple_version_is_complete_in_both_languages(self):
        self.chrome.open(self.url)
        self.assertEqual(self.chrome.js("Object.entries(SIMPLE).filter(([, v]) => v.length !== 2 || !v[0].trim() || !v[1].trim()).map(([k]) => k)"), [])

    # ---- the contact form

    def fill(self, name='Ada', email='ada@example.com', message='Hello', patient=True):
        for field, value in (('name', name), ('mail', email), ('text', message)):
            self.chrome.js("document.getElementById('f-%s').value = %r" % (field, value))
        self.chrome.js("document.getElementById('f-text').dispatchEvent(new Event('input', {bubbles: true}))")
        if patient:   # as if ten seconds went by while writing
            self.chrome.js("(() => { const now = Date.now; Date.now = () => now() + 10000; })()")

    def said(self, text):
        self.assertTrue(self.chrome.until("document.getElementById('said').textContent.includes(%r)" % text), self.chrome.js("document.getElementById('said').textContent"))

    def test_form_asks_for_what_is_missing(self):
        self.chrome.open(self.url)
        self.click('#form [type=submit]')
        self.said('fill in all three')
        self.fill(email='ada@')
        self.click('#form [type=submit]')
        self.said('looks incomplete')

    def test_invitation_starts_a_message(self):
        self.chrome.open(self.url)
        self.click('.build')
        self.assertTrue(self.chrome.js("document.getElementById('f-text').value").startswith('Hi Ashish'))
        self.assertTrue(self.chrome.until("(() => { const r = document.getElementById('form').getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; })()"), 'the form is not in view')
        self.chrome.js("document.getElementById('f-text').value = 'My own words'")
        self.click('.build')
        self.assertEqual(self.chrome.js("document.getElementById('f-text').value"), 'My own words')

    def test_form_is_honest_when_not_connected(self):
        self.chrome.open(self.url)
        self.chrome.js("document.getElementById('form').dataset.key = ''")
        self.fill()
        self.click('#form [type=submit]')
        self.said('nothing was sent')

    def test_form_sends_the_message(self):
        self.chrome.open(self.url)
        Handler.received.clear()
        self.chrome.js("Object.assign(document.getElementById('form').dataset, {endpoint: '/form-ok', key: 'test'})")
        self.fill()
        self.click('#form [type=submit]')
        self.said('get back to you')
        self.assertEqual(Handler.received, [{'access_key': 'test', 'subject': 'New message from your website', 'name': 'Ada', 'email': 'ada@example.com', 'message': 'Hello'}])
        self.assertEqual(self.chrome.js("document.getElementById('f-text').value"), '')

    def test_form_ignores_robots(self):
        self.chrome.open(self.url)
        Handler.received.clear()
        self.chrome.js("Object.assign(document.getElementById('form').dataset, {endpoint: '/form-ok', key: 'test'}); document.getElementById('f-site').value = 'spam'")
        self.fill()
        self.click('#form [type=submit]')
        self.said('Thank you')
        self.assertEqual(Handler.received, [])

    def test_form_notices_when_the_service_refuses(self):
        self.chrome.open(self.url)
        self.chrome.js("Object.assign(document.getElementById('form').dataset, {endpoint: '/form-refused', key: 'test'})")
        self.fill()
        self.click('#form [type=submit]')
        self.said('try again')
        self.assertEqual(self.chrome.js("document.getElementById('f-text').value"), 'Hello')

    def test_form_stops_floods(self):
        self.chrome.open(self.url)
        self.chrome.js("localStorage.removeItem('sent'); Object.assign(document.getElementById('form').dataset, {endpoint: '/form-ok', key: 'test'})")
        Handler.received.clear()
        self.fill(patient=False)
        self.click('#form [type=submit]')
        self.said('That was quick')
        self.fill(message='http://a.example https://b.example www.c.example')
        self.click('#form [type=submit]')
        self.said('two links at most')
        self.assertEqual(Handler.received, [])
        for n in range(1, 4):
            self.fill(message='Hello %d' % n)
            self.click('#form [type=submit]')
            self.assertTrue(self.chrome.until("document.getElementById('f-text').value === ''"))
            self.said('get back to you')
        self.fill(message='Hello again')
        self.click('#form [type=submit]')
        self.said('three messages within an hour')
        self.assertEqual(len(Handler.received), 3)
        self.assertEqual(self.chrome.js("document.getElementById('f-text').value"), 'Hello again')
        self.chrome.js("(() => { const now = Date.now; Date.now = () => now() + 3600000; })()")
        self.click('#form [type=submit]')
        self.said('get back to you')
        self.assertEqual(len(Handler.received), 4)
        self.chrome.js("localStorage.removeItem('sent')")

    def test_form_keeps_the_message_when_sending_fails(self):
        self.chrome.open(self.url)
        self.chrome.js("Object.assign(document.getElementById('form').dataset, {endpoint: '/form-broken', key: 'test'})")
        self.fill()
        self.click('#form [type=submit]')
        self.said('try again')
        self.assertEqual(self.chrome.js("document.getElementById('f-text').value"), 'Hello')
        self.chrome.js('1')
        self.chrome.events[:] = [e for e in self.chrome.events if e.get('method') != 'Log.entryAdded']   # the failed request is intended


if __name__ == '__main__':
    unittest.main()
