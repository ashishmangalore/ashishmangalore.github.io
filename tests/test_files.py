"""Checks on the files themselves: links, accessibility basics, and nothing private. Needs no browser."""
import json, os, re, subprocess, unittest
from html.parser import HTMLParser
from urllib.parse import urlsplit

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(name):
    with open(os.path.join(ROOT, name), encoding='utf-8') as f:
        return f.read()


class Page(HTMLParser):
    def __init__(self, text):
        super().__init__()
        self.tags = []
        self.feed(text)

    def handle_starttag(self, tag, attrs):
        self.tags.append((tag, dict(attrs)))

    def all(self, *names):
        return [a for t, a in self.tags if t in names]


class Files(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.html = read('index.html')
        cls.page = Page(cls.html)
        cls.ids = [a['id'] for _, a in cls.page.tags if a.get('id')]
        cls.tracked = subprocess.run(['git', 'ls-files', '--cached', '--others', '--exclude-standard'], cwd=ROOT, check=True, capture_output=True, text=True).stdout.split('\n')[:-1]
        cls.tracked = [f for f in cls.tracked if os.path.exists(os.path.join(ROOT, f))]

    def test_every_file_the_page_uses_exists(self):
        used = [a[k] for a in self.page.all('img', 'script', 'link') for k in ('src', 'href') if a.get(k)]
        used += [part.split()[0] for a in self.page.all('img') for part in a.get('srcset', '').split(',') if part.strip()]
        used += re.findall(r'url\(["\']?([^"\')]+)', read('style.css'))
        used += [u for f in ('main.js', 'chip.js', 'robots.js') for u in re.findall(r"'(assets/[^']+)'", read(f))]
        home = next(a['href'] for a in self.page.all('link') if a.get('rel') == 'canonical')
        used.remove(home)
        for url in used:
            if url.startswith('data:'):
                continue
            with self.subTest(url):
                self.assertFalse(urlsplit(url).netloc, 'files must come from this site')
                self.assertIn(urlsplit(url).path, self.tracked)

    def test_ids_are_unique(self):
        self.assertEqual(sorted(self.ids), sorted(set(self.ids)))

    def test_every_drum_kit_is_a_recording_with_its_source(self):
        credits, code = read('assets/drums-credits.txt'), read('chip.js')
        self.assertNotIn('createOscillator', code, 'no drum may be imitated')
        for kit in ('studio', 'club', 'jazz', 'metal'):
            with open(os.path.join(ROOT, 'assets/drums-%s.flac' % kit), 'rb') as f:
                head = f.read(26)
            self.assertEqual(head[:4], b'fLaC')
            rate, samples = int.from_bytes(head[18:21], 'big') >> 4, int.from_bytes(head[21:26], 'big') & (1 << 36) - 1
            self.assertEqual((rate, samples), (44100, 249162), 'the strokes must lie where chip.js cuts them')
            self.assertRegex(credits, r'(?s)%s: .*?Files: .*?Licence: ' % kit.capitalize())

    def test_links_within_the_page_lead_somewhere(self):
        for a in self.page.all('a'):
            with self.subTest(a.get('href')):
                self.assertTrue(a.get('href'))
                if a['href'].startswith('#'):
                    self.assertIn(a['href'][1:], self.ids)
                elif a['href'].startswith('assets/'):
                    self.assertIn(a['href'], self.tracked)
                else:
                    self.assertTrue(a['href'].startswith('https://'))

    def test_references_between_elements(self):
        for _, a in self.page.tags:
            for k in ('aria-controls', 'aria-labelledby', 'for'):
                if a.get(k):
                    self.assertIn(a[k], self.ids, k)

    def test_images_have_descriptions_and_sizes(self):
        for a in self.page.all('img'):
            with self.subTest(a['src']):
                self.assertTrue(a.get('alt'))
                self.assertTrue(('width' in a and 'height' in a) or '--h' in a.get('style', ''), 'needs a size, or the page jumps while loading')

    def test_headings_and_title(self):
        levels = [int(t[1]) for t, _ in self.page.tags if re.fullmatch('h[1-6]', t)]
        self.assertEqual(levels.count(1), 1)
        self.assertEqual(levels[0], 1)
        for before, after in zip(levels, levels[1:]):
            self.assertLessEqual(after - before, 1, 'a heading level is skipped')
        self.assertRegex(self.html, r'<title>[^<]+</title>')
        self.assertTrue(next(a for a in self.page.all('meta') if a.get('name') == 'description')['content'])

    def test_search_engine_data_is_valid(self):
        data = json.loads(re.search(r'ld\+json">(.*?)</script>', self.html, re.S).group(1))
        data = data['mainEntity']
        self.assertEqual(data['@type'], 'Person')

    def test_scroll_watchers_use_the_latest_report(self):
        for f in ('main.js', 'chip.js', 'robots.js'):
            self.assertNotRegex(read(f), r'IntersectionObserver\(\(\[', 'the first report can be outdated, which leaves a drawing asleep on screen')

    def test_robots_are_painted_directly(self):
        self.assertNotRegex(read('robots.js'), r'putImageData|drawImage', 'through a shared image, phones show robots cut in half')

    def test_search_engines_find_the_page(self):
        home = next(a['href'] for a in self.page.all('link') if a.get('rel') == 'canonical')
        self.assertNotIn('noindex', self.html)
        self.assertIn('google-site-verification', self.html, 'without it Search Console loses access')
        self.assertNotIn('Disallow', read('robots.txt'))
        self.assertIn('Sitemap: %ssitemap.xml' % home, read('robots.txt'))
        self.assertEqual(re.findall('<loc>(.*?)</loc>', read('sitemap.xml')), [home])
        about = json.loads(re.search(r'ld\+json">(.*?)</script>', self.html, re.S).group(1))
        self.assertEqual((about['@type'], about['url'], about['mainEntity']['url'], about['mainEntity']['name']), ('ProfilePage', home, home, 'Ashish Rao Mangalore'))
        self.assertIn(about['mainEntity']['image'][len(home):], self.tracked)

    def test_link_preview(self):
        page = self.html
        tag = lambda name: re.search(r'<meta (?:property|name)="%s" content="([^"]+)"' % name, page).group(1)
        image, home = tag('og:image'), tag('og:url')
        self.assertTrue(image.startswith(home) and home.startswith('https://'), 'previews need full addresses')
        path = os.path.join(ROOT, image[len(home):].split('?')[0])
        self.assertLess(os.path.getsize(path), 300_000, 'some apps skip larger pictures')
        with open(path, 'rb') as f:
            data = f.read()
        size = re.search(rb'\xff[\xc0\xc2]..\x08(..)(..)', data, re.S)
        self.assertEqual([int.from_bytes(size.group(n), 'big') for n in (2, 1)], [int(tag('og:image:width')), int(tag('og:image:height'))])
        self.assertEqual(tag('twitter:card'), 'summary_large_image')

    def test_version_tags_match(self):
        """A mix of versions could pair new code with an old copy from a visitor's cache."""
        tags = re.findall(r'(?:src|href)="([\w-]+\.(?:js|css))(?:\?v=(\d+))?"', self.html)
        self.assertGreater(len(tags), 5)
        self.assertEqual(len({v for _, v in tags}), 1, tags)
        self.assertTrue(tags[0][1])

    def test_nothing_private_is_published(self):
        for f in self.tracked:
            with self.subTest(f):
                self.assertNotRegex(f.lower(), r'\.(pdf|docx?|pptx?|env|pem|key)$|^scout/|^assets/portrait\.png$')

    def test_no_contact_details_in_the_open(self):
        """Visitors write through the form. No email address or phone number belongs in the site."""
        for f in self.tracked:
            if f.endswith(('.html', '.css', '.js')) and f != 'robots-data.js':
                with self.subTest(f):
                    text = read(f)
                    self.assertNotRegex(text, r'[\w.+-]+@[\w-]+\.[a-z]{2,}|mailto:|tel:')
                    self.assertNotRegex(text, r'\+\d{2}[ \d()/-]{8,}')

    def test_photos_carry_no_hidden_data(self):
        """Phones store the place and time of a photo inside the file."""
        for f in self.tracked:
            if f.endswith(('.webp', '.jpg', '.jpeg', '.png')):
                with self.subTest(f), open(os.path.join(ROOT, f), 'rb') as image:
                    data = image.read()
                    for mark in (b'EXIF', b'Exif\0', b'eXIf', b'XMP ', b'http://ns.adobe.com/xap'):
                        self.assertNotIn(mark, data[:65536] + data[-65536:])

    def test_page_stays_light(self):
        total = sum(os.path.getsize(os.path.join(ROOT, f)) for f in self.tracked if not f.startswith(('tests/', '.github/', 'assets/drums-')))
        self.assertLess(total, 2_000_000)
        for f in self.tracked:   # fetched one kit at a time, and only near the drums
            if f.endswith('.flac'):
                self.assertLess(os.path.getsize(os.path.join(ROOT, f)), 250_000, f)


if __name__ == '__main__':
    unittest.main()
