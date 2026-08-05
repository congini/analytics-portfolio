window.PORTFOLIO_DATA = {
  owner: {
    name: "Conor Mangini",
    title: "Sports Analytics Portfolio",
    subtitle:
      "I’ve always been a sports guy, especially when it comes to football and basketball. Over time, that passion turned into building analytics projects with R, Python, dashboards, data visuals, and tools that help make smarter decisions. I like taking the numbers behind the game and turning them into something people can actually understand and use.",
    aboutParagraphs: [
      "Sports are a huge part of who I am. I’ve had a lifelong bias toward Colorado and Denver sports, but I don’t discriminate - I’ll watch, follow, and overanalyze just about any team or topic. I’m especially into football analytics, basketball analytics, player evaluation, roster construction, and building tools that make the game easier to understand.",
      "Outside of sports, listening to music is probably my favorite hobby. There's no wrong time to put on music. My Apple Music library contains over 2500 downloaded songs, alongside 26 unique playlists. Pearl Jam is undoubtedly my favorite band of all time - I can't be convinced otherwise."
    ],
    aboutQuote:
      "\u201cThe best revenge is to live on and prove yourself.\u201d",
    aboutQuoteAttribution: "Eddie Vedder \u00b7 Pearl Jam",
    focusAreas: [
      {
        title: "Football Analytics",
        description: "Team performance, rankings, predictive tools, and roster evaluation."
      },
      {
        title: "Basketball Analytics",
        description: "Shot profiles, player/team trends, and visual storytelling."
      },
      {
        title: "Data Visualization",
        description: "Clean charts, dashboards, and presentation-ready sports visuals."
      },
      {
        title: "Models & Visuals",
        description: "I use R and Python to create models and visuals."
      }
    ]
  },

  navigation: [
    { label: "Home", path: "index.html", page: "home" },
    { label: "Projects", path: "projects/index.html", page: "projects" },
    { label: "Visuals", path: "visuals/index.html", page: "visuals" }
  ],

  externalLinks: {
    resume: {
      label: "Resume",
      href: "assets/resume/conor-mangini-resume.pdf",
      newTab: true
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/conor-mangini-78b169264/"
    },
    x: {
      label: "X",
      href: "https://x.com/ginianalytics"
    }
  },

  contact: {
    email: "cmang.1905@gmail.com",
    linkedin: "https://www.linkedin.com/in/conor-mangini-78b169264/",
    x: "https://x.com/ginianalytics"
  },

  projects: [
    {
      name: "The Gini Site",
      subtitle: "NFL Analytics Platform",
      date: "May 2026",
      summary:
        "An interactive NFL analytics platform for evaluating team performance through rankings, dashboards, and predictive tools.",
      description:
        "The Gini Site is an interactive NFL analytics platform built to evaluate team performance through custom rankings, dashboards, and predictive tools.",
      tools: ["Python", "Streamlit", "NFL data", "Dashboards", "Predictive modeling"],
      highlights: [
        "Custom NFL performance rankings",
        "Dashboard-first exploration",
        "Predictive model workflow",
        "Team and season comparison tools"
      ],
      url: "https://gini-site.streamlit.app/",
      screenshot: "",
      screenshotAlt: "The Gini Site project screenshot"
    }
  ],

  visuals: {
    enabled: true,
    intro:
      "On this page are some visuals that I have created and developed in my free time. Most of these are simply things that I was curious about and wanted to see the results.",
    description:
      "A collection of basketball, football, and sports analytics visuals built through data analysis, design, and visual storytelling.",
    items: [
      {
        title: "Spurs Finals Shot Profile",
        shortDescription:
          "Built in R using hoopR and NBA Stats API data, this visual shows where San Antonio’s 2026 Finals shot profile differed from its regular-season shot distribution.",
        image: "assets/img/spurs-finals-fingerprint.png",
        alt:
          "Spurs Finals shot-frequency fingerprint comparing shot distribution to regular season."
      },
      {
        title: "Quinnipiac Season Momentum Map",
        shortDescription:
          "A game-by-game view of Quinnipiac men's basketball's 2025-26 season, combining final margin, five-game rolling margin, streaks, and momentum into one timeline.",
        image: "assets/img/quinnipiac-season-momentum-2025-26.png",
        alt:
          "Quinnipiac 2025-26 season momentum timeline showing game margins, rolling margin, and streak map."
      },
      {
        title: "Quinnipiac Late-Season Shot Density Shift",
        shortDescription:
          "A court-density comparison of Quinnipiac's last five games against its first 27, highlighting where shot volume moved and how the late-season profile changed.",
        image: "assets/img/quinnipiac-shot-density-last-five-2025-26.png",
        alt:
          "Quinnipiac shot density comparison showing last five games versus first 27 games for the 2025-26 season."
      },
      {
        title: "Quinnipiac 2025–26 Scouting Report",
        shortDescription:
          "This one-page scouting report was built in Python using scraped Synergy data for Quinnipiac’s 2025–26 season. It combines rotation production, offensive and defensive play-type profiles, and real-coordinate shot tendency maps displayed over a custom Quinnipiac court.",
        image: "assets/img/quinnipiac-scouting-report.png",
        mediaWidth: 3300,
        mediaHeight: 2550,
        alt:
          "Quinnipiac 2025-26 one-page scouting report with rotation production, offensive and defensive play-type profiles, and shot tendency maps."
      },
      {
        title: "NFL 4th Down Trends",
        shortDescription:
          "A three-part visual set tracking NFL 4th down aggression, decision tendencies, and EPA shifts across recent seasons.",
        slides: [
          {
            title: "Go-For-It Rate Over Time",
            description:
              "How NFL 4th down aggression has changed across recent seasons. Built in Python with pandas, NumPy, and Matplotlib using nflverse play-by-play data.",
            image: "assets/img/nfl-4th-down-go-for-it-rate-2015-2025.png",
            alt:
              "NFL 4th down go-for-it rate by season from 2015 through 2025."
          },
          {
            title: "Fourth Down Decision Trends by Quarter",
            description:
              "A side-by-side comparison of 4th down decision tendencies in 2015 vs. 2025. Built in Python with pandas, NumPy, and Matplotlib using nflverse play-by-play data.",
            images: [
              {
                image: "assets/img/nfl-4th-down-quarter-trends-2015.png",
                alt:
                  "Most common NFL 4th down decisions by quarter and field position for the 2015 season."
              },
              {
                image: "assets/img/nfl-4th-down-quarter-trends-2025.png",
                alt:
                  "Most common NFL 4th down decisions by quarter and field position for the 2025 season."
              }
            ]
          },
          {
            title: "4th Down EPA Distribution",
            description:
              "How the league-wide 4th down EPA curve shifted from 2010 to 2025. Built in R with nflreadr, dplyr, ggplot2, scales, showtext, and ragg.",
            image: "assets/img/nfl-4th-down-epa-distribution-2010-2025.png",
            alt:
              "NFL 4th down EPA distribution comparing the league curve in 2010 and 2025."
          }
        ]
      },
      {
        title: "Sean Payton Scouting Report",
        slides: [
          {
            title: "Sean Payton Call Sheet Comparison",
            description:
              "Side-by-side Broncos/Saints call sheets comparing Sean Payton’s play-calling by down, distance, quarter, and field position. Built in Python with pandas, NumPy, Matplotlib, Pillow, and nflreadpy/nflverse play-by-play data.",
            images: [
              {
                image: "assets/img/sean-payton-call-sheet-denver.png",
                alt: "Sean Payton Denver Broncos call sheet scouting report."
              },
              {
                image: "assets/img/sean-payton-call-sheet-new-orleans.png",
                alt: "Sean Payton New Orleans Saints call sheet scouting report."
              }
            ]
          },
          {
            title: "How Has Sean Payton Adapted in Denver?",
            description:
              "Year-by-year view of Payton’s Broncos offense from 2023 to present across personnel, motion, play action, RPOs, screens, and pass-game design. Built in Python with pandas, NumPy, Matplotlib, Pillow, nflreadpy/nflverse play-by-play data, participation data, and FTN charting tags.",
            image: "assets/img/sean-payton-denver-adaptation.png",
            alt:
              "Year-by-year visual showing how Sean Payton adapted the Denver Broncos offense from 2023 to present."
          }
        ]
      },
      {
        title: "Bo Nix Threads the Needle",
        description:
          "A three-panel visual that shows the original game clip, a calibrated top-down tracking replay, and a throw-window timeline for Bo Nix's red-zone touchdown to Troy Franklin. Built with Python, OpenCV, pandas, NumPy, Pillow, and Matplotlib using manually tagged player locations, homography field calibration, defender trails, and ball-flight animation. Throw Window Score and Catch Probability Proxy are custom visual proxies that I created. Their formulas combine receiver separation, nearest-defender distance, throw-window timing, catch-point space, and ball-arrival timing to summarize how open and catchable the window looked.",
        image: "assets/img/bo-nix-threads-the-needle.gif",
        fullVideo: "visuals/bo-nix-threads-the-needle-video.html",
        alt:
          "Three-panel GIF showing Bo Nix's touchdown throw to Troy Franklin with receiver window tracking, top-down replay, and throw-window timeline."
      },
      {
        title: "2026 NBA Champion Market Odds",
        description:
          "This animation was made in Python using real Polymarket championship odds and official NBA playoff results. The data was organized into a timeline showing how each team’s chances changed throughout the playoffs. Matplotlib created the moving lines, logos, percentages, and camera effects, Pillow made the GIF, and FFmpeg made the MP4 video.",
        image: "assets/img/the_championship_market_2026.gif",
        fullVideo: "visuals/2026-nba-champion-market-odds-video.html",
        mediaWidth: 1600,
        mediaHeight: 1000,
        alt:
          "Animated timeline of 2026 NBA championship market odds throughout the playoffs."
      }
    ]
  }
};
