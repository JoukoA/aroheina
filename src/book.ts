// Everything about the book lives here. Edit this file, commit, and the book page,
// the front-page block, the citations and the structured data all update together.

export const BOOK = {
  // Label in the header navigation
  navLabel: 'Methane guide',

  title: 'Methane emissions management in the energy sector',
  subtitle: 'Measurement, regulation, operations and capital strategy for oil and gas',
  // Exact title as it appears on Zenodo (used for machine-readable matching)
  zenodoTitle: 'Methane Emissions Management In The Energy Sector - Measurement, regulation, operations and capital strategy for oil and gas',

  doi: '10.5281/zenodo.23731558',                 // CONFIRM: version DOI of v1.0
  zenodoUrl: 'https://zenodo.org/records/23731558',
  published: '2026-10-29',
  publishedLabel: '29 October 2026',
  version: '1.0',
  language: 'English',
  publisher: 'Zenodo',

  // OPTIONAL: fill in when you know them (empty = not shown)
  license: '',            // e.g. 'CC BY 4.0'
  licenseUrl: '',         // e.g. 'https://creativecommons.org/licenses/by/4.0/'
  pages: '',              // e.g. '180'

  // Cover image: upload to /public/images/ and put the path here ('' = typographic cover)
  cover: '',
  coverAlt: 'Cover of Methane emissions management in the energy sector by Jouko Aroheinä',

  // One-sentence version for the front page and previews
  tagline: 'A practical, free guide to measuring, reporting, regulating and reducing methane emissions in oil and gas.',

  // Summary: paragraphs shown on the page and used as the structured-data description.
  // (From the Zenodo description. Replace or extend with your executive summary.)
  summary: [
    'This manual is a practical guide to measuring, reporting, regulating and reducing methane emissions in oil and gas. It is written for facility engineers, environmental and MRV managers, compliance officers, gas traders and finance professionals who need to connect the science to day-to-day decisions.',
    'The book is organised in four modules and nine chapters. Each chapter closes with key takeaways, and several add checklists. A glossary and reference list are included.',
  ],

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
      summary:
        'The scale of product loss, atmospheric physics and flaring versus venting, followed by the main regulatory frameworks: the EU Methane Regulation (EU 2024/1787), US EPA rules, OGMP 2.0, coal and inactive-well rules, and other national regimes.',
      // ADD YOUR CHAPTERS, e.g. { number: 1, title: 'Chapter title', summary: 'One or two sentences.' }
      chapters: [] as { number: number; title: string; summary: string }[],
    },
    {
      title: 'Measurement and the “Gold Standard”',
      summary:
        'The technology stack from handheld optical gas imaging to satellites, a four-step method for reconciling bottom-up inventories with top-down measurements, and the OGMP 2.0 reporting architecture.',
      chapters: [] as { number: number; title: string; summary: string }[],
    },
    {
      title: 'Operations and supply chains',
      summary:
        'Compliance-grade leak detection and repair, fat-tail triage, maintenance-system integration, and the EU’s import requirements for third-country supply chains, including MiQ certification.',
      chapters: [] as { number: number; title: string; summary: string }[],
    },
    {
      title: 'Risk, capital and commercial strategy',
      summary:
        'Financed emissions, abatement economics and asset valuation, low-emission procurement specifications and reliability engineering.',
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
  ],
};

export const doiUrl = `https://doi.org/${BOOK.doi}`;
