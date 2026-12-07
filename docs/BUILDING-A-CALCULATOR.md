# Building a calculator

Every calculator is a single static HTML page at `calculators/<discipline>/<slug>.html`. Each page uses the shared design system (`assets/css/alaimo.css`) and the calculator kit (`assets/js/calc-kit.js`, global `AK`). There is no build step, framework or CDN. The page must work when served by GitHub Pages and opened from any subfolder.

**Reference implementation:** `calculators/stormwater/mannings-pipe.html`. Copy its structure exactly and replace the engineering. `calculators/stormwater/rational-method.html` and `calculators/transportation/superelevation.html` are the two originals the series is modelled on. Their quality bar is the target.

## Page anatomy (required, in this order)

1. **Brand bar** `header.top`: the logo links to `../../index.html`. A breadcrumb runs All calculators / Discipline (`./index.html`) / this calculator. The theme button is `#themeBtn`.
2. **Hero** `section.hero`: eyebrow (discipline), `h1`, a one-paragraph purpose statement, `#proj` and `#by` inputs, and the governing equation in `.eqhero` (`data-tex` + `data-inline`) with a units line.
3. **App** `section .app`:
   - Left `.panel` with `.sec` groups of inputs. Build them with `AK.form` definitions via `forms:{'#id':[...]}`, or with custom row tables through `setup`/`onSync`. Finish with a `#reset` button.
   - Right `.stagewrap > .stage`:
     - `.fig` holding a **live SVG figure** of the physical situation, drawn to scale where practical and labelled with dimensions. Use `AK.svg()` with literal colours from `AK.pal()`, never `var(--x)`, so it exports to PDF.
     - `.qbox` with the headline result and a `.status` chip (meets / does not meet).
     - `.legend`, `#kpis` and `#warns`.
     - `.acts` with `#pdf`, `#share`, `#toScen` and `#toProof`.
4. **How the answer responds**: at least 2 Chart.js charts (`AK.chart(id, cfgFn)`, `AK.chartBase`). Each should show sensitivity or a family of curves with the design point marked, not just the result restated.
5. **Saved scenarios** `#scen` (`#scName`, `#scSave`, `#scList`) with meaningful comparison columns.
6. **Mathematical proof and breakdown** `#proof`, which has four parts:
   - **Part 1, this calculation step by step** (`#live`, rendered with `AK.steps`). Every equation used, with the user's numbers substituted and the intermediate results shown.
   - **How the calculator works** (`.logic` cards). The algorithm in plain English: geometry, method, the solver (bisection or Newton, with its bracket and tolerance), lookups and interpolation, and each check applied.
   - **Part 2, derivation** (`.thm` blocks). Derive each equation from first principles or state its empirical origin. Include at least one proved property (for example "the critical duration is t<sub>c</sub>" or "maximum Q occurs at y/D = 0.938") and end it with ∎. State the assumptions first. Include a units derivation for any magic constant (1.486, 8.34, 3960, ...).
   - **Where the method stops being valid** (`ul.limits`) and **References** (`ol.refs`). Cite real documents only, with edition and year, and link official sources where known. **Never invent a citation, table value or code clause.**
7. **Footer** with the professional-review disclaimer and a link home. Include `#toast`.

## Scripts (end of body, in this order)

```html
<script src="../../assets/vendor/katex/katex.min.js"></script>
<script src="../../assets/vendor/chart.umd.js"></script>
<script src="../../assets/vendor/jspdf.umd.min.js"></script>
<script src="../../assets/vendor/jspdf.plugin.autotable.min.js"></script>
<script src="../../assets/js/calc-kit.js"></script>
<script>{ /* page code: pure calc(S), figure, live steps, charts, AK.app({...}) */ }</script>
```

In head: `../../assets/vendor/katex/katex.min.css`, `../../assets/css/alaimo.css`, `<link rel="icon" href="../../assets/img/favicon.svg">`, a `<title>` ending in `| Alaimo Engineering Calculators`, and a meta description.

## Kit API (see the comments at the top of each function in calc-kit.js)

| Call | What it does |
|---|---|
| `AK.app({key, defaults, forms, calc, render, heavy, scenarios, pdf, setup, onSync})` | Wires state, localStorage, share link, reset, scenarios, PDF and theme. `key` is `'<discipline>.<slug>'`. |
| `AK.form` defs | `range`, `number`, `select`, `seg`, `check`, `text`, `{grid:2, fields}`, `{html}`, and `show:S=>bool`. |
| `AK.f(x,d)` / `AK.tf(x,d)` / `AK.sig(x,n)` | Number formatting (`tf` is safe inside TeX). |
| `AK.steps(el,[{t,tex,x}])` | Part 1 proof steps. |
| `AK.kpis`, `AK.warns`, `AK.legend` | Result widgets (`warns` items: string or `{t, cls:'ok'|'bad'|'warn'}`). |
| `AK.svg(tag, attrs, parent)`, `AK.pal()` | SVG drawing with theme colours. |
| `AK.chart(id, P=>config)`, `AK.chartBase(P, xTitle, yTitle)`, `AK.chartPNG(cfgFn, w, h)` | Charts, re-themed automatically. |
| `AK.svgPNG(svgEl, 1200)` | Figure to PNG for the PDF. |
| PDF `sections` | `{h, kv}`, `{h, table:{head,body,foot}, right:[cols]}`, `{h, lines}`, `{h, image, caption, maxH}`, `{h, notes}`, `{pagebreak:true}`. |

`render(S,R)` runs on every input change, so keep it fast: headline, KPIs, warnings and the SVG figure. `heavy(S,R)` is debounced and handles the live proof and charts. `calc(S)` must be **pure** (no DOM) and must never throw on edge inputs. Guard divisions, return NaN, and display '-' for anything that can't be computed.

## Engineering standards

- **Correctness over breadth.** For every calculator, run at least two independent checks. Use a published worked example (textbook, agency manual, standard table) or a hand calculation done separately from the code, and put the numbers in your report.
- Use US customary units by default; add an SI toggle where practitioners commonly need it.
- Set defaults to a realistic NJ municipal example. When a default value is jurisdiction-specific (IDF coefficients, C values, ordinance limits, n values), label it in the UI as "typical" or "sample, replace with your agency's value".
- When a code or regulation is cited (N.J.A.C., ASCE 7, ACI 318, AISC 360, OSHA, AASHTO), quote only values you have verified from an authoritative source with WebSearch/WebFetch. If you can't verify a value, make it a user input with a hint, and say so in your report. Some hosts are blocked in this sandbox. If a fetch is refused, note it and carry on.
- Warnings must be specific and actionable ("Velocity 1.8 ft/s is below the 2.0 ft/s self-cleansing minimum; steepen to 0.6%").
- Accessibility: every input has a label, targets are at least 40 px, and colour is never the only signal (the status chip text says pass or fail).

## Test before you finish

A static server is running at `http://localhost:8765/`, serving the repo root. Run:

```
node /tmp/claude-0/s/333719027726/scratchpad/check.js calculators/<discipline>/<slug>.html <slug>.png --pdf
```

It must report `ERRORS none`, a non-empty result, Part 1 steps, KaTeX with 0 `katex-error`, charts with width > 0, a downloaded PDF, and no horizontal overflow on mobile. Look at the screenshot and fix anything ugly. Also check dark mode with `node /tmp/claude-0/s/333719027726/scratchpad/fig.js calculators/<d>/<slug>.html .stage <slug>-dark.png dark`, and render the PDF with `pdftoppm -r 50 -png file.pdf out` to look at it. Test edge cases (zero, extremes, invalid combinations) by evaluating `calc` in the page through Playwright.

## Don't

- Edit `assets/`, `index.html`, `calculators/*/index.html`, `catalog.js` or any other agent's files. If the kit has a bug, work around it in your page and report it.
- Load anything from a CDN, or add `window.claude` APIs.
- Copy large base64 blobs.
