// Everything the Anshiq Technologies site says, in one place.
// Rule from the business plan: no invented clients, credentials, numbers or claims.

export const SITE = {
  name: 'AnshiQ Technologies',
  tagline: 'Innovative Today. Intelligent Tomorrow.',
  email: 'support@anshiq.co.uk',
  url: 'https://www.anshiq.co.uk',
  operator: 'Anusha Jakkula trading as Anshiq Technologies',
  // ADDRESS-PENDING: the founder chooses the published business address before go-live
  address: '',
  town: 'Colchester, United Kingdom',
}

export type Service = {
  slug: string
  name: string
  pillar: Pillar
  icon: string
  emoji: string
  short: string
  intro: string
  what: string[]
  outcomes: string[]
  how: string
}
export type Pillar = 'Digital products' | 'Intelligent operations' | 'Cloud and engineering' | 'Data and decisions'

export const PILLARS: { name: Pillar; text: string }[] = [
  { name: 'Digital products', text: 'Software, web and mobile products designed around the people who use them.' },
  { name: 'Intelligent operations', text: 'Automation, AI and business systems that take repetitive work off your team.' },
  { name: 'Cloud and engineering', text: 'Architecture, cloud and technical advice that keeps systems reliable and affordable.' },
  { name: 'Data and decisions', text: 'Reporting and dashboards that turn the data you already have into decisions.' },
]

export const SERVICES: Service[] = [
  {
    slug: 'custom-software-development', name: 'Custom software development', pillar: 'Digital products', icon: 'Code', emoji: '💻',
    short: 'Software built around one clear business need, from first idea to running system.',
    intro: 'When off-the-shelf tools force your team to work around them, custom software lets the tool fit the work. We take a defined problem and build the smallest dependable system that solves it, then improve it from real use.',
    what: ['Discovery and requirements', 'Architecture and technical plan', 'Front-end and back-end engineering', 'Integrations with the tools you already use', 'Automated tests and release process', 'Handover, documentation and maintenance'],
    outcomes: ['One system instead of spreadsheets and workarounds', 'Fewer manual steps and fewer errors', 'Software you own, documented and maintainable'],
    how: 'Every build starts with paid discovery, so scope, cost and risks are clear before development begins. We deliver in milestones you can see and test.',
  },
  {
    slug: 'web-development', name: 'Web development', pillar: 'Digital products', icon: 'Globe', emoji: '🌐',
    short: 'Fast, accessible websites and web applications that are easy to keep up to date.',
    intro: 'A website is often the first thing a customer judges you on. We build sites and web apps that load quickly, work on every phone, meet accessibility standards and are simple for your team to update.',
    what: ['Company and product websites', 'Web applications and customer portals', 'Content management set-up and training', 'Online ordering and booking flows', 'Performance, SEO foundations and accessibility', 'Hosting, domains and email set-up'],
    outcomes: ['A site customers can use on any device', 'Clear routes to enquire, book or buy', 'Content your team can change without a developer'],
    how: 'We agree the pages, content and goals first, design the key screens with you, then build, test on real devices and train your team before launch.',
  },
  {
    slug: 'mobile-app-development', name: 'Mobile app development', pillar: 'Digital products', icon: 'Smartphone', emoji: '📱',
    short: 'Cross-platform apps for Android and iPhone that keep working when the signal does not.',
    intro: 'Mobile apps earn their place when they work in the real conditions your users are in: on the move, with patchy signal, in a hurry. We build apps that are fast, reliable offline and straightforward to update.',
    what: ['Cross-platform Android and iOS apps', 'Offline-first data and syncing', 'Device features such as Bluetooth printing, camera and notifications', 'App store preparation and release', 'Over-the-air updates', 'Ongoing maintenance'],
    outcomes: ['An app your staff or customers actually keep using', 'Work that continues without an internet connection', 'Updates without reinstalling'],
    how: 'We start from the jobs users need to get done, prototype the main screens, and test on the devices your users really have.',
  },
  {
    slug: 'ai-automation', name: 'AI and automation', pillar: 'Intelligent operations', icon: 'Workflow', emoji: '🤖',
    short: 'Automation of repetitive work, with AI used where it genuinely helps and people stay in control.',
    intro: 'Most businesses lose hours each week to copying, checking and chasing. We map one workflow at a time, automate the repetitive parts and add AI only where it is accurate enough to trust, always with a human check where it matters.',
    what: ['Workflow mapping and opportunity review', 'Process and document automation', 'AI-assisted internal tools', 'Integrations between existing systems', 'Human review steps and safeguards', 'Measurement of time saved'],
    outcomes: ['Hours of repetitive work removed each week', 'Fewer errors from re-keying data', 'Clear limits on what AI does and does not decide'],
    how: 'We pilot on a single workflow with agreed success measures before extending automation further. You see the results before committing to more.',
  },
  {
    slug: 'cloud-solutions', name: 'Cloud solutions', pillar: 'Cloud and engineering', icon: 'Cloud', emoji: '☁️',
    short: 'Cloud set-ups that are secure, monitored and sized to what you actually use.',
    intro: 'The cloud makes it easy to start and easy to overspend. We design and run cloud environments that are secure, backed up, monitored and sized to your real usage.',
    what: ['Cloud architecture and migration planning', 'Managed databases and hosting', 'Deployment automation', 'Backups and restore testing', 'Monitoring and alerts', 'Cost review and optimisation'],
    outcomes: ['Systems that stay up and recover cleanly', 'Predictable monthly running costs', 'Releases that do not depend on one person'],
    how: 'We review what you run today, agree a target set-up and move in safe steps, with backups tested before anything changes.',
  },
  {
    slug: 'it-consultancy', name: 'IT consultancy', pillar: 'Cloud and engineering', icon: 'Compass', emoji: '🧭',
    short: 'Independent technical advice before you spend: assessments, roadmaps and supplier choices.',
    intro: 'Choosing the wrong system is expensive to undo. We give practical, independent advice: what to build, what to buy, what to leave alone, and in what order.',
    what: ['Technology and process assessments', 'Solution architecture', 'Vendor and system selection', 'Technical roadmaps', 'Technical due diligence', 'Delivery assurance on existing projects'],
    outcomes: ['A clear, prioritised plan', 'Confidence in supplier and system choices', 'Risks spotted before they become costs'],
    how: 'Consultancy is delivered as fixed-scope work with a written report and a walkthrough session.',
  },
  {
    slug: 'ui-ux-design', name: 'UI and UX design', pillar: 'Digital products', icon: 'PenTool', emoji: '🎨',
    short: 'Screens and journeys designed with your users, tested before they are built.',
    intro: 'Good design is mostly about removing friction: fewer taps, clearer words, nothing that makes people stop and think. We design with real users and test before code is written.',
    what: ['User research and interviews', 'User journeys and information architecture', 'Wireframes and clickable prototypes', 'Visual design and design systems', 'Accessibility review', 'Usability testing'],
    outcomes: ['Products people understand first time', 'Fewer support questions', 'Design decisions backed by testing'],
    how: 'We work in short rounds: sketch, test with users, refine. You see and approve the design before development.',
  },
  {
    slug: 'data-analytics-bi', name: 'Data analytics and BI', pillar: 'Data and decisions', icon: 'ChartColumn', emoji: '📊',
    short: 'Dashboards and reports built on data you can trust.',
    intro: 'Most businesses already have the data they need, spread across tills, spreadsheets and systems. We bring it together, agree what the numbers mean and build reports people actually use.',
    what: ['KPI definitions and data model', 'Data pipelines from your systems', 'Dashboards and scheduled reports', 'Forecasts measured against what really happened', 'Spreadsheet exports for accountants', 'Training your team to use the reports'],
    outcomes: ['One agreed version of the numbers', 'Less time building reports by hand', 'Decisions based on evidence'],
    how: 'We start with one or two data sources and the questions you need answered, then grow from there.',
  },
  {
    slug: 'crm-erp', name: 'CRM and ERP solutions', pillar: 'Intelligent operations', icon: 'Users', emoji: '🤝',
    short: 'Customer and business systems configured, connected and adopted by your team.',
    intro: 'A CRM or ERP only pays off if people use it. We help choose and configure the right platform, connect it to your other systems, move your data across and support your team through the change.',
    what: ['Requirements and platform selection', 'Configuration and customisation', 'Integrations', 'Data migration and clean-up', 'Reporting', 'Training and adoption support'],
    outcomes: ['Customer and operational data in one place', 'Processes that match how you work', 'A system your team adopts'],
    how: 'We agree the processes first, configure in stages, and migrate data with checks at every step.',
  },
]

export const SOLUTIONS = [
  { slug: 'digital-transformation', name: 'Digital transformation', icon: 'RefreshCw', emoji: '🔄', short: 'Move from paper, spreadsheets and disconnected tools to systems that work together.', body: ['Digital transformation is not one big project. It is a series of small, well-chosen changes that each remove a real problem.', 'We start by mapping how work flows today, find the steps that cost the most time or cause the most errors, and change those first. Each step is measured, so you can see what improved before moving on.'], points: ['Current-state review of processes and tools', 'Prioritised roadmap of changes', 'Delivery in small, measurable steps', 'Training and handover at each step'] },
  { slug: 'business-automation', name: 'Business process automation', icon: 'Zap', emoji: '⚡', short: 'Take repetitive, rule-based work off your team.', body: ['Re-keying data, chasing approvals and copying information between systems are the jobs automation does best.', 'We automate one process at a time, keep a person in the loop where judgement is needed, and measure the time saved.'], points: ['Workflow mapping', 'Automation pilot with success measures', 'Integrations between systems', 'Monitoring and exception handling'] },
  { slug: 'enterprise-applications', name: 'Enterprise applications', icon: 'Building2', emoji: '🏢', short: 'Line-of-business applications built or configured around your operations.', body: ['When your operations are distinctive, generic software leaves gaps. We design and build applications for specific operational needs, or configure established platforms where that is the better choice.'], points: ['Requirements and build-or-buy advice', 'Custom application development', 'Platform configuration', 'Integration with existing systems'] },
  { slug: 'data-intelligence', name: 'Data intelligence', icon: 'LineChart', emoji: '📈', short: 'From scattered data to clear reporting and honest forecasts.', body: ['We connect your data sources, agree the measures that matter and build reporting your team can rely on.', 'Where forecasting helps, we build it transparently and measure it against what actually happened, so you know how far to trust it.'], points: ['Data sources connected', 'Agreed KPIs and definitions', 'Dashboards and reports', 'Forecasts checked against results'] },
]

export const INDUSTRIES = [
  { slug: 'retail-ecommerce', name: 'Retail and e-commerce', icon: 'ShoppingBag', emoji: '🛍️', need: 'Stock, orders and customers spread across shop, website and marketplaces.', help: 'Online ordering, point-of-sale integrations, customer records and sales reporting.' },
  { slug: 'hospitality-food', name: 'Hospitality and food', icon: 'UtensilsCrossed', emoji: '🍟', need: 'Fast service, busy peaks and thin margins, often with no time to learn new systems.', help: 'Tills, kitchen screens, online ordering and simple reporting. This is where our own product, FryTill, comes from.' },
  { slug: 'professional-services', name: 'Professional services', icon: 'Briefcase', emoji: '💼', need: 'Client work tracked in email and spreadsheets, with hours lost to admin.', help: 'Client portals, workflow automation, document handling and practice reporting.' },
  { slug: 'startups-technology', name: 'Startups and technology', icon: 'Rocket', emoji: '🚀', need: 'An idea to test quickly, without building more than is needed.', help: 'Product discovery, MVP builds and the engineering foundations to grow from.' },
  { slug: 'manufacturing-logistics', name: 'Manufacturing and logistics', icon: 'Truck', emoji: '🚚', need: 'Paper job sheets, manual scheduling and little live visibility.', help: 'Job tracking apps, scheduling tools, integrations and operational dashboards.' },
  { slug: 'education', name: 'Education', icon: 'GraduationCap', emoji: '🎓', need: 'Admin-heavy processes and systems that do not talk to each other.', help: 'Booking and enrolment flows, internal tools and reporting.' },
  { slug: 'real-estate-construction', name: 'Real estate and construction', icon: 'HardHat', emoji: '🏗️', need: 'Site, job and client information scattered across people and paper.', help: 'Mobile job apps, document workflows and project reporting.' },
  { slug: 'healthcare', name: 'Health and care services', icon: 'HeartPulse', emoji: '🩺', need: 'Scheduling and record-keeping that take time away from care.', help: 'Booking, scheduling and internal tools, built with privacy and data protection first. We do not build clinical decision software.' },
]

export const PROCESS = [
  { n: '01', name: 'Discover', text: 'We learn how the work happens today, agree goals and measures of success, and put assumptions and risks in writing.', out: 'Discovery summary, scope, estimate' },
  { n: '02', name: 'Design', text: 'User journeys, screens, architecture and data, designed and approved before development starts.', out: 'Approved design and plan' },
  { n: '03', name: 'Develop', text: 'Built in short milestones with code review, automated tests and regular demos you can try yourself.', out: 'Working increments' },
  { n: '04', name: 'Deliver and evolve', text: 'Tested, launched, documented and handed over, then improved from real use with ongoing support.', out: 'Live system, handover, support plan' },
]

// Product prices (agreed 2026-12-11): per shop, per month. Not VAT registered, so no VAT is added.
// `plan` is what the contact form tells us the visitor asked about (40 letters at most).
export const DINE_PLANS = [
  { name: 'Dine Till', plan: 'AnshiQ Dine Till', price: 49, best: 'For small cafés', text: 'Take orders and payments, and run your kitchen.', points: ['Till, made for tablets', 'Kitchen screen', 'Tables and floor plan', 'End of day takings'] },
  { name: 'Dine Online', plan: 'AnshiQ Dine Online', price: 79, popular: true, best: 'For takeaways', text: 'Take orders from your own website, with no commission.', points: ['Everything in Dine Till', 'Your own ordering website', 'QR code ordering', 'Table bookings'] },
  { name: 'Dine Complete', plan: 'AnshiQ Dine Complete', price: 129, best: 'For restaurants', text: 'The till, the website and the whole back office.', points: ['Everything in Dine Online', 'Stock and menu costs', 'Finance and reports', 'Food safety records', 'Customer rewards', 'Staff clock-in and rota, up to 25 staff'] },
]
export const DINE_TABLE: [string, (boolean | string)[]][] = [
  ['Till and kitchen screen', [true, true, true]],
  ['Tables and floor plan', [true, true, true]],
  ['Your own ordering website', [false, true, true]],
  ['QR code ordering', [false, true, true]],
  ['Table bookings', [false, true, true]],
  ['Stock and menu costs', [false, false, true]],
  ['Finance and reports', [false, false, true]],
  ['Food safety records', [false, false, true]],
  ['Customer rewards', [false, false, true]],
  ['Staff clock-in, rota and hours', ['Add from £19', 'Add from £19', 'Up to 25 staff']],
]
export const ATTENDANCE_PLANS = [
  { staff: 'Up to 10 staff', price: 19 },
  { staff: 'Up to 25 staff', price: 29 },
  { staff: 'Up to 50 staff', price: 49 },
]
export const FRYTILL_PLANS = [['Starter', 49], ['Business', 69], ['Professional', 89]] as [string, number][]
// Websites (agreed 2026-12-11): paid once, plus website care each month
export const WEB_PLANS = [
  { name: 'Starter website', plan: 'Website Starter', price: '£499', best: 'For small shops and trades', points: ['Up to 5 pages', 'Contact form', 'Works on every phone', 'Basic Google set-up'] },
  { name: 'Business website', plan: 'Website Business', price: '£899', popular: true, best: 'For growing businesses', points: ['Up to 10 pages', 'Booking or quote forms', 'Photo gallery', 'Google Business Profile set-up'] },
  { name: 'Online shop', plan: 'Website Online shop', price: '£1,500', from: true, best: 'For selling products online', points: ['Up to 50 products', 'Card payments', 'Order emails'] },
  { name: 'Custom website', plan: 'Website Custom', price: '£3,000', from: true, best: 'For special features', points: ['Customer logins', 'Customer areas', 'Links to your other systems'] },
]
export const WEB_CARE = { price: '£25', hour: '£40', points: ['Hosting', 'Security updates', 'Backups', 'Up to 30 minutes of small changes'] }

export const PRODUCTS = [
  { name: 'AnshiQ Dine', href: '/products/anshiq-dine', icon: 'UtensilsCrossed', who: 'Restaurants, cafés and takeaways', text: 'A till, kitchen screen, ordering website and back office that work together.', price: 'From £49 a month' },
  { name: 'AnshiQ Attendance', href: '/products/anshiq-attendance', icon: 'Clock', who: 'Any business with staff', text: 'Staff clock in on a phone or tablet, see their rota and ask for time off.', price: 'From £19 a month', soon: true },
  { name: 'FryTill', href: '/work/frytill', icon: 'Truck', who: 'Fish and chip vans', text: 'A fast till that keeps working without internet, with online orders for collection.', price: 'From £49 a month' },
  { name: 'Websites', href: '/websites', icon: 'Globe', who: 'Shops, trades and services', text: 'A website that looks right on every phone, and that we look after for you.', price: 'From £499' },
]
export const PRICE_FAQS = [
  { q: 'Is there a set-up fee?', a: 'AnshiQ Dine is £149 once for each shop, which covers adding your menu and getting your tills ready. AnshiQ Attendance and FryTill set-up is free.' },
  { q: 'Do you take commission on orders?', a: 'No. You pay the monthly price and nothing per order. Your card company still charges its own card fees.' },
  { q: 'Is there a contract?', a: 'No. Plans run month to month and you can cancel any time.' },
  { q: 'Do I need to buy a tablet or printer?', a: 'Tablets, printers and other equipment are not included. We can tell you what works before you buy anything.' },
  { q: 'Is there VAT to pay?', a: 'No. We are not VAT registered, so no VAT is added to the prices on this page.' },
  { q: 'I have more than one shop. How does it work?', a: 'Prices are for each shop. Tell us how many you have and we will give you one price in writing.' },
]

export const PRICING = [
  { name: 'Discovery and roadmap', from: '£1,000', unit: 'fixed fee', time: '1–3 weeks', text: 'Interviews, process review, requirements, options, risks and a prioritised roadmap. The best first step for anything larger.', points: ['Stakeholder interviews', 'Written requirements and options', 'Risks and estimate', 'Roadmap walkthrough'] },
  { name: 'Automation sprint', from: '£1,500', unit: 'fixed fee', time: '1–2 weeks', text: 'Map one workflow, pick the best automation, and build a pilot or a detailed plan with success measures.', points: ['Workflow map', 'Pilot or build plan', 'Time-saving estimate', 'Success measures'] },
  { name: 'Data dashboard pilot', from: '£3,000', unit: 'per project', time: '2–4 weeks', text: 'One or two data sources, an agreed KPI model and a working dashboard.', points: ['KPI definitions', 'Data connections', 'Dashboard', 'Handover'] },
  { name: 'Custom platform or MVP', from: '£10,000', unit: 'milestone billing', time: 'scoped in discovery', text: 'A custom application or product built in milestones after paid discovery.', points: ['Paid discovery first', 'Milestone delivery', 'Tests and documentation', 'Source code ownership as agreed'] },
  { name: 'Custom software support', from: '£500', unit: 'per month', time: 'monthly', text: 'Agreed monthly hours for maintenance, monitoring, fixes and improvements.', points: ['Agreed response times', 'Monitoring and updates', 'Improvement backlog', 'Monthly report'] },
]

export const FAQS = [
  { q: 'Do you take commission on orders?', a: 'No. Our tills and ordering websites have one monthly price. Your card company still charges its own card fees.' },
  { q: 'Is there a contract?', a: 'Our tills and staff apps run month to month and you can cancel any time. Websites and custom projects are agreed in writing first.' },
  { q: 'Who looks after everything?', a: 'We do. We host it, keep it updated and fix problems. You keep your own web address, in your own account.' },
  { q: 'I run a restaurant. Do I need to buy a website too?', a: 'No. An ordering website is already part of Dine Online and Dine Complete.' },
  { q: 'Can you build something just for my business?', a: 'Yes. We start with a free call, then give you a written scope and price before any work starts.' },
  { q: 'Who owns the software you build for me?', a: 'For custom projects, ownership is agreed in writing before work starts. Usually you own what we build for you, apart from any third-party or existing parts.' },
]

export const INSIGHTS = [
  {
    slug: 'commission-free-online-ordering-for-takeaways',
    title: 'What online ordering really costs a takeaway',
    date: '2026-11-29',
    summary: 'Marketplace apps bring customers, but they take a share of every order. Here is how to think about the trade-off, and when your own ordering page makes sense.',
    body: [
      'For many takeaways, the first step online is joining a delivery marketplace. They bring visibility and handle delivery, and for some businesses that is worth paying for.',
      'The cost is usually a commission on every order, plus fees. On a busy week that commission can add up to more than the monthly cost of running your own till and ordering page.',
      'A direct ordering page works best for customers who already know you: regulars, people who walk past, followers on Facebook or WhatsApp. They do not need a marketplace to find you; they need a quick way to order.',
      'A sensible approach for many shops is both: stay on a marketplace for discovery, and steer your regulars to your own page with a QR code at the counter and a link in your WhatsApp and Facebook posts.',
      'When comparing options, look at the cost per order across a normal month, not just the headline percentage, and include card fees, set-up costs and any hardware.',
    ],
  },
  {
    slug: 'software-that-works-offline',
    title: 'Why offline-first matters for businesses on the move',
    date: '2026-11-29',
    summary: 'Vans, markets and busy shops cannot stop serving when the signal drops. Software should be designed for that from the start.',
    body: [
      'Most software assumes a steady internet connection. Many small businesses do not have one: food vans move between pitches, market stalls share patchy Wi-Fi, and shop broadband drops at the worst possible moment.',
      'Offline-first software keeps working on the device itself and syncs with the cloud whenever a connection is available. Orders are saved immediately, nothing is lost, and every device catches up automatically.',
      'Designing this way is harder than it looks. Two devices can change the same order while offline, so the system needs clear rules for which change wins, and it must never silently lose data.',
      'If you are choosing a till, booking system or field app, ask the supplier one question: what happens to my work when the internet goes down? The answer tells you a lot.',
    ],
  },
  {
    slug: 'start-with-discovery',
    title: 'Why we start every project with discovery',
    date: '2026-11-29',
    summary: 'A short, paid discovery phase is the cheapest way to avoid an expensive project going wrong.',
    body: [
      'Software projects rarely fail because of code. They fail because the problem was not understood, the scope kept growing or nobody agreed what success looked like.',
      'Discovery is a short piece of work before any build: interviews with the people involved, a look at current processes and systems, and a written summary of requirements, options, risks and costs.',
      'It gives you a clear decision point. You can go ahead with confidence, change direction, or decide not to build at all. Any of those is a good outcome compared with finding out halfway through a build.',
      'Discovery usually takes one to three weeks and its output is yours to keep, whoever builds the solution.',
    ],
  },
]
