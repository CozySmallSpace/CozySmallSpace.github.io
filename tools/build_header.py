#!/usr/bin/env python3
"""Build the site header (logo, main links, "Shop by room" mega menu, mobile drawer)
on every page from one list: /nav.json.

Run from the repo root:  python3 tools/build_header.py
The "Build header" GitHub Action runs it on every push to main that touches .html/nav.json.

- An item is shown only when its English page (/<slug>.html) exists.
- On translated pages (/de/, /fr/ ...) an item links to the translated page when one exists
  (found through that page's <link rel="alternate" hreflang="en" ...>), otherwise to the
  English page with a small EN mark.
- Labels come from nav.json items.<slug>.<lang>, falling back to English.
"""
import glob, html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sister_card
import gift_hub

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
NAV = json.load(open('nav.json', encoding='utf-8'))
LANGS = NAV['languages']
UI = NAV['ui']
gift_hub.build_hubs(NAV)
SKIP = {'admin.html', 'google82cf9b3036b46b17.html'}
CSS_VER = '34'
JS_TAG = '<script src="/header.js?v=1" defer></script>'

ICONS = {
 'sofa': '<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2z"/><path d="M5 18v2M19 18v2"/>',
 'bed': '<path d="M3 19V6"/><path d="M3 14h18v5"/><path d="M21 14v-1a3 3 0 0 0-3-3h-7v4"/><circle cx="7" cy="11" r="1.8"/>',
 'kitchen': '<path d="M7 3v7a2 2 0 0 1-2 2v9"/><path d="M5 3v5M9 3v5"/><path d="M5 10h4"/><path d="M17 21V3c-2 0-3.5 3-3.5 7H17"/>',
 'bath': '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path d="M6 12V5.5a2 2 0 0 1 3.7-1"/><path d="M7 19l-1 2M17 19l1 2"/>',
 'air': '<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h15a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
 'desk': '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
 'door': '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M3 21h18"/><circle cx="14.5" cy="12" r="1"/>',
 'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
 'plant': '<path d="M12 21v-9"/><path d="M12 12C12 7.5 8.5 5 4 5c0 4.5 3 7 8 7z"/><path d="M12 14.5c0-4 3-6.5 8-6.5 0 4-3 6.5-8 6.5z"/><path d="M8 21h8"/>',
 'paw': '<circle cx="5" cy="10" r="1.8"/><circle cx="9" cy="5.5" r="1.8"/><circle cx="15" cy="5.5" r="1.8"/><circle cx="19" cy="10" r="1.8"/><path d="M12 11c-3 0-6 4-6 7a2 2 0 0 0 2 2c1.5 0 2.5-.8 4-.8s2.5.8 4 .8a2 2 0 0 0 2-2c0-3-3-7-6-7z"/>',
 'gift': '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8S10.5 3.5 8 4.3 8.5 8 12 8zM12 8s1.5-4.5 4-3.7S15.5 8 12 8z"/>',
 'search': '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
 'heart': '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
 'menu': '<path d="M4 7h16M4 12h16M4 17h16"/>',
 'close': '<path d="M6 6l12 12M18 6 6 18"/>',
 'house': '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/>',
 'chev': '<path d="m6 9 6 6 6-6"/>',
}

def svg(name, cls='hdr-svg'):
    return (f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONS[name]}</svg>')

def esc(s):
    return html.escape(s, quote=True)

def t(key, lang):
    d = UI[key]
    return d.get(lang) or d['en']

# translated page map: lang -> en slug -> path
TR = {}
for L in LANGS[1:]:
    for f in glob.glob(f'{L}/*.html'):
        s = open(f, encoding='utf-8').read()
        m = re.search(r'hreflang="en" href="https://cozysmallspace\.org/([^"]*?)(?:\.html)?"', s)
        if m and m.group(1) and not m.group(1).endswith('/'):
            TR.setdefault(L, {})[m.group(1)] = '/' + f
GIFT_PAGES = gift_hub.all_gift_paths(NAV, TR)
EN_EXISTS = {f[:-5] for f in os.listdir('.') if f.endswith('.html')}

def link(slug, lang):
    """(href, is_english_fallback)"""
    if lang != 'en' and slug in TR.get(lang, {}):
        return TR[lang][slug], False
    return f'/{slug}.html', lang != 'en'

def label(slug, lang):
    it = NAV['items'].get(slug, {})
    return it.get(lang) or it.get('en') or slug

def en_mark(fallback):
    return ' <span class="en-mark" title="English">EN</span>' if fallback else ''

def build(lang, lang_switch, current):
    home = '/' if lang == 'en' else f'/{lang}/'
    gift_href, gift_fb = link(gift_hub.HUB[sister_card.site()]['en'], lang)
    gift_cur = ' aria-current="page"' if current in GIFT_PAGES else ''
    groups_html = []
    for g in NAV['groups']:
        lis = []
        for slug in g['items']:
            if slug not in EN_EXISTS:
                continue
            href, fb = link(slug, lang)
            cur = ' aria-current="page"' if href == current else ''
            lis.append(f'<li><a href="{esc(href)}"{cur}>{esc(label(slug, lang))}{en_mark(fb)}</a></li>')
        if not lis:
            continue
        gl = g['label'].get(lang) or g['label']['en']
        groups_html.append(
            f'<section class="hdr-group" data-group="{g["id"]}">'
            f'<button type="button" class="hdr-group-head" aria-expanded="false">'
            f'<span class="hdr-ico">{svg(g["icon"])}</span><span class="hdr-group-name">{esc(gl)}</span>'
            f'<span class="hdr-n">{len(lis)}</span>{svg("chev", "hdr-chev")}</button>'
            f'<ul class="hdr-list">{"".join(lis)}</ul></section>')
    planner, _ = link('space-planner', lang)  # translated planner page when one exists
    tips = '/tips-and-guides.html'
    saved = '/favorites.html'
    def cur(h):
        return ' aria-current="page"' if h == current else ''
    return f'''<header class="site-header hdr" data-lang="{lang}">
  <div class="container hdr-bar">
    <a href="{home}" class="logo hdr-logo"><span class="hdr-mark">{svg("house")}</span>CozySmallSpace</a>
    <nav class="hdr-nav" aria-label="Main">
      <button type="button" class="hdr-link hdr-mega-btn" aria-expanded="false" aria-controls="hdr-mega">{esc(t("rooms", lang))}{svg("chev", "hdr-chev")}</button>
      <a class="hdr-link" href="{esc(gift_href)}"{gift_cur}>{esc(t("gifts", lang))}</a>
      <a class="hdr-link" href="{planner}"{cur(planner)}>{esc(t("planner", lang))}</a>
      <a class="hdr-link" href="{tips}"{cur(tips)}>{esc(t("tips", lang))}</a>
    </nav>
    <div class="hdr-actions">
      <button type="button" class="hdr-icon hdr-search-btn" aria-label="{esc(t("search", lang))}">{svg("search")}</button>
      <a class="hdr-icon hdr-saved" href="{saved}" aria-label="{esc(t("saved", lang))}" title="{esc(t("saved", lang))}">{svg("heart")}<span class="hdr-count" hidden></span></a>
      {lang_switch}
      <button type="button" class="hdr-icon hdr-burger" aria-label="{esc(t("menu", lang))}" aria-expanded="false" aria-controls="hdr-mega" data-close="{esc(t("close", lang))}">{svg("menu")}</button>
    </div>
  </div>
  <div class="hdr-mega" id="hdr-mega" hidden>
    <div class="container hdr-mega-inner">
      <div class="hdr-searchrow">{svg("search")}<input type="search" class="hdr-search" placeholder="{esc(t("search", lang))}" aria-label="{esc(t("search", lang))}" autocomplete="off"></div>
      <div class="hdr-groups">{"".join(groups_html)}</div>
      <p class="hdr-none" hidden>{esc(t("none", lang))}</p>
      <aside class="hdr-promo">
        <img src="/cozy-hero-2.jpg" alt="" loading="lazy" decoding="async" width="320" height="200">
        <b>{esc(t("promo_t", lang))}</b>
        <span>{esc(t("promo_d", lang))}</span>
        <a href="{planner}">{esc(t("promo_cta", lang))}</a>
      </aside>
      <div class="hdr-mlinks">
        <a href="{esc(gift_href)}">{svg("gift")}{esc(t("gifts", lang))}</a>
        <a href="{planner}">{svg("desk")}{esc(t("planner", lang))}</a>
        <a href="{tips}">{svg("plant")}{esc(t("tips", lang))}</a>
        <a href="{saved}">{svg("heart")}{esc(t("saved", lang))}</a>
      </div>
    </div>
  </div>
</header>'''

HDR_RE = re.compile(r'<header class="site-header[^"]*"[^>]*>.*?</header>', re.S)
LS_RE = re.compile(r'<details class="lang-switch">.*?</details>', re.S)

def main():
    files = [f for f in glob.glob('*.html') if f not in SKIP]
    for L in LANGS[1:]:
        files += glob.glob(f'{L}/*.html')
    changed = 0
    for f in sorted(files):
        s = open(f, encoding='utf-8').read()
        m = HDR_RE.search(s)
        if not m:
            continue
        lang = f.split('/')[0] if '/' in f else 'en'
        ls = LS_RE.search(m.group(0))
        lang_switch = ls.group(0) if ls else ''
        current = '/' + f
        new = s[:m.start()] + build(lang, lang_switch, current) + s[m.end():]
        new = re.sub(r'(href="/?style\.css)\?v=\d+', rf'\1?v={CSS_VER}', new)
        new = sister_card.apply(new, lang, f)
        new = gift_hub.apply(new, lang, f, NAV, TR)
        if 'src="/header.js' not in new:
            new = new.replace('</body>', JS_TAG + '\n</body>', 1)
        if new != s:
            open(f, 'w', encoding='utf-8').write(new)
            changed += 1
    print(f'header: {changed} files updated, {len(files)} checked')

if __name__ == '__main__':
    main()
