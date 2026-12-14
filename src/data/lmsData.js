export const LMS_COHORTS = [
  { id: "cohort-2026-q4", label: "Cohort 4 • Dec 2026" },
  { id: "cohort-2026-q3", label: "Cohort 3 • Sep 2026" },
];

export const LMS_COURSES = [
  {
    id: "seo-content-accelerator",
    title: "SEO & Digital Content Accelerator",
    subtitle:
      "4-Week Practical Track • Search Intent, On-Page SEO & Client Delivery",
    badge: "Flagship Track",
    weeks: [
      {
        weekNumber: 1,
        title: "Week 1: Search Intent & Keyword Mapping",
        lessons: [
          {
            id: "seo-w1-l1",
            title: "1.1 How Google Reads Search Intent",
            duration: "14 min",
            videoId: "dQw4w9WgXcQ",
            summary:
              "Break down informational, commercial, and transactional SERPs before writing a single headline.",
            chapters: [
              { time: "00:00", label: "Why keywords fail without intent" },
              { time: "04:20", label: "4-bucket intent classification" },
              { time: "09:45", label: "Live SERP anatomy walkthrough" },
            ],
            resources: [
              {
                label: "Search Intent Worksheet (Template)",
                url: "#intent-sheet",
              },
              { label: "Week 1 Reading Checklist", url: "#w1-checklist" },
            ],
            quiz: {
              question:
                "Which SERP signal best confirms commercial investigation intent?",
              options: [
                "Dictionary definitions and Wikipedia boxes",
                'Comparison posts, "best X for Y" listicles, and review roundups',
                "Login pages and brand homepages only",
              ],
              correctIndex: 1,
            },
          },
          {
            id: "seo-w1-l2",
            title: "1.2 Topic Clusters & Low-Competition Wins",
            duration: "18 min",
            videoId: "dQw4w9WgXcQ",
            summary:
              "Build pillar-and-spoke keyword maps that help newer domains rank without huge backlink budgets.",
            chapters: [
              { time: "00:00", label: "Pillar vs. cluster pages" },
              { time: "06:10", label: "Filtering long-tail modifiers" },
              { time: "12:30", label: "Avoiding keyword cannibalization" },
            ],
            resources: [
              {
                label: "Keyword Clustering Template",
                url: "#cluster-template",
              },
            ],
            quiz: {
              question:
                "Why should you avoid targeting the exact same primary keyword on two separate blog posts?",
              options: [
                "Google penalizes blogs with more than 10 posts",
                "It causes keyword cannibalization, splitting authority between both URLs",
                "It increases your hosting bill",
              ],
              correctIndex: 1,
            },
          },
        ],
      },
      {
        weekNumber: 2,
        title: "Week 2: On-Page Architecture & Editorial SEO",
        lessons: [
          {
            id: "seo-w2-l1",
            title: "2.1 Titles, Meta Descriptions & H1-H3 Hierarchy",
            duration: "16 min",
            videoId: "dQw4w9WgXcQ",
            summary:
              "Craft click-worthy title tags under 60 characters and structure scannable H2/H3 outlines.",
            chapters: [
              { time: "00:00", label: "Front-loading primary keywords" },
              { time: "05:40", label: "Writing CTR-focused meta descriptions" },
              {
                time: "11:15",
                label: "Internal linking anchors that pass context",
              },
            ],
            resources: [
              { label: "On-Page SEO Audit Sheet", url: "#onpage-sheet" },
            ],
            quiz: {
              question:
                "What is the ideal length target for a Google title tag so it rarely truncates?",
              options: [
                "50–60 characters",
                "140–160 characters",
                "Under 20 characters",
              ],
              correctIndex: 0,
            },
          },
        ],
      },
      {
        weekNumber: 3,
        title: "Week 3: Technical Basics & Content Refreshing",
        lessons: [
          {
            id: "seo-w3-l1",
            title: "3.1 Crawlability, Canonicals & Core Web Vitals",
            duration: "19 min",
            videoId: "dQw4w9WgXcQ",
            summary:
              "Spot indexation blockers, broken internal links, and thin pages using free audit tools.",
            chapters: [
              { time: "00:00", label: "Reading robots.txt and XML sitemaps" },
              { time: "07:50", label: "When to use a canonical tag" },
              { time: "14:10", label: "Quick wins for LCP and CLS" },
            ],
            resources: [
              {
                label: "Technical Audit Starter Checklist",
                url: "#tech-checklist",
              },
            ],
            quiz: {
              question: 'What does a rel="canonical" tag tell search engines?',
              options: [
                "Block this page from appearing in Google completely",
                "Which URL is the master version when duplicate or similar URLs exist",
                "Redirect users to an external website",
              ],
              correctIndex: 1,
            },
          },
        ],
      },
      {
        weekNumber: 4,
        title: "Week 4: Capstone Audit & Client Portfolio",
        lessons: [
          {
            id: "seo-w4-l1",
            title: "4.1 Packaging Your Audit for Paid Clients",
            duration: "15 min",
            videoId: "dQw4w9WgXcQ",
            summary:
              "Turn your keyword map and on-page fixes into a clear executive deck ready for Avvistra Talent Pool review.",
            chapters: [
              {
                time: "00:00",
                label: "Structuring a 1-page executive summary",
              },
              {
                time: "06:00",
                label: "Prioritizing fixes by Impact vs. Effort",
              },
              { time: "11:20", label: "Submitting your final capstone" },
            ],
            resources: [
              { label: "Capstone Deck Outline", url: "#capstone-outline" },
            ],
            quiz: {
              question:
                "Which fixes should appear first in a client SEO roadmap?",
              options: [
                "Low-impact cosmetic tweaks",
                "High-impact, low-effort wins (broken titles, index blockers, top-page refreshes)",
                "Redesigning the entire footer",
              ],
              correctIndex: 1,
            },
          },
        ],
      },
    ],
  },
  {
    id: "brand-growth-lab",
    title: "Brand & Digital Growth Studio",
    subtitle: "2-Week Sprint • Positioning, Social Systems & Analytics",
    badge: "Bonus Studio",
    weeks: [
      {
        weekNumber: 1,
        title: "Week 1: Brand Voice & Positioning",
        lessons: [
          {
            id: "brand-w1-l1",
            title: "1.1 Defining a Memorable Brand Angle",
            duration: "12 min",
            videoId: "dQw4w9WgXcQ",
            summary:
              "Clarify audience pain points, proof points, and tone pillars before launching campaigns.",
            chapters: [
              { time: "00:00", label: "Positioning statement formula" },
              { time: "06:30", label: "Voice & tone guardrails" },
            ],
            resources: [
              { label: "Brand Messaging One-Pager", url: "#brand-onepager" },
            ],
            quiz: {
              question: "What makes a brand positioning statement effective?",
              options: [
                "Listing every feature for everyone",
                "Naming the exact audience, problem solved, and clear differentiator",
                "Using as many buzzwords as possible",
              ],
              correctIndex: 1,
            },
          },
        ],
      },
      {
        weekNumber: 2,
        title: "Week 2: Distribution & Reporting",
        lessons: [
          {
            id: "brand-w2-l1",
            title: "2.1 Weekly Content Sprints & GA4 KPIs",
            duration: "14 min",
            videoId: "dQw4w9WgXcQ",
            summary:
              "Repurpose one anchor asset across channels and report metrics that clients actually care about.",
            chapters: [
              { time: "00:00", label: "1-to-5 content repurposing loop" },
              {
                time: "08:00",
                label: "Tracking conversions over vanity likes",
              },
            ],
            resources: [
              { label: "Monthly Client KPI Template", url: "#kpi-template" },
            ],
            quiz: {
              question:
                "Which metric best demonstrates business impact to a B2B client?",
              options: [
                "Raw impressions alone",
                "Qualified leads, demo clicks, and organic conversion rate",
                "Font size used on social graphics",
              ],
              correctIndex: 1,
            },
          },
        ],
      },
    ],
  },
];
