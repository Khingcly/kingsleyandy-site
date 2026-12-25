// Central content file. Edit copy here — components read from this, not hardcoded strings.
// Source of truth: exported "Kingsley Andy — Portfolio" / "Case Study" scrollytelling design.

export const site = {
  name: 'Kingsley Andy',
  title: 'Business Intelligence Team Lead & Analytics Engineer',
  url: 'https://www.kingsleyandy.com',
  email: 'hello@kingsleyandy.com',
  linkedin: 'https://www.linkedin.com/in/kingsleyandy',
  cvHref: '/Kingsley-Andy-CV.pdf',
  description:
    'Kingsley Andy, Business Intelligence Team Lead & Analytics Engineer. 5+ years turning messy, disputed numbers into reporting leadership trusts across EdTech, public health, Fintech, HSE, and CRM analytics.',
};

export const nav = {
  brand: 'Kingsley Andy',
  items: [
    { label: 'Experience', href: '#experience' },
    { label: 'The Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
  ],
  cta: { label: 'CV', href: site.cvHref },
};

export const hero = {
  intro: 'Kingsley Andy, BI Team Lead & Analytics Engineer',
  tag: 'No Visibility · Unreliable · Too Late',
  headline: "Every business is drowning in data it can't trust.",
  scrollCue: 'Scroll to bring it into focus',
  skipLabel: 'Skip story → view the work',
};

export const ingestion = {
  step: '01 · Ingestion',
  heading: 'Kingsley Andy: I build order out of this.',
  paragraphs: [
    'I lead the BI function at 10Alytics, owning the reporting stack end to end: ingestion, warehouse pipelines, semantic models, executive dashboards, and the automation that keeps it all running. I also take on freelance BI projects for international clients.',
  ],
  ledger: [
    { label: 'MBA', value: 'Marketing · Ahmadu Bello University, Zaria · expected 2027' },
    { label: 'Award', value: 'MVP Award · 10Alytics 2025' },
    { label: 'B.Sc.', value: 'Mathematics & Statistics' },
    { label: 'Certified', value: 'Microsoft Certified Data Analyst' },
    {
      label: 'Trained',
      value: '600+ professionals, including teams at Kuda Bank and InfraCredit, to bring the same rigor to their own numbers.',
    },
  ],
};

export const modeling = {
  step: '02 · Modeling',
  heading: 'Structure emerges.',
  subhead:
    'Every scattered source gets a place in one model: a semantic layer that turns disagreement into a single trusted number.',
  layerLabel: 'Semantic Layer',
  skillGroups: [
    { name: 'BI & Analytics', tools: ['Power BI', 'DAX', 'Power Query', 'Looker Studio'] },
    { name: 'Data Engineering', tools: ['SQL', 'PostgreSQL', 'Supabase', 'BigQuery', 'Airbyte', 'Python'] },
    { name: 'Automation & Apps', tools: ['Power Automate', 'Power Apps', 'Apps Script', 'Zapier', 'OpenAI API', 'Claude Code', 'React'] },
    { name: 'Sources & Systems', tools: ['HubSpot', 'Zoho CRM', 'GA4', 'Meta Ads', 'Azure DevOps'] },
  ],
};

export const experience = {
  step: '03 · Experience',
  heading: 'Where the work was done.',
  roles: [
    {
      dates: 'May 2023 to present',
      title: 'BI Team Lead',
      org: '10Alytics',
      path: 'Data Analyst → Growth Analyst → Business Data Analyst → BI Team Lead (Nov 2025)',
    },
    {
      dates: '2023 to present',
      title: 'Independent BI and Automation Consultant',
      org: 'Freelance',
      highlights: ['Upwork Top Rated', '100% Job Success Score', '20+ international projects'],
    },
    {
      dates: '2021 to 2023',
      title: 'Data Analyst and Power Platform Engineer',
      org: "D'Cherub School",
    },
  ],
};

export const dashboard = {
  step: '04 · Clarity',
  heading: 'The numbers you can trust.',
  subhead: 'Six real projects, each turning a mess into one reliable read for leadership.',
};

export const caseStudies = [
  {
    id: 'publichealth',
    slug: 'public-health-programme-reporting',
    num: '01',
    title: 'Public Health Programme Reporting',
    image: '/public-health.png',
    imageAlt: 'Stylized illustration of programme reporting that follows stock from purchase to delivery alongside water quality and field visits',
    oneLiner:
      'Turned stock, water quality and field visit data into reporting that programme leaders and field teams can act on.',
    client: 'Confidential · US public health nonprofit operating in Nigeria',
    role: 'Power BI Consultant · Freelance',
    stack: ['Power BI', 'DAX', 'PostgreSQL', 'Supabase'],
    problem:
      'A US public health nonprofit operating in Nigeria had stock, water quality and field visit data that needed to become reporting its programme leaders and field teams could act on.',
    approach:
      'Kingsley wrote the data requirements and worked with the data engineer on the view layer, then built the model and the report pages on top of it. Flagged records stay visible in the reports, so staff can resolve them.',
    outcome:
      'Stock is reconciled from purchase to delivery, mismatches are flagged, and personal data is kept out of shared views. The reporting runs to 15+ pages and covers 50+ communities, with stock and field work in one view.',
    kpis: [
      { label: 'report pages', target: 15, suffix: '+' },
      { label: 'communities', target: 50, suffix: '+' },
      { label: 'view of stock and field work', display: '1' },
    ],
  },
  {
    id: 'sourceoftruth',
    slug: 'company-wide-source-of-truth',
    num: '02',
    title: 'Company-Wide Source of Truth',
    image: '/source-of-truth.png',
    imageAlt: 'Stylized illustration of five department workbooks connected to a master layer that feeds one management dashboard',
    oneLiner:
      'One governed workbook per department, connected to a master layer that feeds one management dashboard.',
    client: 'EdTech company',
    role: 'Designed and led',
    stack: ['Google Apps Script', 'Google Sheets', 'Zoho CRM API', 'Power BI'],
    problem:
      'Each department kept its own numbers, so the same question got different answers.',
    approach:
      'Kingsley designed one governed workbook per department, covering marketing, sales, finance, support and learning operations, and connected them to a master layer. The first building block was a marketing-to-sales funnel engine built on Google Apps Script and the Zoho CRM API. It pulls leads from six sources, deduplicates them, and stages each one against a single six-stage funnel model in Google Sheets.',
    outcome:
      'The department workbooks feed one management dashboard. Behind it, the funnel engine has deduplicated ~31,000 leads across 6 unified sources and refreshes every 2 hours, with every lead tracked through the same 6-stage funnel.',
    kpis: [
      { label: 'departments covered', target: 5 },
      { label: 'leads deduped', target: 31000 },
      { label: 'funnel refresh', display: '2 hrs' },
    ],
  },
  {
    id: 'hse',
    slug: 'enterprise-hse-analytics-platform',
    num: '03',
    title: 'Enterprise HSE Analytics Platform',
    image: '/hse.png',
    imageAlt: 'Stylized illustration of the rebuilt HSE analytics dashboard with unified safety KPI indexes',
    oneLiner:
      "Audited and rebuilt a Gulf safety platform's KPI engine so every dashboard reports one trusted number.",
    client: 'Confidential · Gulf region',
    role: 'Business Intelligence Lead · Analytics Engineer',
    stack: ['Power BI', 'DAX'],
    problem:
      "A Gulf-region safety organization's HSE reporting had grown into several composite indexes that no longer reconciled. Different dashboards told different stories about the same incidents, each with its own version of the calculation behind it, and leadership had started to question the numbers put in front of them at senior review.",
    approach:
      'Kingsley audited the existing KPI engine end to end, tracing every composite index back to its underlying measures and formulas. Rather than patch individual dashboards, he rebuilt the calculation logic so every index drew on one validated formula layer, then tested the rebuilt measures against historical data before rolling the new model out.',
    outcome:
      'Four composite indexes now run on a single validated formula layer per measure instead of drifting, duplicated logic. The rebuilt reporting was presented at AVP level, with a KPI engine leadership could question and trust in the same conversation.',
    kpis: [
      { label: 'indexes rebuilt', target: 4 },
      { label: 'formula layer / measure', display: '1' },
      { label: 'presented at', display: 'AVP' },
    ],
  },
  {
    id: 'tables150',
    slug: '150-reporting-tables-into-one-model',
    num: '04',
    title: '150 Reporting Tables into One Model',
    image: '/tables150.png',
    imageAlt: 'Stylized illustration of ~150 fragmented reporting tables consolidated into one scalable data model',
    oneLiner:
      'Collapsed ~150 per-cohort tables and ~190 duplicated measures into one scalable model.',
    client: 'Confidential',
    role: 'Business Intelligence Lead · Analytics Engineer',
    stack: ['Power BI', 'Power Query (M)', 'DAX'],
    problem:
      'A cohort-based reporting system had grown one table at a time until it held roughly 150 near-duplicate tables and close to 190 measures, each a slight variation on the last. Dozens of queries had quietly broken along the way, and there was no single model anyone could point to as the source of truth.',
    approach:
      'Kingsley rebuilt the Power Query (M) layer so every cohort fed one shared model instead of its own copy, then rationalized the DAX measure library down to a core set that could serve every report. Broken queries were fixed as part of the same pass rather than left for later.',
    outcome:
      '~150 tables became 1 scalable model, ~190 duplicated measures collapsed to about 9, and 158 broken queries were fixed, leaving one model behind every cohort instead of 150.',
    kpis: [
      { label: 'tables', display: '150 → 1' },
      { label: 'measures', display: '~190 → ~9' },
      { label: 'queries fixed', target: 158 },
    ],
  },
  {
    id: 'aicalling',
    slug: 'ai-calling-and-kpi-automation',
    num: '05',
    title: 'AI Calling and KPI Automation',
    image: '/ai-calling-kpi.png',
    imageAlt: 'Stylized illustration of an AI calling flow for new leads beside employee KPI sheets collected into one master sheet',
    oneLiner:
      'Connected an AI calling agent to the lead pipeline and automated KPI collection from every employee sheet.',
    client: 'EdTech company',
    role: 'Analytics Engineer',
    stack: ['Zapier', 'Google Apps Script', 'Google Sheets'],
    problem:
      'Following up new leads and compiling quarterly appraisals were both slow manual work.',
    approach:
      'Kingsley connected an AI calling agent to the lead pipeline across 6 campaigns, then automated KPI collection from every employee sheet.',
    outcome:
      'New leads can be called the same day, with outcomes written back, and appraisal data from 80+ KPI sheets lands in one master sheet.',
    kpis: [
      { label: 'campaigns connected', target: 6 },
      { label: 'KPI sheets automated', target: 80, suffix: '+' },
    ],
  },
  {
    id: 'hubspot',
    slug: 'hubspot-crm-power-bi-migration',
    num: '06',
    title: 'HubSpot CRM → Power BI Migration',
    image: '/hubspot.png',
    imageAlt: 'Stylized illustration of data flowing from HubSpot through its API into a Power BI model that feeds a management dashboard',
    oneLiner:
      "Moving a New Zealand client's management reporting from HubSpot's native dashboards to a Power BI platform they own.",
    client: 'Playground Centre · New Zealand',
    role: 'Business Intelligence Lead · Analytics Engineer',
    stack: ['Power BI', 'HubSpot API', 'Incremental refresh (designed)'],
    problem:
      "The client's management reporting lived entirely inside HubSpot's native dashboards, limiting how the numbers could be modeled, combined, or presented.",
    approach:
      "Kingsley is moving the reporting layer to Power BI, sourcing key tables directly from the HubSpot API and rebuilding the client's management views as a platform they own rather than a rented set of dashboards. The design uses incremental refresh, so that each update only needs to load new or changed records.",
    outcome:
      'Key tables now come straight from the HubSpot API, and management has reporting it can model and combine freely. The work is ongoing and rated 5.0 by the client.',
    kpis: [
      { label: 'client rating', target: 5, decimals: 1, suffix: '★' },
      { label: 'direct from HubSpot', display: 'API' },
      { label: 'engagement', display: 'Ongoing' },
    ],
  },
];

export const resolution = {
  step: '05 · The Storyteller',
  heading: "Behind every clean dashboard, someone who can explain why it's right.",
  paragraph:
    'Kingsley Andy is a Business Intelligence Team Lead and Analytics Engineer based in Lagos, Nigeria, with 5+ years turning messy, disputed numbers into reporting leadership trusts across EdTech, public health, Fintech, HSE, and CRM analytics.',
  credentials: [
    'PL-300 Certified',
    'B.Sc. Mathematics & Statistics',
    'Upwork Top Rated · 100% JSS',
    'MVP Award, 10Alytics 2025',
    '600+ professionals trained',
  ],
};

export const testimonials = [
  {
    quote:
      'Kingsley continues to deliver outstanding results, even when faced with highly complex data and processes.',
    source: 'Power BI reporting client · New Zealand',
  },
  {
    quote:
      'His problem-solving skills enabled us to seamlessly navigate challenges despite a 12-hour time difference.',
    source: 'HubSpot dashboards client · New Zealand',
  },
  {
    quote: 'His communication was great throughout and he is super pleasant to work with.',
    source: 'Power Automate client · Singapore',
  },
];

export const contact = {
  status: 'Open to opportunities: UK · US · UAE · Canada · remote or relocation',
  heading: "Let's talk about your data.",
  email: site.email,
  linkedin: site.linkedin,
  cvHref: site.cvHref,
  footerHeading: 'See the rest of the work, or get in touch.',
};
