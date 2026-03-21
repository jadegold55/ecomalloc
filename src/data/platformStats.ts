export interface MonthlyStats {
  month: string;
  wasteDivertedTons: number;
  co2AvoidedTonnes: number;
  matchesMade: number;
  waterConservedML: number; // megalitres
  economicValueUSD: number;
}

export const monthlyStats: MonthlyStats[] = [
  { month: 'Apr', wasteDivertedTons: 312,  co2AvoidedTonnes: 198,  matchesMade: 14, waterConservedML: 48.2,  economicValueUSD: 44800 },
  { month: 'May', wasteDivertedTons: 487,  co2AvoidedTonnes: 309,  matchesMade: 22, waterConservedML: 75.1,  economicValueUSD: 69700 },
  { month: 'Jun', wasteDivertedTons: 644,  co2AvoidedTonnes: 408,  matchesMade: 29, waterConservedML: 99.2,  economicValueUSD: 92000 },
  { month: 'Jul', wasteDivertedTons: 810,  co2AvoidedTonnes: 514,  matchesMade: 38, waterConservedML: 124.7, economicValueUSD: 115800 },
  { month: 'Aug', wasteDivertedTons: 1020, co2AvoidedTonnes: 647,  matchesMade: 47, waterConservedML: 157.1, economicValueUSD: 145800 },
  { month: 'Sep', wasteDivertedTons: 1240, co2AvoidedTonnes: 786,  matchesMade: 58, waterConservedML: 191.0, economicValueUSD: 177200 },
  { month: 'Oct', wasteDivertedTons: 1480, co2AvoidedTonnes: 939,  matchesMade: 71, waterConservedML: 228.1, economicValueUSD: 211600 },
  { month: 'Nov', wasteDivertedTons: 1650, co2AvoidedTonnes: 1047, matchesMade: 81, waterConservedML: 254.1, economicValueUSD: 235600 },
  { month: 'Dec', wasteDivertedTons: 1420, co2AvoidedTonnes: 901,  matchesMade: 70, waterConservedML: 218.7, economicValueUSD: 202600 },
  { month: 'Jan', wasteDivertedTons: 1380, co2AvoidedTonnes: 876,  matchesMade: 67, waterConservedML: 212.5, economicValueUSD: 196900 },
  { month: 'Feb', wasteDivertedTons: 1530, co2AvoidedTonnes: 971,  matchesMade: 75, waterConservedML: 235.6, economicValueUSD: 218300 },
  { month: 'Mar', wasteDivertedTons: 1873, co2AvoidedTonnes: 1188, matchesMade: 91, waterConservedML: 288.2, economicValueUSD: 267200 },
];

export const cumulativeTotals = {
  wasteDivertedTons: 12847,
  co2AvoidedTonnes: 8234,
  waterConservedBillionL: 2.1,
  economicValueUSD: 2400000,
  companiesConnected: 347,
  matchesMade: 663,
  avgMatchScore: 83.4,
};

export const categoryBreakdown = [
  { name: 'Wood / Biomass',    value: 32, color: '#52b788' },
  { name: 'Plastics',          value: 24, color: '#95d5b2' },
  { name: 'Metals',            value: 18, color: '#2d6a4f' },
  { name: 'Organic Waste',     value: 15, color: '#e9c46a' },
  { name: 'Chemicals',         value: 8,  color: '#e76f51' },
  { name: 'Textiles',          value: 3,  color: '#64b5f6' },
];

// Cumulative series (for area chart)
export const cumulativeMonthly = (() => {
  let cumWaste = 0;
  let cumCO2 = 0;
  return monthlyStats.map((m) => {
    cumWaste += m.wasteDivertedTons;
    cumCO2 += m.co2AvoidedTonnes;
    return {
      month: m.month,
      wasteDivertedTons: cumWaste,
      co2AvoidedTonnes: cumCO2,
      matchesMade: m.matchesMade,
    };
  });
})();
