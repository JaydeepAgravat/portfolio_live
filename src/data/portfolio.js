// Single source of copy for the site. Figures come from the profile
// source-of-truth doc and the resume; do not add numbers that are not there.

const img = (dir, prefix, n, ext = "png") =>
  Array.from(
    { length: n },
    (_, i) => `/images/projects/${dir}/${prefix}${i + 1}.${ext}`,
  );

export const profile = {
  name: "Jaydeep Agravat",
  title: "React Native Engineer",
  headline: "I build mobile apps people depend on.",
  pitch:
    "React Native engineer. I was the only mobile engineer on a live quick-commerce app with 50K+ downloads: I rebuilt its customer app, maintained its rider app, and owned every release on Android and iOS.",
  now: "Now learning German fintech: SEPA Instant, PSD2, BaFin",
  location: "Gujarat, India",
  availability: "Open to remote or relocation",
  photo: "/images/profile.jpg",
  resumeUrl: "/Jaydeep_Agravat_React_Native_Engineer.pdf",
  email: "jaydeepagravat94583@gmail.com",
  links: {
    github: "https://github.com/JaydeepAgravat",
    linkedin: "https://www.linkedin.com/in/jaydeep-agravat-0951aa334/",
    x: "https://x.com/AgravatJay71291",
  },
};

export const navItems = [
  { label: "Now", id: "now" },
  { label: "DiarchGo", id: "diarchgo" },
  { label: "Products", id: "products" },
  { label: "Open source", id: "open-source" },
  { label: "Experience", id: "experience" },
  { label: "Client apps", id: "projects" },
  { label: "Contact", id: "contact" },
];

// What I'm learning now, told through the project I'm building to learn it.
export const now = {
  title: "Learning German fintech by building a payment app",
  intro:
    "Zaster lets a student pay at a café counter phone to phone, straight from one bank account to another over SEPA Instant: no card, no terminal, no fee. I built it to learn how euros really move between banks, what German law asks of a till and a receipt, and how a payment app makes sure nobody ever pays twice.",
  repo: "https://github.com/JaydeepAgravat/zaster",
  handbook:
    "https://github.com/JaydeepAgravat/zaster/blob/main/docs/HANDBOOK.md",
  image: "/images/projects/own/zaster.jpg",
  imageAlt:
    "A payment in six steps: the café rings up €6.30, a one-time QR code appears, the student scans it, confirms with a PIN, sees Paid, and the café's till turns green.",
  surfaces: [
    "Wallet app (React Native)",
    "Till app (React Native)",
    "Web dashboard (Next.js)",
    "Support console",
    "Fastify + Postgres ledger",
  ],
  hardParts: [
    {
      title: "The lost answer",
      body: "The bank moved the money, but the café Wi-Fi dropped before the phone heard back. The app shows Checking instead of guessing, and an idempotency key makes sure it is charged once.",
    },
    {
      title: "Every cent adds up",
      body: "A double-entry ledger, with the rules enforced inside the database, so balances always add up.",
    },
    {
      title: "You can't hotfix a phone",
      body: "Kill switches, plan features and the oldest supported app version live on the server and change within a second.",
    },
    {
      title: "Germany's rules",
      body: "Receipts that can't be edited (GoBD), a DATEV export, and GDPR deletion that keeps the 10-year payment records.",
    },
  ],
  studying: [
    {
      group: "Payment rails",
      items: [
        "SEPA Instant (SCT Inst)",
        "Instant Payments Regulation",
        "Verification of Payee",
        "EPC QR codes",
      ],
    },
    {
      group: "Regulation",
      items: ["PSD2 and SCA", "BaFin licensing (ZAG, EMI)", "GDPR / DSGVO"],
    },
    {
      group: "Tills and tax",
      items: ["KassenSichV and TSE", "GoBD", "DATEV"],
    },
    {
      group: "The market",
      items: ["girocard and cash", "Wero and EPI", "N26, Trade Republic"],
    },
  ],
};

// Products I design, build and run myself.
export const products = [
  {
    name: "Invoice Maker",
    tagline: "Get paid for the work, not for the app.",
    body: "An offline invoice, estimate and receipt maker for tradespeople, built after reading ~110 critical reviews of the most popular invoice apps. No account and no subscription: pay once. Clients sign on the phone, and the PDF carries a scan-to-pay QR code.",
    image: "/images/projects/own/invoice-maker.jpg",
    imageAlt:
      "Invoice Maker on three phones: the documents inbox, a PDF invoice preview and an estimate signed by the client.",
    facts: ["React Native 0.87", "Kotlin Turbo Modules", "384 tests", "5 languages"],
    url: "https://github.com/JaydeepAgravat/invoice-maker",
  },
  {
    name: "Score Reader",
    tagline: "The next page is already there.",
    body: "A PDF sheet-music reader for Android tablets, the platform that has no forScore. React Native owns the screens; Kotlin owns everything that has to be instant: PDF rendering, foot-pedal page turns and stylus ink.",
    image: "/images/projects/own/score-reader.jpg",
    imageAlt:
      "Score Reader on a tablet showing Bach's Prelude in C with red pencil marks, next to a phone showing the score library.",
    facts: [
      "20 ms pedal page turn",
      "86 ms to open a 100 MB score",
      "14 ms search across 5,213 scores",
    ],
    url: "https://github.com/JaydeepAgravat/sheet-music-reader",
  },
];

export const teardown = {
  name: "The App Teardown Handbook",
  body: "How to work out the design of any mobile app without opening its code: airplane mode, force-quit, a second device. I tested the method on Bluesky, Expensify and Joplin, then checked every conclusion against their source code, and published the ones it got wrong.",
  numbers: [
    { value: "55", label: "chapters" },
    { value: "443", label: "probes anyone can run" },
    { value: "53", label: "conclusions confirmed by source code" },
    { value: "12", label: "wrong, and published too" },
  ],
  url: "https://jaydeepagravat.github.io/app-teardown/",
  repo: "https://github.com/JaydeepAgravat/app-teardown",
};

// Open-source work, newest first. Status is what GitHub shows today.
// Logos are each project's own, from its repo.
export const openSource = {
  intro:
    "I read the issue, reproduce it, measure it where there's something to measure, and keep the fix as small as the maintainer wants it.",
  items: [
    {
      repo: "nitro-ui",
      owner: "margelo",
      logo: "/images/oss/nitro-ui.svg",
      logoFull: true,
      brand: "#ff5a0b",
      status: "Merged",
      emoji: "✅",
      title: "Timer cleanup that doesn't crash",
      body: "In NitroUI, clearTimeout, clearInterval and cancelAnimationFrame threw on an undefined ID, which common React cleanup code passes. They now do nothing then, and setTimeout's delay is optional, as in the DOM typings. The maintainer asked me to keep it to undefined only, and merged it the same day.",
      facts: ["⏱️ Merged the same day", "🧪 Tested on Android"],
      url: "https://github.com/margelo/nitro-ui/pull/908",
      label: "PR #908",
    },
    {
      repo: "uniwind",
      owner: "uni-stack",
      logo: "/images/oss/uniwind.png",
      logoFull: true,
      brand: "#2f7cf6",
      status: "Merged",
      emoji: "✅",
      title: "Cached styles for classes with data-* variants",
      body: "One data-[…] class made uniwind re-parse a component's styles on every render. I measured it, cached the result by the data props each rule reads, then fixed a slower first resolve and moved to the simpler design the maintainer asked for in review. The numbers are from the PR's first version.",
      facts: ["⚡ 12.8 → 8.6 ms per render", "🔁 400 → 0 re-parses per render"],
      url: "https://github.com/uni-stack/uniwind/pull/764",
      label: "PR #764",
    },
    {
      repo: "react-native-keyboard-controller",
      owner: "kirillzyusko",
      logo: "/images/oss/keyboard-controller.svg",
      brand: "#4cdbc4",
      status: "Merged",
      emoji: "✅",
      title: "CI that cancels outdated runs",
      body: "Pull request CI kept running on commits that had already been replaced: an estimated 295 runner-minutes in 300 PR runs. Each workflow now has its own concurrency group per PR, so a new push cancels the outdated run and nothing else.",
      facts: ["🛑 Outdated runs cancelled", "⚙️ GitHub Actions"],
      url: "https://github.com/kirillzyusko/react-native-keyboard-controller/pull/1748",
      label: "PR #1748",
    },
    {
      repo: "maps",
      owner: "rnmapbox",
      logo: "/images/oss/rnmapbox.png",
      brand: "#4264fb",
      status: "Merged",
      emoji: "✅",
      title: "Map images that load once, not over and over",
      body: "On iOS, <Images> downloaded every image again whenever the list changed, and markers went blank after panning away and back. It now downloads only new or changed images and adds placeholders first. The maintainer re-measured it on the issue's reproducer and merged it a day after I opened it.",
      facts: ["📉 60 → 30 requests on first load", "➕ 32 → 1 request to add an image", "🗺️ ~24 s refill → instant"],
      url: "https://github.com/rnmapbox/maps/pull/4450",
      label: "PR #4450",
    },
    {
      repo: "react-native-true-sheet",
      owner: "lodev09",
      logo: "/images/oss/true-sheet.svg",
      brand: "#1f64ae",
      status: "Fixed",
      emoji: "🐛",
      title: "Bug report with a runnable repro",
      body: "The ReanimatedTrueSheet Jest mock dropped the background prop. I sent a two-test repro on the published 4.0.1, and the maintainer shipped the fix the same day.",
      facts: ["🧪 2-test repro", "⏱️ fixed same day"],
      url: "https://github.com/lodev09/react-native-true-sheet/issues/1004",
      label: "Issue #1004",
    },
    {
      repo: "nitro-ui",
      owner: "margelo",
      logo: "/images/oss/nitro-ui.svg",
      logoFull: true,
      brand: "#ff5a0b",
      status: "In review",
      emoji: "👀",
      title: "Local modules that build in a monorepo",
      body: "Inside a monorepo, a NitroUI app with a local module failed to bundle: the starter's tsconfig didn't cover Modules/, so Rolldown used the monorepo's root config. The fix is one line in the starter. I chose it over the bundler change the issue suggested, which would have broken workspace packages that have their own tsconfig.",
      facts: ["📦 One-line fix", "🧰 Rolldown + TypeScript"],
      url: "https://github.com/margelo/nitro-ui/pull/940",
      label: "PR #940",
    },
    {
      repo: "react-native-enriched-html",
      owner: "software-mansion",
      logo: "/images/oss/enriched-html.svg",
      brand: "#faa089",
      status: "In review",
      emoji: "👀",
      title: "Mentions that can't be half-edited",
      body: "Software Mansion accepted my proposal: a removeInvalidMentionContent prop that removes the whole mention when an edit changes its text. One maintainer's review comments are addressed; an Android review is next, and I found a keyboard-suggestion case on Android that still needs a decision.",
      facts: ["📱 iOS · Android · Web", "🔁 Android review next"],
      url: "https://github.com/software-mansion/react-native-enriched-html/pull/858",
      label: "PR #858",
    },
    {
      repo: "react-native-screens",
      owner: "software-mansion",
      logo: "/images/oss/screens.svg",
      brand: "#1a30ad",
      status: "In review",
      emoji: "👀",
      title: "A header that ignores a bottom cutout",
      body: "On Android the stack header grew by the height of a display cutout at the bottom of the screen. As the team suggested, the header now skips the bottom inset by default. Reproduced on a rotated Android 15 emulator, with a test screen.",
      facts: ["📐 96 px shorter on my emulator", "🤖 Android"],
      url: "https://github.com/software-mansion/react-native-screens/pull/5306",
      label: "PR #5306",
    },
    {
      repo: "repack",
      owner: "callstack",
      logo: "/images/oss/repack.svg",
      brand: "#323232",
      status: "In review",
      emoji: "👀",
      title: "Source maps with paths you choose",
      body: "Re.Pack ignored output.devtoolModuleFilenameTemplate, so source maps could carry absolute paths from the build machine. It now uses the template when it's set and keeps today's default otherwise, as the maintainer asked.",
      facts: ["🗺️ Source maps", "🧪 Unit tests"],
      url: "https://github.com/callstack/repack/pull/1532",
      label: "PR #1532",
    },
    {
      repo: "react-native-audio-api",
      owner: "software-mansion",
      logo: "/images/oss/audio-api.svg",
      brand: "#001a72",
      status: "In review",
      emoji: "👀",
      title: "Recording interruptions without audio focus",
      body: "Android apps that record without audio focus never heard about interruptions. This adds a way to observe them, as a plain toggle, the way the maintainer asked for.",
      facts: ["🎙️ Android", "🧩 Kotlin + TypeScript"],
      url: "https://github.com/software-mansion/react-native-audio-api/pull/1488",
      label: "PR #1488",
    },
  ],
};

export const stats = [
  { value: "50K+", label: "downloads on the app I owned" },
  { value: "11", label: "store releases in four months" },
  { value: "99.87%", label: "crash-free users" },
  { value: "17", label: "apps live on the Play Store and App Store" },
];

export const diarchgo = {
  company: "Diarch Group",
  role: "React Native Developer",
  period: "Jun 2026 – Oct 2026",
  place: "Remote",
  intro:
    "DiarchGo is a live quick-commerce delivery service with 50K+ downloads, fulfilling orders every day from its own network of dark stores. I owned both of its mobile apps, customer and rider, on Android and iOS.",
  apps: [
    {
      name: "DiarchGo customer app",
      icon: "/images/projects/diarchgo/icon-customer.webp",
      playStoreUrl:
        "https://play.google.com/store/apps/details?id=com.diarchgouser",
      appStoreUrl:
        "https://apps.apple.com/us/app/diarchgo-groceries-more/id6753003161",
      screenshots: img("diarchgo", "cust", 6, "jpg"),
    },
    {
      name: "DiarchGo rider app",
      icon: "/images/projects/diarchgo/icon-rider.webp",
      playStoreUrl:
        "https://play.google.com/store/apps/details?id=com.diarchgopartner",
      appStoreUrl:
        "https://apps.apple.com/in/app/diarchgo-delivery-partner/id6753061829",
      screenshots: img("diarchgo", "rider", 4, "webp"),
    },
  ],
  outcomes: [
    {
      title: "Only mobile engineer, every release",
      metrics: [
        { value: "11", label: "store releases in four months" },
        { value: "99.87%", label: "crash-free users" },
      ],
      body: "I owned both apps on Android and iOS. The customer app held 99.87% crash-free users (Google Play vitals, 28 days). In the older app I hotfixed a crash on the cart screen and released the fix the same day, and fixed push notifications that were not reaching iOS customers or were arriving twice.",
    },
    {
      title: "Rebuilt and launched the customer app",
      metrics: [
        { value: "50+", label: "screens" },
        { from: "1,861", value: "4", ratio: 4 / 1861, label: "inline styles" },
      ],
      body: "Rebuilt from scratch in React Native 0.86 (New Architecture, Hermes) and strict TypeScript. Server data lives in TanStack Query, app state in 3 small Zustand stores, and a design system with light and dark themes replaced almost every inline style.",
    },
    {
      title: "Product lists that stay smooth",
      metrics: [
        { from: "7.7 s", value: "0.3 s", ratio: 0.3 / 7.7, label: "JS blocking time" },
        { from: "20.8%", value: "6.1%", ratio: 6.1 / 20.8, label: "dropped frames" },
        { from: "86", value: "0", ratio: 0, label: "re-renders per product card" },
      ],
      body: "I built a small profiling tool, found why memoization was silently failing, and fixed it. Re-renders fell from 86 per product card to none across the same eight-swipe scroll test.",
      note: "Measured on the Order Again screen on an iPhone simulator, identical eight-swipe runs.",
    },
    {
      title: "A smaller Google Maps bill",
      metrics: [{ from: "₹80K", value: "₹25K", ratio: 25 / 80, label: "a month, both apps" }],
      body: "Calls were repeating needlessly: distance re-fetched on every order update, address on every screen visit. I removed the duplicates and cached results on the device.",
    },
    {
      title: "First CI/CD pipeline, plus OTA updates",
      metrics: [{ value: "1 click", label: "from build to store testing" }],
      body: "GitHub Actions and Fastlane build, sign and ship to Play Store testing or TestFlight, then promote to production. I added over-the-air (OTA) updates with Stallion so urgent fixes do not wait for store review.",
    },
  ],
  more: [
    {
      title: "Checkout and live order tracking",
      body: "Razorpay with orders created and payments verified on the server, wallet and coupons; rider location in real time over socket.io. Fixed a bug that showed successful payments as failed and invited customers to pay twice.",
    },
    {
      title: "Lighter assets",
      body: "Cut bundled images and assets from 10.3 MB to 1.3 MB and the JS bundle from 9.1 MB to 6.9 MB against the old app, with SVG icons, compressed images and a pre-commit check that blocks raw images.",
    },
    {
      title: "One typed REST client",
      body: "A single Axios client for every API call: one error format, and an expired login renewed in the background before the request is retried. Audited the APIs with the backend team and documented 14 fixes for slow queries.",
    },
    {
      title: "Native Android code",
      body: "Wrote a Kotlin native module that reads the login OTP from SMS and fills it in automatically (Android SMS Retriever API).",
    },
    {
      title: "Rider app flows",
      body: "Built the return-pickup and exchange delivery flows in the rider app.",
    },
  ],
  stack: [
    "React Native 0.86",
    "New Architecture",
    "Hermes",
    "TypeScript",
    "TanStack Query",
    "Zustand",
    "GitHub Actions",
    "Fastlane",
    "Stallion OTA",
    "Razorpay",
    "socket.io",
    "Kotlin",
  ],
};

export const experience = [
  {
    company: "Diarch Group",
    role: "React Native Developer",
    period: "Jun 2026 – Oct 2026",
    place: "Remote",
    summary:
      "DiarchGo, a live quick-commerce delivery service with 50K+ downloads, fulfilling orders every day from its own network of dark stores.",
    points: [
      "Owned the customer and rider apps on Android and iOS as the only mobile engineer: 11 store releases in four months, 99.87% crash-free users.",
      "Rebuilt the customer app from scratch and launched it: React Native 0.86 (New Architecture, Hermes), strict TypeScript, TanStack Query and Zustand.",
      "Cut JS blocking time from 7.7 s to 0.3 s and dropped frames from 20.8% to 6.1% in product lists.",
      "Cut the Google Maps bill from ₹80K to ₹25K a month across both apps.",
      "Built the first CI/CD pipeline (GitHub Actions, Fastlane) and added OTA updates with Stallion.",
    ],
    anchor: "diarchgo",
  },
  {
    company: "SilverSky Technology",
    role: "React Native Developer",
    period: "Sep 2024 – May 2026",
    place: "Ahmedabad",
    summary:
      "Mobile app agency. Worked on 22 React Native apps for clients; 15 are live, including apps with 100K+ and 50K+ downloads.",
    points: [
      "Bizzmatch (business networking, 10K+ downloads): made the app ~20% smaller by removing unused media and replacing heavy libraries; built live face verification for profile photos (Vision Camera, ML Kit); added 6 languages, including right-to-left Arabic.",
      "Eaziquote (quotes and invoices for UK tradespeople): owned the mobile app end to end; added paid subscriptions (RevenueCat), push notifications with deep links and crash reporting (Firebase Crashlytics).",
      "Upgraded React Native on three live apps: Ahir Matrimonial (0.73 to 0.84, 50K+ downloads), 5 Keys Communication (0.68 to 0.81) and NoblCard (0.72 to 0.75).",
      "Got two apps approved after four store rejections by adding a guest mode that keeps the user's data after sign-up, switching to the Android Photo Picker, and adding search, bookmarks and medical sources.",
    ],
  },
];

export const featuredProjects = [
  {
    name: "Bizzmatch",
    kind: "Business networking",
    badge: "10K+ downloads",
    cover: "/images/projects/bizzmatch/cover.jpg",
    screenshots: img("bizzmatch", "bm", 4),
    points: [
      "Made the app ~20% smaller by removing unused media and replacing heavy libraries.",
      "Built live face verification for profile photos with Vision Camera and ML Kit.",
      "Added 6 languages, including right-to-left Arabic.",
    ],
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.bizzmatchapp",
    appStoreUrl: "https://apps.apple.com/in/app/bizzmatch/id6741019063",
  },
  {
    name: "Eaziquote",
    kind: "Quotes and invoices for UK tradespeople",
    badge: "Owned end to end",
    cover: "/images/projects/eaziQuote/cover.jpg",
    screenshots: img("eaziQuote", "eq", 8),
    points: [
      "Owned the mobile app from first build to store release.",
      "Added paid subscriptions with RevenueCat.",
      "Added push notifications with deep links and crash reporting with Firebase Crashlytics.",
    ],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.eaziquote",
    appStoreUrl: "https://apps.apple.com/in/app/eaziquote/id6751271262",
  },
];

export const projects = [
  {
    name: "Ahir Matrimonial",
    kind: "Community matrimony · 50K+ downloads",
    note: "Upgraded React Native 0.73 to 0.84.",
    cover: "/images/projects/ahirmatrimonial/cover.jpg",
    screenshots: img("ahirmatrimonial", "am", 8),
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.ahirmatrimonialapp",
    appStoreUrl: "https://apps.apple.com/in/app/ahir-matrimonial/id1589022694",
  },
  {
    name: "5 Keys Communication",
    kind: "Communication training for hearing loss",
    note: "Upgraded React Native 0.68 to 0.81.",
    cover: "/images/projects/fivekeys/cover.jpg",
    screenshots: img("fivekeys", "fk", 6),
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.fivekeyscommunication",
    appStoreUrl:
      "https://apps.apple.com/in/app/5-keys-communication/id1631815357",
  },
  {
    name: "Sexual Disease and Infections",
    kind: "Health education · 50K+ downloads",
    note: "Approved after store rejections: guest mode, Android Photo Picker, search, bookmarks and medical sources.",
    cover: "/images/projects/std/cover.jpg",
    screenshots: img("std", "std", 4),
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.stdi",
    appStoreUrl:
      "https://apps.apple.com/ca/app/sexual-disease-and-infections/id6747032382",
  },
  {
    name: "Number Lookup: Find Caller",
    kind: "Caller ID and number lookup",
    cover: "/images/projects/numberbook/cover.jpg",
    screenshots: img("numberbook", "nb", 3),
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.number.lookup",
    appStoreUrl:
      "https://apps.apple.com/in/app/number-lookup-find-caller/id1613713244",
  },
  {
    name: "Tennispreneur",
    kind: "Tennis journal and performance tracking",
    cover: "/images/projects/tennispreneur/cover.jpg",
    screenshots: img("tennispreneur", "tp", 8),
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.tennispreneur",
    appStoreUrl:
      "https://apps.apple.com/in/app/tennispreneur-tennis-journal/id6475751909",
  },
  {
    name: "Foot Rank",
    kind: "Football match ratings and reviews",
    cover: "/images/projects/footrank/cover.jpg",
    screenshots: img("footrank", "fr", 4),
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.footrank",
    appStoreUrl: "https://apps.apple.com/in/app/foot-rank/id6749535330",
  },
  {
    name: "Bodhi",
    kind: "Guided medical qigong routines",
    cover: "/images/projects/bodhi/cover.jpg",
    screenshots: img("bodhi", "b", 5),
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.app.bodhi",
    appStoreUrl:
      "https://apps.apple.com/in/app/bodhi-medical-qigong/id1496327997",
  },
  {
    name: "Joouly",
    kind: "Bluetooth LED speaker control",
    cover: "/images/projects/joouly/cover.jpg",
    screenshots: img("joouly", "jl", 4),
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.joouls.joouls",
    appStoreUrl: "https://apps.apple.com/in/app/joouly/id1500177607",
  },
  {
    name: "Moox",
    kind: "LED lighting control",
    cover: "/images/projects/moox/cover.jpg",
    screenshots: img("moox", "mx", 4),
    playStoreUrl: "https://play.google.com/store/apps/details?id=net.moox.moox",
    appStoreUrl: "https://apps.apple.com/in/app/moox/id1599558415",
  },
  {
    name: "Daily Micro Challenges",
    kind: "Daily challenge habit app",
    cover: "/images/projects/dailymicrochallenges/cover.jpg",
    screenshots: img("dailymicrochallenges", "dmc", 6),
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.daily_micro_challenges",
  },
  {
    name: "Art Living",
    kind: "Streaming on mobile, Android TV and Apple TV",
    cover: "/images/projects/artliving/cover.jpg",
    screenshots: img("artliving", "al", 7),
  },
  {
    name: "Patidar Matrimonial",
    kind: "Community matrimony",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.patidarmatrimonial",
  },
];

export const skills = [
  {
    group: "Mobile",
    items: [
      "React Native (New Architecture, Hermes)",
      "TypeScript",
      "JavaScript",
      "React Navigation",
      "Reanimated",
      "FlashList",
    ],
  },
  {
    group: "Performance and debugging",
    items: [
      "Re-render profiling",
      "List and app-size optimization",
      "Firebase Crashlytics",
    ],
  },
  {
    group: "State management and data",
    items: [
      "Zustand",
      "Redux Toolkit",
      "TanStack Query (React Query)",
      "REST APIs",
      "Axios",
      "socket.io",
      "MMKV",
    ],
  },
  {
    group: "CI/CD and release",
    items: [
      "Git",
      "GitHub Actions",
      "Fastlane",
      "OTA updates (Stallion)",
      "Play Store and App Store releases",
    ],
  },
  {
    group: "Integrations",
    items: [
      "Razorpay",
      "RevenueCat",
      "Firebase push notifications (FCM)",
      "Notifee",
      "Deep links",
      "Google Maps Platform",
    ],
  },
];

export const education = {
  degree: "B.E. in Computer Engineering",
  school: "Gujarat Technological University",
  period: "2020 – 2024",
  detail: "CGPA 8.66",
};
