export type NodeType = 'waste' | 'process' | 'resource' | 'industry';

export interface KGNode {
  id: string;
  label: string;
  type: NodeType;
  subtitle?: string;
  ewcCode?: string;
  category?: string;
  description?: string;
}

export interface KGEdge {
  source: string;
  target: string;
  label?: string;
  weight: number; // 1-3, affects line thickness
}

export const kgNodes: KGNode[] = [
  // ── WASTE INPUTS ──────────────────────────────────────────────────
  { id: 'w-sawdust', label: 'Pine Sawdust', type: 'waste', subtitle: 'EWC 03 01 05', category: 'Wood/Biomass', description: 'Untreated softwood sawdust & shavings from lumber milling. ~40 tons/month, continuous.' },
  { id: 'w-hdpe', label: 'HDPE Scrap', type: 'waste', subtitle: 'EWC 07 02 13', category: 'Plastics', description: 'Post-industrial HDPE regrind, clean sorted. MFI 0.3–1.0. ~15 tons/month.' },
  { id: 'w-acetone', label: 'Spent Acetone', type: 'waste', subtitle: 'EWC 14 06 01*', category: 'Solvents', description: '~85% acetone purity from metal cleaning ops. 200 gal/week. Hazardous Class 3.' },
  { id: 'w-vegwaste', label: 'Vegetable Trimmings', type: 'waste', subtitle: 'EWC 02 03 04', category: 'Organic', description: 'Clean vegetable peels & trimmings from food processing. 8 tons/week, daily.' },
  { id: 'w-steel', label: 'Steel Scrap', type: 'waste', subtitle: 'EWC 19 12 02', category: 'Metals', description: 'Ferrous scrap from manufacturing operations. Sorter-grade, 95%+ purity.' },
  { id: 'w-aluminum', label: 'Aluminum Dross', type: 'waste', subtitle: 'EWC 10 03 15*', category: 'Metals', description: 'Aluminum dross from smelting. Contains 40–70% recoverable aluminum oxide.' },
  { id: 'w-textile', label: 'Textile Offcuts', type: 'waste', subtitle: 'EWC 04 02 21', category: 'Textiles', description: 'Pre-consumer cotton/polyester blend offcuts from apparel manufacturing.' },
  { id: 'w-cardboard', label: 'Cardboard Waste', type: 'waste', subtitle: 'EWC 15 01 01', category: 'Paper', description: 'Clean OCC (Old Corrugated Containers) from distribution centers.' },
  { id: 'w-rubber', label: 'Rubber Waste', type: 'waste', subtitle: 'EWC 19 12 04', category: 'Rubber', description: 'Post-industrial EPDM and natural rubber trimmings.' },

  // ── PROCESSING NODES ──────────────────────────────────────────────
  { id: 'p-pelletize', label: 'Pelletization', type: 'process', description: 'Compression of biomass into dense fuel pellets. Requires <12% moisture content.' },
  { id: 'p-pyrolysis', label: 'Slow Pyrolysis', type: 'process', description: 'Thermal decomposition at 400–550°C in oxygen-limited kiln. Produces biochar + syngas.' },
  { id: 'p-anaerobic', label: 'Anaerobic Digestion', type: 'process', description: 'Mesophilic AD in CSTR reactor. Converts organic matter to biomethane + digestate.' },
  { id: 'p-compost', label: 'Aerobic Composting', type: 'process', description: 'Windrow composting. C:N ratio 25–30:1. 8–12 week cycle to finished compost.' },
  { id: 'p-distill', label: 'Fractional Distillation', type: 'process', description: 'Vacuum distillation recovers 92–96% pure acetone from spent solvent streams.' },
  { id: 'p-extrude', label: 'Plastic Extrusion', type: 'process', description: 'Melt extrusion of HDPE regrind into pipes, sheets, or profiles.' },
  { id: 'p-compound', label: 'WPC Compounding', type: 'process', description: 'Twin-screw compounding of HDPE with wood fiber to produce WPC pellets.' },
  { id: 'p-smelt', label: 'Electric Arc Smelting', type: 'process', description: 'EAF recycling of ferrous scrap. 74% lower CO₂ than virgin steel production.' },
  { id: 'p-refine', label: 'Aluminum Refining', type: 'process', description: 'Thermal recovery of Al₂O₃ from dross. Produces secondary aluminum ingot.' },
  { id: 'p-bioextract', label: 'Bioextraction', type: 'process', description: 'Enzyme/solvent extraction of phytochemicals from plant-based food waste.' },
  { id: 'p-coprocess', label: 'Kiln Co-Processing', type: 'process', description: 'High-BTU waste streams used as supplemental fuel in cement kilns (RCRA §261.4(a)(8)).' },
  { id: 'p-paper-mill', label: 'Paper Repulping', type: 'process', description: 'Hydropulping of OCC fiber into secondary paper pulp for board manufacturing.' },
  { id: 'p-devulc', label: 'Devulcanization', type: 'process', description: 'Chemical/microwave devulcanization restores rubber elasticity for reprocessing.' },

  // ── RESOURCE OUTPUTS ──────────────────────────────────────────────
  { id: 'r-pellets', label: 'Biomass Pellets', type: 'resource', description: 'EN-plus A1 grade pellets, 17–19 MJ/kg. Displaces coal in industrial boilers.' },
  { id: 'r-biochar', label: 'Biochar', type: 'resource', description: 'Stable soil amendment with 80%+ carbon content. Sequesters ~300 kg CO₂-eq/ton for 100+ years.' },
  { id: 'r-biogas', label: 'Biomethane / Biogas', type: 'resource', description: 'Biogas yield ~0.4 m³ CH₄/kg VS. Can be upgraded to pipeline-grade biomethane.' },
  { id: 'r-compost', label: 'Finished Compost', type: 'resource', description: 'OMRI-listed soil amendment. Replaces synthetic fertilizers at $180–220/ton.' },
  { id: 'r-acetone', label: 'Recovered Acetone', type: 'resource', description: 'Industrial-grade solvent, 92–96% purity. Sold at 65% of virgin price.' },
  { id: 'r-hdpe', label: 'HDPE Regrind', type: 'resource', description: 'ASTM D3350-compliant regrind for pipe and product extrusion.' },
  { id: 'r-wpc', label: 'WPC Composite', type: 'resource', description: 'Wood-plastic composite decking boards. Direct substitute for tropical hardwood.' },
  { id: 'r-steel', label: 'Recycled Steel', type: 'resource', description: 'Secondary steel billet at 26% of virgin production CO₂ intensity.' },
  { id: 'r-al2o3', label: 'Recovered Al₂O₃', type: 'resource', description: 'High-purity alumina (96%+) for refractory and abrasive applications.' },
  { id: 'r-pigments', label: 'Natural Pigments', type: 'resource', description: 'Food-grade lycopene, anthocyanin, and beta-carotene extracts. $400–600/ton.' },
  { id: 'r-substrate', label: 'Mushroom Substrate', type: 'resource', description: 'Sawdust-based growing medium for Pleurotus and Lentinula spp. cultivation.' },
  { id: 'r-feed', label: 'Livestock Feed', type: 'resource', description: 'FDA 21 CFR Part 573 compliant supplemental animal feed. Reduces purchased feed cost.' },
  { id: 'r-pulp', label: 'Secondary Pulp', type: 'resource', description: 'Recycled fiber pulp for corrugated board and paperboard manufacturing.' },
  { id: 'r-rubber', label: 'Reclaimed Rubber', type: 'resource', description: 'Devulcanized rubber for blending into new compound at 20–30% substitution.' },
  { id: 'r-digestate', label: 'Digestate', type: 'resource', description: 'Nutrient-rich liquid fertilizer from AD process. N-P-K comparable to mineral fertilizer.' },

  // ── INDUSTRY END-USES ─────────────────────────────────────────────
  { id: 'i-pallets', label: 'Pallet Mfg.', type: 'industry', description: 'BuildRight Pallets Co. — economy-grade pallets from compressed wood fiber.' },
  { id: 'i-bioenergy', label: 'Biomass Energy', type: 'industry', description: 'Industrial boilers displacing coal with pellet fuel. GreenFuel Pellets LLC.' },
  { id: 'i-ag', label: 'Agriculture', type: 'industry', description: 'Soil amendment, crop nutrition, and reduced synthetic fertilizer use.' },
  { id: 'i-mushrm', label: 'Mushroom Farming', type: 'industry', description: 'Appalachian Mushroom Farms — specialty oyster and shiitake cultivation.' },
  { id: 'i-cleaning', label: 'Industrial Cleaning', type: 'industry', description: 'SurfPrep Industrial Cleaning — metal degreasing and surface prep.' },
  { id: 'i-pipe', label: 'Pipe Extrusion', type: 'industry', description: 'Nexus Pipe & Fittings — ASTM non-pressure drainage pipe.' },
  { id: 'i-furniture', label: 'Outdoor Furniture', type: 'industry', description: 'Stride Outdoor Products — planters, benches, outdoor decking.' },
  { id: 'i-construct', label: 'Construction', type: 'industry', description: 'Composite decking, cladding, and structural lumber substitutes.' },
  { id: 'i-steel-mfg', label: 'Steel Manufacturing', type: 'industry', description: 'Secondary steel for automotive, construction, and appliance sectors.' },
  { id: 'i-refract', label: 'Refractory Mfg.', type: 'industry', description: 'High-temp refractory bricks and crucibles for metallurgical applications.' },
  { id: 'i-nutra', label: 'Nutraceuticals', type: 'industry', description: 'NutriCycle BioExtract — natural food colorants and functional ingredients.' },
  { id: 'i-cement', label: 'Cement Production', type: 'industry', description: 'AltFuel Cement Works — solvent co-processing displaces coal in kiln.' },
  { id: 'i-livestock', label: 'Livestock Farming', type: 'industry', description: 'Heritage Hill Farm — grass-fed cattle supplemental feeding.' },
  { id: 'i-board', label: 'Board Mfg.', type: 'industry', description: 'Corrugated board and paperboard production from secondary fiber.' },
  { id: 'i-auto', label: 'Automotive', type: 'industry', description: 'Reclaimed rubber blended into seals, gaskets, and vibration dampers.' },
  { id: 'i-carbon', label: 'Carbon Credits', type: 'industry', description: 'Verified carbon sequestration via biochar soil application. TerraChar Biocarbon.' },
];

export const kgEdges: KGEdge[] = [
  // Sawdust pathways
  { source: 'w-sawdust', target: 'p-pelletize', label: 'feedstock', weight: 3 },
  { source: 'w-sawdust', target: 'p-pyrolysis', label: 'feedstock', weight: 2 },
  { source: 'w-sawdust', target: 'i-pallets', label: 'direct reuse', weight: 3 },
  { source: 'w-sawdust', target: 'r-substrate', label: 'growing medium', weight: 2 },
  { source: 'p-pelletize', target: 'r-pellets', label: 'produces', weight: 3 },
  { source: 'p-pyrolysis', target: 'r-biochar', label: 'produces', weight: 2 },
  { source: 'r-pellets', target: 'i-bioenergy', label: 'fuel', weight: 3 },
  { source: 'r-biochar', target: 'i-ag', label: 'soil amendment', weight: 2 },
  { source: 'r-biochar', target: 'i-carbon', label: 'sequestration', weight: 2 },
  { source: 'r-substrate', target: 'i-mushrm', label: 'growing medium', weight: 2 },
  { source: 'w-cardboard', target: 'p-compound', label: 'fiber input', weight: 1 },
  { source: 'w-sawdust', target: 'p-compound', label: 'fiber input', weight: 2 },

  // HDPE pathways
  { source: 'w-hdpe', target: 'p-extrude', label: 'regrind feed', weight: 3 },
  { source: 'w-hdpe', target: 'p-compound', label: 'matrix resin', weight: 2 },
  { source: 'p-extrude', target: 'r-hdpe', label: 'produces', weight: 3 },
  { source: 'p-compound', target: 'r-wpc', label: 'produces', weight: 2 },
  { source: 'r-hdpe', target: 'i-pipe', label: 'feedstock', weight: 3 },
  { source: 'r-hdpe', target: 'i-furniture', label: 'feedstock', weight: 2 },
  { source: 'r-wpc', target: 'i-construct', label: 'lumber sub.', weight: 2 },
  { source: 'r-wpc', target: 'i-furniture', label: 'decking', weight: 1 },

  // Acetone pathways
  { source: 'w-acetone', target: 'p-distill', label: 'recovery feed', weight: 3 },
  { source: 'w-acetone', target: 'i-cleaning', label: 'degreasing', weight: 2 },
  { source: 'w-acetone', target: 'p-coprocess', label: 'fuel feed', weight: 1 },
  { source: 'p-distill', target: 'r-acetone', label: 'recovers', weight: 3 },
  { source: 'r-acetone', target: 'i-cleaning', label: 'solvent', weight: 2 },
  { source: 'p-coprocess', target: 'i-cement', label: 'alt. fuel', weight: 2 },

  // Vegetable trimmings pathways
  { source: 'w-vegwaste', target: 'p-anaerobic', label: 'substrate', weight: 3 },
  { source: 'w-vegwaste', target: 'p-compost', label: 'feedstock', weight: 3 },
  { source: 'w-vegwaste', target: 'p-bioextract', label: 'phytochem. src', weight: 2 },
  { source: 'w-vegwaste', target: 'i-livestock', label: 'direct feed', weight: 2 },
  { source: 'p-anaerobic', target: 'r-biogas', label: 'produces', weight: 3 },
  { source: 'p-anaerobic', target: 'r-digestate', label: 'co-product', weight: 2 },
  { source: 'p-compost', target: 'r-compost', label: 'produces', weight: 3 },
  { source: 'p-bioextract', target: 'r-pigments', label: 'produces', weight: 2 },
  { source: 'r-biogas', target: 'i-bioenergy', label: 'energy', weight: 3 },
  { source: 'r-compost', target: 'i-ag', label: 'fertilizer', weight: 3 },
  { source: 'r-digestate', target: 'i-ag', label: 'fertilizer', weight: 2 },
  { source: 'r-pigments', target: 'i-nutra', label: 'ingredient', weight: 2 },
  { source: 'i-livestock', target: 'i-ag', label: 'manure loop', weight: 1 },

  // Steel pathways
  { source: 'w-steel', target: 'p-smelt', label: 'feedstock', weight: 3 },
  { source: 'p-smelt', target: 'r-steel', label: 'produces', weight: 3 },
  { source: 'r-steel', target: 'i-steel-mfg', label: 'billet', weight: 3 },
  { source: 'r-steel', target: 'i-construct', label: 'rebar/struct.', weight: 2 },

  // Aluminum pathways
  { source: 'w-aluminum', target: 'p-refine', label: 'recovery feed', weight: 3 },
  { source: 'p-refine', target: 'r-al2o3', label: 'produces', weight: 3 },
  { source: 'r-al2o3', target: 'i-refract', label: 'raw material', weight: 3 },
  { source: 'r-al2o3', target: 'i-steel-mfg', label: 'flux agent', weight: 1 },

  // Textile pathways
  { source: 'w-textile', target: 'i-construct', label: 'insulation', weight: 1 },
  { source: 'w-textile', target: 'i-auto', label: 'padding', weight: 1 },

  // Cardboard pathways
  { source: 'w-cardboard', target: 'p-paper-mill', label: 'fiber feed', weight: 3 },
  { source: 'p-paper-mill', target: 'r-pulp', label: 'produces', weight: 3 },
  { source: 'r-pulp', target: 'i-board', label: 'fiber', weight: 3 },

  // Rubber pathways
  { source: 'w-rubber', target: 'p-devulc', label: 'feedstock', weight: 2 },
  { source: 'p-devulc', target: 'r-rubber', label: 'produces', weight: 2 },
  { source: 'r-rubber', target: 'i-auto', label: 'compound blend', weight: 2 },
  { source: 'r-rubber', target: 'i-construct', label: 'sealants', weight: 1 },

  // Cross-sector (novel multi-hop pathways)
  { source: 'r-biochar', target: 'i-ag', label: 'carbon storage', weight: 2 },
  { source: 'i-ag', target: 'r-compost', label: 'closed loop', weight: 1 },
];

// Color config by node type
export const nodeColors: Record<NodeType, { fill: string; stroke: string; text: string }> = {
  waste: { fill: '#1f0a2a', stroke: '#c084fc', text: '#d8b4fe' },
  process: { fill: '#0a2a2a', stroke: '#2dd4bf', text: '#5eead4' },
  resource: { fill: '#2a0a1f', stroke: '#f472b6', text: '#f9a8d4' },
  industry: { fill: '#0f1a2a', stroke: '#38bdf8', text: '#7dd3fc' },
};
