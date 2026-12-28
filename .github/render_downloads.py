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


def card(t):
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
    <p>{t['intro']}</p>
    <div class="apk-buttons">
      <a class="apk-download" href="{url}">{icon}{t['download']}</a>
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
    for name in ['index', 'download']:
        path = folder / (name + '.html')
        text = path.read_text()
        text = replace(text, r'"softwareVersion":"[^"]+"', f'"softwareVersion":"{version}"')
        if name == 'download':
            text = replace(text, r'<section id="android".*?</section>', card(t))
        else:
            text = replace(text, r'<div class="version line">.*?</div>',
                           re.sub(r'\d+\.\d+\.\d+\+\d+', version, re.search(
                               r'<div class="version line">.*?</div>', text, re.S)[0]))
            text = replace(text, r'<section id="download"><div class="wrap"><div class="kicker">.*?</div>',
                           f'<section id="download"><div class="wrap"><div class="kicker">Stellar ECC · Android {version}</div>')
            text = replace(text, r'<div class="builds"><article>.*?</article>',
                           f'''<div class="builds"><article><h3>Android 8.0+ · APK · {mb} MB</h3><p>{t["intro"]}</p>
 <div class="downloadActions"><a href="{url}" class="primary line"><svg class="icon"><use href="#downloadIcon"/></svg>{t["download"]}</a>
 <a class="verify" href="{prefix}download#android">{t["homeHelp"]} ↗</a></div></article>''')
        if text.count(url + '"') != 1 or 'windows-test-note' not in text:
            raise ValueError(f'Unexpected download links in {path}')
        path.write_text(text)

redirects = ROOT / '_redirects'
existing = redirects.read_text().splitlines() if redirects.exists() else []
kept = [line for line in existing if not line.startswith('/android/stellar.apk ')]
redirects.write_text('\n'.join([f'/android/stellar.apk {url} 302', *kept]) + '\n')
