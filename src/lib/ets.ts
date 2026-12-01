// ETS investment & decarbonisation model. Pure functions, used both at build time
// (to render the default results into the HTML) and in the browser (live updates).

export type EtsParams = {
  baselineEmissions: number; // t CO2e per year
  freeAllocation: number;    // t CO2e per year at year 0
  phaseOutRate: number;      // % per year
  carbonPrice: number;       // currency per t at year 0
  priceGrowth: number;       // % per year
  capex: number;             // currency
  reductionPct: number;      // %
  horizon: number;           // years
};

export const ETS_DEFAULTS: EtsParams = {
  baselineEmissions: 50000,
  freeAllocation: 30000,
  phaseOutRate: 5,
  carbonPrice: 85,
  priceGrowth: 6,
  capex: 3_000_000,
  reductionPct: 50,
  horizon: 10,
};

export type EtsYear = {
  year: number;
  cumulativeBAU: number;
  cumulativeDecarb: number;
  bauAnnual: number;
  decarbAnnual: number;
  allocation: number;
  price: number;
};

export function simulate(p: EtsParams) {
  const years: EtsYear[] = [];
  let allocation = p.freeAllocation;
  let cumBAU = 0;
  let cumDecarbRunning = 0;
  let cumSavings = 0;
  let paybackYear: number | null = null;
  let totalAbated = 0;

  years.push({ year: 0, cumulativeBAU: 0, cumulativeDecarb: p.capex, bauAnnual: 0, decarbAnnual: 0, allocation, price: p.carbonPrice });

  for (let t = 1; t <= p.horizon; t++) {
    const price = p.carbonPrice * Math.pow(1 + p.priceGrowth / 100, t);
    allocation = Math.max(0, allocation * (1 - p.phaseOutRate / 100));

    const bauNet = Math.max(0, p.baselineEmissions - allocation);
    const bauAnnual = bauNet * price;

    const decarbEmissions = p.baselineEmissions * (1 - p.reductionPct / 100);
    const decarbNet = Math.max(0, decarbEmissions - allocation);
    const decarbAnnual = decarbNet * price;

    cumBAU += bauAnnual;
    cumDecarbRunning += decarbAnnual;
    cumSavings += bauAnnual - decarbAnnual;
    totalAbated += p.baselineEmissions * (p.reductionPct / 100);

    if (paybackYear === null && cumSavings >= p.capex) {
      const prevCumSavings = cumSavings - (bauAnnual - decarbAnnual);
      const remaining = p.capex - prevCumSavings;
      const thisYearSavings = bauAnnual - decarbAnnual;
      const frac = thisYearSavings > 0 ? remaining / thisYearSavings : 1;
      paybackYear = t - 1 + Math.min(Math.max(frac, 0), 1);
    }

    years.push({ year: t, cumulativeBAU: cumBAU, cumulativeDecarb: p.capex + cumDecarbRunning, bauAnnual, decarbAnnual, allocation, price });
  }

  const totalBAU = cumBAU;
  const totalDecarb = p.capex + cumDecarbRunning;
  const netSavings = totalBAU - totalDecarb;
  const netInvestmentCost = p.capex - cumSavings;
  const mac = totalAbated > 0 ? netInvestmentCost / totalAbated : 0;
  return { years, totalBAU, totalDecarb, netSavings, mac, totalAbated, paybackYear, cumSavings };
}

export type EtsSim = ReturnType<typeof simulate>;

/* ---------- formatting ---------- */
const group = (n: number) => Math.round(n).toLocaleString('en-GB');

export function fmtMoney(n: number, cur: string, decimals?: number) {
  const abs = Math.abs(n);
  const sign = n < 0 ? '−' : '';
  if (abs >= 1_000_000) return `${sign}${cur}${(abs / 1_000_000).toFixed(decimals ?? 2)}M`;
  if (abs >= 1_000) return `${sign}${cur}${(abs / 1_000).toFixed(decimals ?? 0)}k`;
  return `${sign}${cur}${abs.toFixed(0)}`;
}
export const fmtFull = (n: number, cur: string) => `${n < 0 ? '−' : ''}${cur}${group(Math.abs(n))}`;
export const fmtTonnes = (n: number) => `${group(n)} t`;

/* ---------- chart ---------- */
function niceStep(raw: number) {
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10;
  return nice * mag;
}

export function chartModel(sim: EtsSim) {
  const W = 760, H = 380, ml = 66, mr = 18, mt = 18, mb = 34;
  const pw = W - ml - mr, ph = H - mt - mb;
  const horizon = sim.years.length - 1;
  const maxV = Math.max(1, ...sim.years.map((y) => Math.max(y.cumulativeBAU, y.cumulativeDecarb)));
  const step = niceStep(maxV / 4);
  const top = Math.ceil(maxV / step) * step;
  const x = (yr: number) => ml + (yr / horizon) * pw;
  const y = (v: number) => mt + ph - (v / top) * ph;
  return { W, H, ml, mr, mt, mb, pw, ph, horizon, step, top, x, y };
}

function axisMoney(v: number, cur: string) {
  if (v >= 1_000_000) return `${cur}${(v / 1_000_000).toFixed(v % 1_000_000 === 0 ? 0 : 1)}M`;
  if (v >= 1_000) return `${cur}${(v / 1_000).toFixed(0)}k`;
  return `${cur}${v.toFixed(0)}`;
}

export function chartSvg(sim: EtsSim, cur: string) {
  const m = chartModel(sim);
  const { W, H, ml, mt, ph, pw, horizon, step, top, x, y } = m;
  const f = (n: number) => n.toFixed(1);
  const line = (key: 'cumulativeBAU' | 'cumulativeDecarb') =>
    sim.years.map((p, i) => `${i === 0 ? 'M' : 'L'}${f(x(p.year))},${f(y(p[key]))}`).join(' ');
  const area = (key: 'cumulativeBAU' | 'cumulativeDecarb') =>
    `${line(key)} L${f(x(horizon))},${f(y(0))} L${f(x(0))},${f(y(0))} Z`;

  let grid = '';
  for (let v = 0; v <= top + 1e-9; v += step) {
    grid += `<line x1="${ml}" x2="${ml + pw}" y1="${f(y(v))}" y2="${f(y(v))}"/>`;
  }
  let yLabels = '';
  for (let v = 0; v <= top + 1e-9; v += step) {
    yLabels += `<text x="${ml - 10}" y="${f(y(v) + 4)}" text-anchor="end">${axisMoney(v, cur)}</text>`;
  }
  const every = Math.ceil(horizon / 10);
  let xLabels = '';
  for (let t = 0; t <= horizon; t += every) {
    xLabels += `<text x="${f(x(t))}" y="${H - 10}" text-anchor="middle">Y${t}</text>`;
  }
  const last = sim.years[horizon];
  const pay = sim.paybackYear;
  const payMark =
    pay === null
      ? ''
      : `<line class="c-warn" x1="${f(x(pay))}" x2="${f(x(pay))}" y1="${mt}" y2="${f(y(0))}"/><text class="pay-label" x="${f(x(pay)) }" y="${mt + 12}" text-anchor="${pay > horizon * 0.8 ? 'end' : 'start'}" dx="${pay > horizon * 0.8 ? -6 : 6}">Payback</text>`;
  const desc = `Cumulative cost over ${horizon} years: business as usual reaches ${fmtMoney(last.cumulativeBAU, cur, 2)}; the decarbonised case, including the investment at year 0, reaches ${fmtMoney(last.cumulativeDecarb, cur, 2)}.${pay === null ? ' The investment is not paid back within the horizon.' : ` Payback after ${pay.toFixed(1)} years.`}`;

  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="ets-chart-title ets-chart-desc" focusable="false">
<title id="ets-chart-title">Cumulative cost: business as usual versus decarbonised</title><desc id="ets-chart-desc">${desc}</desc>
<g class="grid">${grid}</g>
<path class="area-bad" d="${area('cumulativeBAU')}"/><path class="area-good" d="${area('cumulativeDecarb')}"/>
<path class="c-bad" d="${line('cumulativeBAU')}"/><path class="c-good" d="${line('cumulativeDecarb')}"/>
${payMark}
<g class="axis">${yLabels}${xLabels}</g>
<line class="hover-line" x1="0" x2="0" y1="${mt}" y2="${f(y(0))}" style="display:none"/>
<circle class="hover-dot hover-dot--bad" r="4.5" style="display:none"/><circle class="hover-dot hover-dot--good" r="4.5" style="display:none"/>
</svg>`;
}

/* ---------- everything the page displays ---------- */
export function etsView(p: EtsParams, cur: string) {
  const sim = simulate(p);
  const profitable = sim.netSavings > 0;
  const net = Math.abs(sim.netSavings);
  const pay = sim.paybackYear;

  const tableRows = sim.years
    .map(
      (y) =>
        `<tr><th scope="row">${y.year}</th><td>${cur}${y.price.toFixed(1)}</td><td>${group(y.allocation)}</td><td>${fmtFull(y.bauAnnual, cur)}</td><td>${fmtFull(y.decarbAnnual, cur)}</td><td>${fmtFull(y.cumulativeBAU, cur)}</td><td>${fmtFull(y.cumulativeDecarb, cur)}</td></tr>`,
    )
    .join('');

  return {
    sim,
    profitable,
    heroLabel: profitable ? 'Net financial savings vs. business as usual' : 'Net cost vs. business as usual',
    heroValue: `${profitable ? '+' : '−'}${fmtMoney(net, cur, 2)}`,
    heroTone: profitable ? 'good' : 'bad',
    heroNote: `Over ${p.horizon} years, investing ${fmtMoney(p.capex, cur)} to cut ${p.reductionPct}% of emissions ${profitable ? 'saves' : 'costs'} ${fmtFull(net, cur)} versus paying the uncontrolled carbon bill.`,
    sideBau: fmtMoney(sim.totalBAU, cur, 1),
    sideDecarb: fmtMoney(sim.totalDecarb, cur, 1),
    sidePayback: pay === null ? `> ${p.horizon} yrs` : `${pay.toFixed(1)} yrs`,
    kBau: fmtMoney(sim.totalBAU, cur, 2),
    kBauSub: `${p.horizon}-year uncontrolled carbon bill`,
    kDecarb: fmtMoney(sim.totalDecarb, cur, 2),
    kNetLabel: profitable ? 'Net savings' : 'Net value at risk',
    kNet: fmtMoney(net, cur, 2),
    kNetSub: profitable ? 'Value created vs. business as usual' : 'Shortfall vs. business as usual',
    kNetTone: profitable ? 'good' : 'bad',
    kMac: `${sim.mac < 0 ? '−' : ''}${cur}${Math.abs(sim.mac).toFixed(0)}/t`,
    kMacSub: sim.mac < 0 ? 'Profitable abatement' : 'Net cost per tonne avoided',
    kMacTone: sim.mac < 0 ? 'good' : 'bad',
    kPayback: pay === null ? `> ${p.horizon} yrs` : `${pay.toFixed(1)} yrs`,
    chartSvg: chartSvg(sim, cur),
    tableRows,
  };
}
