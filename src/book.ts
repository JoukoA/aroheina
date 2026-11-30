// Everything about the book lives here. Edit this file, commit, and the book page,
// the front-page block, the citations and the structured data all update together.

export const BOOK = {
  // Label in the header navigation
  navLabel: 'Methane guide',

  title: 'Methane emissions management in the energy sector',
  subtitle: 'Measurement, regulation, operations and capital strategy for oil and gas',
  // Exact title as it appears on Zenodo (used for machine-readable matching)
  zenodoTitle: 'Methane Emissions Management In The Energy Sector - Measurement, regulation, operations and capital strategy for oil and gas',

  // Latest version, from the Zenodo record (verified). When you publish a new version on Zenodo,
  // update these lines: doi, zenodoUrl, published, publishedLabel, version, pdfUrl, pdfSize.
  doi: '10.5281/zenodo.24458507',
  zenodoUrl: 'https://zenodo.org/records/24458507',
  published: '2026-11-23',
  publishedLabel: '23 November 2026',
  version: '1.2',
  pdfUrl: 'https://zenodo.org/records/24458507/files/Methane%20Emissions%20Management%20In%20The%20Energy%20Sector%20v1_2.pdf?download=1',
  pdfSize: '4.9 MB',
  language: 'English',
  publisher: 'Zenodo',

  license: 'CC BY-NC-ND 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by-nc-nd/4.0/',
  licenseExplained: 'attribution, non-commercial, no derivatives',
  orcid: 'https://orcid.org/0009-0007-1649-6679',
  affiliation: 'Independent professional',
  // OPTIONAL: fill in when you know it (empty = not shown)
  pages: '',              // e.g. '180'

  // Cover image: upload to /public/images/ and put the path here ('' = typographic cover)
  cover: '/images/book-cover.jpg',
  coverAlt: 'Cover of Methane emissions management in the energy sector by Jouko Aroheinä',

  // One-sentence version for the front page and previews
  tagline: 'A practical, free guide to measuring, reporting, regulating and reducing methane emissions in oil and gas.',

  // Summary: paragraphs shown on the page and used as the structured-data description.
  // (From the Zenodo description. Replace or extend with your executive summary.)
  summary: [
    'This manual is a practical guide to measuring, reporting, regulating and reducing methane emissions in oil and gas. It is written for facility engineers, environmental and MRV managers, compliance officers, gas traders and finance professionals who need to connect the science to day-to-day decisions.',
    'The book is organised in four modules and nine chapters. Each chapter closes with key takeaways, and several add checklists. A glossary and reference list are included.',
  ],

  // Introduction & executive preface (from the manual)
  preface: {
    title: 'Introduction and executive preface',
    paragraphs: [
      'Traditionally management of natural gas systems rested on one assumption: atmospheric releases are an inevitable, low-cost part of operating. Fugitive emissions from leaking valves, routine venting and continuous flaring of associated gas were treated as local safety or housekeeping issues rather than structural losses. Inventories relied on generic estimation factors, not direct physical measurement.',
      'Better monitoring technology and developing climate legislation reinforced by capital-market scrutiny have pushed methane to the centre of energy strategy. Methane management is now critical for operational efficiency, asset integrity, credit pricing and market access.',
    ],
  },

  whyNow: {
    title: 'Why methane matters now: science, policy and capital',
    items: [
      {
        title: 'Climate effects',
        text: 'Methane (CH₄) lives in the atmosphere for roughly 12 years, against centuries for carbon dioxide (CO₂), but it traps far more heat while it is there. Over 20 years the Global Warming Potential of fossil methane is about 80 times that of CO₂ [1]. Cutting methane is therefore one of the fastest available ways to slow near-term warming, although it complements and does not replace CO₂ reductions.',
      },
      {
        title: 'Regulation and market access',
        text: 'EU 2024/1787 regulation and the US EPA rules for new and existing oil and gas sources (NSPS OOOOb and EG OOOOc) moved methane from voluntary pledges to legal obligation [2, 3]. The EU’s rules also reach imports. Both timelines are now in flux: the EU institutions are negotiating a postponement of the importer obligations (one year in the Commission’s and Council’s versions, three in Parliament’s), while the EPA is rewriting its 2024 rules. Chapters 2 and 7 give the current position.',
      },
      {
        title: 'Cost of capital',
        text: 'Banks and investors that report under the PCAF standard calculate “financed emissions” and increasingly ask borrowers for measurement-backed data rather than generic factors [4]. Operators that can show OGMP 2.0 Level 4 and Level 5 reporting are better placed in lender dialogue; those that cannot may face higher spreads or narrower access to capital.',
      },
      {
        title: 'Buyer demand',
        text: 'Buyers and traders increasingly ask for measured, certified methane performance, for example MiQ grades, and the EU’s import rules give that demand a legal anchor. Section 7.4 explains how certification works and where it falls short.',
      },
    ],
    // Regulatory timelines change quickly, so the page points readers to the book for the current position.
    note: 'Numbers in square brackets refer to the reference list in the book. Regulatory timelines change quickly: the current version of the book (version 1.2, 23 November 2026) gives the position at that date.',
  },

  // OPTIONAL: add the references behind [1]–[4] and they are listed on the page (and cited in the structured data).
  // Example: { text: 'IPCC (2021). Climate Change 2021: The Physical Science Basis, Chapter 7.', url: 'https://...' }
  references: [] as { text: string; url?: string }[],

  purpose: 'This manual includes regulatory summaries, technology selection frameworks, worked calculations and field workflows. Where a threshold or timeline is the author’s recommended practice rather than a legal requirement, the text says so.',

  audience: [
    'Facility engineers',
    'Environmental and MRV managers',
    'Compliance officers',
    'Gas traders',
    'Finance professionals',
  ],

  modules: [
    {
      title: 'The new reality of methane',
      chapterRange: 'Chapters 1–2',
      summary:
        'The scale of product loss, atmospheric physics, information on flaring versus venting, and the major regimes: the EU Regulation, US EPA rules, OGMP 2.0 and other national or voluntary approaches.',
      // ADD YOUR CHAPTERS, e.g. { number: 1, title: 'Chapter title', summary: 'One or two sentences.' }
      chapters: [] as { number: number; title: string; summary: string }[],
    },
    {
      title: 'Measurement, technology and the “Gold Standard”',
      chapterRange: 'Chapters 3–5',
      summary:
        'The technology stack from handheld optical gas imaging to satellites, a four-step method for reconciling bottom-up inventories with top-down measurements, and the OGMP 2.0 reporting architecture.',
      chapters: [] as { number: number; title: string; summary: string }[],
    },
    {
      title: 'Operational execution and predictive engineering',
      chapterRange: 'Chapters 6–7',
      summary:
        'Compliance-grade LDAR programmes, fat-tail triage, CMMS integration, and third-country supply chain rules for importers and exporters, including certification (MiQ) as a route to market access.',
      chapters: [] as { number: number; title: string; summary: string }[],
    },
    {
      title: 'Risk, capital and commercial strategy',
      chapterRange: 'Chapters 8–9',
      summary:
        'Financed emissions, abatement economics and valuation, low-emission procurement specifications (including ISO 15848-1) and the Approved Vendor List feedback loop.',
      chapters: [] as { number: number; title: string; summary: string }[],
    },
  ],

  workedExamples: [
    'Flare destruction efficiency',
    'Reconciling bottom-up and top-down estimates',
    'Portfolio materiality',
    'Abatement economics',
    'Blended methane intensity',
    'Reading a MiQ grade',
  ],

  // Extra frameworks/tables to show as real HTML tables. Example:
  // { caption: 'Title (unit, period)', note: 'Units/method', headers: ['A', 'B'], rows: [['x', 'y']] }
  tables: [] as { caption: string; note?: string; headers: string[]; rows: string[][] }[],

  keywords: [
    'methane emissions', 'oil and gas', 'EU Methane Regulation', 'OGMP 2.0', 'MRV',
    'leak detection and repair', 'flaring and venting', 'MiQ certification', 'financed emissions', 'abatement economics',
    'LDAR', 'methane intensity', 'PCAF', 'EPA OOOOb', 'ISO 15848-1', 'global warming potential',
  ],
};

export const doiUrl = `https://doi.org/${BOOK.doi}`;
