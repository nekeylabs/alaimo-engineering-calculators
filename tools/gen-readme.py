#!/usr/bin/env python3
"""Regenerate the calculator tables in README.md and docs/ROADMAP.md from assets/js/catalog.js."""
import json, re, pathlib, subprocess
root = pathlib.Path(__file__).resolve().parent.parent
js = (root / 'assets/js/catalog.js').read_text()
cat = json.loads(subprocess.check_output(['node', '-e', 'const window={};' + js + ';process.stdout.write(JSON.stringify(window.CATALOG))']))
SITE = 'https://nekeylabs.github.io/alaimo-engineering-calculators/'
ready, road = [], []
for d in cat['disciplines']:
    r = [c for c in d['calcs'] if c['status'] == 'ready']
    p = [c for c in d['calcs'] if c['status'] != 'ready']
    ready.append(f"\n\n### {d['name']} ({len(r)} ready)\n\n| Calculator | What it does | Basis |\n|---|---|---|\n" + "\n".join(
        f"| [{c['title']}]({SITE}calculators/{d['id']}/{c['slug']}.html) | {c['desc']} | {', '.join(c.get('tags', []))} |" for c in r))
    if p: road.append(f"\n### {d['name']}\n\n" + "\n".join(f"- **{c['title']}**: {c['desc']} ({', '.join(c.get('tags', []))})" for c in p))
n_ready = sum(1 for d in cat['disciplines'] for c in d['calcs'] if c['status'] == 'ready')
n_all = sum(len(d['calcs']) for d in cat['disciplines'])
readme = root / 'README.md'
s = readme.read_text()
s = re.sub(r'<!-- CALCS -->.*<!-- /CALCS -->', '<!-- CALCS -->\n' + ''.join(ready) + '\n<!-- /CALCS -->', s, flags=re.S)
s = re.sub(r'<!-- COUNTS -->.*<!-- /COUNTS -->', (f'<!-- COUNTS -->**{n_ready} calculators ready** across {len(cat["disciplines"])} disciplines, with {n_all - n_ready} more on the roadmap.<!-- /COUNTS -->' if n_all > n_ready else f'<!-- COUNTS -->**{n_ready} calculators** across {len(cat["disciplines"])} disciplines.<!-- /COUNTS -->'), s, flags=re.S)
readme.write_text(s)
(root / 'docs/ROADMAP.md').write_text("# Roadmap: planned calculators\n\nShown as \"Planned\" on the site. To build one, follow [BUILDING-A-CALCULATOR.md](BUILDING-A-CALCULATOR.md), then set its `status` to `'ready'` in `assets/js/catalog.js` and run `python3 tools/gen-readme.py`.\n" + (''.join(road) if road else '\nNone at present: every calculator in the catalog is built. Add new entries to `assets/js/catalog.js` with `status:\'planned\'` to list them here.\n') + '\n')
print(n_ready, n_all)
