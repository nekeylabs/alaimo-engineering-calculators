# Values to confirm

The calculators were built in an environment where most primary sources could not be opened: eCFR, NJDEP, the NJ Legislature, AASHTO, ACI, AISC, ASCE, NDS, FHWA and the Access Board. Equations were checked against worked examples and independent hand calculations. Some code, table and agency values were confirmed only through secondary sources or recalled from the standard. They are listed below.

Each value listed is either an editable input labelled "typical" or "sample, confirm" on the page, or a hard-coded value as noted. Confirm against the governing document before relying on it, and replace sample values with project or agency values.

Format: **Calculator**: value(s) and status.

## Transportation & Traffic

- **Superelevation, vertical curve, horizontal sight, intersection and driveway sight distance**: Green Book design tables (SSD, K, ISD time gaps) were reproduced by formula and from recall, not read from the 2018 Green Book. ISD grade adjustment rates of 0.2 and 0.1 s per percent, the median-to-lane conversion and the 3V minimum curve length are typical inputs. Vertical curve: the K ≤ 167 drainage rule.
- **Signal timing**: whether the MUTCD 11th edition (2023) keeps the 6 s red-clearance maximum, and NJ adoption status. HCM lost-time defaults.
- **Flexible pavement and rigid pavement**: AASHTO 1993 drainage coefficients Cd and load transfer J ranges, k = MR/19.4, S0, the 6 in minimum slab, and the lower rows of the minimum-thickness table.
- **Traffic growth & ESALs**: truck class shares, truck factors and lane distribution factors are sample values.
- **Crash rate**: statewide average rates (0.80 per MEV, 180 per 100 MVMT) are sample values.
- **Turn lane storage**: 25 ft per car and 45 ft per truck, 100 ft taper, deceleration rate, and the 2 × average rule.

## Stormwater & Drainage

- **Rational method, modified rational detention**: the IDF coefficients are a sample set.
- **Curve number, time of concentration**: the TR-55 limits (minimum tc 0.1 h; CN below 40) were recalled, not read from the source. NJ BMP Manual sheet-flow rule as summarized from the 2026 Chapter 5. The N.J.A.C. 7:8-5.7 rainfall adjustment factor defaults to 1.00.
- **Orifice/weir, culvert, gutter inlet**: orifice Cd 0.60, weir C values, the grate coefficients and the HEC-22 frontal-efficiency constant. In HDS-5, only the square-edge headwall K/M/c/Y set was confirmed; the other inlet sets and the ke values are typical.
- **Open channel, grass swale**: HEC-15 permissible shears, permissible velocities by retardance class, and the NRCS n–VR curve coefficients.
- **Riprap outlet protection**: the apron length and width coefficients (NJ SESC charts expressed as equations), the thickness factor and the Fr > 2.5 limit.
- **Infiltration drain time**: safety factor 2, 72 h maximum, the 0.5 in/hr minimum rate and 2 ft SHWT separation. The NJ BMP Manual chapter numbering may have changed.

### Confirmed per audit handoff, not re-read

- **NJ water quality storm**: all 25 five-minute values of the cumulative distribution and 1.25 in over 120 min. CONFIRMED per audit (N.J.A.C. 7:8-5.5 Table 5-4, Sept 21, 2026 compilation). The rule tabulates 1-minute steps; the page interpolates between 5-minute values, now described as an approximation for short-window intensities. Default unchanged: 4,305 ft³, 3.97 cfs at 3.20 in/hr.
- **Major development screening**: REAL reconstruction threshold 0.25 ac, 1 ac disturbance, 0.25 ac regulated impervious and MVS, July 20, 2027 end of the legacy period. CONFIRMED per audit (N.J.A.C. 7:8, Sept 21, 2026 compilation, §§7:8-1.2, 1.6(b), 5.5(a)). CORRECTED method: under REAL the page tested regulated and reconstructed surfaces separately and could miss a combined total of 0.25 ac or more (0.15 + 0.15 ac of separate ground screened NO; now YES at 0.30 ac). Areas are now entered once per piece of ground with categories ticked, so overlap cannot be double counted; unknown overlap that could change the outcome reports Indeterminate. The 2023 rules have no reconstruction test. The quality trigger uses regulated and reconstructed MVS combined, counted once. Default still YES with quality triggered; defaults now include 0.10 ac reconstructed impervious (0.05 ac of it also MVS), combined 0.520 ac. The category definitions and combined-area makeup still to be read in the adopted text.

## Water & Wastewater

- **Pipe head loss, force main**: Hazen-Williams C and roughness ε. Velocity limits of 2 and 8 ft/s, and the 120 min detention limit.
- **Pump TDH, wet well**: the Hydraulic Institute preferred operating range (POR) and pump starts per hour.
- **Thrust block**: ductile iron ODs for 14, 18, 20, 30, 42 and 54 in, and the soil bearing presets.
- **Sewer design flow, sewer capacity**: N.J.A.C. 7:14A-23.3 flow rows (secondary copies), the d/D limit of 0.75 and the velocity limits.
- **Water hammer**: pipe moduli, Poisson's ratios and the transient allowance factor.
- **Chemical dose, CT, storage tank**:
  - Product strengths and specific gravities, and 30–45 days of storage.
  - Required log credits. The Giardia CT value is an input, because the EPA regression could not be verified.
  - Storage defaults: 25% of maximum day, 2,500 gpm for 2 h, 8 h emergency.

## Site & Land Development

- **ADA ramp**: the PROWAG counter-slope and flare limits, and PROWAG subsection numbers.
- **Parking layout**: ITE/ULI stall and aisle dimensions, and the ADA 502 widths.
- **Paving, topsoil and seed, segmental wall**:
  - Tack rates and material unit weights.
  - NJ SESC seed, fertilizer and lime rates. The 5 in topsoil depth and 1.5–2 t/ac mulch were confirmed from secondary sources only.
  - Segmental wall embedment, geogrid and height rules.
- **Driveway profile, vehicle turning**:
  - Design vehicle dimensions: WB-62 wheelbases differ by Green Book edition, and the fire apparatus is a sample.
  - Minimum turning radii other than SU-30, and the 15% driveway grade limit.
- **Site lighting**: the ordinance targets, CU and LLF.

## Structural

- **Load combinations**: ASCE 7-22 ASD seismic factors (0.7E, 0.525E) and the snow factor in combination 9.
- **Snow drift, wind pressure**: both default to ASCE 7-16. The 7-22 drift and windward equations and the 7-22 Kz constants were confirmed only from secondary sources. The minimum fetch, W2 and the 115 mph wind speed are samples.
- **RC beam, one-way slab, spread footing**: ACI 318-19 clause numbers that may follow 318-14 numbering, the size-effect factor λs, the 5λ√f'c cap and the spacing limits.
- **Anchor bolts**: φ factors and the front-row full-shear case.
- **Steel column, steel beam**: A500 Grade C yield. The W-shape properties are from Shapes Database v16.0 and were cross-checked.
- **Wood beam**: the NDS adjustment factors (CF table, Cr, CD, CM, Ct, CL) are hard-coded and should be spot-checked against the current NDS. Reference design values are sample inputs.
- **Retaining wall**: the Meyerhof B′ and AASHTO 10.6.1.3 references were checked in secondary sources only.

## Surveying & Geomatics

- **Scale factor**: GEOID18 N ≈ −32.8 m sample.
- **Traverse, leveling, area subdivision**: survey tolerances and precision ratios are sample values.
- **Spiral curves**: the throw limits of 0.66 ft and 3.3 ft.
- **Unit conversions**: NJ's use of the US survey foot is attributed to NJDEP standards and practice, not to N.J.S.A. 51:3-7.

### Confirmed against primary sources

- **ALTA RPP**: 2 cm (0.07 ft) + 50 ppm, checked between adjacent boundary corners only; may be exceeded with the reason noted. CONFIRMED (2026 Minimum Standard Detail Requirements for ALTA/NSPS Land Title Surveys, v. 11.25.2025, §§3.E.i–v, 6.B.x). CORRECTED method: the page checked all corner pairs; it now checks adjacent pairs only, reports a missing adjacent tie as incomplete, and shows non-adjacent ties for information. Default unchanged: worst ratio 0.80 on D–A, meets.

## Planning & Zoning

- **RSIS parking**: Table 4.4 defaults for unspecified bedrooms, and the mid-rise mapping.
- **Zoning bulk**: the citation volume and page numbers for the zoning cases.
- **Affordable set-aside**: the 20%/15% set-asides are ordinance samples, not a statewide rule (JURISDICTIONAL).
- **School-age children**: all multipliers except the 0.85 example are illustrative, not Rutgers CUPR table values.
- **Fiscal impact, open space, sign area, lot averaging, tree replacement**:
  - All rates and ordinance values are samples.
  - Lot averaging statute citations come from summaries.
  - The tree preset's per-band replacement counts are samples.

### Confirmed against primary sources

- **Affordable set-aside**: bedroom distribution (e)1–5, age-restricted and supportive rule (f) with the sponsoring-program exception, income distribution (g)1–6, and the (b)3 rounding rule (round up, except (e)3–5 and (g)2, 3, 5, which may round either way). CONFIRMED against N.J.A.C. 5:80-26.4, NJHMFA compilation for the period beginning Nov 6, 2025 (amendments effective Dec 20, 2024). The page was rewritten to check unit counts by bedroom size: default still A = 19 and meets all checks. The (e)5 three-bedroom minimum for 19 units is now 3 (rounded either way), not 4. The 13% very-low share is a municipal-wide rule under (c)3, entered as a municipal allocation. Not re-checked: N.J.S.A. 52:27D-329.1 and the model ordinance link.

## Environmental

- **RUSLE**: the R, K, C and P presets.
- **Groundwater velocity**: K and porosity ranges.
- **Stream mixing**: θ and k20, and the Fischer mixing coefficients.
- **Sediment basin**: storage of 1,800 + 1,800 cf/ac, the design particle and dewatering limits.
- **Groundwater recharge**: R-factors and the climate factor. The BMP volume uses a screening model, not the NJGS spreadsheet.
- **Air emissions**: the AP-42 factors are older values recalled from memory, and Sections 3.3 and 3.4 were revised in 2025. NJ thresholds.
- **First-order decay, tank volume**: the 1 µg/L target and the UST fill limits are samples.

### Confirmed per audit handoff, not re-read

The NJDEP rule PDFs could not be downloaded in this environment. These items were implemented from an external audit's citations; the rule text was not re-read here.

- **Noise**: residential receiving use 65 dBA (7 a.m.–10 p.m.) and 50 dBA (10 p.m.–7 a.m.); nonresidential commercial 65 dBA both periods. CONFIRMED per audit (N.J.A.C. 7:29, July 6, 2026 compilation, §7:29-1.2(c)(1)i, (c)(2)i, (d)1). CORRECTED method: the limit now follows the receiving use (§7:29-1.1), not the zoning label; commercial lodging may be residential use. Default unchanged: 45.9 dBA against 50 dBA, margin 4.1 dB.
- **TSS removal**: BMP rates (extended detention 40–60%, wet pond 50–90%, MTD 50/80%, grass swale ≤50%, vegetative filter strip 60–80%, bioretention 80/90%, infiltration 80%, sand filter 80%, pervious paving 80%, constructed and gravel wetlands 90%, cistern, dry well and green roof 0%). CONFIRMED per audit (N.J.A.C. 7:8, Sept 21, 2026, Tables 5-1 to 5-3). 95% requirement: adopted, not proposed, for discharges within the 300-ft riparian zone including qualifying conveyances in the same HUC14 (§7:8-5.5(b)1); transportation exception 50% where applicable. CORRECTED: the page now selects a requirement basis, notes Table 5-2/5-3 waiver or variance conditions and MTD certification, and guards the last-stage rate when prior removal is 100%. Default unchanged: Rw = 85.612903%, meets 80% numerically. Exact 95% and transportation-exception conditions still to be read in the adopted text.
- **Wetland buffer**: 25 ft (intermediate) and 75 ft (exceptional) reduction minimums. CONFIRMED per audit (N.J.A.C. 7:7A-8.1, 8.2). CORRECTED: warns when compensation widening exceeds 75 ft (intermediate) or 225 ft (exceptional) under §7:7A-8.2; adds the exceptional waiver average width of at least 100 ft (§7:7A-8.1(g)); the conservation restriction covers the entire resulting transition area (§7:7A-8.2(f)). Default areas unchanged (2.467 ac proposed, 7,289 sf reduced, 21,084 sf compensation); status now flags the 90 ft widening for review. The average-width definition in 8.1(g) still to be read in the adopted text.

## Construction Management & Inspection

- **Trench sloping**: OSHA Appendix B Figure B-1 dimensions.
- **Concrete quantities, HMA yield**: ACI 318-19 26.12 wording, and the 110 lb/sy/in rule of thumb.
- **Rebar takeoff**: #9–#14 weights agree with the density formula within 0.14%. The lap length is a user input, not a code calculation.
- **Aggregate quantities, pipe bedding**: unit weights, clearances and the reference edition years.
- **Change order**: markups are samples.
- **Liquidated damages, production rate, earned value**: daily rates, productivity and efficiency are samples.

### Confirmed against primary sources

- **Pay estimate**: 2% of each partial payment on NJ local public contracts over $100,000 with withholding; bond deposit alternative; release within 45 days of final acceptance; maintenance bond at most 2 years and 100%. CONFIRMED (NJ DCA Local Public Contracts Law reference guide v2.0, Nov 2022: N.J.S.A. 40A:11-16.1 to 16.4). CORRECTED method: NJ mode fixes the rate at 2% with no reduction; other owners use an "Other" mode with their own rules. The 2% base including stored materials is a reading of 16.4, to confirm with counsel. Default unchanged: $358,680.00 due, $13,460 retained. Statutory amendments after 1999 not checked.
- **Change order**: the 20% figure is the N.J.A.C. 5:30-11.3(a)9 threshold above which the §11.9 procedures apply (contractor certification, governing body resolution before execution, newspaper notice), not an absolute cap. Exemptions: emergencies (11.3(a)12), professional and consultant contracts (11.6(d)). CONFIRMED (N.J.A.C. 5:30-11). Default unchanged: $33,964.57, 7.05% cumulative.

