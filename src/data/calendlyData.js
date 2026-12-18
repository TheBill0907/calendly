export const NAV_MENUS = {
  Product: {
    type: 'mega-product',
    products: [
      {
        id: 'scheduling',
        title: 'Scheduling',
        description: 'Simplified booking',
        target: '#scheduling',
      },
      {
        id: 'notetaker',
        title: 'Notetaker',
        description: 'Meeting recaps and action items',
        target: '#notetaker',
      },
      {
        id: 'crm',
        title: 'CRM',
        badge: 'Beta',
        description: 'Client leads and pipeline',
        target: '#ai-management',
      },
      {
        id: 'payments',
        title: 'Payments',
        badge: 'New',
        description: 'Flexible ways to get paid',
        target: '#payments',
      },
    ],
    platform: [
      { label: 'Integrations', target: '#integrations' },
      { label: 'Security', target: '#scheduling' },
      { label: 'Mobile app', target: '#scheduling' },
      { label: 'Browser extension', target: '#scheduling' },
      { label: 'Admin controls', target: '#scheduling' },
    ],
  },
  Solutions: {
    type: 'mega-columns',
    columns: [
      {
        heading: 'By business size',
        items: [
          { title: 'Individuals', description: 'For solopreneurs', target: '#hero' },
          { title: 'Small business', description: 'For growing businesses', target: '#ai-management' },
          { title: 'Large companies', description: 'For enterprise', target: '#scheduling' },
        ],
      },
      {
        heading: 'By team',
        items: [
          { title: 'Sales', description: 'Close deals faster', target: '#scheduling' },
          { title: 'Marketing', description: 'Generate more leads', target: '#scheduling' },
          { title: 'Customer success', description: 'Connect with customers', target: '#stories' },
          { title: 'Recruiting', description: 'Speed up hiring', target: '#cta-panel' },
        ],
      },
      {
        heading: 'By industry',
        items: [
          { title: 'Education', description: 'Support student success', target: '#stories' },
          { title: 'Technology', description: 'Build better products', target: '#integrations' },
          { title: 'Financial Services', description: 'Boost client engagement', target: '#payments' },
          { title: 'Professional Services', description: 'Improve client experience', target: '#notetaker' },
        ],
      },
    ],
  },
  Resources: {
    type: 'mega-columns',
    columns: [
      {
        heading: 'Get started',
        items: [
          { title: 'Learning hub', description: 'Structured paths and guides', target: '#ai-management' },
          { title: 'Developer docs', description: 'Build with Calendly API', target: '#integrations' },
          { title: 'Product tour', description: 'See Calendly in action', target: '#hero' },
        ],
      },
      {
        heading: 'Discover',
        items: [
          { title: 'Blog', description: 'Tips and best practices', target: '#stories' },
          { title: 'Guides & webinars', description: 'Expert insights', target: '#notetaker' },
          { title: 'About us', description: 'Discover our mission', target: '#footer' },
        ],
      },
      {
        heading: 'Explore',
        items: [
          { title: "What's new", description: 'Product updates', target: '#hero' },
          { title: 'Customer stories', description: 'Calendly success stories', target: '#stories' },
          { title: 'Newsroom', description: 'Company news and press', target: '#footer' },
        ],
      },
      {
        heading: 'Support',
        items: [
          { title: 'Help center', description: 'Search articles and FAQs', target: '#footer' },
          { title: 'Community', description: 'Connect with other users', target: '#footer' },
          { title: 'Contact us', description: 'Connect with support', action: 'sales' },
        ],
      },
    ],
  },
};

export const TIMELINE_CARDS = [
  {
    id: 'book',
    title: 'Book',
    theme: 'blue',
    restingText: 'Book the meeting and get paid with zero back-and-forth.',
    activeText: 'A client reaches out to book a meeting. They pick a time that works for everyone.',
    steps: [
      { text: 'Client books a 2 p.m. meeting', icon: 'scheduling' },
      { text: 'Client pays $150 deposit upfront', icon: 'payments' },
      { text: 'Client record created automatically', icon: 'contacts' },
    ],
    preview: {
      header: 'Strategy Discovery Call',
      badge: 'Confirmed · $150 paid',
      meta: 'Thu, Jul 16 · 2:00 PM – 2:30 PM',
      chips: ['Google Meet link attached', 'Contact saved to CRM'],
    },
  },
  {
    id: 'prep',
    title: 'Prep',
    theme: 'sunbeam',
    restingText: 'Never walk into a meeting cold.',
    activeText:
      "Before the meeting, get all of the info you need in one place. Callie reviews your client's contact history and helps you show up prepared.",
    steps: [
      { text: 'Contact details automatically update', icon: 'contacts' },
      { text: 'Your client interactions are in one place', icon: 'contacts' },
      { text: 'Callie helps you prep', icon: 'callie' },
    ],
    preview: {
      header: 'Callie AI Brief · Elena Vance',
      badge: 'Ready for 2:00 PM',
      meta: '3 prior touchpoints · Last invoice paid on time',
      chips: ['Goal: Q3 onboarding timeline', 'Ask about 12-seat rollout'],
    },
  },
  {
    id: 'capture',
    title: 'Capture',
    theme: 'lilac',
    restingText: 'Focus on the conversation. Notetaker handles the notes.',
    activeText:
      'While you run the meeting, Notetaker captures the conversation. The recap and action items are delivered right after the call.',
    steps: [
      { text: 'Notetaker joins and takes notes', icon: 'notetaker' },
      { text: 'You get a ready-to-share recap', icon: 'notetaker' },
      { text: 'Recap is stored in contact profile', icon: 'contacts' },
    ],
    preview: {
      header: 'Meeting Recap · 28m recorded',
      badge: '3 Action Items',
      meta: 'Synced to CRM & shared with 2 attendees',
      chips: ['Send proposal by Friday', 'Schedule technical kickoff'],
    },
  },
  {
    id: 'followup',
    title: 'Follow up',
    theme: 'jade',
    restingText: 'Work moves forward after the meeting ends.',
    activeText:
      'Review a pre-drafted email based on the recap, add an additional invoice link if needed, and send the follow up to keep things on track.',
    steps: [
      { text: 'Notetaker drafts a follow-up email', icon: 'notetaker' },
      { text: 'Client pays via custom invoice', icon: 'payments' },
      { text: 'Client record updates automatically', icon: 'callie' },
    ],
    preview: {
      header: 'Draft Follow-up Ready',
      badge: 'Invoice #1042 attached',
      meta: 'To: elena@northstar.io · Includes recap summary',
      chips: ['One-click send', 'Auto-reminder in 3 days'],
    },
  },
];

export const SCHEDULING_FEATURES = [
  {
    id: 'calendar-control',
    title: 'Full control over your calendar',
    description:
      "Connect your calendars, set your hours, and control exactly when you're available to meet.",
  },
  {
    id: 'meeting-templates',
    title: 'Meeting templates for every scenario',
    description:
      'From one-on-one calls to multi-host meetings, pre-built event types make scheduling easy for everyone.',
  },
  {
    id: 'workflows',
    title: 'Automated email & text workflows',
    description:
      'Reduce no-shows with personalized email and text reminders, and let invitees reschedule when needed without the back-and-forth.',
  },
  {
    id: 'embeds-routing',
    title: 'Website embeds and routing forms',
    description:
      'Let visitors schedule right from your website. Add routing forms to qualify leads and match them with the right team member.',
  },
  {
    id: 'anywhere',
    title: 'Scheduling whenever, wherever',
    description:
      'Access Calendly from the mobile app or browser extension, or use it with your favorite AI tool, LinkedIn, or 150+ other integrations.',
  },
  {
    id: 'teams-scale',
    title: 'Tools for teams of all sizes',
    description:
      'Grow your business with scheduling that scales. Add teammates, set permissions, and manage access without switching tools.',
  },
];

export const NOTETAKER_ITEMS = [
  {
    id: 'summaries',
    title: 'Clear summaries with next steps',
    description:
      'End every call with meeting summaries and next steps, so nothing falls through the cracks.',
  },
  {
    id: 'follow-up-emails',
    title: 'Pre-drafted follow-up emails',
    description:
      'Follow up faster with a ready-to-share recap and action items. Password-protect recaps or auto-share with attendees.',
  },
  {
    id: 'works-with-tools',
    title: 'Works with your tools',
    description:
      'Add Notetaker to Zoom, Google Meet, and Teams meetings — even ones booked outside Calendly. Sync recaps to your CRM.',
  },
  {
    id: 'instant-recall',
    title: 'Instant meeting recall',
    description:
      "See a contact's full meeting history in one place. Ask Callie about any recap and get answers instantly.",
  },
];

export const PAYMENTS_ITEMS = [
  {
    id: 'upfront',
    title: 'Upfront meeting payments',
    description:
      'Collect payment when clients book with you, so you can get paid sooner and reduce no-shows.',
  },
  {
    id: 'packages',
    title: 'Meeting packages',
    description:
      'Sell multi-session bundles clients can purchase once and schedule over time — ideal for ongoing client work like coaching and consulting.',
  },
  {
    id: 'invoices',
    title: 'Invoices',
    description:
      'Send professional branded invoices for post-meeting billing, installments, or project-based work, with built-in tracking and reminders.',
  },
  {
    id: 'payment-links',
    title: 'Payment links',
    description:
      'Share payment links to quickly request payment for anything, anytime — from one-off services to follow-up fees.',
  },
];

export const CUSTOMER_STORIES = [
  {
    id: 'achievement-first',
    stat: '75 hours saved monthly',
    quote:
      '“Calendly helps us protect our team’s time and make every support interaction count.”',
    name: 'Marques Stewart',
    role: 'Managing Director of Technology at Achievement First',
    company: 'Achievement First',
    accent: '#6BB1FF',
    initials: 'MS',
    tag: 'Education · IT Operations',
  },
  {
    id: 'barking-bradleys',
    stat: '80% reduction in booking-related emails',
    quote:
      '“We care deeply about the experience they have with us — and Calendly helps us start it off right.”',
    name: 'Akira Bradley',
    role: "Co-Founder at Barking with the Bradley’s",
    company: "Barking with the Bradley's",
    accent: '#DBEE9F',
    initials: 'AB',
    tag: 'Small Business · Client Services',
  },
  {
    id: 'kitty-of-angels',
    stat: '3 to 5 hours saved per week',
    quote: '“Notetaker organizes the chaos of dialogue into clarity.”',
    name: 'Lizzie Lewis',
    role: 'Founder at Kitty of Angels',
    company: 'Kitty of Angels',
    accent: '#D4C2FF',
    initials: 'LL',
    tag: 'Nonprofit · Notetaker',
  },
  {
    id: 'rbl-media',
    stat: '$1,200 annual savings',
    quote:
      '“I use Calendly every single day. Without it, I honestly couldn’t run my business.”',
    name: 'Pua Pakele',
    role: 'Founder at RBL Media',
    company: 'RBL Media',
    accent: '#FFD39D',
    initials: 'PP',
    tag: 'Creative Agency · Scheduling',
  },
  {
    id: 'real-life-e',
    stat: '100% attendance rate',
    quote:
      '“Adding a booking fee didn’t just reduce no-shows — it changed the tone of my consultations.”',
    name: 'Elizabeth Saunders',
    role: 'Founder at Real Life E',
    company: 'Real Life E',
    accent: '#BAF0EC',
    initials: 'ES',
    tag: 'Coaching · Payments',
  },
];

export const INTEGRATION_ROWS = [
  [
    { id: 'zoom', name: 'Zoom', category: 'Video' },
    { id: 'gcal', name: 'Google Calendar', category: 'Calendar' },
    { id: 'gmail', name: 'Gmail', category: 'Email' },
    { id: 'gmeet', name: 'Google Meet', category: 'Video' },
    { id: 'salesforce', name: 'Salesforce', category: 'CRM' },
  ],
  [
    { id: 'slack', name: 'Slack', category: 'Messaging' },
    { id: 'teams', name: 'Microsoft Teams', category: 'Video' },
    { id: 'outlook', name: 'Outlook', category: 'Calendar' },
    { id: 'chrome', name: 'Chrome', category: 'Extension' },
    { id: 'openai', name: 'OpenAI', category: 'AI' },
  ],
  [
    { id: 'claude', name: 'Claude', category: 'AI' },
    { id: 'hubspot', name: 'HubSpot', category: 'CRM' },
    { id: 'greenhouse', name: 'Greenhouse', category: 'Recruiting' },
    { id: 'linkedin', name: 'LinkedIn', category: 'Social' },
    { id: 'stripe', name: 'Stripe', category: 'Payments' },
  ],
  [
    { id: 'paypal', name: 'PayPal', category: 'Payments' },
    { id: 'zapier', name: 'Zapier', category: 'Automation' },
  ],
];

export const ECOSYSTEM_CARDS = [
  {
    id: 'google',
    title: 'Google suite',
    description:
      'Get your job done faster by connecting Calendly to Google Calendar, Meet, Analytics, and more.',
    accent: '#EDF5FF',
  },
  {
    id: 'microsoft',
    title: 'Microsoft suite',
    description:
      'Make your day easier with Calendly integrations for Microsoft Teams, Outlook, Azure SSO, and more.',
    accent: '#F5F3EE',
  },
];

export const MARQUEE_HIGHLIGHTS = [
  {
    id: 'discovery',
    topTag: 'Discovery',
    bottomTag: 'Scheduled',
    product: 'Scheduling',
    bg: 'linear-gradient(155deg, #DDEEFF 0%, #99C7FF 52%, #EDF5FF 100%)',
    title: '30 Min Discovery Call',
    detail: 'Thu, Jul 16 · 10:30 AM EDT',
    sub: 'Auto-routed to Enterprise AE',
  },
  {
    id: 'notetaker-summary',
    topTag: 'Meeting',
    bottomTag: 'Summarized',
    product: 'Notetaker',
    bg: 'linear-gradient(155deg, #EFE9FC 0%, #D4C2FF 55%, #F7F4FC 100%)',
    title: 'Q3 Kickoff Summary',
    detail: '4 key decisions · 3 action items',
    sub: 'Follow-up email drafted & ready',
  },
  {
    id: 'interview',
    topTag: 'Interview',
    bottomTag: 'Booked',
    product: 'Scheduling',
    bg: 'linear-gradient(155deg, #C1DEFE 0%, #6BB1FF 52%, #DBEFFF 100%)',
    title: 'Panel Interview · Round 2',
    detail: '3 interviewers synced automatically',
    sub: 'Greenhouse candidate link active',
  },
  {
    id: 'payment',
    topTag: 'Payment',
    bottomTag: 'Received',
    product: 'Payments',
    bg: 'linear-gradient(155deg, #D9F7F4 0%, #BAF0EC 55%, #EEFBF9 100%)',
    title: '$150.00 Paid Upfront',
    detail: 'Strategy Session · Invoice #1042',
    sub: 'Deposited via Stripe Express',
  },
];

export const FOOTER_COLUMNS = [
  {
    groups: [
      {
        heading: 'Products',
        links: [
          { label: 'Scheduling', target: '#scheduling' },
          { label: 'Notetaker', target: '#notetaker' },
          { label: 'CRM', target: '#ai-management' },
          { label: 'Payments', target: '#payments' },
        ],
      },
      {
        heading: 'Features',
        links: [
          { label: 'Security', target: '#scheduling' },
          { label: 'Customizable availability', target: '#scheduling' },
          { label: 'Event types', target: '#scheduling' },
          { label: 'Meeting polls', target: '#scheduling' },
          { label: 'Reminders & follow up', target: '#notetaker' },
          { label: 'Meeting routing', target: '#scheduling' },
          { label: 'Analytics', target: '#stories' },
          { label: 'Admin management', target: '#scheduling' },
        ],
      },
    ],
  },
  {
    groups: [
      {
        heading: 'Integrations',
        links: [
          { label: 'Google ecosystem', target: '#integrations' },
          { label: 'Microsoft ecosystem', target: '#integrations' },
          { label: 'Video conferencing', target: '#integrations' },
          { label: 'Payment processors', target: '#payments' },
          { label: 'Sales & CRM', target: '#integrations' },
          { label: 'Recruiting & ATS', target: '#integrations' },
          { label: 'All integrations', target: '#integrations' },
        ],
      },
      {
        heading: 'Solutions',
        links: [
          { label: 'For individuals', target: '#hero' },
          { label: 'For teams', target: '#scheduling' },
          { label: 'For large companies', target: '#stories' },
        ],
      },
    ],
  },
  {
    groups: [
      {
        heading: 'Resources',
        links: [
          { label: 'Create your account', action: 'signup' },
          { label: 'Pricing and plans', action: 'pricing' },
          { label: 'Product tour', target: '#hero' },
          { label: "What's new", target: '#notetaker' },
          { label: 'Getting started guide', target: '#ai-management' },
          { label: 'Calendly community', target: '#stories' },
          { label: 'Developer tools', target: '#integrations' },
        ],
      },
      {
        heading: 'Support',
        links: [
          { label: 'Help center', action: 'chat' },
          { label: 'Learning hub', target: '#ai-management' },
          { label: 'Contact support', action: 'chat' },
          { label: 'Contact sales', action: 'sales' },
        ],
      },
      {
        heading: 'Company',
        links: [
          { label: 'About us', target: '#stories' },
          { label: 'Careers', badge: "We’re hiring!", target: '#cta-panel' },
          { label: 'Become a partner', action: 'sales' },
          { label: 'Blog', target: '#stories' },
        ],
      },
    ],
  },
];
