/**
 * Everything the page says. Facts come from Kamila's 2027 CV.
 *
 * The Uzum analyses are described in words only; content.test.ts fails the build
 * if a figure is added to them.
 */

export const person = {
  name: 'Kamila Askarova',
  first: 'Kamila',
  role: 'Senior data analyst, credit risk',
  employer: 'Uzum',
  city: 'Stockholm',
  email: 'askarova.kamilaa@gmail.com',
  linkedin: 'https://www.linkedin.com/in/askarovakomila',
  thesisRepo: 'https://github.com/LeJ7-commits/unified-probabilistic-validation',
  description:
    'Senior data analyst in credit risk at Uzum, based in Stockholm. Credit policy testing, risk model validation, SQL and Python.',
}

/** One entry per role, newest first. */
export type Role = {
  id: string
  /** Start and end in decimal years, for the bar on the timeline. No end means the job is current. */
  from: number
  to?: number
  years: string
  company: string
  role: string
  /** What the company is, in its own public figures. */
  about?: string
  did: string
}

export const roles: Role[] = [
  {
    id: 'uzum',
    from: 2026.58,
    years: 'Aug 2026 to present',
    company: 'Uzum',
    role: 'Senior data analyst, credit risk',
    about: 'Uzbekistan’s first tech unicorn, about 20M monthly users.',
    did: 'Credit risk analysis for team leads and senior management, from first request to final presentation.',
  },
  {
    id: 'thesis',
    from: 2026.08,
    to: 2026.42,
    years: 'Feb to May 2026',
    company: 'Lund University',
    role: 'Master’s thesis, with Energy Quant Solutions Sweden',
    about: 'Presented to EnBW Trading.',
    did: 'Co-developed an open-source framework that rates forecasting models green, yellow or red.',
  },
  {
    id: 'click',
    from: 2024.75,
    to: 2025.67,
    years: 'Oct 2024 to Aug 2025',
    company: 'Click',
    role: 'Data analyst',
    about: 'Payment platform, 22M registered users.',
    did: 'Owned the SQL models, ETL pipelines and dashboards behind three teams’ product reporting.',
  },
  {
    id: 'hayot',
    from: 2024.33,
    to: 2024.75,
    years: 'May to Sep 2024',
    company: 'Hayot Bank',
    role: 'Data analyst',
    about: 'Digital bank founded in 2023.',
    did: 'Built SQL reporting and automated ETL with validation checks.',
  },
  {
    id: 'ml-intern',
    from: 2023.75,
    to: 2024.42,
    years: 'Oct 2023 to May 2024',
    company: 'AX Technology',
    role: 'Machine learning intern',
    did: 'Worked with ML engineers on features and models, helped build and test NLP models, and explored text datasets for patterns.',
  },
  {
    id: 'beeline',
    from: 2022.42,
    to: 2023.75,
    years: 'Jun 2022 to Sep 2023',
    company: 'Beeline Uzbekistan',
    role: 'Data analyst',
    about: 'Mobile operator, 8.4M subscribers.',
    did: 'Analysed customer and usage data for segmentation, reporting and commercial decisions.',
  },
]

/** Research outside her jobs. */
export const research = {
  title: 'MOCCA research initiative',
  topic: 'Human trafficking in Central Asia',
  did: 'Contributed to data collection, wrote the methodology for the quantitative part, analysed the findings and charted the data.',
}

/**
 * What her analysis at Uzum decided, in words from her CV. Outcomes only,
 * no figures (content.test.ts checks).
 */
export const uzum = {
  intro: '22 analyses in my first five months, for team leads and senior management.',
  results: [
    { area: 'Partner-bank rules', outcome: 'Decided which partner-bank rules to keep', how: 'Tested a partner bank’s credit rules on our instalment portfolio in three days.' },
    { area: 'Rejection policy', outcome: 'Confirmed the rejection policy holds', how: 'Followed declined applicants through credit bureau data.' },
    { area: 'Credit-line eligibility', outcome: 'Sized the eligible base for a credit-line launch', how: 'Tested the plan’s qualification assumption against real client data.' },
    { area: 'Data quality', outcome: 'Caught data errors that were skewing results', how: 'Found double-counted clients and unmatched lists, then set up a shared data-source reference.' },
  ],
}

/** Where she is heading, in her own words from LinkedIn (December 2026). */
export const next = 'Going deeper into the financial side of risk.'

/** The thesis, in its public figures (the code is open source). */
export const thesis = {
  title: 'Reliable Uncertainty in Energy Markets',
  solar: { coverage: 91.4, target: 90 },
  load: { before: 82.5, after: 89.9, target: 90, wider: 12 },
}

export const skills = [
  { group: 'Analysis', items: ['SQL', 'Python', 'pandas', 'NumPy', 'scikit-learn', 'R'] },
  { group: 'Data platforms', items: ['PostgreSQL', 'ClickHouse', 'Airflow', 'Pentaho', 'ETL design', 'data warehousing'] },
  { group: 'Dashboards', items: ['Apache Superset', 'Tableau'] },
  { group: 'Credit risk', items: ['Credit rule testing', 'credit bureau data', 'delinquency analysis', 'payment-to-income', 'backtesting', 'model validation'] },
  { group: 'Product', items: ['Product metrics', 'KPI design', 'behavioural segmentation'] },
]

export const education = [
  { degree: 'MSc Data Analytics and Business Economics', school: 'Lund University, Sweden', year: '2026' },
  { degree: 'BSc Economics with Finance, First Class Honours', school: 'Westminster International University in Tashkent', year: '2024' },
]

export const certificates = ['dbt Fundamentals, dbt Labs', 'Data Analyst with Python, DataCamp']

/** English first, as she lists them; `level` shows only when given. */
export const languages: { name: string; level?: string }[] = [
  { name: 'English' },
  { name: 'Russian' },
  { name: 'French' },
  { name: 'Swedish', level: 'working towards B1' },
  { name: 'Uzbek' },
]
