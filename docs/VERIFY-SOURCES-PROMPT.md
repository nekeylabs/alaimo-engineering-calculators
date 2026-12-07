# Prompt: verify calculator values against primary sources

Give the prompt below to an agent that has network access to the sources listed. It needs to be able to read and write the repository and push to `main`. Licensed standards it cannot reach online can be supplied as PDFs: AASHTO Green Book, AASHTO 1993 Pavement Guide, ACI 318, ASCE 7, NDS, HEC manuals, NJ SESC Standards and the Ten States Standards.

Network access the agent needs (exact hosts; add others as needed):

| Area | Hosts |
|---|---|
| Federal regulations | ecfr.gov, govinfo.gov, federalregister.gov |
| FHWA and transport research | fhwa.dot.gov, mutcd.fhwa.dot.gov, rosap.ntl.bts.gov, nap.nationalacademies.org, trb.org |
| NJ agencies and law | dep.nj.gov, nj.gov, njstormwater.org, pub.njleg.gov, law.justia.com, law.cornell.edu, ecode360.com |
| Hydrology, EPA, OSHA | nrcs.usda.gov, directives.sc.egov.usda.gov, hdsc.nws.noaa.gov, epa.gov, osha.gov |
| Geodesy and units | geodesy.noaa.gov, ngs.noaa.gov, nist.gov |
| Accessibility | access-board.gov, ada.gov |
| Structural | aisc.org, concrete.org, asce.org, awc.org |
| Housing and survey | cupr.rutgers.edu, nsps.us.com, alta.org |
| Water | uni-bell.org, awwa.org |

---

```
You are verifying engineering values in a static calculator site for Alaimo Group, a New Jersey consulting engineering firm.

Repository: https://github.com/nekeylabs/alaimo-engineering-calculators (branch main, published by GitHub Pages at https://nekeylabs.github.io/alaimo-engineering-calculators/).

The site has 108 calculators across 9 disciplines, one HTML page each at calculators/<discipline>/<slug>.html. They were built without access to most primary sources. Values that were confirmed only from secondary sources or recalled from memory are listed in docs/VALUES-TO-CONFIRM.md. Your job is to check each of those values against the primary source, correct the pages where they are wrong, and leave a clear record of what was checked.

READ FIRST
1. docs/VALUES-TO-CONFIRM.md: the worklist.
2. docs/BUILDING-A-CALCULATOR.md: page anatomy, the shared kit (assets/js/calc-kit.js, global AK), and testing.
3. One reference page, calculators/stormwater/mannings-pipe.html, so you know where things live:
   - inputs and defaults: the `defaults` object and the AK.form definitions;
   - hints and labels;
   - the calc() function;
   - Part 1 steps, Part 2 derivations, limits and references.

SOURCES
- Use primary documents only:
  - the regulation or statute text (eCFR, N.J.A.C., N.J.S.A.);
  - the standard itself (AASHTO, ACI, ASCE, AISC, NDS, ASTM);
  - the agency manual (FHWA HEC series, NRCS TR-55/NEH, NJ Stormwater BMP Manual, NJ SESC Standards, NJDOT manuals, Ten States Standards, EPA guidance manuals, AP-42).
- For each value, record the document title, edition or year, and section, table or equation number.
- A secondary copy (DOT manual excerpt, textbook, vendor note) is acceptable only if the primary is unavailable. Say so explicitly.
- Note the edition the page assumes and the current edition. Where they differ (ASCE 7-16 vs 7-22, MUTCD 2009 vs 11th edition, NJ stormwater rules before and after the 2026 REAL amendments, AP-42 sections revised in 2025), state which edition each value comes from.
- Do not copy copyrighted text beyond the short quotation needed to identify a value.

FOR EACH ITEM IN docs/VALUES-TO-CONFIRM.md
1. Find where the value is used in the page: default, hard-coded constant, table, hint text, Part 2 text and references. Use grep.
2. Look it up in the primary source.
3. Classify it:
   - CONFIRMED: the page value matches.
   - CORRECTED: the page value was wrong. Fix it in every place it appears: the default or constant, any table, the hint text, the Part 2 derivation, the limits and the references. Re-run the page's verification case; if a result changes, state the old and new numbers.
   - EDITION: correct for one edition but not another. Make the edition explicit in the label or hint, and add the other edition's value if it is simple to support.
   - JURISDICTIONAL: a legitimately agency-specific value. Keep it as an editable input labelled "typical" or "sample", and cite where the typical value comes from.
   - NOT FOUND: the source does not contain it, or you could not access the source. Leave the page unchanged and say what you tried.
4. Correct reference entries and clause numbers wherever you find them wrong, including on pages not in the worklist.

WHILE YOU ARE IN EACH PAGE, ALSO CHECK
- Every citation in its References list (ol.refs): title, edition, year and section numbers. Remove or correct any you cannot substantiate. Never add a citation you have not seen.
- Hard-coded tables, for example:
  - steel and HSS section properties (AISC Shapes Database v16.0);
  - ASTM A615 bar weights;
  - DIP and PVC outside diameters;
  - Green Book SSD, ISD and K tables;
  - HDS-5 inlet coefficients;
  - CT tables;
  - ADA Table 208.2;
  - UHAC bedroom rules;
  - NJ water quality storm distribution.
  Spot-check at least 3 rows of each table against the source, and every row where the table is short.

RULES
- Do not change methods or page structure unless a method is wrong. If it is, fix it, add a Part 1 step or Part 2 note as needed, and explain the change in your report.
- Keep the tone plain and terse; the users are professional engineers.
- Keep the shared kit (assets/js/calc-kit.js, assets/css/alaimo.css) unchanged unless a bug requires it, and say so if you change it.
- After editing a page, start a static server from the repository root and run the smoke test:
    python3 -m http.server 8765 &
    node tools/check-pages.js calculators/<discipline>/<slug>.html --pdf
  The test needs Playwright and Chromium. It must pass. Run the full suite (node tools/check-pages.js) before your final push.
- Commit by discipline with a message naming the calculators and the values changed. Push to main.

RECORD
- Update docs/VALUES-TO-CONFIRM.md as you go. For each item, add the status and the source, in this format:
    - **Calculator**: value. CONFIRMED (Source, edition, section/table).
    - **Calculator**: value. CORRECTED from X to Y (Source, edition, section). Affected results: ...
  Move fully confirmed items under a heading "Confirmed against primary sources" at the end of each discipline. Leave NOT FOUND items at the top of the list.
- Final report (under 800 words), covering:
  - counts by status;
  - every CORRECTED item, with old and new values and the effect on the default result;
  - every EDITION item, and which edition each page now defaults to;
  - every NOT FOUND item, with what you tried;
  - any method errors found;
  - test results.

Do the highest-consequence items first:
1. Structural: NDS adjustment factors, ASCE 7 snow and wind, ACI 318 clauses and φ factors, ASCE 7 load combinations.
2. NJ regulatory thresholds: N.J.A.C. 7:8 major development and TSS, the REAL amendments, N.J.A.C. 7:7A buffers, retainage under N.J.S.A. 40A:11-16.3, and the N.J.A.C. 5:30-11 change-order limit.
3. Hydraulics coefficients: HDS-5, HEC-22, HEC-15, the NJ water quality storm, and the TR-55 limits.
4. Everything else.
```
