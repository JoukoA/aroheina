// Methane intensity model. Pure functions, used at build time and in the browser.

export const THROUGHPUT_UNITS = [
  { id: 'mm3', label: 'Mm³ per year', toM3: 1e6 },
  { id: 'bcm', label: 'bcm per year', toM3: 1e9 },
  { id: 'mmscfd', label: 'MMscf per day', toM3: 0.0283168466 * 1e6 * 365 },
  { id: 'bscf', label: 'Bscf per year', toM3: 0.0283168466 * 1e9 },
] as const;

export const EMITTED_UNITS = [
  { id: 't', label: 't CH₄ per year', toT: 1 },
  { id: 'kt', label: 'kt CH₄ per year', toT: 1000 },
] as const;

export const REF_TEMPS = [
  { id: 0, label: '0 °C (273.15 K)' },
  { id: 15, label: '15 °C (288.15 K)' },
  { id: 20, label: '20 °C (293.15 K)' },
] as const;

export const GWP_SETS = [
  { id: 'ar6', label: 'IPCC AR6 (fossil methane)', gwp100: 29.8, gwp20: 82.5 },
  { id: 'ar5', label: 'IPCC AR5 (no feedbacks)', gwp100: 28, gwp20: 84 },
] as const;

export type MiParams = {
  throughput: number;
  throughputUnit: string;
  ch4Share: number; // % of gas volume that is methane
  emitted: number;
  emittedUnit: string;
  refTemp: number;
  gwpSet: string;
};

export const MI_DEFAULTS: MiParams = {
  throughput: 2000,
  throughputUnit: 'mm3',
  ch4Share: 90,
  emitted: 3000,
  emittedUnit: 't',
  refTemp: 15,
  gwpSet: 'ar6',
};

const M_CH4 = 0.016043; // kg/mol
const R = 8.314462;     // J/(mol K)
const P0 = 101325;      // Pa

/** Methane density in kg/m³ at 101.325 kPa (ideal-gas approximation). */
export const methaneDensity = (tempC: number) => (P0 * M_CH4) / (R * (273.15 + tempC));

const group = (n: number) => Math.round(n).toLocaleString('en-GB');
export function fmtMass(t: number) {
  if (t >= 1e6) return `${(t / 1e6).toFixed(2)} Mt`;
  if (t >= 1e4) return `${(t / 1e3).toFixed(1)} kt`;
  return `${group(t)} t`;
}
export function fmtPct(v: number) {
  if (v >= 10) return `${v.toFixed(1)}%`;
  if (v >= 1) return `${v.toFixed(2)}%`;
  if (v >= 0.1) return `${v.toFixed(2)}%`;
  return `${v.toFixed(3)}%`;
}
function fmtVolume(m3: number) {
  if (m3 >= 1e9) return `${(m3 / 1e9).toFixed(2)} billion m³`;
  if (m3 >= 1e6) return `${(m3 / 1e6).toFixed(2)} million m³`;
  return `${group(m3)} m³`;
}

export const OGCI_2025 = 0.2; // % ("well below 0.20%" ambition for 2025)
export const OGCI_2030 = 0.1; // % (collective ambition for 2030)

export function miView(p: MiParams) {
  const tu = THROUGHPUT_UNITS.find((u) => u.id === p.throughputUnit) ?? THROUGHPUT_UNITS[0];
  const eu = EMITTED_UNITS.find((u) => u.id === p.emittedUnit) ?? EMITTED_UNITS[0];
  const gw = GWP_SETS.find((g) => g.id === p.gwpSet) ?? GWP_SETS[0];
  const rho = methaneDensity(p.refTemp);

  const gasM3 = p.throughput * tu.toM3;
  const ch4InGasT = (gasM3 * (p.ch4Share / 100) * rho) / 1000;
  const emittedT = p.emitted * eu.toT;
  const valid = gasM3 > 0 && p.ch4Share > 0 && p.ch4Share <= 100 && emittedT >= 0 && ch4InGasT > 0;
  if (!valid) return { valid: false as const };

  const intensity = (emittedT / ch4InGasT) * 100;
  const shareOfTotal = (intensity * p.ch4Share) / 100;
  const lostM3 = (emittedT * 1000) / rho;

  let status: string;
  let tone: 'good' | 'warn' | 'bad';
  if (intensity <= OGCI_2030) { status = 'At or below the 0.10% OGCI 2030 ambition.'; tone = 'good'; }
  else if (intensity < OGCI_2025) { status = 'Below 0.20% but above the 0.10% OGCI 2030 ambition.'; tone = 'warn'; }
  else { status = 'At or above the 0.20% level used as the OGCI 2025 ambition.'; tone = 'bad'; }

  const scaleMax = Math.max(intensity, OGCI_2025) * 1.08;
  const bar = (v: number) => `${Math.max(0.6, (v / scaleMax) * 100).toFixed(1)}%`;

  return {
    valid: true as const,
    intensity,
    intensityText: fmtPct(intensity),
    status,
    tone,
    ch4InGas: `${fmtMass(ch4InGasT)} CH₄/yr`,
    emitted: `${fmtMass(emittedT)} CH₄/yr`,
    lostGas: fmtVolume(lostM3),
    shareOfTotal: fmtPct(shareOfTotal),
    co2e100: `${fmtMass(emittedT * gw.gwp100)} CO₂e`,
    co2e20: `${fmtMass(emittedT * gw.gwp20)} CO₂e`,
    density: `${rho.toFixed(4)} kg/m³`,
    barYou: bar(intensity),
    barYouText: fmtPct(intensity),
    bar2025: bar(OGCI_2025),
    bar2030: bar(OGCI_2030),
  };
}
export type MiView = ReturnType<typeof miView>;
