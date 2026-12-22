// ENGLISH
// Headlines, stats labels, reviews and the live payment feed are placeholder
// copy that hasn't been confirmed yet. Edit them here (and in es.jsx).

const englishTranslations = {
  brand: "FinFast",

  nav: {
    features: "Features",
    toolkit: "Toolkit",
    platform: "Platform",
    faq: "FAQ",
    login: "Log in",
    cta: "Get the app",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },

  store: {
    appleSmall: "Download on the",
    apple: "App Store",
    googleSmall: "Get it on",
    google: "Google Play",
  },

  hero: {
    badgeTag: "New",
    badge: "AI cash forecasts are here",
    title: "Manage your business finances",
    titleMark: "with ease",
    sub: "Track expenses, send invoices and see where your money is going. One simple app for freelancers and small businesses.",
    rating: "4.9 rating from 3,000+ owners",
    security: "Bank-grade security",
    encryption: "256-bit encryption",
    phoneAlt: "FinFast app on a phone",
    balance: "Total balance",
    balanceDelta: "12.4% this month",
    budget: "Monthly budget",
    budgetUsed: "62% used",
    paymentFrom: "Adom Studio",
    paymentReceived: "Payment received",
    invoice: "Invoice #0482",
    invoiceDue: "Due today",
    paid: "Paid",
  },

  stats: {
    businesses: "Businesses use FinFast",
    rating: "Average app store rating",
    processed: "Processed every month",
    currencies: "Supported currencies",
  },

  features: {
    label: "Features",
    title: "Your fast-track to financial success",
    sub: "FinFast replaces the spreadsheet, the invoice template and the guesswork with one clear view of your money.",
    steps: [
      {
        kicker: "Step 01 · Tracking",
        title: "Every expense, sorted automatically",
        body: "Each expense goes into the right category the moment it happens, so your books are always up to date.",
        points: ["Real-time expense tracking", "Receipts captured with your camera"],
        caption: "Live expense sync",
      },
      {
        kicker: "Step 02 · Payments",
        title: "Payments simplified in a few clicks",
        body: "Send invoices that remind clients for you. Get paid by card, bank transfer or link, and see the status change live.",
        points: ["Automated invoicing and reminders", "Instant payment notifications"],
        caption: "Invoice paid · just now",
      },
      {
        kicker: "Step 03 · Insights",
        title: "Profit smarter with AI insights",
        body: "FinFast studies your history and forecasts the next 90 days, so you see a slow month weeks before it arrives.",
        points: ["90-day cash forecast", "Alerts for unusual spending"],
        caption: "90-day forecast ready",
      },
    ],
  },

  toolkit: {
    label: "Toolkit",
    title: "Finances just got easier",
    sub: "Four tools that cover how money comes in, goes out and moves between accounts.",
    cards: {
      title: "Cards",
      body: "Issue international cards for you and your team, with spending limits you control.",
    },
    insights: {
      title: "Insights",
      body: "Your history, plus a forecast of what comes next.",
      may: "May",
      today: "Today",
      forecast: "Forecast",
    },
    withdraw: {
      title: "Withdraw",
      body: "Move money to any bank or wallet with low fees.",
      amountLabel: "Withdrawing",
      from: "Wallet",
      fee: "0.5% fee · arrives in minutes",
      to: "Bank",
    },
    payments: {
      title: "Payments",
      body: "Pay suppliers and get paid by clients from the same wallet.",
      rows: [
        { name: "Maya Rivera", note: "Design retainer", amount: "+$1,200" },
        { name: "Northwind Supply", note: "Office equipment", amount: "−$340" },
        { name: "Omar Haddad", note: "Invoice #0479", amount: "+$860" },
      ],
    },
  },

  platform: {
    label: "Platform",
    title: "A platform that makes payments easier for everyone",
    sub: "Request money with a secure link, or connect your online store. Your customers get flexible ways to pay, and you get paid faster.",
    steps: ["Create link", "Customer pays", "Money arrives"],
    tabs: { link: "Checkout link", store: "Store integration" },
    demo: {
      link: { url: "pay.finfast.com/r/adom-560", who: "Adom Studio" },
      store: { url: "yourstore.com/checkout · FinFast Pay", who: "Online order #2291" },
    },
    request: "Payment request · #PR-2291",
    amount: "Amount",
    methods: "Methods",
    waiting: "Waiting for payment",
    paid: "Paid · $560.00",
    secure: "Encrypted end to end",
  },

  testimonials: {
    label: "Customers",
    title: "Trusted by small businesses",
    verified: "Verified",
    items: [
      {
        quote: "Bookkeeping used to take me a full weekend every month. Now it takes ten minutes on a Friday.",
        name: "Maya Rivera",
        role: "Studio owner",
      },
      {
        quote: "Payment links changed how fast my clients pay. Most invoices clear on the same day.",
        name: "Daniel Kim",
        role: "Freelance designer",
      },
      {
        quote: "The forecast showed me a slow month six weeks early. I had time to plan for it.",
        name: "Priya Shah",
        role: "Café founder",
      },
    ],
  },

  faq: {
    label: "FAQ",
    title: "Frequently asked questions",
    helpTitle: "Still have questions?",
    helpBody: "Our team replies within a few hours, seven days a week.",
    helpLink: "Contact support",
    items: [
      {
        q: "Is FinFast free to use?",
        a: "Yes. The core app is free with no monthly fee. You pay a small fee only when you withdraw to an external account.",
      },
      {
        q: "How secure is my data?",
        a: "Your data is encrypted in transit and at rest, and every login is protected by biometric or two-factor checks.",
      },
      {
        q: "Can I connect my online store?",
        a: "Yes. FinFast connects to the most common store platforms, so orders and payouts sync automatically.",
      },
      {
        q: "Which currencies are supported?",
        a: "You can hold, send and receive money in more than 40 currencies at live exchange rates.",
      },
    ],
  },

  cta: {
    title: "Ready to get started?",
    sub: "Get the free FinFast app. Available on both iOS and Android.",
    qrLine1: "Scan with your phone",
    qrLine2: "camera to download",
  },

  footer: {
    label: "Global by default",
    title: "Money moves with FinFast, all around the world",
    sub: "Send and receive in 40+ currencies. These are payments happening on FinFast right now.",
    feedNote: "Business payment · just now",
    settled: "Settled",
    cities: {
      newYork: "New York",
      london: "London",
      lagos: "Lagos",
      dubai: "Dubai",
      karachi: "Karachi",
      singapore: "Singapore",
      tokyo: "Tokyo",
      saoPaulo: "São Paulo",
      sydney: "Sydney",
      berlin: "Berlin",
      mexicoCity: "Mexico City",
      nairobi: "Nairobi",
    },
    about: "Take control of your business expenses, track income and keep your finances healthy.",
    product: "Product",
    productLinks: { features: "Features", cards: "Cards", links: "Payment links", insights: "AI insights" },
    newTag: "New",
    company: "Company",
    companyLinks: { team: "Our team", partners: "Partner program", careers: "Careers", blog: "Blog" },
    resources: "Resources",
    resourceLinks: { faq: "FAQ", help: "Help center", pricing: "Pricing", security: "Security" },
    updates: "Get product updates",
    emailPlaceholder: "Your email",
    subscribe: "Subscribe",
    subscribed: "Subscribed",
    address: "4140 Parker Rd, Allentown, NM 31143",
    phone: "(480) 555-0103",
    email: "support@finfast.com",
    copyright: "© 2026 FinFast. Powered by",
    poweredBy: "DIJINX",
    privacy: "Privacy",
    terms: "Terms",
    language: "Language",
  },
};

export default englishTranslations;
