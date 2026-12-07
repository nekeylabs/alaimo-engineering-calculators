# Roadmap: suggested next calculators

These calculators appear as "Coming soon" cards on the site. They are the next most-used tools for each discipline, chosen to round each discipline out to twelve. To build one, follow [BUILDING-A-CALCULATOR.md](BUILDING-A-CALCULATOR.md), then set its `status` to `'ready'` in `assets/js/catalog.js` and run `python3 tools/gen-readme.py`.

### Transportation & Traffic

- **Rigid pavement design**: PCC slab thickness by the AASHTO 1993 rigid equation. (AASHTO 1993)
- **Turn lane storage length**: Left-turn storage from Poisson queue arrivals and deceleration length. (NJDOT)
- **Crash rate**: Intersection and segment crash rates per MEV and per 100 MVM, with critical rate. (HSM)
- **Spot speed study**: 85th percentile, pace and statistics from radar counts. (ITE)
- **Traffic growth & ESALs**: Design-period ESALs from AADT, truck percentage and growth. (AASHTO 1993)
- **Driveway sight distance**: Sight distance for driveways and site access points. (NJDOT)
### Stormwater & Drainage

- **Gutter spread & inlet capacity**: Spread, intercepted and bypass flow for grate and curb inlets. (HEC-22)
- **Culvert inlet & outlet control**: Headwater for box and pipe culverts by HDS-5. (HDS-5)
- **Detention storage estimate**: Preliminary storage volume by modified rational and triangular hydrographs. (NJ)
- **NJ water quality storm**: Water quality design storm volume and peak (1.25 in / 2 hr). (N.J.A.C. 7:8)
- **Riprap outlet protection**: Apron length, width and stone size at pipe outlets. (NJ SESC)
- **Infiltration basin drain time**: Drain time and footprint from design permeability. (NJ BMP Manual)
### Water & Wastewater

- **Water hammer surge**: Joukowsky surge pressure and wave speed for valve closure. (AWWA M11)
- **Chemical dose & feed**: Chlorine and chemical feed rates in lb/day from dose and flow. (Operator)
- **CT disinfection**: Contact time and log inactivation credit. (SWTR)
- **Storage tank sizing**: Equalisation, fire and emergency storage. (AWWA M32)
- **Force main sizing**: Velocity, scour and friction for force mains. (Ten States)
- **Sewer capacity check**: d/D and capacity of existing sewers against peak flow. (ASCE MOP 60)
### Site & Land Development

- **Paving quantities**: Asphalt tonnage, aggregate base and concrete for a pavement section. (Quantities)
- **Driveway profile**: Breakover and departure angles for driveway grade changes. (Site)
- **Grass swale capacity**: Capacity and permissible velocity for vegetated swales. (HEC-15)
- **Topsoil, seed & sod**: Restoration quantities for disturbed areas. (Quantities)
- **Segmental wall quantities**: Block count, cap and geogrid for segmental retaining walls. (Quantities)
- **Site lighting levels**: Average footcandles and uniformity by the lumen method. (IES)
- **Vehicle turning check**: Swept path radius checks for design vehicles. (AASHTO)
### Structural

- **Steel beam flexure**: Lateral-torsional buckling and yielding for W-shapes. (AISC 360-22)
- **Wood beam design**: Sawn lumber and glulam bending, shear and deflection. (NDS 2024)
- **Snow load & drift**: Flat roof snow and leeward drift surcharge. (ASCE 7-22)
- **Wind pressure**: Velocity pressure and design pressures for MWFRS. (ASCE 7-22)
- **One-way slab**: Thickness, flexure and shrinkage steel for one-way slabs. (ACI 318-19)
- **Anchor bolt checks**: Steel and concrete breakout strength in tension and shear. (ACI 318-19)
### Surveying & Geomatics

- **Area & lot subdivision**: Area by coordinates and cut-off lines for a required area. (COGO)
- **Line intersections**: Bearing-bearing, bearing-distance and distance-distance intersections. (COGO)
- **Spiral curves**: Clothoid elements and stakeout. (AREMA)
- **Angle & unit conversions**: DMS, decimal degrees, gons and US survey vs international foot. (NIST)
- **ALTA relative positional precision**: RPP check of measured ties against the 2 cm + 50 ppm standard. (ALTA/NSPS)
- **Vertical curve stakeout**: Grade-stake elevations at stations along a vertical curve. (Layout)
### Planning & Zoning

- **Affordable housing set-aside**: Set-aside units and income/bedroom distribution. (UHAC)
- **School-age children**: Projected public school children from housing mix. (Rutgers CUPR)
- **Sign area compliance**: Sign area by geometry against ordinance limits. (Ordinance)
- **Tree replacement**: Replacement trees by DBH removed. (Ordinance)
- **Fiscal impact**: Per-capita multiplier revenue and cost estimate. (Rutgers CUPR)
- **Open space ratio**: Open space and recreation area requirements. (Ordinance)
- **Lot averaging**: Average lot size for clustered subdivisions. (MLUL)
### Environmental

- **TSS removal in series**: Combined removal efficiency for BMPs in series. (N.J.A.C. 7:8)
- **Sediment basin sizing**: Storage and surface area for temporary sediment basins. (NJ SESC)
- **Groundwater recharge**: Annual recharge deficit for new development. (NJGRS)
- **First-order decay**: Concentration and half-life for decaying contaminants. (Kinetics)
- **Tank volume**: Volume of horizontal and vertical tanks at a gauged depth. (UST)
- **Buffer & transition area**: Buffer areas and averaging for regulated features. (N.J.A.C. 7:7A)
- **Air emissions estimate**: Emissions from activity data and emission factors. (AP-42)
### Construction Management & Inspection

- **Rebar takeoff**: Bar weights, lengths and laps from a bar schedule. (CRSI)
- **Aggregate & stone quantities**: Tons and cubic yards of base, bedding and backfill. (Quantities)
- **Change order pricing**: Labor, equipment, materials and markups. (NJ Local Public Contracts)
- **Liquidated damages & time**: Contract time, extensions and LDs owed. (Contracts)
- **Production rate & crew sizing**: Duration from quantity, productivity and crew. (Scheduling)
- **Pipe bedding quantities**: Stone bedding and backfill per foot of trench. (Quantities)
- **Pay estimate & retainage**: Progress payment, retainage and balance to finish. (N.J.S.A. 40A:11-16.3)
