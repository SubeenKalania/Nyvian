export const CONTACT_EMAIL = 'contact@nyvian.com';

export const NAV = [
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'blogs', label: 'Blogs' },
] as const;

export const SOCIAL = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/nyvian' },
  { label: 'Instagram', href: 'https://www.instagram.com/nyvianlabs' },
  { label: 'YouTube', href: 'https://www.youtube.com/@NyvianLabs' },
] as const;

/** The six services, in the order they appear in the hero picker. */
export const HERO_VIEWS = [
  {
    pill: 'AI apps',
    kicker: 'AI web applications',
    title: 'Your assistant, built in',
    rows: ['Customer question received', 'Answer drafted from your documents', 'Waiting for your approval'],
    noteTop: 'AI assistant',
    noteText: 'Reply ready for review',
  },
  {
    pill: 'Software',
    kicker: 'Custom business software',
    title: 'Shaped around your process',
    rows: ['New order logged', 'Stock updated', 'Team notified'],
    noteTop: 'Your workflow',
    noteText: 'One tool instead of five',
  },
  {
    pill: 'Prototyping',
    kicker: 'Strategy and prototyping',
    title: 'See it before you build it',
    rows: ['Idea mapped', 'Screens sketched', 'Clickable prototype shared'],
    noteTop: 'Prototype',
    noteText: 'Your idea, clickable',
  },
  {
    pill: 'Dashboards',
    kicker: 'Dashboards and reporting',
    title: 'Operations at a glance',
    rows: null,
    noteTop: 'Reporting',
    noteText: 'No more copying spreadsheets',
  },
  {
    pill: 'Automation',
    kicker: 'Workflow automation',
    title: 'Runs while you work',
    rows: ['Invoice arrives', 'Details captured', 'Report sent'],
    noteTop: 'Automation',
    noteText: 'Repetitive steps handled',
  },
  {
    pill: 'MVPs',
    kicker: 'Founder MVP development',
    title: 'From idea to first version',
    rows: ['Scope agreed', 'Core features built', 'Launched to early users'],
    noteTop: 'Timeline',
    noteText: 'A few weeks to a couple of months',
  },
] as const;

export const STACK = 'React, Next.js, TypeScript, Python, FastAPI, PostgreSQL';

export const SERVICES = [
  { n: '01', title: 'AI web applications', text: 'Smart web apps that use AI to automate work, support decisions and tailor experiences.' },
  { n: '02', title: 'Custom business software', text: 'Management software that replaces manual processes and fits how you already work.' },
  { n: '03', title: 'Strategy and prototyping', text: 'Product design, idea validation and technical prototypes tied to real user needs.' },
  { n: '04', title: 'Dashboards and reporting', text: 'Live dashboards and reports that show performance at a glance.' },
  { n: '05', title: 'Workflow automation', text: 'Systems that cut manual effort and keep execution consistent.' },
  { n: '06', title: 'Founder MVP development', text: 'Lean, scalable first versions that get your idea working.' },
] as const;

export const PILLARS = [
  { n: '01', title: 'Automation', text: 'Remove the friction from repeated work.' },
  { n: '02', title: 'Rapid MVP', text: 'Get a working first version in front of users.' },
  { n: '03', title: 'Modern tech', text: 'React, Next.js, TypeScript, Python, FastAPI and PostgreSQL.' },
  { n: '04', title: 'AI integrations', text: 'Practical AI where it earns its place.' },
] as const;

/** Posts live on the existing WordPress blog, so these link out to it. */
export const POSTS = [
  {
    slug: 'how-to-turn-a-business-idea-into-a-working-mvp-without-overbuilding',
    tag: 'MVPs',
    title: 'How to Turn a Business Idea Into a Working MVP Without Overbuilding',
    excerpt: 'Why building the wrong thing first costs so much.',
  },
  {
    slug: 'business-dashboards-vs-spreadsheets-when-to-upgrade-your-operations',
    tag: 'Dashboards',
    title: 'Business Dashboards vs Spreadsheets: When to Upgrade Your Operations',
    excerpt: 'When a spreadsheet stops being enough.',
  },
  {
    slug: 'how-manual-workflows-cost-businesses-time-money-and-growth',
    tag: 'Automation',
    title: 'How Manual Workflows Cost Businesses Time, Money, and Growth',
    excerpt: 'The growth factor many companies overlook.',
  },
  {
    slug: 'ai-assistants-for-business-real-use-cases-beyond-chatbots',
    tag: 'AI',
    title: 'AI Assistants for Business: Real Use Cases Beyond Chatbots',
    excerpt: 'Chatbots are only a small part of the picture.',
  },
  {
    slug: 'custom-software-for-small-businesses-when-to-automate-before-hiring',
    tag: 'Software',
    title: 'Custom Software for Small Businesses: When to Automate Before Hiring',
    excerpt: 'What to automate before you add headcount.',
  },
] as const;

export const TOPICS = ['AI app', 'Custom software', 'Prototype or MVP', 'Dashboard', 'Automation'] as const;
