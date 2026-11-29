#!/usr/bin/env python3
"""Focused static-site regression checks, using Python's standard library only."""
import argparse
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import subprocess
from urllib.parse import unquote, urljoin, urlsplit
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://brooks-photonics.com'

class Page(HTMLParser):
    def __init__(self, text):
        super().__init__(); self.links = []; self.ids = set(); self.canonicals = []; self.robots = ''; self.json = []; self.script = None
        self.feed(text)
    def handle_starttag(self, tag, pairs):
        a = dict(pairs)
        if a.get('id'): self.ids.add(a['id'])
        if tag == 'a' and a.get('name'): self.ids.add(a['name'])
        for attr in ['href','src']:
            if a.get(attr): self.links.append(a[attr])
        if tag == 'link' and a.get('rel') == 'canonical': self.canonicals.append(a['href'])
        if tag == 'meta' and a.get('name') == 'robots': self.robots = a.get('content', '')
        if tag == 'script' and a.get('type') == 'application/ld+json': self.script = ''
    def handle_data(self, data):
        if self.script is not None: self.script += data
    def handle_endtag(self, tag):
        if tag == 'script' and self.script is not None:
            self.json.append(json.loads(self.script)); self.script = None

def check(integrity=False):
    errors = []
    def require(condition, message):
        if not condition: errors.append(message)
    pages = {str(p.relative_to(ROOT)): Page(p.read_text()) for p in ROOT.rglob('*.html') if not any(part in p.parts for part in ['docs', 'node_modules', '.git', '_site'])}
    def target(url):
        p = ROOT / unquote(urlsplit(url).path).lstrip('/')
        return p / 'index.html' if p.is_dir() else p
    for name, page in pages.items():
        for link in page.links:
            url = urlsplit(urljoin(SITE + '/' + name, link))
            if url.netloc != 'brooks-photonics.com': continue
            path = target(url.geturl())
            require(path.is_file(), f'{name}: missing internal target {link}')
            if url.fragment and path.suffix == '.html' and path.is_file():
                dest = pages.get(str(path.relative_to(ROOT)))
                require(dest is not None and unquote(url.fragment) in dest.ids, f'{name}: missing fragment {link}')
    posts = json.loads((ROOT/'posts/posts.json').read_text())['posts']
    directory = (ROOT/'posts/index.html').read_text()
    listed = set()
    for post in posts:
        name = post['file']+'index.html'; route = SITE+'/'+post['file']; page = pages[name]; listed.add(name)
        require(page.canonicals == [route], f'{name}: canonical mismatch')
        require(directory.count(f'<h3><a href="/{post["file"]}">') == 1, f'{name}: missing or duplicate static directory entry')
        articles = [item for item in page.json if item.get('@type') in ['TechArticle', 'Article']]
        require(len(articles) == 1, f'{name}: expected one article structured-data block')
        if articles:
            require(articles[0]['datePublished'] == post['date'], f'{name}: inconsistent publication date')
            require((articles[0]['mainEntityOfPage'].get('@id') if isinstance(articles[0]['mainEntityOfPage'], dict) else articles[0]['mainEntityOfPage']) == route, f'{name}: structured-data URL mismatch')
    published = {name for name, p in pages.items() if name.startswith('posts/') and name != 'posts/index.html' and name.endswith('/index.html') and 'noindex' not in p.robots}
    require(published == listed, 'Published article directories differ from posts.json')
    urls = [e.text for e in ET.parse(ROOT/'sitemap.xml').iter('{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
    require(len(set(urls)) == len(urls), 'Duplicate sitemap URL')
    for url in urls:
        path = target(url); require(path.is_file(), f'Sitemap target missing: {url}')
        if path.is_file():
            page = pages.get(str(path.relative_to(ROOT))); require(page and page.canonicals == [url] and 'noindex' not in page.robots, f'Noncanonical or noindex sitemap entry: {url}')
    for name in listed: require(SITE+'/'+name.removesuffix('index.html') in urls, f'Article omitted from sitemap: {name}')
    for name, page in pages.items():
        if not name.startswith('utilities/') and name.endswith('.html') and '/index.html' not in name and '<meta http-equiv="refresh"' in (ROOT/name).read_text():
            require('noindex' in page.robots, f'Legacy redirect must remain noindex: {name}')
            require(len(page.canonicals) == 1 and target(page.canonicals[0]).is_file(), f'Legacy redirect canonical broken: {name}')
            require('window.location.search' in (ROOT/name).read_text() and 'window.location.hash' in (ROOT/name).read_text(), f'Legacy query/hash lost: {name}')
    contact = (ROOT/'contact/index.html').read_text()
    for fragment in ['action="https://formspree.io/f/xykjzoyz"','method="POST"','id="inquiry-form"','id="review-form"','name="_gotcha"','name="_next"','https://brooks-photonics.com/thanks/','within one business day','Do not include export-controlled, classified, or sensitive proprietary information']:
        require(fragment in contact, f'Contact contract lost: {fragment}')
    provenance=json.loads((ROOT/'docs/refinement/evidence/wfc3-provenance.json').read_text())
    residual=provenance['derived_data']['flt_reconstruction_metrics.json']['data']['clean_read_vs_flt']['median_residual_e_s']
    require(residual < 0 and f'{residual:.5f}' == '-0.11108', 'Pinned WFC3 signed residual changed')
    for file in ['case-studies/wfc3-ir-ramp/index.html','services/index.html']:
        copy=(ROOT/file).read_text()
        require('−0.11108' in copy and 'Median fit − FLT residual, e−/s/pixel' in copy, f'WFC3 sign, statistic or units lost: {file}')
    home = (ROOT/'index.html').read_text()
    require('<h1>Find what is limiting your infrared detector.</h1>' in home, 'Existing homepage headline changed')
    require('fetch(' not in directory, 'Article directory should not require a client fetch')
    foundry_sync = (ROOT/'.github/workflows/sync-foundry.yml').read_text()
    require("Path('utilities/index.html')" not in foundry_sync and 'git add -A utilities/lpe-reactor utilities/index.html' not in foundry_sync, 'Foundry sync must not own the editorial resource directory')
    if integrity:
        manifest=json.loads((ROOT/'docs/refinement/evidence/scientific-integrity.json').read_text())
        for name, expected in manifest['files'].items():
            require((ROOT/name).is_file() and hashlib.sha256((ROOT/name).read_bytes()).hexdigest()==expected, f'Protected scientific asset changed: {name}')
        for name, expected in manifest['article_bodies'].items():
            body=re.search(r'<body\b[^>]*>.*</body>',(ROOT/name).read_text(),re.S).group()
            for added, original in manifest.get('body_normalizations', {}).get(name, {}).items(): body=body.replace(added, original)
            revision=manifest.get('verified_body_revisions', {}).get(name)
            if revision:
                require((ROOT/revision['evidence']).is_file(), f'Missing scientific change evidence: {name}')
                expected=revision['sha256']
            require(hashlib.sha256(body.encode()).hexdigest()==expected, f'Article/case body changed without reviewed provenance: {name}')
    if errors: raise SystemExit('\n'.join(errors))
    print(f'PASS: {len(pages)} HTML documents, all internal targets/fragments, {len(posts)} static articles, {len(urls)} canonical sitemap entries, legacy URLs, contact and sync contracts'+(', scientific hashes' if integrity else ''))

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__); parser.add_argument('--integrity',action='store_true');args=parser.parse_args()
    subprocess.run(['python3',str(ROOT/'scripts/site_discovery.py'),'--check'],check=True)
    check(args.integrity)
