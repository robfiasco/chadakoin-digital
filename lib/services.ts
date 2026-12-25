export const SITE_URL = 'https://chadakoindigital.com';

export type ServiceSection = { heading: string; paragraphs: string[] };
export type FaqItem = { q: string; a: string };

export type Service = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  cardTitle: string;
  // Link text on the homepage service cards.
  linkLabel: string;
  // Service JSON-LD name/serviceType when it should differ from the H1 and card title.
  schemaName?: string;
  // Card text on the homepage and /services: a recognizable problem, then what it becomes.
  summary: string;
  // Null for custom-quote services: no published price, and no price in the Service structured data.
  startingPrice: number | null;
  price: string;
  timeline: string;
  // Care plan link text, for services the published care plans cover. Larger systems use supportNote.
  carePlan?: string;
  supportNote?: string;
  // Case study that shows this kind of work.
  related?: { label: string; href: string };
  sections: ServiceSection[];
  faq: FaqItem[];
};

// Shared FAQ answers. Only facts already stated elsewhere on the site belong here.
const CHANGES_FAQ: FaqItem = {
  q: 'What if I need changes after launch?',
  a: 'Changes and small jobs after launch are $35 an hour.',
};
const BARTER_FAQ: FaqItem = {
  q: 'Do you take barter?',
  a: 'Yes. For local businesses I am open to barter, such as a trade for services, goods or ad space.',
};
const MEETING_FAQ: FaqItem = {
  q: 'How do we get started?',
  a: 'Book a free 30-min chat. We can talk on Google Meet, or grab a coffee in Jamestown.',
};
const TOOL_CARE_FAQ: FaqItem = {
  q: 'Is there a monthly fee?',
  a: 'Only if you want the care plan, which starts at $50 a month depending on what the tool does.',
};
// For custom-quote work: $35 an hour is for small changes, not for building the system.
const CUSTOM_COST_FAQ: FaqItem = {
  q: 'What does it cost?',
  a: 'Every project is quoted individually based on scope. After discovery you get a written scope and a fixed quote before any work begins. Larger systems can be built in phases, each with its own scope and price.',
};
const CUSTOM_TIMELINE_FAQ: FaqItem = {
  q: 'How long does it take?',
  a: 'It depends on scope. We agree on a timeline and milestones during discovery, before any work begins.',
};
const CUSTOM_SUPPORT_FAQ: FaqItem = {
  q: 'What happens after launch?',
  a: 'Hosting and ongoing support for a larger system are scoped with the project, so you know what is covered and what it costs. Minor changes and small fixes are $35 an hour. New features or a new phase get their own quote.',
};
const CUSTOM_EXISTING_FAQ: FaqItem = {
  q: 'Do I need custom software at all?',
  a: 'Not always. If an existing product already fits the way you work, I will tell you. Custom makes sense when your process is a real part of how you do business and the tools you have keep getting in the way.',
};

// Display order for the homepage cards and /services: custom systems first, the starter website offer last.
const ORDER = ['custom-software', 'app-development', 'dashboards', 'automation', 'booking-and-ordering', 'websites'];

// Single source for the homepage cards (components/Offers.tsx), the /services hub and each service page.
const ALL_SERVICES: Service[] = [
  {
    slug: 'custom-software',
    title: 'Custom Business Software in Jamestown, NY | Chadakoin Digital',
    description:
      'Custom business software in Jamestown, NY: one system for intake, inventory, sales and reporting, built around how you work. Quoted after a free chat.',
    h1: 'Custom business software',
    cardTitle: 'Custom business software',
    schemaName: 'Custom Business Software Development',
    linkLabel: 'More about custom software',
    summary:
      'Your business runs on a spreadsheet nobody else understands, plus apps that never quite agree. One system built around how you work: intake, inventory, transactions, workflows, reporting, roles and admin tools.',
    startingPrice: null,
    price: 'Custom quote.',
    timeline: 'Scope and timeline agreed during discovery.',
    supportNote: 'Hosting and support are scoped with the project.',
    related: { label: 'See the Golden Spike Goods case study', href: '/#golden-spike-goods' },
    sections: [
      {
        heading: 'The problem it solves',
        paragraphs: [
          'Most small businesses start with a spreadsheet and a handful of apps. That works for a while. Then the spreadsheet grows formulas only one person understands, the same information gets typed into three places, and answering a simple question means digging through all of them.',
          'Custom business software brings those pieces into one application built around the way your business actually works, instead of bending your process to fit a product built for someone else.',
        ],
      },
      {
        heading: 'What it can look like',
        paragraphs: [
          'Inventory and order management: items come in, get checked, priced and listed, and you can see where everything is at a glance.',
          'Reporting and reconciliation: sales, expenses and fees in one place, with checks that catch numbers that do not add up.',
          'Internal portals and admin tools: the screens your team uses every day, with the right access for each role.',
          'Consignment, commissions or payouts: splits worked out the same way every time, with statements you can hand to people.',
        ],
      },
      {
        heading: 'How a project works',
        paragraphs: [
          'Discovery: we start with a free 30-min chat, then I learn how the work flows today, where it breaks down and what a better version looks like.',
          'Scope: you get a written scope and a fixed quote before any work begins. Larger systems can be split into phases, each with its own scope and milestones.',
          'Data and integrations: we decide what data comes over from your spreadsheets or current tools, and which systems need to connect.',
          'Build and test: I build it, test it against real scenarios from your business, and we review it together before anyone relies on it.',
          'Launch and handoff: we move your data over, switch on the new system, and I walk you and your team through it. Ongoing support is agreed up front.',
        ],
      },
      {
        heading: 'An example from my own business',
        paragraphs: [
          'I have run Golden Spike Goods, a resale business, since 2019. It outgrew a complicated Google spreadsheet, so I built an internal operations system to replace it, from item intake and listing through sales, expenses, consignment and reporting.',
        ],
      },
      {
        heading: 'Pricing and timeline',
        paragraphs: [
          'Custom software is quoted individually because every business is different. After discovery you get a fixed quote and a timeline we both agree on. Hosting and ongoing support are scoped with the project.',
        ],
      },
    ],
    faq: [
      CUSTOM_COST_FAQ,
      CUSTOM_TIMELINE_FAQ,
      CUSTOM_EXISTING_FAQ,
      {
        q: 'Can it work with the tools I already use?',
        a: 'Often, yes. When a tool you rely on has a way to connect, such as an API or a data export, the new system can work alongside it. We sort out which connections make sense during discovery.',
      },
      CUSTOM_SUPPORT_FAQ,
      MEETING_FAQ,
    ],
  },
  {
    slug: 'app-development',
    title: 'Web & Mobile App Development, Jamestown NY | Chadakoin Digital',
    description:
      'Web and mobile app development in Jamestown, NY: member portals, community apps and iOS and web experiences for local groups. Quoted after a free chat.',
    h1: 'Web and mobile app development',
    cardTitle: 'Web & mobile applications',
    schemaName: 'Web and Mobile App Development',
    linkLabel: 'More about apps',
    summary:
      'You want members, customers or your community to do more than read a page. Member portals, interactive platforms, community apps and iOS/web experiences built for your audience.',
    startingPrice: null,
    price: 'Custom quote.',
    timeline: 'Scope and timeline agreed during discovery.',
    supportNote: 'Hosting and support are scoped with the project.',
    related: { label: 'See the Live On Tape Delay case study', href: '/#live-on-tape-delay' },
    sections: [
      {
        heading: 'The problem it solves',
        paragraphs: [
          'A website tells people about you. An app gives them something to do: sign in, check what is new, take part, and come back. If your members, customers or community keep asking for more than a page can give them, an app may be the right next step.',
        ],
      },
      {
        heading: 'What it can look like',
        paragraphs: [
          'Member portals: sign-in, members-only content and the information your members ask you for most.',
          'Community and event tools: schedules, local information, reminders and updates in one place people actually open.',
          'Interactive experiences: games, challenges, standings and shareable results that give people a reason to return.',
          'iOS and web: one app that works in the browser and on the iPhone, built from a single codebase.',
        ],
      },
      {
        heading: 'How a project works',
        paragraphs: [
          'Discovery: we start with a free 30-min chat about who will use the app and what they need from it.',
          'Scope: you get a written scope and a fixed quote before any work begins. Bigger apps can launch in phases, starting with what matters most.',
          'Data and integrations: we decide where content comes from and which services the app connects to, such as sign-in, payments or existing feeds.',
          'Build and test: I build it and test it on real phones and browsers, and we review it together before launch.',
          'Launch and support: I handle the release, including App Store submission when there is an iOS app, and we agree on ongoing support up front.',
        ],
      },
      {
        heading: 'Apps I have built',
        paragraphs: [
          'Chadakoin Now is a local information app for Jamestown on iOS and the web. Live On Tape Delay is a media and community platform with episode search, member sign-in, games and standings. Both are my own independent projects.',
        ],
      },
      {
        heading: 'Pricing and timeline',
        paragraphs: [
          'Apps are quoted individually based on scope. After discovery you get a fixed quote and a timeline we both agree on. Hosting, App Store accounts and ongoing support are scoped with the project.',
        ],
      },
    ],
    faq: [
      CUSTOM_COST_FAQ,
      CUSTOM_TIMELINE_FAQ,
      {
        q: 'Do I need an iPhone app, or is a web app enough?',
        a: 'It depends on your audience. A web app works on any phone without a download. An iOS app adds things like home screen widgets and notifications. We work out which fits during discovery.',
      },
      {
        q: 'Can members sign in with an account they already have?',
        a: 'Often, yes. Live On Tape Delay uses Discord and Patreon sign-in, for example. We pick the sign-in options that suit your members during discovery.',
      },
      CUSTOM_SUPPORT_FAQ,
      MEETING_FAQ,
    ],
  },
  {
    slug: 'websites',
    title: 'Website Design in Jamestown, NY | Chadakoin Digital',
    description:
      'Website design in Jamestown, NY: fast, simple sites with your hours, menu or services for local businesses. Starting at $500, usually live in under a week.',
    h1: 'Website design for Jamestown, NY businesses',
    cardTitle: 'Business websites',
    schemaName: 'Website Design',
    linkLabel: 'More about websites',
    summary:
      "Your menu is a photo from two years ago, or your hours only live on Facebook. A fast, simple site puts your menu, hours and prices in one place, with an 'Updated' date people can trust.",
    startingPrice: 500,
    price: 'Starting at $500 to modernize an existing site.',
    timeline: 'Simple sites are usually live in under a week once I have your info.',
    carePlan: 'Add the care plan for $30 a month',
    sections: [
      {
        heading: 'The problem it solves',
        paragraphs: [
          "I do website design for local businesses in Jamestown, NY and across Chautauqua County. When I want to eat out, I look for the menu first. Too often all I find is a Facebook page, which not everyone has anymore, or a photo of a menu posted six months to three years ago that I can't trust. A website from me fixes both. Your menu, hours and prices are on one page anyone can open without an account, and I update it whenever something changes, so the 'Updated' date on the page is always true.",
        ],
      },
      {
        heading: 'Website design for Jamestown and Chautauqua County businesses',
        paragraphs: [
          'I keep these sites fast and simple. They load quickly on a phone, they are easy to read, and they show up properly when someone searches for you or shares your link. You do not need to learn a website builder or keep up with plugins. When your hours or prices change, you send me a message and I update it. A text with the new price or special is enough.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'The process is short. We talk for half an hour about what you need, you send me your details and any photos you want to use, and I build it. Simple sites are usually live in under a week once I have your info.',
        ],
      },
      {
        heading: 'What you could gain',
        paragraphs: [
          "Customers can find your menu, hours and prices without calling, messaging you or logging into Facebook, and they can trust what they see because it stays current. You get a site that works on a phone and shows up properly in search, without ever learning a website builder.",
        ],
      },
      {
        heading: 'Pricing and timeline',
        paragraphs: [
          'Pricing starts at $500 for modernizing an existing website using the information and content your business already has, or a similarly straightforward new site. Additional pages, custom integrations, booking systems, customer accounts, heavy content work or other substantial features are quoted separately.',
          'Either way, you get a fixed quote before any work begins. Changes and small jobs after launch are $35 an hour. For local businesses I am also open to barter, such as a trade for services, goods or ad space.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does website design cost?',
        a: 'Website design starts at $500. You get a fixed quote before any work begins, so you know the price up front.',
      },
      {
        q: 'What does the $500 starting price include?',
        a: 'It covers a scoped modernization of your existing website using the information and content your business already has, or a similarly straightforward new site. Additional pages, custom integrations, booking systems, customer accounts, heavy content work or other substantial features are quoted separately.',
      },
      {
        q: 'How long does it take?',
        a: 'Simple sites are usually live in under a week once I have your info. Larger sites get a timeline with their quote.',
      },
      CHANGES_FAQ,
      {
        q: 'Is there a monthly fee?',
        a: 'Only if you want the care plan, which is $30 a month. It covers the domain, hosting and small updates so you never have to think about it.',
      },
      BARTER_FAQ,
      MEETING_FAQ,
    ],
  },
  {
    slug: 'booking-and-ordering',
    title: 'Online Booking & Ordering in Jamestown | Chadakoin Digital',
    description:
      'Let customers book appointments or place orders online, and see it all in one place. Starting at $1,000, usually 1 to 2 weeks. Jamestown, NY.',
    h1: 'Online booking and ordering setup',
    cardTitle: 'Booking & ordering',
    linkLabel: 'More about booking and ordering',
    summary:
      "Appointments come in by text and orders are scattered across calls and messages. Customers book or order online, and you see it all in one place.",
    startingPrice: 1000,
    price: 'Starting at $1,000.',
    timeline: 'Usually 1 to 2 weeks.',
    carePlan: 'Add the care plan from $50 a month',
    sections: [
      {
        heading: 'The problem it solves',
        paragraphs: [
          'If your appointments live in a paper book, your orders come in by phone, text and Facebook message, and you spend the evening sorting it all out, a booking or ordering setup can take that off your plate.',
        ],
      },
      {
        heading: 'What it is',
        paragraphs: [
          "I set up a way for customers to book a time or place an order online, on their phone, whenever it suits them. You see every booking and order in one place instead of across five apps. It can send confirmations and reminders so fewer people forget, and it fits the way your business already works instead of forcing you into someone else's system.",
        ],
      },
      {
        heading: "Who it's for",
        paragraphs: [
          'This works for salons, repair shops, studios, food businesses, rental gear, classes and anyone else who takes appointments or orders. If an existing booking or payment platform already fits, I will tell you, and I can connect it to your site when that makes sense. If nothing fits, I build something that does.',
        ],
      },
      {
        heading: 'What you could gain',
        paragraphs: [
          "Customers can book or order whenever it suits them, even when you are closed. Reminders mean fewer people forget, and you spend less of your evening sorting messages because every booking and order is already in one place.",
        ],
      },
      {
        heading: 'Pricing and timeline',
        paragraphs: [
          'Pricing starts at $1,000, and you get a fixed quote before any work begins. Most setups take 1 to 2 weeks. Changes and small jobs after launch are $35 an hour, and I am open to barter with local businesses.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does a booking or ordering setup cost?',
        a: 'Booking and ordering setups start at $1,000. You get a fixed quote before any work begins, so you know the price up front.',
      },
      {
        q: 'How long does it take?',
        a: 'Most setups take 1 to 2 weeks.',
      },
      CHANGES_FAQ,
      TOOL_CARE_FAQ,
      BARTER_FAQ,
      MEETING_FAQ,
    ],
  },
  {
    slug: 'dashboards',
    title: 'Spreadsheet to Dashboard, Jamestown NY | Chadakoin Digital',
    description:
      'Turn the spreadsheets you run your business on into one dashboard that updates itself. Starting at $400, usually about a week. Jamestown, NY.',
    h1: 'Spreadsheet to dashboard',
    cardTitle: 'Dashboards & reporting',
    linkLabel: 'More about dashboards',
    summary:
      "Inventory lives in a spreadsheet and someone rebuilds the same report by hand every week. Dashboards, imports and reporting tools put your numbers in one place that updates itself.",
    startingPrice: 400,
    price: 'Starting at $400.',
    timeline: 'Usually about a week.',
    carePlan: 'Add the care plan from $50 a month',
    sections: [
      {
        heading: 'The problem it solves',
        paragraphs: [
          'A lot of local businesses run on spreadsheets. Sales in one file, inventory in another, and a report someone rebuilds by hand every Monday. It works until a formula breaks, two people edit different copies, or you need an answer and nobody can find it.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'I take the numbers you already track and put them in one dashboard that updates itself. You open it on your phone or computer and see sales, inventory, bookings, or whatever matters to you, without copying and pasting. It can pull from the spreadsheets you use today, so nobody has to change how they enter data.',
        ],
      },
      {
        heading: "Who it's for",
        paragraphs: [
          'This is a good fit if you find yourself asking how this week compared to last week, what is running low, or which products are actually selling, and getting that answer takes more than a few seconds.',
        ],
      },
      {
        heading: 'What you could gain',
        paragraphs: [
          "Answers in seconds instead of a report someone rebuilds by hand every Monday. One set of numbers everyone can trust, on your phone or computer, without changing how your team enters data.",
        ],
      },
      {
        heading: 'Pricing and timeline',
        paragraphs: [
          'Pricing starts at $400, and you get a fixed quote before any work begins. Most dashboards take about a week. Changes and small jobs after launch are $35 an hour, and I am open to barter with local businesses.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does a dashboard cost?',
        a: 'Dashboards start at $400. You get a fixed quote before any work begins, so you know the price up front.',
      },
      {
        q: 'How long does it take?',
        a: 'Most dashboards take about a week.',
      },
      CHANGES_FAQ,
      TOOL_CARE_FAQ,
      BARTER_FAQ,
      MEETING_FAQ,
    ],
  },
  {
    slug: 'automation',
    title: 'Business Automation and Integrations | Chadakoin Digital',
    description:
      'Hand off the workflow that wastes your time every day and connect the tools you already use. Automation starts at $300 in Jamestown, NY; larger systems are quoted after a free 30-min chat.',
    h1: 'Automation and integrations',
    cardTitle: 'Automation & integrations',
    linkLabel: 'More about automation',
    summary:
      "Copying orders into a spreadsheet or sending the same reminder every day. One bounded workflow, handled for you, and your systems connected through APIs or other integrations.",
    startingPrice: 300,
    price: 'Starting at $300.',
    timeline: 'Larger systems are quoted after a free 30-min chat.',
    carePlan: 'Add the care plan from $50 a month',
    sections: [
      {
        heading: 'The problem it solves',
        paragraphs: [
          'Every business has a task that eats time every day. Copying orders from email into a spreadsheet, sending the same reminder to every customer, building the same invoice by hand, or checking three websites to find one number. None of it is hard, but it adds up to hours you could spend on the actual work.',
        ],
      },
      {
        heading: 'How it works',
        paragraphs: [
          'I pick one of those workflows and make it run on its own. The data moves where it needs to go, the messages go out on time, and you get a heads up when something actually needs your attention. You keep the tools you already use, and I connect them so they work together.',
        ],
      },
      {
        heading: 'When it is bigger than one workflow',
        paragraphs: [
          'Sometimes the right answer is bigger than one automation: a custom system built around how your business works. That is custom business software, quoted after a free 30-min chat, so you know the scope and the price before anything starts.',
        ],
      },
      {
        heading: 'What you could gain',
        paragraphs: [
          "Time back every day, fewer copy-and-paste mistakes, and a heads up only when something actually needs you. The tools you already use keep working, just connected.",
        ],
      },
      {
        heading: 'Pricing and timeline',
        paragraphs: [
          'Single automations start at $300, and you get a fixed quote before any work begins. Changes and small jobs after launch are $35 an hour. I am based in Jamestown, NY, and open to barter with local businesses.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does an automation cost?',
        a: 'Single automations start at $300. You get a fixed quote before any work begins, so you know the price up front.',
      },
      {
        q: 'What about something bigger?',
        a: 'Larger systems are custom business software, quoted after a free 30-min chat, so you know the scope and the price before anything starts.',
      },
      CHANGES_FAQ,
      TOOL_CARE_FAQ,
      BARTER_FAQ,
      MEETING_FAQ,
    ],
  },
];

export const SERVICES: Service[] = ORDER.map((slug) => ALL_SERVICES.find((service) => service.slug === slug)!);

// The two lead offerings get the larger cards on the homepage and /services; the rest are supporting.
export const PRIMARY_SLUGS = ['custom-software', 'app-development'];
export const PRIMARY_SERVICES = SERVICES.filter((service) => PRIMARY_SLUGS.includes(service.slug));
export const SUPPORTING_SERVICES = SERVICES.filter((service) => !PRIMARY_SLUGS.includes(service.slug));

export function getService(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}
