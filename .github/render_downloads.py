"""Render release facts into the six static pages, keeping downloads usable without JS."""
from html import escape
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
repo = 'https://github.com/totalmarketing2025-alt/Stellar-ECC-FINAL/releases'
release = json.loads((ROOT / 'android-release.json').read_text())
copy = json.loads((ROOT / '.github/install-copy.json').read_text())
version = release['version']
size = release['bytes']
digest = release['sha256']
cert = release['certificateSha256']
if not (re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+\+[1-9][0-9]*', version)
        and all(re.fullmatch('[a-f0-9]{64}', value) for value in [digest, cert])
        and release['package'] == 'ecc.stellar.app' and release['minSdk'] == 26
        and isinstance(size, int) and size > 0):
    raise ValueError('Invalid release metadata')
tag = 'v' + version.replace('+', '%2B')
url = f'{repo}/download/{tag}/app-release.apk'
mb = f'{size / 1000000:.1f}'.removesuffix('.0')
icon = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/></svg>'


def replace(text, pattern, content):
    result, count = re.subn(pattern, lambda _: content, text, flags=re.S)
    if count != 1:
        raise ValueError(f'Expected exactly one {pattern}, found {count}')
    return result


def uses_v2(value):
    return tuple(map(int, value.split('+')[0].split('.'))) >= (0, 2, 0)


def card(t):
    notice = (f'<p id="call-upgrade"><strong>{t["callUpgrade"]}</strong></p>'
              if uses_v2(version) else '')
    description = ' aria-describedby="call-upgrade"' if notice else ''

    questions = '\n'.join(
        f'<details><summary>{t[key]}</summary><p>{t[key+"Body"]}</p></details>'
        for key in ['install', 'incomplete', 'blocked', 'update'])
    messages = ' '.join(f'data-{key}="{t[key]}"' for key in ['checking', 'match', 'mismatch', 'failed'])
    return f'''<section id="android" aria-labelledby="apk-heading" data-size="{size}">
  <div class="apk-main">
    <div class="apk-heading"><img src="/stellar-logo.png" alt="" width="48" height="48">
      <div><h2 id="apk-heading">{t['title']}</h2>
        <div class="apk-meta"><b>{version}</b><span>{mb} MB</span><span>Android 8.0+</span></div>
      </div>
    </div>
    <p>{t['intro']}</p>{notice}
    <div class="apk-buttons">
      <a class="apk-download"{description} href="{url}">{icon}{t['download']}</a>
      <a class="apk-notes" href="{repo}/tag/{tag}">{t['release']}</a>
    </div>
    <div class="apk-check" hidden>
      <input type="file" id="apk-file" hidden accept=".apk,application/vnd.android.package-archive">
      <button type="button" id="choose-apk" aria-describedby="apk-local">{t['verify']}</button>
      <p id="apk-local">{t['local']}</p>
      <output id="apk-result" for="apk-file" role="status" aria-live="polite" {messages}></output>
    </div>
  </div>
  <div class="apk-guide" id="install">
    <h3>{t['guide']}</h3>
    {questions}
<details><summary>{t['samsung']}</summary><p>{t['samsungBody']} <a href="https://www.samsung.com/us/support/answer/ANS10003636/">Samsung</a></p></details>
    <details id="apk-details"><summary>{t['details']}</summary>
      <div class="apk-record">ecc.stellar.app · {size} B<br>arm64-v8a · armeabi-v7a · x86_64</div>
      <a href="{url}.sha256">{t['file']}</a>
      <code id="apk-hash" dir="ltr">{digest}</code>
      <p>{t['cert']}</p>
      <code dir="ltr">{cert}</code>
    </details>
  </div>
</section>'''


for lang in ['en', 'mk', 'sq', 'ru', 'fr', 'it']:
    folder = ROOT if lang == 'en' else ROOT / lang
    prefix = '/' if lang == 'en' else f'/{lang}/'
    t = {k: escape(v) for k, v in copy[lang].items()}
    # The desktop download is versioned independently. Do not relabel it
    # or change its URL, checksum or signing status during Android sync.
    desktop, = re.findall(r'<h2>Windows x64 · (\d+\.\d+\.\d+\+\d+)</h2>',
                          (folder / 'download.html').read_text())
    platforms = 'Android, Windows' if version == desktop else 'Android'
    for name in ['index', 'download']:
        path = folder / (name + '.html')
        text = path.read_text()
        text = replace(text, r'"softwareVersion":"[^"]+"', f'"softwareVersion":"{version}"')
        text = replace(text, r'"operatingSystem":"Android(?:, Windows)?"',
                       f'"operatingSystem":"{platforms}"')
        if name == 'download':
            text = replace(text, r'<section id="android".*?</section>', card(t))
            text = re.sub(r' <strong id="legacy-calls">[^<]*</strong>', '', text)
            if uses_v2(version) and not uses_v2(desktop):
                pattern = r'<p id="windows-test-note">.*?</p>'
                note = re.search(pattern, text, re.S)[0]
                text = replace(text, pattern, note[:-4] +
                               f' <strong id="legacy-calls">{t["legacyCalls"]}</strong></p>')
        else:
            text = replace(text, r'<div class="version line">.*?</div>',
                           re.sub(r'\d+\.\d+\.\d+\+\d+', version, re.search(
                               r'<div class="version line">.*?</div>', text, re.S)[0]))
        # Only the localized download center may offer installers.
        apks = re.findall(r'<a\b[^>]*\bhref="([^"]+\.apk)"', text, re.I)
        windows = re.findall(r'<a\b[^>]*\bhref="([^"]+\.exe)"', text, re.I)
        if name == 'download':
            if apks != [url] or len(windows) != 1 or 'id="windows-test-note"' not in text:
                raise ValueError(f'Unexpected download links in {path}')
        else:
            nav = re.findall(r'<a\b[^>]*href="([^"]*download[^"]*)"', text, re.I)
            if (apks or windows or 'id="download"' in text or 'class="builds"' in text
                    or not nav or set(nav) != {prefix + 'download'}):
                raise ValueError(f'Home page must link only to {prefix}download in {path}')
        path.write_text(text)

redirects = ROOT / '_redirects'
existing = redirects.read_text().splitlines() if redirects.exists() else []
kept = [line for line in existing if not line.startswith('/android/stellar.apk ')]
redirects.write_text('\n'.join([f'/android/stellar.apk {url} 302', *kept]) + '\n')
