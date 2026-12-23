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
  startingPrice: number;
  price: string;
  timeline: string;
  carePlan: string;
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

// Single source for the homepage cards (components/Offers.tsx), the /services hub and each service page.
export const SERVICES: Service[] = [
  {
    slug: 'websites',
    title: 'Website Design in Jamestown, NY | Chadakoin Digital',
    description:
      'Custom website design in Jamestown, NY for local businesses: fast, simple sites with your hours, menu or services, and a map. Starting at $500, usually live in under a week.',
    h1: 'Website design for Jamestown, NY businesses',
    cardTitle: 'Business website',
    schemaName: 'Website Design',
    linkLabel: 'More about websites',
    summary:
      "Your menu is a photo from two years ago, or your hours only live on Facebook. A fast, simple site puts your menu, hours and prices in one place, with an 'Updated' date people can trust.",
    startingPrice: 500,
    price: 'Starting at $500.',
    timeline: 'Usually under a week once I have your info.',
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
          'The process is short. We talk for half an hour about what you need, you send me your details and any photos you want to use, and I build it. Sites are usually live in under a week once I have your info.',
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
          'Pricing starts at $500, and you get a fixed quote before any work begins. Changes and small jobs after launch are $35 an hour. For local businesses I am also open to barter, such as a trade for services, goods or ad space.',
        ],
      },
    ],
    faq: [
      {
        q: 'How much does website design cost?',
        a: 'Website design starts at $500. You get a fixed quote before any work begins, so you know the price up front.',
      },
      {
        q: 'How long does it take?',
        a: 'Sites are usually live in under a week once I have your info.',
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
    cardTitle: 'Booking or ordering setup',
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
          'This works for salons, repair shops, studios, food businesses, rental gear, classes and anyone else who takes appointments or orders. If an off-the-shelf tool already fits you, I will tell you and help you set it up. If it does not, I build something that does.',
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
    cardTitle: 'Spreadsheet to dashboard',
    linkLabel: 'More about dashboards',
    summary:
      "Inventory lives in a spreadsheet and someone rebuilds the same report by hand every week. Your numbers, reports and inventory in one place that updates itself.",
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
    title: 'Business Automation and Custom Tools | Chadakoin Digital',
    description:
      'Hand off the workflow that wastes your time every day. Automation starts at $300; larger custom tools are quoted after a free 30-min chat.',
    h1: 'Automation and custom tools',
    cardTitle: 'Automation or custom tool',
    linkLabel: 'More about automation',
    summary:
      "Copying orders into a spreadsheet or sending the same reminder every day. One workflow that wastes your time, handled for you, plus integrations and custom internal tools.",
    startingPrice: 300,
    price: 'Starting at $300.',
    timeline: 'Larger custom tools are quoted after a free 30-min chat.',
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
        heading: 'Custom tools',
        paragraphs: [
          'Sometimes the right answer is bigger than one automation: a small custom tool built around how your business works. Those are quoted after a free 30-min chat, so you know the scope and the price before anything starts.',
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
        q: 'What about a bigger custom tool?',
        a: 'Larger custom tools are quoted after a free 30-min chat, so you know the scope and the price before anything starts.',
      },
      CHANGES_FAQ,
      TOOL_CARE_FAQ,
      BARTER_FAQ,
      MEETING_FAQ,
    ],
  },
];

export function getService(slug: string) {
  return SERVICES.find((service) => service.slug === slug);
}
