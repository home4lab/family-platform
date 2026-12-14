"""Synthetic native HTML/CSS smoke test; does not execute React."""
from itertools import product
from pathlib import Path
from playwright.sync_api import sync_playwright
import os

ROOT = Path(__file__).resolve().parents[1]
PALETTES = {'hub': ('#3f3f46', '#d4d4d8'), 'finance': ('#047857', '#6ee7b7'),
            'activity': ('#1d4ed8', '#93c5fd'), 'education': ('#6d28d9', '#c4b5fd')}
LABELS = {'en': ('Full name', 'Name required', 'Role', 'Member', 'Notes', 'Notifications', 'Save'),
          'id': ('Nama lengkap', 'Nama wajib diisi', 'Peran', 'Anggota', 'Catatan', 'Notifikasi', 'Simpan')}

def fixture(service, theme, lang, scale):
    name, error, role, member, notes, notifications, save = LABELS[lang]
    theme_attr = '' if theme == 'default' else f' data-family-theme="{theme}"'
    css = '\n'.join((ROOT / path).read_text() for path in ('tokens.css', 'primitives.css', 'components.css'))
    css += 'html { background: var(--family-color-surface); color: var(--family-color-text); } html.large { font-size: 200%; } main { max-width: 40rem; margin: auto; padding: 4px; } form { display: grid; gap: 12px; }'
    return f'''<!doctype html><html lang="{lang}" data-family-service="{service}"{theme_attr} class="{'large' if scale == 200 else ''}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'nonce-ui-fixture'; script-src 'none'; base-uri 'none'; form-action 'none'"><title>UI fixture</title><style nonce="ui-fixture">{css}</style></head><body><main class="family-card"><h1>Family UI</h1><form><div class="family-field-layout"><label for="name">{name}</label><input id="name" class="family-field" required aria-invalid="true" aria-describedby="error"><p id="error" class="family-field-error">{error}</p></div><div class="family-field-layout"><label for="role">{role}</label><select id="role" class="family-field"><option>{member}</option></select></div><div class="family-field-layout"><label for="notes">{notes}</label><textarea id="notes" class="family-field"></textarea></div><label for="notifications" class="family-checkbox-label"><input id="notifications" class="family-checkbox" type="checkbox">{notifications}</label><button id="save" class="family-button" type="button">{save}</button><button class="family-button" type="button" disabled>Disabled</button></form></main></body></html>'''


def rgb(hex_color):
    return 'rgb(' + ', '.join(str(int(hex_color[i:i+2], 16)) for i in (1, 3, 5)) + ')'


def main():
    passed = 0
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None, headless=True)
        print('Chromium', browser.version, flush=True)
        page = browser.new_page(reduced_motion='reduce')
        for service, theme, system, width, lang, scale in product(PALETTES, ('light', 'dark', 'system', 'default'), ('light', 'dark'), (320, 1280), LABELS, (100, 200)):
            case = (service, theme, system, width, lang, scale)
            page.set_viewport_size({'width': width, 'height': 900})
            page.emulate_media(color_scheme=system, reduced_motion='reduce')
            page.set_content(fixture(service, theme, lang, scale))
            dark = theme == 'dark' or (theme in ('system', 'default') and system == 'dark')
            save = page.get_by_role('button', name=LABELS[lang][-1], exact=True)
            assert save.evaluate('(e) => getComputedStyle(e).backgroundColor') == rgb(PALETTES[service][int(dark)]), case
            assert save.evaluate('(e) => getComputedStyle(e).color') == rgb('#18181b' if dark else '#ffffff'), case
            assert page.locator('html').evaluate('(e) => getComputedStyle(e).colorScheme') == ('dark' if dark else 'light'), case
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'), case
            assert page.get_by_label(LABELS[lang][0], exact=True).count() == 1, case
            assert page.locator('#name').get_attribute('aria-describedby') == 'error', case
            assert page.locator('#name').get_attribute('aria-invalid') == 'true', case
            for identifier in ('name', 'role', 'notes', 'save'):
                assert page.locator('#'+identifier).bounding_box()['height'] >= 44, (case, identifier)
            for identifier in ('name', 'role', 'notes', 'notifications', 'save'):
                page.keyboard.press('Tab')
                assert page.evaluate('document.activeElement.id') == identifier, (case, identifier)
                assert page.locator('#'+identifier).evaluate('(e) => getComputedStyle(e).outlineStyle') == 'solid', (case, identifier)
                if identifier == 'notifications':
                    page.keyboard.press('Space')
                    assert page.locator('#notifications').is_checked(), case
            page.keyboard.press('Tab')
            assert not page.evaluate('document.activeElement.disabled === true'), case
            assert save.evaluate('(e) => getComputedStyle(e).animationName') == 'none', case
            passed += 1
        browser.close()
    print(f'{passed} CSS/native HTML scenarios passed (not React or full WCAG acceptance)')


if __name__ == '__main__':
    main()
