export const EMISSIONS_FACTORS = {
  // kg CO₂ per kg of material (virgin production)
  virgin_production: {
    wood: 0.4,
    plastic_hdpe: 2.1,
    steel: 1.85,
    aluminum: 8.4,
    concrete: 0.15,
    textile: 1.2,
    organic: 0.1,
    chemical_acetone: 2.4,
  },
  // kg CO₂ per kg (landfill disposal including methane)
  disposal: {
    wood: 0.12,
    plastic_hdpe: 0.04,
    steel: 0.05,
    aluminum: 0.07,
    organic: 0.3,
    chemical: 0.15,
  },
  // Transport: kg CO₂ per ton-mile (EPA heavy-duty truck)
  transport_per_ton_mile: 0.162,
  // Water intensity: liters per kg of virgin material
  water_intensity: {
    wood: 500,
    plastic_hdpe: 140,
    steel: 20,
    aluminum: 1200,
    textile: 10000,
    organic: 50,
    chemical_acetone: 85,
  },
} as const;

// Helper: compute net CO₂ avoided
// weight_kg: weight of material in kg
// material_type: key in virgin_production
// distance_miles: one-way transport distance
// trips: number of trips (usually 2 for round trip consideration, but often 1 for one-way)
export function computeImpact(
  weight_kg: number,
  virgin_key: keyof typeof EMISSIONS_FACTORS.virgin_production,
  disposal_key: keyof typeof EMISSIONS_FACTORS.disposal,
  distance_miles: number,
  trips: number = 2
) {
  const weight_tons = weight_kg / 1000;
  const disposal_avoided = EMISSIONS_FACTORS.disposal[disposal_key] * weight_kg;
  const virgin_avoided = EMISSIONS_FACTORS.virgin_production[virgin_key] * weight_kg;
  const transport_added = EMISSIONS_FACTORS.transport_per_ton_mile * weight_tons * distance_miles * trips;
  const net_co2 = disposal_avoided + virgin_avoided - transport_added;
  const water_saved = EMISSIONS_FACTORS.water_intensity[virgin_key as keyof typeof EMISSIONS_FACTORS.water_intensity] * weight_kg;
  return {
    disposal_avoided_kg: Math.round(disposal_avoided),
    virgin_avoided_kg: Math.round(virgin_avoided),
    transport_added_kg: Math.round(transport_added),
    net_co2_kg: Math.round(net_co2),
    water_saved_liters: Math.round(water_saved),
  };
}
