// Registry of tools. To add a tool: add an entry here and create src/pages/tools/<slug>.astro.
export const TOOLS = [
  {
    slug: 'methane-intensity',
    title: 'Methane intensity calculator',
    short: 'Work out methane intensity as a share of the methane in your gas throughput, convert emissions to CO₂e, and compare with industry ambitions.',
    description:
      'Free methane intensity calculator: enter gas throughput and methane emissions to get intensity (%), lost gas volume and CO₂e (GWP100 and GWP20), compared with the OGCI 0.20% and 0.10% ambitions.',
    category: 'Measurement and reporting',
    updated: '2026-12-01',
  },
  {
    slug: 'ets-decarbonisation',
    title: 'ETS investment and decarbonisation calculator',
    short: 'Model your carbon-cost exposure under an emissions trading system and test the payback of a decarbonisation investment.',
    description:
      'Free calculator for emissions trading systems: compare the carbon bill of business as usual with a decarbonisation project, with payback, net savings and marginal abatement cost over up to 20 years.',
    category: 'Carbon markets and capital',
    updated: '2026-12-01',
  },
   {
    slug: 'ogmp-self-assessment',
    title: 'OGMP 2.0 Self-assessment',
    short: 'Answer eight questions to estimate which OGMP 2.0 reporting level your methane inventory sits at, see where the gaps are and download a PDF summary.',
    description:
      'Answer eight questions to estimate which OGMP 2.0 reporting level your methane inventory sits at, see where the gaps are and download a PDF summary.',
    category: 'Measurement and reporting',
    updated: '2026-12-02',
  },
   {
    slug: 'eu1787-readiness-check',
    title: 'EU Methane Regulation Check',
    short: 'Find out which obligations of Regulation (EU) 2024/1787 apply to you, how ready you are, and which dates matter. Reflects the postponement deal of November 2026.',
    description:
      'Find out which obligations of Regulation (EU) 2024/1787 apply to you, how ready you are, and which dates matter. Reflects the postponement deal of November 2026.',
    category: 'Measurement and reporting',
    updated: '2026-12-02',
  },
    {
    slug: 'leak-repair-payback',
    title: 'Leak Repair Payback Calculator',
    short: 'Enter a methane leak rate, the repair cost and the gas price. See how fast the repair pays for itself and how much CO₂e it avoids.',
    description:
      'Enter a methane leak rate, the repair cost and the gas price. See how fast the repair pays for itself and how much CO₂e it avoids.',
    category: 'Carbon markets and capital',
    updated: '2026-12-02',
  },
     {
    slug: 'emission-reconciliation-tool',
    title: 'OGMP 2.0 Reconciliation Tool',
    short: 'Compare a bottom-up methane inventory with top-down site-level measurements. See the gap, the uncertainty overlap and the Level 5 estimate, framed for OGMP 2.0 Level 4 to Level 5 and Article 12 of the EU methane regulation.',
    description:
      'Compare a bottom-up methane inventory with top-down site-level measurements. See the gap, the uncertainty overlap and the Level 5 estimate, framed for OGMP 2.0 Level 4 to Level 5 and Article 12 of the EU methane regulation.',
    category: 'Measurement and reporting',
    updated: '2026-12-02',
  },
       {
    slug: 'methane-source-explorer',
    title: 'Methane Source Explorer',
    short: 'Place hypothetical emission sources and fixed sensors on a site, set the wind, and see how often the sources would be detectable.',
    description:
      'Place hypothetical emission sources and fixed sensor network on site satellite image, set the wind based on historical wind data, and see how often the sources would be detectable.',
    category: 'Measurement and reporting',
    updated: '2026-12-02',
  },
] as const;

export type Tool = (typeof TOOLS)[number];
