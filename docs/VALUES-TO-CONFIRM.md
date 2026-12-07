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
- **NJ water quality storm**: the cumulative distribution table. The 60, 65, 70 and 120 min values were confirmed; the rest are transcribed and consistent.
- **Orifice/weir, culvert, gutter inlet**: orifice Cd 0.60, weir C values, the grate coefficients and the HEC-22 frontal-efficiency constant. In HDS-5, only the square-edge headwall K/M/c/Y set was confirmed; the other inlet sets and the ke values are typical.
- **Open channel, grass swale**: HEC-15 permissible shears, permissible velocities by retardance class, and the NRCS n–VR curve coefficients.
- **Riprap outlet protection**: the apron length and width coefficients (NJ SESC charts expressed as equations), the thickness factor and the Fr > 2.5 limit.
- **Infiltration drain time**: safety factor 2, 72 h maximum, the 0.5 in/hr minimum rate and 2 ft SHWT separation. The NJ BMP Manual chapter numbering may have changed.
- **Major development screening**: the NJ REAL (2026) reconstruction thresholds were taken from the proposal and summaries, not the adopted text. Also the legacy-period date.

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
- **ALTA RPP**: the 2026 ALTA/NSPS standard (effective Feb 23, 2026) and its unchanged 2 cm + 50 ppm limit were confirmed from summaries, not the official text.
- **Spiral curves**: the throw limits of 0.66 ft and 3.3 ft.
- **Unit conversions**: NJ's use of the US survey foot is attributed to NJDEP standards and practice, not to N.J.S.A. 51:3-7.

## Planning & Zoning

- **RSIS parking**: Table 4.4 defaults for unspecified bedrooms, and the mid-rise mapping.
- **Zoning bulk**: the citation volume and page numbers for the zoning cases.
- **Affordable set-aside**: the 20%/15% set-asides, the UHAC bedroom distribution and the 50% low-income rule. UHAC was re-adopted in Dec 2024, so section numbers may have shifted.
- **School-age children**: all multipliers except the 0.85 example are illustrative, not Rutgers CUPR table values.
- **Fiscal impact, open space, sign area, lot averaging, tree replacement**:
  - All rates and ordinance values are samples.
  - Lot averaging statute citations come from summaries.
  - The tree preset's per-band replacement counts are samples.

## Environmental

- **Noise**: the N.J.A.C. 7:29 commercial limits.
- **RUSLE**: the R, K, C and P presets.
- **Groundwater velocity**: K and porosity ranges.
- **Stream mixing**: θ and k20, and the Fischer mixing coefficients.
- **TSS removal**: the BMP removal rates (bioretention 80 or 90%, grass swale). Whether NJ REAL's 95% requirement is adopted.
- **Sediment basin**: storage of 1,800 + 1,800 cf/ac, the design particle and dewatering limits.
- **Groundwater recharge**: R-factors and the climate factor. The BMP volume uses a screening model, not the NJGS spreadsheet.
- **Wetland buffer**: the 75 ft and 25 ft averaging minimums.
- **Air emissions**: the AP-42 factors are older values recalled from memory, and Sections 3.3 and 3.4 were revised in 2025. NJ thresholds.
- **First-order decay, tank volume**: the 1 µg/L target and the UST fill limits are samples.

## Construction Management & Inspection

- **Trench sloping**: OSHA Appendix B Figure B-1 dimensions.
- **Concrete quantities, HMA yield**: ACI 318-19 26.12 wording, and the 110 lb/sy/in rule of thumb.
- **Rebar takeoff**: #9–#14 weights agree with the density formula within 0.14%. The lap length is a user input, not a code calculation.
- **Aggregate quantities, pipe bedding**: unit weights, clearances and the reference edition years.
- **Change order**: markups. The 20% cumulative limit under N.J.A.C. 5:30-11 is from a summary.
- **Pay estimate**: the 2% retainage under N.J.S.A. 40A:11-16.3. No NJ statutory basis was found for a reduction after 50%, so the page treats it as a contract option.
- **Liquidated damages, production rate, earned value**: daily rates, productivity and efficiency are samples.
