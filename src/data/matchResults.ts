export interface MatchResult {
  id: string;
  wasteListingId: string;
  rank: number;
  company: string;
  location: string;
  distance: number; // miles
  overallScore: number;
  scoreBreakdown: {
    materialCompatibility: number;
    logisticsFeasibility: number;
    timingAlignment: number;
    netCarbonBenefit: number;
  };
  needs: string;
  whyItWorks: string;
  knowledgeGraphPath: string[];
  pathwayType: 'direct' | 'energy' | 'agricultural' | 'novel' | 'industrial';
  impact: {
    co2AvoidedKg: number;
    waterSavedL: number;
    landfillDivertedTons: number;
    economicValueUSD: number;
  };
  impactBreakdown: {
    disposalAvoidedKg: number;
    virginAvoidedKg: number;
    transportAddedKg: number;
  };
  logistics: {
    distanceMiles: number;
    estimatedCostPerLoad: number;
    backhaulAvailable: boolean;
    backhaulSavingsPercent?: number;
    hazmatRequired: boolean;
    hazmatClass?: string;
    tripsPerMonth: number;
  };
}

export const matchResults: MatchResult[] = [
  // ─── LUMBER MILL MATCHES ───────────────────────────────────────────
  {
    id: 'lm-match-1',
    wasteListingId: 'lumber-mill',
    rank: 1,
    company: 'BuildRight Pallets Co.',
    location: 'Covington, GA',
    distance: 38,
    overallScore: 92,
    scoreBreakdown: {
      materialCompatibility: 98,
      logisticsFeasibility: 85,
      timingAlignment: 96,
      netCarbonBenefit: 88,
    },
    needs: 'Untreated softwood feedstock for pallet manufacturing, 30+ tons/month',
    whyItWorks:
      "Untreated pine sawdust matches BuildRight's feedstock spec for economy-grade pallets with no preprocessing required. The 38-mile transport distance adds only 228 kg CO₂/month versus 16,000 kg avoided from displacing virgin lumber — a 70:1 benefit ratio. Continuous supply from the mill aligns with BuildRight's uninterrupted production schedule.",
    knowledgeGraphPath: [
      'Pine sawdust (EWC 03 01 05)',
      'Lignocellulosic particulate feedstock',
      'Compressed wood product manufacturing',
      'Pallet / structural board production',
    ],
    pathwayType: 'direct',
    impact: {
      co2AvoidedKg: 15772,
      waterSavedL: 20000000,
      landfillDivertedTons: 40,
      economicValueUSD: 3200,
    },
    impactBreakdown: {
      disposalAvoidedKg: 4800,
      virginAvoidedKg: 16000,
      transportAddedKg: 228,
    },
    logistics: {
      distanceMiles: 38,
      estimatedCostPerLoad: 420,
      backhaulAvailable: true,
      backhaulSavingsPercent: 40,
      hazmatRequired: false,
      tripsPerMonth: 4,
    },
  },
  {
    id: 'lm-match-2',
    wasteListingId: 'lumber-mill',
    rank: 2,
    company: 'GreenFuel Pellets LLC',
    location: 'Cartersville, GA',
    distance: 28,
    overallScore: 87,
    scoreBreakdown: {
      materialCompatibility: 92,
      logisticsFeasibility: 91,
      timingAlignment: 88,
      netCarbonBenefit: 76,
    },
    needs: 'Untreated wood fiber for biomass pellet production, 20–50 tons/month',
    whyItWorks:
      "Pine sawdust's low moisture content (<12%) and consistent particle size make it ideal for pelletization without costly pre-drying. GreenFuel's compressed biomass pellets displace coal in industrial boilers, achieving an 85% lifecycle CO₂ reduction per BTU. The 28-mile haul is below GreenFuel's 35-mile viability threshold, confirmed by logistics scoring.",
    knowledgeGraphPath: [
      'Pine sawdust (EWC 03 01 05)',
      'Lignocellulosic biomass feedstock',
      'Pelletization / densification process',
      'Biomass energy — industrial boiler fuel',
    ],
    pathwayType: 'energy',
    impact: {
      co2AvoidedKg: 9560,
      waterSavedL: 10000000,
      landfillDivertedTons: 25,
      economicValueUSD: 2500,
    },
    impactBreakdown: {
      disposalAvoidedKg: 3000,
      virginAvoidedKg: 7000,
      transportAddedKg: 440,
    },
    logistics: {
      distanceMiles: 28,
      estimatedCostPerLoad: 310,
      backhaulAvailable: false,
      hazmatRequired: false,
      tripsPerMonth: 3,
    },
  },
  {
    id: 'lm-match-3',
    wasteListingId: 'lumber-mill',
    rank: 3,
    company: 'Appalachian Mushroom Farms',
    location: 'Canton, GA',
    distance: 22,
    overallScore: 81,
    scoreBreakdown: {
      materialCompatibility: 88,
      logisticsFeasibility: 94,
      timingAlignment: 79,
      netCarbonBenefit: 65,
    },
    needs: 'Untreated hardwood/softwood sawdust for oyster and shiitake mushroom substrate, 5–10 tons/month',
    whyItWorks:
      "Untreated pine sawdust — when supplemented with bran at a 4:1 ratio — functions as a premium mushroom growing substrate. The knowledge graph identified this cross-industry pathway by linking EWC 03 01 05 to agricultural substrate inputs documented in 12 USDA cultivation studies. Small volumes (5–10 tons/month) make this a secondary outlet that absorbs overflow while BuildRight Pallets takes priority volume.",
    knowledgeGraphPath: [
      'Pine sawdust (EWC 03 01 05)',
      'Lignocellulosic growth medium',
      'Mycological substrate formulation',
      'Specialty mushroom cultivation (Pleurotus spp.)',
    ],
    pathwayType: 'agricultural',
    impact: {
      co2AvoidedKg: 3940,
      waterSavedL: 3750000,
      landfillDivertedTons: 7.5,
      economicValueUSD: 1800,
    },
    impactBreakdown: {
      disposalAvoidedKg: 900,
      virginAvoidedKg: 3000,
      transportAddedKg: 166,
    },
    logistics: {
      distanceMiles: 22,
      estimatedCostPerLoad: 180,
      backhaulAvailable: true,
      backhaulSavingsPercent: 25,
      hazmatRequired: false,
      tripsPerMonth: 2,
    },
  },
  {
    id: 'lm-match-4',
    wasteListingId: 'lumber-mill',
    rank: 4,
    company: 'TerraChar Biocarbon',
    location: 'Rome, GA',
    distance: 55,
    overallScore: 74,
    scoreBreakdown: {
      materialCompatibility: 85,
      logisticsFeasibility: 58,
      timingAlignment: 82,
      netCarbonBenefit: 95,
    },
    needs: 'Dry lignocellulosic feedstock for pyrolysis biochar production, 15–30 tons/month',
    whyItWorks:
      "This is a novel cross-sector pathway discovered via multi-hop knowledge graph traversal: pine sawdust → pyrolysis feedstock → biochar soil amendment → carbon sequestration credit. TerraChar converts sawdust at 450°C in an oxygen-limited kiln, producing biochar that sequesters ~300 kg CO₂-equivalent per ton in agricultural soils for 100+ years. The carbon benefit score of 95 is the highest of any lumber mill match, but the 55-mile distance reduces logistics feasibility to 58.",
    knowledgeGraphPath: [
      'Pine sawdust (EWC 03 01 05)',
      'Dry lignocellulosic pyrolysis feedstock',
      'Slow pyrolysis (450°C, O₂-limited)',
      'Biochar soil amendment',
      'Soil carbon sequestration + agri productivity gain',
    ],
    pathwayType: 'novel',
    impact: {
      co2AvoidedKg: 22000,
      waterSavedL: 7500000,
      landfillDivertedTons: 20,
      economicValueUSD: 4100,
    },
    impactBreakdown: {
      disposalAvoidedKg: 2400,
      virginAvoidedKg: 8000,
      transportAddedKg: 500,
    },
    logistics: {
      distanceMiles: 55,
      estimatedCostPerLoad: 610,
      backhaulAvailable: false,
      hazmatRequired: false,
      tripsPerMonth: 3,
    },
  },

  // ─── PLASTICS FACTORY MATCHES ──────────────────────────────────────
  {
    id: 'pf-match-1',
    wasteListingId: 'plastics-factory',
    rank: 1,
    company: 'Nexus Pipe & Fittings',
    location: 'Gainesville, GA',
    distance: 52,
    overallScore: 94,
    scoreBreakdown: {
      materialCompatibility: 99,
      logisticsFeasibility: 88,
      timingAlignment: 95,
      netCarbonBenefit: 96,
    },
    needs: 'Post-industrial HDPE regrind for non-pressure drain pipe extrusion, 10–20 tons/month',
    whyItWorks:
      "Post-industrial HDPE scrap with consistent MFI (0.3–1.0) is spec-compliant for ASTM D3350 non-pressure pipe without recompounding. Nexus confirmed this via a 3-ton trial run in Q3. Using post-industrial regrind saves 2.1 kg CO₂ per kg vs. virgin HDPE — one of the highest carbon-intensity materials in the knowledge graph. The clean-sorted condition eliminates the 15% yield loss typical of post-consumer HDPE.",
    knowledgeGraphPath: [
      'Post-industrial HDPE scrap (EWC 07 02 13)',
      'Clean thermoplastic regrind',
      'Single-material HDPE extrusion feedstock',
      'Non-pressure drainage pipe manufacturing',
    ],
    pathwayType: 'direct',
    impact: {
      co2AvoidedKg: 29940,
      waterSavedL: 2100000,
      landfillDivertedTons: 15,
      economicValueUSD: 8250,
    },
    impactBreakdown: {
      disposalAvoidedKg: 600,
      virginAvoidedKg: 31500,
      transportAddedKg: 2160,
    },
    logistics: {
      distanceMiles: 52,
      estimatedCostPerLoad: 580,
      backhaulAvailable: true,
      backhaulSavingsPercent: 35,
      hazmatRequired: false,
      tripsPerMonth: 4,
    },
  },
  {
    id: 'pf-match-2',
    wasteListingId: 'plastics-factory',
    rank: 2,
    company: 'Stride Outdoor Products',
    location: 'Douglasville, GA',
    distance: 31,
    overallScore: 89,
    scoreBreakdown: {
      materialCompatibility: 94,
      logisticsFeasibility: 93,
      timingAlignment: 87,
      netCarbonBenefit: 82,
    },
    needs: 'HDPE regrind for injection-molded outdoor furniture and planters, 5–12 tons/month',
    whyItWorks:
      "Stride's mold tooling accepts HDPE up to 20% regrind blended with virgin pellets — this waste stream meets purity spec without blending, allowing up to 100% regrind use for their non-structural planter line. At 31 miles with confirmed backhaul via their Atlanta-bound delivery trucks, net logistics cost drops to ~$180/load. This pathway diverts 12 tons/month from landfill at 83% lower embodied carbon than virgin HDPE.",
    knowledgeGraphPath: [
      'Post-industrial HDPE scrap (EWC 07 02 13)',
      'Injection-grade thermoplastic regrind',
      'Blow/injection molding feedstock',
      'Non-structural plastic consumer goods',
    ],
    pathwayType: 'direct',
    impact: {
      co2AvoidedKg: 24378,
      waterSavedL: 1680000,
      landfillDivertedTons: 12,
      economicValueUSD: 6600,
    },
    impactBreakdown: {
      disposalAvoidedKg: 480,
      virginAvoidedKg: 25200,
      transportAddedKg: 302,
    },
    logistics: {
      distanceMiles: 31,
      estimatedCostPerLoad: 180,
      backhaulAvailable: true,
      backhaulSavingsPercent: 38,
      hazmatRequired: false,
      tripsPerMonth: 4,
    },
  },
  {
    id: 'pf-match-3',
    wasteListingId: 'plastics-factory',
    rank: 3,
    company: 'Georgia Road Recyclers',
    location: 'Macon, GA',
    distance: 78,
    overallScore: 71,
    scoreBreakdown: {
      materialCompatibility: 91,
      logisticsFeasibility: 52,
      timingAlignment: 79,
      netCarbonBenefit: 62,
    },
    needs: 'Mixed HDPE/LDPE regrind for composite lumber and plastic-wood decking, 20–40 tons/month',
    whyItWorks:
      "This novel pathway blends HDPE scrap with reclaimed wood fiber to produce composite decking boards — a direct substitute for tropical hardwood lumber. While the 78-mile distance drops logistics feasibility to 52 (near our filter threshold), the high-volume need (20–40 tons/month) makes consolidated truckloads viable. The knowledge graph flagged this pathway from a W2RKG cross-sector link connecting plastic waste to construction materials.",
    knowledgeGraphPath: [
      'Post-industrial HDPE scrap (EWC 07 02 13)',
      'Thermoplastic matrix material',
      'Wood-plastic composite (WPC) compounding',
      'Composite decking / structural lumber substitute',
    ],
    pathwayType: 'novel',
    impact: {
      co2AvoidedKg: 28490,
      waterSavedL: 2520000,
      landfillDivertedTons: 15,
      economicValueUSD: 7800,
    },
    impactBreakdown: {
      disposalAvoidedKg: 600,
      virginAvoidedKg: 31500,
      transportAddedKg: 3610,
    },
    logistics: {
      distanceMiles: 78,
      estimatedCostPerLoad: 860,
      backhaulAvailable: false,
      hazmatRequired: false,
      tripsPerMonth: 3,
    },
  },

  // ─── CHEMICAL PLANT MATCHES ────────────────────────────────────────
  {
    id: 'cp-match-1',
    wasteListingId: 'chemical-plant',
    rank: 1,
    company: 'CleanSolv Recovery Inc.',
    location: 'Smyrna, GA',
    distance: 14,
    overallScore: 88,
    scoreBreakdown: {
      materialCompatibility: 93,
      logisticsFeasibility: 91,
      timingAlignment: 88,
      netCarbonBenefit: 80,
    },
    needs: 'Spent acetone ≥80% purity for fractional distillation recovery and resale as industrial-grade solvent',
    whyItWorks:
      "At 85% acetone purity, this stream exceeds CleanSolv's minimum feed specification of 75% for their vacuum distillation recovery system. Post-recovery acetone is sold as reclaimed industrial solvent at 65% of virgin price — creating revenue for both parties. The 14-mile transfer keeps transport emissions to just 41 kg CO₂/month. Hazardous classification (UN 1090, Class 3) is handled under CleanSolv's existing EPA permit.",
    knowledgeGraphPath: [
      'Spent acetone (EWC 14 06 01*)',
      'Recoverable halogen-free organic solvent (≥75% purity)',
      'Fractional distillation recovery stream',
      'Reclaimed industrial-grade acetone',
    ],
    pathwayType: 'industrial',
    impact: {
      co2AvoidedKg: 1466,
      waterSavedL: 53380,
      landfillDivertedTons: 2.73,
      economicValueUSD: 1820,
    },
    impactBreakdown: {
      disposalAvoidedKg: 408,
      virginAvoidedKg: 1508,
      transportAddedKg: 450,
    },
    logistics: {
      distanceMiles: 14,
      estimatedCostPerLoad: 680,
      backhaulAvailable: false,
      hazmatRequired: true,
      hazmatClass: 'Class 3 Flammable Liquid (UN 1090)',
      tripsPerMonth: 4,
    },
  },
  {
    id: 'cp-match-2',
    wasteListingId: 'chemical-plant',
    rank: 2,
    company: 'SurfPrep Industrial Cleaning',
    location: 'Norcross, GA',
    distance: 19,
    overallScore: 81,
    scoreBreakdown: {
      materialCompatibility: 86,
      logisticsFeasibility: 84,
      timingAlignment: 82,
      netCarbonBenefit: 72,
    },
    needs: 'Spent acetone for parts degreasing and surface preparation — tolerates lower purity (≥60%)',
    whyItWorks:
      "SurfPrep uses acetone for metal surface degreasing prior to coating — an application that tolerates water and trace organic contaminants without impact on adhesion performance. This 'down-cycling' use case consumes 150 gallons/week, matching half the supply. At 60% cost savings vs. virgin acetone, the economics are compelling for SurfPrep. Hazmat logistics via SurfPrep's licensed carrier are already established for their existing waste stream.",
    knowledgeGraphPath: [
      'Spent acetone ~85% purity (EWC 14 06 01*)',
      'Industrial degreasing solvent feedstock',
      'Metal surface preparation (pre-coating)',
      'Industrial parts cleaning application',
    ],
    pathwayType: 'industrial',
    impact: {
      co2AvoidedKg: 738,
      waterSavedL: 26775,
      landfillDivertedTons: 1.36,
      economicValueUSD: 910,
    },
    impactBreakdown: {
      disposalAvoidedKg: 204,
      virginAvoidedKg: 754,
      transportAddedKg: 220,
    },
    logistics: {
      distanceMiles: 19,
      estimatedCostPerLoad: 520,
      backhaulAvailable: true,
      backhaulSavingsPercent: 20,
      hazmatRequired: true,
      hazmatClass: 'Class 3 Flammable Liquid (UN 1090)',
      tripsPerMonth: 2,
    },
  },
  {
    id: 'cp-match-3',
    wasteListingId: 'chemical-plant',
    rank: 3,
    company: 'AltFuel Cement Works',
    location: 'Rockmart, GA',
    distance: 42,
    overallScore: 69,
    scoreBreakdown: {
      materialCompatibility: 78,
      logisticsFeasibility: 61,
      timingAlignment: 75,
      netCarbonBenefit: 63,
    },
    needs: 'High-BTU organic waste streams as supplemental fuel in cement kiln (co-processing)',
    whyItWorks:
      "Cement kilns co-process organic solvent waste as alternative fuel under EPA RCRA §261.4(a)(8), which is not incineration. Spent acetone has a heat value of ~31 MJ/kg — comparable to coal (29 MJ/kg). Co-processing avoids incineration costs while displacing coal fuel. Note: hazmat transport certificate required for this route, increasing per-transfer cost. Flagged as viable but logistics score (61) reflects the distance and regulatory overhead.",
    knowledgeGraphPath: [
      'Spent acetone (EWC 14 06 01*)',
      'High-BTU organic waste fuel (≥15 MJ/kg)',
      'Cement kiln co-processing (RCRA §261.4(a)(8))',
      'Coal displacement in clinker production',
    ],
    pathwayType: 'energy',
    impact: {
      co2AvoidedKg: 980,
      waterSavedL: 40800,
      landfillDivertedTons: 2.73,
      economicValueUSD: 640,
    },
    impactBreakdown: {
      disposalAvoidedKg: 408,
      virginAvoidedKg: 1508,
      transportAddedKg: 936,
    },
    logistics: {
      distanceMiles: 42,
      estimatedCostPerLoad: 1200,
      backhaulAvailable: false,
      hazmatRequired: true,
      hazmatClass: 'Class 3 Flammable Liquid (UN 1090) — manifest required',
      tripsPerMonth: 1,
    },
  },

  // ─── FOOD PROCESSING MATCHES ───────────────────────────────────────
  {
    id: 'fp-match-1',
    wasteListingId: 'food-processing',
    rank: 1,
    company: 'Piedmont Composting Co.',
    location: 'Alpharetta, GA',
    distance: 17,
    overallScore: 93,
    scoreBreakdown: {
      materialCompatibility: 98,
      logisticsFeasibility: 95,
      timingAlignment: 94,
      netCarbonBenefit: 86,
    },
    needs: 'Clean vegetable organic feedstock for commercial aerobic compost production, 20–40 tons/month',
    whyItWorks:
      "Clean vegetable trimmings are an ideal 'green' carbon-nitrogen input for compost — no sorting, no decontamination. The daily availability aligns with Piedmont's continuous feedstock need; their 5-day pickup schedule eliminates on-site storage concerns. At 17 miles, transport is negligible vs. the 9,600 kg CO₂/month avoided from eliminating landfill methane from 32 tons of organic waste.",
    knowledgeGraphPath: [
      'Vegetable trimmings (EWC 02 03 04)',
      'High-moisture organic feedstock (C:N ~25:1)',
      'Aerobic composting (windrow)',
      'Finished compost / soil amendment',
    ],
    pathwayType: 'agricultural',
    impact: {
      co2AvoidedKg: 12400,
      waterSavedL: 1600000,
      landfillDivertedTons: 32,
      economicValueUSD: 2240,
    },
    impactBreakdown: {
      disposalAvoidedKg: 9600,
      virginAvoidedKg: 3200,
      transportAddedKg: 400,
    },
    logistics: {
      distanceMiles: 17,
      estimatedCostPerLoad: 280,
      backhaulAvailable: true,
      backhaulSavingsPercent: 30,
      hazmatRequired: false,
      tripsPerMonth: 8,
    },
  },
  {
    id: 'fp-match-2',
    wasteListingId: 'food-processing',
    rank: 2,
    company: 'GreenGas Energy Partners',
    location: 'Marietta, GA',
    distance: 11,
    overallScore: 90,
    scoreBreakdown: {
      materialCompatibility: 96,
      logisticsFeasibility: 97,
      timingAlignment: 88,
      netCarbonBenefit: 81,
    },
    needs: 'High-moisture organic waste for anaerobic digestion biogas production, 10–50 tons/month',
    whyItWorks:
      "Vegetable trimmings have a biogas yield of ~0.4 m³ CH₄/kg VS — among the highest of food processing residuals. At 32 tons/month, this stream can generate ~12,000 kWh/month of electricity equivalent, displacing grid power. GreenGas is 11 miles away and has a tanker truck on an existing Kennesaw route, enabling near-zero incremental logistics cost. Tipping fee revenue creates a direct financial incentive for the food processor.",
    knowledgeGraphPath: [
      'Vegetable trimmings (EWC 02 03 04)',
      'High-moisture organic substrate (~80% water)',
      'Anaerobic digestion (mesophilic, CSTR)',
      'Biomethane / biogas → electricity generation',
    ],
    pathwayType: 'energy',
    impact: {
      co2AvoidedKg: 14480,
      waterSavedL: 1600000,
      landfillDivertedTons: 32,
      economicValueUSD: 3840,
    },
    impactBreakdown: {
      disposalAvoidedKg: 9600,
      virginAvoidedKg: 5280,
      transportAddedKg: 400,
    },
    logistics: {
      distanceMiles: 11,
      estimatedCostPerLoad: 210,
      backhaulAvailable: true,
      backhaulSavingsPercent: 45,
      hazmatRequired: false,
      tripsPerMonth: 8,
    },
  },
  {
    id: 'fp-match-3',
    wasteListingId: 'food-processing',
    rank: 3,
    company: 'Heritage Hill Farm',
    location: 'Cumming, GA',
    distance: 26,
    overallScore: 84,
    scoreBreakdown: {
      materialCompatibility: 90,
      logisticsFeasibility: 88,
      timingAlignment: 85,
      netCarbonBenefit: 73,
    },
    needs: 'Fresh vegetable by-products for livestock supplemental feed, 5–15 tons/month',
    whyItWorks:
      "Clean vegetable trimmings meet FDA 21 CFR Part 573 (supplemental animal feed) without processing — just direct delivery. Heritage Hill uses them as a 20–30% diet supplement for their grass-fed cattle, reducing purchased feed costs by $800/month. The knowledge graph linked this via a 2-hop path: food processing waste → FDA-cleared animal feed supplement → pasture-raised beef production. Daily freshness requirement makes proximity (26 miles) and the food processor's daily schedule a strong fit.",
    knowledgeGraphPath: [
      'Vegetable trimmings (EWC 02 03 04)',
      'FDA-cleared supplemental livestock feed',
      'Pasture cattle dietary supplement',
      'Grass-fed beef production (reduced purchased feed)',
    ],
    pathwayType: 'agricultural',
    impact: {
      co2AvoidedKg: 5870,
      waterSavedL: 500000,
      landfillDivertedTons: 8,
      economicValueUSD: 1600,
    },
    impactBreakdown: {
      disposalAvoidedKg: 2400,
      virginAvoidedKg: 3720,
      transportAddedKg: 250,
    },
    logistics: {
      distanceMiles: 26,
      estimatedCostPerLoad: 175,
      backhaulAvailable: false,
      hazmatRequired: false,
      tripsPerMonth: 4,
    },
  },
  {
    id: 'fp-match-4',
    wasteListingId: 'food-processing',
    rank: 4,
    company: 'NutriCycle BioExtract',
    location: 'Roswell, GA',
    distance: 20,
    overallScore: 77,
    scoreBreakdown: {
      materialCompatibility: 83,
      logisticsFeasibility: 89,
      timingAlignment: 77,
      netCarbonBenefit: 61,
    },
    needs: 'Vegetable peels and trimmings for pectin and natural pigment bioextraction, 3–8 tons/month',
    whyItWorks:
      "This is a novel high-value pathway discovered through a 3-hop knowledge graph traversal: vegetable waste → phytochemical source → bioextraction feedstock → specialty food ingredients. NutriCycle extracts natural food-grade pigments (lycopene from tomato peels, anthocyanins from beet trimmings) for the nutraceutical market at 10–15× the commodity waste value. While volumes are lower (3–8 tons), the economic value per ton is significantly higher — up to $400/ton vs. $70/ton for compost.",
    knowledgeGraphPath: [
      'Vegetable trimmings (EWC 02 03 04)',
      'Phytochemical-rich organic feedstock',
      'Solvent/enzyme bioextraction',
      'Food-grade natural pigments & nutraceuticals',
      'Specialty ingredient market',
    ],
    pathwayType: 'novel',
    impact: {
      co2AvoidedKg: 1843,
      waterSavedL: 250000,
      landfillDivertedTons: 5,
      economicValueUSD: 2000,
    },
    impactBreakdown: {
      disposalAvoidedKg: 1500,
      virginAvoidedKg: 500,
      transportAddedKg: 157,
    },
    logistics: {
      distanceMiles: 20,
      estimatedCostPerLoad: 120,
      backhaulAvailable: true,
      backhaulSavingsPercent: 22,
      hazmatRequired: false,
      tripsPerMonth: 2,
    },
  },
];

export function getMatchesForListing(listingId: string): MatchResult[] {
  return matchResults
    .filter((m) => m.wasteListingId === listingId)
    .sort((a, b) => a.rank - b.rank);
}
