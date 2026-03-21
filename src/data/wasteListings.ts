export interface WasteListing {
  id: string;
  company: string;
  location: string;
  lat: number;
  lng: number;
  description: string;
  quantity: string;
  frequency: string;
  hazardous: boolean;
  ewcCode: string;
  category: string;
  subcategory: string;
  grade: string;
  hazardClass: string;
  physicalState: string;
  confidence: number;
  icon: string;
}

export const wasteListings: WasteListing[] = [
  {
    id: 'lumber-mill',
    company: 'Southeast Lumber Mill',
    location: 'Marietta, GA',
    lat: 33.9526,
    lng: -84.5499,
    description:
      'We produce about 40 tons/month of sawdust and wood shavings from our lumber mill. Untreated softwood, mostly pine. Available continuously.',
    quantity: '40 tons/month',
    frequency: 'Continuous',
    hazardous: false,
    ewcCode: '03 01 05',
    category: 'Wood / Biomass',
    subcategory: 'Sawdust & Shavings',
    grade: 'Untreated softwood (pine)',
    hazardClass: 'Non-hazardous',
    physicalState: 'Solid (particulate)',
    confidence: 97.2,
    icon: '🌲',
  },
  {
    id: 'plastics-factory',
    company: 'Atlanta Plastics Factory',
    location: 'Atlanta, GA',
    lat: 33.749,
    lng: -84.388,
    description:
      '15 tons/month of HDPE scrap, post-industrial, clean sorted. Consistent melt flow index, no contaminants. Available in weekly batches.',
    quantity: '15 tons/month',
    frequency: 'Weekly batches',
    hazardous: false,
    ewcCode: '07 02 13',
    category: 'Plastics',
    subcategory: 'Post-Industrial HDPE Scrap',
    grade: 'Clean sorted HDPE (MFI 0.3–1.0)',
    hazardClass: 'Non-hazardous',
    physicalState: 'Solid (granules/regrind)',
    confidence: 99.1,
    icon: '🏭',
  },
  {
    id: 'chemical-plant',
    company: 'Chemical Processing Plant',
    location: 'Decatur, GA',
    lat: 33.7748,
    lng: -84.2963,
    description:
      '200 gallons/week of spent acetone solvent from cleaning operations. Approximately 85% acetone purity, water and trace organics as contaminants.',
    quantity: '200 gal/week (~628 kg)',
    frequency: 'Weekly',
    hazardous: true,
    ewcCode: '14 06 01*',
    category: 'Solvents / Chemicals',
    subcategory: 'Spent Halogen-Free Organic Solvents',
    grade: '~85% acetone, water/trace organics',
    hazardClass: 'Hazardous — Flammable Liquid (Class 3)',
    physicalState: 'Liquid',
    confidence: 94.7,
    icon: '⚗️',
  },
  {
    id: 'food-processing',
    company: 'Food Processing Facility',
    location: 'Kennesaw, GA',
    lat: 34.0234,
    lng: -84.6155,
    description:
      '8 tons/week of organic waste — vegetable trimmings and peels from food production line. Clean, fresh, no meat products. Available daily.',
    quantity: '8 tons/week (~32 tons/month)',
    frequency: 'Daily',
    hazardous: false,
    ewcCode: '02 03 04',
    category: 'Organic Waste',
    subcategory: 'Vegetable Processing Residues',
    grade: 'Clean vegetable trimmings & peels',
    hazardClass: 'Non-hazardous',
    physicalState: 'Solid (moist organic)',
    confidence: 98.5,
    icon: '🥦',
  },
];
