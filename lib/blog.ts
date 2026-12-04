export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  dateDisplay: string;
  readTime: string;
  tags: string[];
  /** Path under /public to a ~720x540 (4:3) thumbnail. Shown on the blog
   * index card and next to the post's own title. Optional for older posts
   * published before every post carried an image; new posts should set it. */
  image?: string;
  imageAlt?: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "jobs-report-forecaster",
    title: "My Jobs Report Model Missed This Morning’s Number by 121,000",
    excerpt:
      "I built a forecaster for the monthly US jobs report. It called 115,000 new jobs for November and the first print was a loss of 6,000. How the model is built, its record over 126 months of backtests, and what one bad morning does and doesn’t say about it.",
    date: "2026-12-04",
    dateDisplay: "December 4, 2026",
    readTime: "7 min read",
    tags: ["Build log", "Forecasting"],
    image: "/blog/jobs-report-forecaster/thumb.jpg",
    imageAlt: "A gold bar marking the model’s 80% range for November payrolls, 0k to 230k, with the forecast line at +115k and the actual first print, −6k, sitting just outside the bar’s left edge",
  },
  {
    slug: "homepage-six-asks",
    title: "My Homepage Asked Visitors for Six Different Things",
    excerpt:
      "I counted every button on my own homepage and found 13 of them, making six different asks. What I cut, what I kept, and a 20-minute audit you can run on your own site.",
    date: "2026-12-01",
    dateDisplay: "December 1, 2026",
    readTime: "5 min read",
    tags: ["Field notes", "Small business"],
    image: "/blog/homepage-six-asks/thumb.jpg",
    imageAlt: "Six dim outlined buttons with different labels on the left, an arrow, and a single gold button reading ‘Get 10 free leads’ on the right, on a dark background",
  },
  {
    slug: "sentence-level-review-model",
    title: "The Biggest Complaint My Review Model Couldn’t See",
    excerpt:
      "A review model scored value for money as negative twice in 1,284 mentions at a luxury resort. Read one sentence at a time, 57% of what guests said about price was negative. How I found the gap, the model I built to close it, and what it found on a property it had never seen.",
    date: "2026-11-29",
    dateDisplay: "November 29, 2026",
    readTime: "8 min read",
    tags: ["Build log", "Applied NLP"],
    image: "/blog/sentence-level-review-model/thumb.jpg",
    imageAlt: "A five-star review reading ‘The view is stunning, but for this price I expected more’, split into two tagged pieces: view, positive and value, negative",
  },
  {
    slug: "thanksgiving-travel-by-the-numbers",
    title: "Thanksgiving Travel by the Numbers, and Which Models Can Predict It",
    excerpt:
      "81.5 million travelers, the priciest Thanksgiving airfare in a decade, and the airports most likely to delay you. Plus an engineer’s look at which predictive models actually work for holiday crowds, flight delays, and fares.",
    date: "2026-11-25",
    dateDisplay: "November 25, 2026",
    readTime: "8 min read",
    tags: ["Data notes", "Predictive models"],
    image: "/blog/thanksgiving-travel-by-the-numbers/thumb.jpg",
    imageAlt: "A gold-line bar chart of the seven days of Thanksgiving week on a dark background, with Thursday the shortest bar and Sunday the tallest, and a dashed flight path arcing over the bars to a small airplane",
  },
  {
    slug: "building-knock-on",
    title: "Building Knock-On: A Puzzle Game My Kids Have to Think Through",
    excerpt:
      "My kids were playing mindless games on an old computer of mine, so I built them a chain-reaction physics puzzle inspired by a 1990s classic. Fifty puzzles, a parts drawer, and a Run button.",
    date: "2026-11-23",
    dateDisplay: "November 23, 2026",
    readTime: "5 min read",
    tags: ["Build log", "Side project"],
    image: "/blog/building-knock-on/thumb.jpg",
    imageAlt: "A Knock-On puzzle board: a tan pegboard with planks, a copper ball resting on a large grey gear, a light switch, a glass bin, and a carrot on the floor",
  },
  {
    slug: "leads-from-public-records",
    title: "Your Best Leads Might Already Be Public Record",
    excerpt:
      "A prospect list for a manufacturer that sells into school construction, built from free state construction records and about $2 of AI. Why timing beats a bigger list, who actually makes the decision, and the stale-record mistake to avoid.",
    date: "2026-11-20",
    dateDisplay: "November 20, 2026",
    readTime: "6 min read",
    tags: ["Build log", "Prospecting"],
    image: "/blog/leads-from-public-records/thumb.jpg",
    imageAlt: "A gold outline of a school building above a stack of documents, with a timeline beneath it where one segment glows brighter than the rest, on a dark slate-blue background",
  },
  {
    slug: "selling-and-doing-the-work",
    title: "Selling the Work and Doing the Work: Notes From a One-Person Shop",
    excerpt:
      "When you’re the one who sells and the one who delivers, the two jobs fight each other. Why selling keeps losing, and the small habits that keep it from slipping.",
    date: "2026-11-16",
    dateDisplay: "November 16, 2026",
    readTime: "6 min read",
    tags: ["Field notes", "Small business"],
    image: "/blog/selling-and-doing-the-work/thumb.jpg",
    imageAlt: "A gold balance scale holding a wrench on one pan and a paper airplane on the other, with a calendar page behind it, on a deep rust-brown background",
  },
  {
    slug: "building-support-assistant",
    title: "Building a Support Assistant That Knows When to Say “I Don’t Know”",
    excerpt:
      "A prototype support assistant for a small manufacturer. It answers only from the company’s own FAQ, policies, and instructions, shows where each answer came from, and hands anything it can’t answer to a person.",
    date: "2026-11-09",
    dateDisplay: "November 9, 2026",
    readTime: "6 min read",
    tags: ["Build log", "Applied NLP"],
    image: "/blog/building-support-assistant/thumb.jpg",
    imageAlt: "A stack of gold-outlined documents feeding a chat bubble with two source tags beneath it, and a dashed question-mark box pointing to a phone handset, on a deep teal background",
  },
  {
    slug: "scoped-ai-mvp",
    title: "Why Most “Add AI” Pitches Fail (and What a Good Scoped MVP Looks Like)",
    excerpt:
      "“You need to add AI” is a pitch, not a plan. Five reasons those pitches fail, what a well-scoped first build looks like instead, and a five-question test to run before spending anything.",
    date: "2026-11-02",
    dateDisplay: "November 2, 2026",
    readTime: "5 min read",
    tags: ["Decision guide", "AI strategy"],
    image: "/blog/scoped-ai-mvp/thumb.jpg",
    imageAlt: "A sprawling, faint dashed network on the left narrowing through a gold arrow into a single clipboard holding a short ranked list with check marks, on a deep plum background",
  },
  {
    slug: "building-rulebook-trader",
    title: "Building Rulebook Trader: Where the Rules Decide and AI Just Reviews",
    excerpt:
      "A paper-trading side project built for fun, for testing strategies, and for trying tools. Deterministic rules make every call, a cheap AI reviewer can only veto, and every decision gets logged. The pattern travels well beyond trading.",
    date: "2026-10-28",
    dateDisplay: "October 28, 2026",
    readTime: "7 min read",
    tags: ["Build log", "AI strategy"],
    image: "/blog/building-rulebook-trader/thumb.jpg",
    imageAlt: "An open gold-line rulebook sending a stream of candlestick shapes through a gold archway checkpoint with a glowing lens, where one candlestick is stopped with an X, on a deep green background",
  },
  {
    slug: "where-ai-pays-off",
    title: "Where Small Businesses Should (and Shouldn't) Use AI",
    excerpt:
      "AI pays off where you have a pile of messy text or a decision repeated hundreds of times — and it wastes money everywhere else. A three-question test, with real examples from a dealer-network build.",
    date: "2026-10-24",
    dateDisplay: "October 24, 2026",
    readTime: "6 min read",
    tags: ["Decision guide", "AI strategy"],
    image: "/blog/where-ai-pays-off/thumb.jpg",
    imageAlt: "A gold-line funnel filtering abstract document shapes through to one side, while a wrench and a handshake bounce off the rim and fall away on the other side, on a dark navy background",
  },
  {
    slug: "building-swingsync",
    title: "Building SwingSync: Comparing Two Golf Swings That Don't Run at the Same Speed",
    excerpt:
      "An iPhone app for studying two golf swings side by side — synced by phase, not by the clock, with a local pose-estimation backend that refuses to guess timing markers more often than it offers one.",
    date: "2026-10-19",
    dateDisplay: "October 19, 2026",
    readTime: "8 min read",
    tags: ["Build log", "Computer Vision"],
    image: "/blog/building-swingsync/thumb.jpg",
    imageAlt: "Two overlaid golf swing pose skeletons, one gold and one silver, tracing the same swing sequence from address to follow-through with glowing ball-flight arcs, on a black background",
  },
  {
    slug: "building-hearth-index",
    title: "Building Hearth Index: Forecasting Home Prices for Every ZIP Code, Not Just the Metro",
    excerpt:
      "A one-day feasibility spike that forecasts home values for 894 metros and 26,268 ZIP codes, backtested against nine years of real outcomes. The two-part model, the ablation discipline, and the bugs it caught along the way.",
    date: "2026-10-09",
    dateDisplay: "October 9, 2026",
    readTime: "8 min read",
    tags: ["Build log", "MLOps"],
    image: "/blog/building-hearth-index/thumb.jpg",
    imageAlt: "A glowing amber city skyline hub connected to surrounding neighborhoods by forecast lines, on a dark clay-terracotta background",
  },
  {
    slug: "building-alpaca-explorer",
    title: "Building Alpaca Explorer: Asking the Market a Question Instead of Reading a Dashboard",
    excerpt:
      "A chat interface over live Alpaca market data, with Claude running a read-only tool-use loop instead of a wall of tickers. The architecture, the \"unusual options activity\" heuristic, and what I'd build next.",
    date: "2026-10-04",
    dateDisplay: "October 4, 2026",
    readTime: "7 min read",
    tags: ["Build log", "Agentic AI"],
    image: "/blog/building-alpaca-explorer/thumb.jpg",
    imageAlt: "Gold candlestick chart cresting into a network of connected nodes on a dark navy background",
  },
  {
    slug: "building-cellar-index",
    title: "Building Cellar Index: Teaching a Model Which Wines Are About to Change Price",
    excerpt:
      "Ten years of government PDF price lists turned into three production models — and the ablation discipline that rejected most of the features I tried. Plus what's still left to tune.",
    date: "2026-10-01",
    dateDisplay: "October 1, 2026",
    readTime: "8 min read",
    tags: ["Build log", "MLOps"],
    image: "/blog/building-cellar-index/thumb.jpg",
    imageAlt: "A gold forecasting price chart rising into a network of nodes, with a wine glass and bottle outlined in gold on a dark navy background",
  },
  {
    slug: "building-moodlens",
    title: "Building MoodLens: a mood journal that reads between the lines",
    excerpt:
      "How I built an iPhone app that reads the emotion in what you write or say, keeps your data private, and costs almost nothing to run.",
    date: "2026-09-26",
    dateDisplay: "September 26, 2026",
    readTime: "5 min read",
    tags: ["Build log", "Privacy"],
    image: "/blog/building-moodlens/thumb.jpg",
    imageAlt: "A gold line-art profile silhouette beside a glowing crescent moon and an arc of moon phases on a dark navy background",
  },
  {
    slug: "review-intelligence-prototype",
    title: "What a 4.16-Star Average Doesn't Tell You",
    excerpt:
      "Building a review-intelligence prototype for a multi-line hospitality business: sentiment scoring, zero-shot aspect classification, and what 1,531 real reviews revealed once broken out by business line.",
    date: "2026-09-18",
    dateDisplay: "September 18, 2026",
    readTime: "7 min read",
    tags: ["Applied NLP", "Client pitch"],
    image: "/blog/review-intelligence-prototype/thumb.jpg",
    imageAlt: "Gold star-rating review cards dissolving into data particles connected to a network of hospitality icons on a dark navy background",
  },
  {
    slug: "building-photonester",
    title: "Building PhotoNester: Teaching an iPhone to Organize a Million Memories",
    excerpt:
      "An app that sorts your entire camera roll into Travel, Pets, Food, and more — without a single photo ever leaving your phone. Here's how it actually works, and the bug that almost shipped a broken app.",
    date: "2026-09-16",
    dateDisplay: "September 16, 2026",
    readTime: "6 min read",
    tags: ["Build log", "On-device ML"],
    image: "/blog/building-photonester/thumb.jpg",
    imageAlt: "Gold photo-frame icons clustering into a smartphone outline on a dark navy background",
  },
  {
    slug: "custom-model-vs-api",
    title: "When to Build a Custom Model vs. Use an API",
    excerpt:
      "OpenAI's API is the right call more often than most technical founders want to admit. Here's the actual decision tree, not the sales pitch.",
    date: "2026-09-14",
    dateDisplay: "September 14, 2026",
    readTime: "9 min read",
    tags: ["Decision guide", "ML strategy"],
    image: "/blog/custom-model-vs-api/thumb.jpg",
    imageAlt: "Two gold paths, one lined with network nodes and one with API brackets, converging at a glowing decision point on a dark navy background",
  },
];
