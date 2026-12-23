export type TrackId = "erp" | "lang" | "ai" | "apps";

export interface TrackItem {
  id: TrackId;
  label: string;
  band: string;
  colA: string;
  colB: string;
  chipBg: string;
  chipFg: string;
  weaveType: "plus" | "cross" | "basket" | "tartan";
  desc: string;
  targetRoute: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectItem {
  id: string;
  name: string;
  platform: string;
  platformGroup: "macos" | "chrome" | "windows" | "web";
  status: string;
  track: TrackId;
  summary: string;
  description: string;
  highlights: string[];
  iconSrc?: string;
  screenshot?: { src: string; width: number; height: number; alt: string; caption: string };
  secondScreenshot?: ProjectItem["screenshot"];
  decision?: string;
  monogram?: string;
  pal: [string, string, string, string];
  links: ProjectLink[];
}

export interface SkillItem {
  id: string;
  name: string;
  domain: "erp" | "lang" | "ai";
  domainLabel: string;
  core: boolean;
  focus: string;
  detail: string;
}

export interface CredentialItem {
  id: string;
  kind: "degree" | "bootcamp" | "cert";
  kindLabel: string;
  column: "c1" | "c2" | "c3";
  date: string;
  yearSort: number;
  title: string;
  org: string;
  focus?: string;
  credentialId?: string;
  track: TrackId;
}

export interface InterestItem {
  id: string;
  label: string;
  shortLabel: string;
  category: string;
  description: string;
  highlights: string[];
  link?: { label: string; href: string };
  plan: { x: number; y: number; w: number; h: number; fill: string; text: string; chip?: string };
}

export const DATA = {
  tokens: {
    sodium: "#DDEAF0",
    ink: "#162D3F",
    paper: "#FFFFFF",
    blue: "#2370E8",
    pink: "#9EBAC9",
    green: "#2BA676",
    lavender: "#A98BF7",
    coral: "#FF5A5A",
    mint: "#22C98A",
    gold: "#F5B700"
  },
  meta: {
    brand: "GZVS",
    fullName: "Georgios Zacharidis",
    role: "Solutions Engineer",
    subtitle: "Enterprise ERP, Cloud & AI Solutions",
    motto: "VS stands for Virtutem Sequere",
    location: "Greece",
    email: "gzVS@icloud.com",
    linkedin: "https://www.linkedin.com/in/zacharidis/",
    github: "https://github.com/gzvs",
    spotify: "https://open.spotify.com/search/Georgie%20ZaXX",
    portraitSrc: "/assets/georgios-portfolio-portrait.jpg"
  },
  nav: [
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects-home" },
    { label: "Stack", href: "#pillars" },
    { label: "Studies", href: "#studies-home" },
    { label: "Interests", href: "#interests-home" },
    { label: "GitHub", href: "#github-activity" }
  ],
  glyphs: {
    "0": [".#####.", "#.....#", "#....##", "#...#.#", "#..#..#", "#.#...#", "##....#", "#.....#", ".#####."],
    "1": ["...#...", "..##...", ".#.#...", "...#...", "...#...", "...#...", "...#...", "...#...", ".#####."],
    "2": [".#####.", "#.....#", "......#", ".....#.", "...##..", "..#....", ".#.....", "#......", "#######"],
    "3": [".#####.", "#.....#", "......#", "......#", "..####.", "......#", "......#", "#.....#", ".#####."],
    "4": ["....##.", "...#.#.", "..#..#.", ".#...#.", "#....#.", "#######", ".....#.", ".....#.", ".....#."],
    "5": ["#######", "#......", "#......", "######.", "......#", "......#", "......#", "#.....#", ".#####."],
    "6": ["..####.", ".#.....", "#......", "#......", "######.", "#.....#", "#.....#", "#.....#", ".#####."],
    "7": ["#######", "......#", ".....#.", "....#..", "...#...", "...#...", "..#....", "..#....", "..#...."],
    "8": [".#####.", "#.....#", "#.....#", "#.....#", ".#####.", "#.....#", "#.....#", "#.....#", ".#####."],
    "9": [".#####.", "#.....#", "#.....#", "#.....#", ".######", "......#", "......#", ".....#.", ".####.."],
    "/": ["....##", "....#.", "....#.", "...#..", "...#..", "..#...", "..#...", ".#....", "##...."],
    "-": [".....", ".....", ".....", ".....", "#####", ".....", ".....", ".....", "....."],
    ":": [".", ".", "#", ".", ".", ".", "#", ".", "."],
    ".": [".", ".", ".", ".", ".", ".", ".", ".", "#"],
    "+": [".....", ".....", "..#..", "..#..", "#####", "..#..", "..#..", ".....", "....."],
    "#": [".......", ".#...#.", ".#...#.", "#######", ".#...#.", "#######", ".#...#.", ".#...#.", "......."],
    " ": ["...", "...", "...", "...", "...", "...", "...", "...", "..."],
    "A": ["..###..", ".#...#.", "#.....#", "#.....#", "#.....#", "#######", "#.....#", "#.....#", "#.....#"],
    "B": ["######.", "#.....#", "#.....#", "#.....#", "######.", "#.....#", "#.....#", "#.....#", "######."],
    "C": [".#####.", "#.....#", "#......", "#......", "#......", "#......", "#......", "#.....#", ".#####."],
    "D": ["#####..", "#....#.", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#....#.", "#####.."],
    "E": ["#######", "#......", "#......", "#......", "######.", "#......", "#......", "#......", "#######"],
    "F": ["#######", "#......", "#......", "#......", "######.", "#......", "#......", "#......", "#......"],
    "G": [".#####.", "#.....#", "#......", "#......", "#..####", "#.....#", "#.....#", "#.....#", ".#####."],
    "H": ["#.....#", "#.....#", "#.....#", "#.....#", "#######", "#.....#", "#.....#", "#.....#", "#.....#"],
    "I": [".#####.", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", ".#####."],
    "J": ["..#####", ".....#.", ".....#.", ".....#.", ".....#.", ".....#.", "#....#.", "#....#.", ".####.."],
    "K": ["#.....#", "#....#.", "#...#..", "#..#...", "###....", "#..#...", "#...#..", "#....#.", "#.....#"],
    "L": ["#......", "#......", "#......", "#......", "#......", "#......", "#......", "#......", "#######"],
    "M": ["#.....#", "##...##", "#.#.#.#", "#..#..#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#"],
    "N": ["#.....#", "##....#", "#.#...#", "#..#..#", "#...#.#", "#....##", "#.....#", "#.....#", "#.....#"],
    "O": [".#####.", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", ".#####."],
    "P": ["######.", "#.....#", "#.....#", "#.....#", "######.", "#......", "#......", "#......", "#......"],
    "Q": [".#####.", "#.....#", "#.....#", "#.....#", "#.....#", "#..#..#", "#...#.#", "#....#.", ".####.#"],
    "R": ["######.", "#.....#", "#.....#", "#.....#", "######.", "#...#..", "#....#.", "#.....#", "#.....#"],
    "S": [".#####.", "#.....#", "#......", "#......", ".#####.", "......#", "......#", "#.....#", ".#####."],
    "T": ["#######", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#...", "...#..."],
    "U": ["#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", "#.....#", ".#####."],
    "V": ["#.....#", "#.....#", "#.....#", "#.....#", "#.....#", ".#...#.", ".#...#.", "..#.#..", "...#..."],
    "W": ["#.....#", "#.....#", "#.....#", "#.....#", "#..#..#", "#..#..#", "#.#.#.#", "##...##", "#.....#"],
    "X": ["#.....#", ".#...#.", "..#.#..", "...#...", "...#...", "...#...", "..#.#..", ".#...#.", "#.....#"],
    "Y": ["#.....#", "#.....#", ".#...#.", "..#.#..", "...#...", "...#...", "...#...", "...#...", "...#..."],
    "Z": ["#######", "......#", ".....#.", "....#..", "...#...", "..#....", ".#.....", "#......", "#######"]
  } as Record<string, string[]>,
  glyphsBold: {
    "0": [".#####.", "#######", "##...##", "##..###", "##.#.##", "###..##", "##...##", "#######", ".#####."],
    "1": ["...##..", "..###..", ".####..", "...##..", "...##..", "...##..", "...##..", "#######", "#######"],
    "2": [".#####.", "#######", "##...##", "....###", "..####.", ".###...", "##.....", "#######", "#######"],
    "3": [".#####.", "#######", ".....##", "..####.", "..####.", ".....##", "##...##", "#######", ".#####."],
    "4": ["....##.", "...###.", "..####.", ".##.##.", "##..##.", "#######", "#######", "....##.", "....##."],
    "5": ["#######", "#######", "##.....", "######.", "#######", ".....##", "##...##", "#######", ".#####."],
    "6": ["..####.", ".######", "##.....", "######.", "#######", "##...##", "##...##", "#######", ".#####."],
    "7": ["#######", "#######", ".....##", "....##.", "...##..", "..##...", "..##...", "..##...", "..##..."],
    "8": [".#####.", "#######", "##...##", ".#####.", ".#####.", "##...##", "##...##", "#######", ".#####."],
    "9": [".#####.", "#######", "##...##", "##...##", "#######", ".######", ".....##", "######.", ".#####."],
    "/": ["....##", "....##", "...##.", "...##.", "..##..", "..##..", ".##...", "##....", "##...."],
    "-": [".....", ".....", ".....", "#####", "#####", ".....", ".....", ".....", "....."],
    ":": [".", ".", "#", "#", ".", ".", "#", "#", "."],
    ".": [".", ".", ".", ".", ".", ".", ".", "#", "#"],
    "+": [".....", ".....", "..##.", "..##.", "#####", "#####", "..##.", "..##.", "....."],
    "#": [".......", ".##.##.", ".##.##.", "#######", ".##.##.", "#######", ".##.##.", ".##.##.", "......."],
    " ": ["...", "...", "...", "...", "...", "...", "...", "...", "..."],
    "A": ["..###..", ".#####.", "##...##", "##...##", "#######", "#######", "##...##", "##...##", "##...##"],
    "B": ["######.", "#######", "##...##", "######.", "######.", "##...##", "##...##", "#######", "######."],
    "C": [".#####.", "#######", "##...##", "##.....", "##.....", "##.....", "##...##", "#######", ".#####."],
    "D": ["#####..", "######.", "##...##", "##...##", "##...##", "##...##", "##...##", "######.", "#####.."],
    "E": ["#######", "#######", "##.....", "######.", "######.", "##.....", "##.....", "#######", "#######"],
    "F": ["#######", "#######", "##.....", "######.", "######.", "##.....", "##.....", "##.....", "##....."],
    "G": [".#####.", "#######", "##...##", "##.....", "##.####", "##.####", "##...##", "#######", ".#####."],
    "H": ["##...##", "##...##", "##...##", "#######", "#######", "##...##", "##...##", "##...##", "##...##"],
    "I": [".#####.", ".#####.", "..###..", "..###..", "..###..", "..###..", "..###..", ".#####.", ".#####."],
    "J": ["..#####", "..#####", "....##.", "....##.", "....##.", "##..##.", "##..##.", "######.", ".####.."],
    "K": ["##...##", "##..##.", "##.##..", "####...", "####...", "##.##..", "##..##.", "##...##", "##...##"],
    "L": ["##.....", "##.....", "##.....", "##.....", "##.....", "##.....", "##.....", "#######", "#######"],
    "M": ["##...##", "###.###", "#######", "##.#.##", "##...##", "##...##", "##...##", "##...##", "##...##"],
    "N": ["##...##", "###..##", "####.##", "##.####", "##..###", "##...##", "##...##", "##...##", "##...##"],
    "O": [".#####.", "#######", "##...##", "##...##", "##...##", "##...##", "##...##", "#######", ".#####."],
    "P": ["######.", "#######", "##...##", "##...##", "#######", "######.", "##.....", "##.....", "##....."],
    "Q": [".#####.", "#######", "##...##", "##...##", "##...##", "##.#.##", "##..###", "#######", ".####.#"],
    "R": ["######.", "#######", "##...##", "##...##", "#######", "##.##..", "##..##.", "##...##", "##...##"],
    "S": [".#####.", "#######", "##.....", ".#####.", "..#####", ".....##", "##...##", "#######", ".#####."],
    "T": ["#######", "#######", "..###..", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
    "U": ["##...##", "##...##", "##...##", "##...##", "##...##", "##...##", "##...##", "#######", ".#####."],
    "V": ["##...##", "##...##", "##...##", "##...##", "##...##", ".##.##.", ".##.##.", "..###..", "...#..."],
    "W": ["##...##", "##...##", "##...##", "##...##", "##.#.##", "##.#.##", "#######", "###.###", "##...##"],
    "X": ["##...##", "##...##", ".##.##.", "..###..", "..###..", "..###..", ".##.##.", "##...##", "##...##"],
    "Y": ["##...##", "##...##", ".##.##.", "..###..", "..###..", "..###..", "..###..", "..###..", "..###.."],
    "Z": ["#######", "#######", "....##.", "...##..", "..##...", ".##....", "##.....", "#######", "#######"]
  } as Record<string, string[]>,
  tracks: [
    {
      id: "erp",
      label: "ERP & Cloud",
      band: "#DDEAF0",
      colA: "#DDEAF0",
      colB: "#FF5A36",
      chipBg: "#9EBAC9",
      chipFg: "#162D3F",
      weaveType: "plus",
      desc: "Dynamics 365 F&O, X++, Azure, Synapse, PowerPlatform, Logic Apps, OData and REST API.",
      targetRoute: "#/stack?domain=erp"
    },
    {
      id: "lang",
      label: "Languages & Data",
      band: "#18B47E",
      colA: "#18B47E",
      colB: "#2370E8",
      chipBg: "#2BA676",
      chipFg: "#162D3F",
      weaveType: "cross",
      desc: "C#, .NET, ASP.NET Core, Windows Forms, Blazor, SQL, Python, Java, Spring Boot and Web.",
      targetRoute: "#/stack?domain=lang"
    },
    {
      id: "ai",
      label: "AI & Tooling",
      band: "#F5B700",
      colA: "#F5B700",
      colB: "#FF5A36",
      chipBg: "#F5B700",
      chipFg: "#162D3F",
      weaveType: "basket",
      desc: "MCP (Model Context Protocol), Copilot Agents, Claude Code, Codex, Antigravity and Visual Studio.",
      targetRoute: "#/stack?domain=ai"
    },
    {
      id: "apps",
      label: "Software Projects",
      band: "#A98BF7",
      colA: "#A98BF7",
      colB: "#2370E8",
      chipBg: "#A98BF7",
      chipFg: "#162D3F",
      weaveType: "tartan",
      desc: "Native macOS and Windows apps, Chrome extensions, ERP and local AI tools.",
      targetRoute: "#/projects"
    }
  ] as TrackItem[],
  projects: [
    {
      id: "ergon",
      name: "Ergon ERP",
      platform: "Web · Java & Spring Boot",
      platformGroup: "web",
      status: "In development",
      track: "erp",
      summary: "Check a sales order against warehouse stock and see what it would cost to fill the gap.",
      description: "Ergon is an educational ERP built with Java 21, Spring Boot and PostgreSQL. In this example, a customer orders 500 filters. The warehouse has 320, so the buyer needs another 180. At €35 each, the €6,300 purchase requires approval.",
      decision: "Checking stock leaves inventory untouched. The movement ledger records receipts, issues and transfers so balances can be reconciled later.",
      highlights: [
        "Maintain a product catalogue and track quantities by warehouse",
        "Record inventory movements through a REST API",
        "Review shortages, estimated costs and approval requirements in the development interface"
      ],
      screenshot: {
        src: "/assets/ergon-order.webp", width: 1440, height: 940,
        alt: "Ergon sales order showing a shortage of 180 filters and a €6,300 replenishment estimate",
        caption: "Development build with sample data and simulated API responses."
      },
      monogram: "ER",
      pal: ["#98CBFA", "#2766EF", "#101A30", "#FFFFFF"],
      links: []
    },
    {
      id: "agentdna",
      name: "AgentDNA",
      platform: "Local web app",
      platformGroup: "web",
      status: "In development",
      track: "ai",
      summary: "Build a rule-based agent visually, test a request and see exactly why it took each step.",
      description: "AgentDNA lets you assemble a workflow from capabilities such as inventory checks, pricing and approvals. In the sales example, a 5.30% discount exceeds the 5% limit. The agent pauses for a manager before drafting the quote.",
      decision: "Explicit rules make decisions reproducible. Change the limit to 6% and replay the same request to see why it now produces a €6,250 quote.",
      highlights: [
        "Arrange capabilities and configure business rules locally",
        "Replay sample requests and inspect the execution trace",
        "Export the workflow as Python"
      ],
      screenshot: {
        src: "/assets/builder-light.webp", width: 1440, height: 900,
        alt: "AgentDNA builder with a six-step sales agent and a capability library",
        caption: "Building a sales agent in AgentDNA v0.1.5."
      },
      secondScreenshot: {
        src: "/assets/test-result-light.webp", width: 1440, height: 900,
        alt: "Test trace showing that a 5.30% discount requires manager approval",
        caption: "The test stops at manager approval. No quote is drafted."
      },
      monogram: "AD",
      pal: ["#96CAFF", "#2253EA", "#172240", "#FFFFFF"],
      links: []
    },
    {
      id: "neurotalos",
      screenshot: {
        src: "/assets/neurotalos-time-machine.webp",
        width: 1440,
        height: 900,
        alt: "NeuroTalos Iris Time Machine showing a before-and-after comparison of saved assessments",
        caption: "Comparing saved assessments in Iris Time Machine."
      },
      name: "NeuroTalos",
      platform: "macOS Desktop",
      platformGroup: "macos",
      status: "In development",
      track: "ai",
      summary: "Local-first macOS app for authorized LLM security testing and offline log review.",
      description: "Local-first macOS app that runs authorized security tests against large language models (LLMs) through OpenAI-compatible endpoints. It also reviews saved responses and logs offline, validates JSON against schemas, flags potentially sensitive data, compares outputs against an approved baseline, and exports redacted reports.",
      highlights: [
        "Runs authorized security tests against OpenAI-compatible LLM endpoints",
        "Reviews saved responses and logs completely offline",
        "Validates JSON payloads against schemas and flags sensitive data",
        "Compares outputs against an approved baseline and exports redacted reports"
      ],
      monogram: "NT",
      pal: ["#F5B700", "#162D3F", "#2370E8", "#FFFFFF"],
      links: []
    },
    {
      id: "minimmr",
      name: "MiniMMR",
      platform: "macOS Desktop",
      platformGroup: "macos",
      status: "In development",
      track: "ai",
      summary: "Local-first developer tool for finding relevant code and seeing how it fits together.",
      description: "MiniMMR helps developers find the right part of a codebase without starting from scratch every time. Its local engine, mmrDNA, indexes selected projects without changing their source files. The desktop app lets you search for excerpts verified against current files and explore how files and symbols are connected.",
      highlights: [
        "Indexes selected projects on your Mac without modifying source files",
        "Finds code excerpts and shows their source file and line numbers",
        "Maps relationships between files and symbols in an interactive Memory Graph"
      ],
      screenshot: {
        src: "/assets/minimmr-memory-graph.webp",
        width: 1440,
        height: 900,
        alt: "MiniMMR Memory Graph showing relationships between files and symbols in a demo project",
        caption: "MiniMMR Memory Graph on macOS, showing a demo project."
      },
      monogram: "MM",
      pal: ["#469CFF", "#9E79FF", "#111B2E", "#FFFFFF"],
      links: []
    },
    {
      id: "gitloom",
      screenshot: {
        src: "/assets/gitloom-review-workspace.webp",
        width: 920,
        height: 582,
        alt: "GitLoom Review Workspace with repository history, branch comparisons and release notes",
        caption: "Comparing branches in GitLoom."
      },
      decision: "Read-only access keeps reviews separate from changes to the working tree.",
      name: "GitLoom",
      platform: "macOS Desktop",
      platformGroup: "macos",
      status: "Open Source",
      track: "apps",
      summary: "Native offline macOS app for inspecting Git history, branch maps and release notes.",
      description: "A native macOS app for reviewing Git history and local changes. Explore branch maps, compare branches and tags, and share PDF reports or Markdown release notes. Repository inspection runs offline and read-only.",
      highlights: [
        "Native macOS architecture with offline, read-only repository inspection",
        "Visual branch maps plus branch and tag comparison workflows",
        "Exports shareable PDF reports and structured Markdown release notes"
      ],
      iconSrc: "/assets/gitloom-icon.png",
      pal: ["#A98BF7", "#2370E8", "#162D3F", "#FFFFFF"],
      links: [
        { label: "View on GitHub", href: "https://github.com/GZVS/GitLoom", external: true },
        { label: "Screenshots", href: "https://github.com/GZVS/GitLoom#screenshots", external: true }
      ]
    },
    {
      id: "cloudless",
      screenshot: {
        src: "/assets/cloudless-workspace.jpg",
        width: 1280,
        height: 720,
        alt: "Cloudless running Phi-4 locally, with the conversation and model library visible",
        caption: "A local Phi-4 conversation and model library."
      },
      decision: "Ollama runs inference and SQLite stores the chat history, keeping both on the same machine.",
      name: "Cloudless",
      platform: "Local web app",
      platformGroup: "web",
      status: "Available on GitHub",
      track: "ai",
      summary: "On-device browser workspace for Microsoft’s Phi-4 text models.",
      description: "Cloudless is a browser workspace for chatting with Microsoft’s Phi-4 family. FastAPI serves the interface, Ollama runs the models locally, and SQLite stores conversations on the device. Once dependencies and model files are installed, chat works offline.",
      highlights: [
        "Run Phi-4 and Phi-4 reasoning models locally through Ollama",
        "Find, download, and switch between models from the model library",
        "Keep conversation history in a local SQLite database",
        "Run on macOS, Windows, or Linux"
      ],
      monogram: "CL",
      pal: ["#8BB8FA", "#5C63E7", "#161B30", "#FFFFFF"],
      links: [
        { label: "View on GitHub", href: "https://github.com/GZVS/Cloudless", external: true }
      ]
    },
    {
      id: "spartan-shield",
      name: "Spartan Shield",
      platform: "Chrome Extension",
      platformGroup: "chrome",
      status: "Published",
      track: "apps",
      summary: "Ad, tracker, scam, adult and gambling blocker for Chrome.",
      description: "Chrome extension that blocks ads, trackers, scam pages, adult content, and gambling sites.",
      highlights: [
        "Blocks ads, trackers, scam pages, adult content and gambling domains",
        "Published directly on the Chrome Web Store with transparent privacy documentation"
      ],
      iconSrc: "/spartan-shield/icon.png",
      pal: ["#9EBAC9", "#2370E8", "#162D3F", "#FFFFFF"],
      links: [
        {
          label: "Chrome Web Store",
          href: "https://chromewebstore.google.com/detail/spartan-shield-%E2%80%94-ad-scam/ddbkeiegnoplmobkcnbnnoneicmdchal?authuser=0&hl=en-US",
          external: true
        },
        {
          label: "Privacy Policy",
          href: "https://gzvs.github.io/spartan-shield/privacy.html",
          external: true
        }
      ]
    },
    {
      id: "crimson-pulse",
      name: "Crimson Pulse",
      platform: "Chrome Extension",
      platformGroup: "chrome",
      status: "Published",
      track: "lang",
      summary: "Audio-reactive real-time YouTube visualizer synchronized with video playback.",
      description: "Chrome extension that overlays YouTube and renders real-time, audio-reactive visuals synchronized with active video playback.",
      highlights: [
        "Overlays directly onto YouTube with live real-time audio reactivity",
        "Synchronized tightly with active video playback state",
        "Published on the Chrome Web Store with dedicated privacy notice"
      ],
      iconSrc: "/crimson-pulse/icon.png",
      pal: ["#FF5A5A", "#162D3F", "#DDEAF0", "#FFFFFF"],
      links: [
        {
          label: "Chrome Web Store",
          href: "https://chromewebstore.google.com/detail/crimson-pulse-youtube-vis/odhiojnfkdcbklanamllkpgdakkomaog?authuser=0&hl=en-US",
          external: true
        },
        {
          label: "Privacy Policy",
          href: "https://gzvs.github.io/crimson-pulse/privacy.html",
          external: true
        }
      ]
    },
    {
      id: "edge-music-player",
      name: "Edge Music Player",
      platform: "Windows Desktop · C#",
      platformGroup: "windows",
      status: "Published",
      track: "lang",
      summary: "Skinnable MP3 and video media player for Windows engineered from scratch in C#.",
      description: "Full-fledged, skinnable MP3 and video media player for Windows, engineered from the ground up in C#.",
      highlights: [
        "Supports both MP3 audio and video playback natively on Windows",
        "Custom skinnable desktop UI engineered from the ground up in C#",
        "Distributed via the Microsoft Store"
      ],
      monogram: "EM",
      pal: ["#2BA676", "#2370E8", "#162D3F", "#FFFFFF"],
      links: [
        {
          label: "Microsoft Store",
          href: "https://apps.microsoft.com/detail/9nzkkghddhjj?hl=el-GR&gl=GR",
          external: true
        }
      ]
    }
  ] as ProjectItem[],
  skills: [
    // Enterprise ERP, Cloud & Integration (10)
    { id: "d365", name: "Dynamics 365 F&O", domain: "erp", domainLabel: "Enterprise ERP, Cloud & Integration", core: true, focus: "Daily ERP architecture", detail: "Enterprise Finance & Operations engineering, customization, extensions and end-to-end integration delivery." },
    { id: "xpp", name: "X++", domain: "erp", domainLabel: "Enterprise ERP, Cloud & Integration", core: true, focus: "ERP business logic", detail: "Native Dynamics 365 F&O business logic, data entities, batch jobs and performance-tuned extensions." },
    { id: "azure", name: "Azure", domain: "erp", domainLabel: "Enterprise ERP, Cloud & Integration", core: true, focus: "Cloud infrastructure", detail: "Cloud services, serverless integration, security and enterprise workload orchestration on Microsoft Azure." },
    { id: "azure-ai", name: "Azure AI Services", domain: "erp", domainLabel: "Enterprise ERP, Cloud & Integration", core: true, focus: "Applied cloud AI", detail: "Integrating Azure AI capabilities into enterprise workflows, document automation and intelligent agents." },
    { id: "synapse", name: "Synapse", domain: "erp", domainLabel: "Enterprise ERP, Cloud & Integration", core: true, focus: "Analytics & pipelines", detail: "Azure Synapse Analytics data pipelines, Dynamics 365 data export integration and enterprise reporting." },
    { id: "powerplatform", name: "PowerPlatform", domain: "erp", domainLabel: "Enterprise ERP, Cloud & Integration", core: false, focus: "Low-code extensibility", detail: "Connecting ERP back-ends with rapid business workflows across the Microsoft Power Platform." },
    { id: "powerapps", name: "PowerApps", domain: "erp", domainLabel: "Enterprise ERP, Cloud & Integration", core: false, focus: "Business apps", detail: "Building operational interfaces tied to enterprise data sources and Dynamics 365 entities." },
    { id: "logic-apps", name: "Logic Apps", domain: "erp", domainLabel: "Enterprise ERP, Cloud & Integration", core: false, focus: "Integration workflows", detail: "Event-driven cloud orchestration connecting ERP services, APIs and external partner systems." },
    { id: "odata", name: "OData", domain: "erp", domainLabel: "Enterprise ERP, Cloud & Integration", core: true, focus: "ERP data endpoints", detail: "Designing and consuming Dynamics 365 F&O OData services for real-time integrations and queries." },
    { id: "rest-api", name: "REST API", domain: "erp", domainLabel: "Enterprise ERP, Cloud & Integration", core: false, focus: "Service integration", detail: "HTTP API design, authentication, schema validation and reliable cross-system messaging." },

    // Languages, Frameworks & Data (13)
    { id: "csharp", name: "C#", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: true, focus: "Primary language", detail: "Daily enterprise services, integrations and standalone Windows desktop applications like Edge Music Player." },
    { id: "dotnet", name: ".NET", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: true, focus: "Core runtime", detail: "Modern .NET platform engineering for web APIs, background services and native desktop utilities." },
    { id: "aspnet", name: "ASP.NET Core", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: false, focus: "Web APIs & backend", detail: "High-throughput backend services and enterprise web APIs; intensive EPSILONNET Coding School focus." },
    { id: "winforms", name: "Windows Forms", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: false, focus: "Windows desktop UI", detail: "Responsive native Windows desktop utilities and custom skinnable application interfaces." },
    { id: "blazor", name: "Blazor", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: false, focus: "C# web UI", detail: "Interactive web applications written end-to-end in C# and .NET." },
    { id: "sql", name: "SQL", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: true, focus: "Relational data", detail: "Query optimization, schema modeling, Synapse analytics and enterprise transactional reporting." },
    { id: "python", name: "Python", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: false, focus: "Automation & AI", detail: "Scripting, data automation, API tooling and AI evaluation utilities." },
    { id: "java", name: "Java", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: false, focus: "Backend engineering", detail: "Object-oriented backend development trained through AUEB Coding Factory." },
    { id: "spring-boot", name: "Spring Boot", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: false, focus: "Java services", detail: "RESTful backend architecture and enterprise service development in Java." },
    { id: "hibernate", name: "Hibernate", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: false, focus: "ORM persistence", detail: "Object-relational mapping and database transaction management for Java applications." },
    { id: "html", name: "HTML", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: false, focus: "Semantic web", detail: "Accessible, standards-compliant document structure for web tools and Chrome extensions." },
    { id: "css", name: "CSS", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: false, focus: "Visual layouts", detail: "Responsive layouts, visual overlays and clean typography for web and browser extensions." },
    { id: "javascript", name: "JavaScript", domain: "lang", domainLabel: "Languages, Frameworks & Data", core: false, focus: "Browser & extensions", detail: "Client-side engineering powering Chrome extensions like Spartan Shield and Crimson Pulse." },

    // AI Agents & Developer Tooling (8)
    { id: "mcp", name: "MCP (Model Context Protocol)", domain: "ai", domainLabel: "AI Agents & Developer Tooling", core: true, focus: "Agent protocols", detail: "Connecting AI agents securely to enterprise tools, repositories and structured data sources." },
    { id: "copilot", name: "Copilot & Copilot Agents", domain: "ai", domainLabel: "AI Agents & Developer Tooling", core: true, focus: "Enterprise AI agents", detail: "Designing and operating Microsoft Copilot and custom Copilot Agents in daily solutions engineering." },
    { id: "claude-code", name: "Claude Code", domain: "ai", domainLabel: "AI Agents & Developer Tooling", core: false, focus: "Agentic coding", detail: "Terminal-first AI-assisted engineering workflows for rapid prototyping and code review." },
    { id: "codex", name: "Codex", domain: "ai", domainLabel: "AI Agents & Developer Tooling", core: false, focus: "Code generation", detail: "Automated coding tasks, refactoring workflows and software verification pipelines." },
    { id: "antigravity", name: "Antigravity", domain: "ai", domainLabel: "AI Agents & Developer Tooling", core: false, focus: "Agentic IDE", detail: "Modern agent-driven software engineering workflows and multi-step execution." },
    { id: "vs", name: "Visual Studio", domain: "ai", domainLabel: "AI Agents & Developer Tooling", core: true, focus: "Primary IDE", detail: "Daily IDE for Dynamics 365 F&O, X++, C# and .NET enterprise solution engineering." },
    { id: "vscode", name: "Visual Studio Code", domain: "ai", domainLabel: "AI Agents & Developer Tooling", core: true, focus: "Polyglot editor", detail: "Lightweight editor for web extensions, Python, MCP tooling, Git workflows and AI agents." },
    { id: "git", name: "Git & GitHub", domain: "ai", domainLabel: "AI Agents & Developer Tooling", core: false, focus: "Version control", detail: "Source control, release management and open-source publishing — plus building GitLoom for native macOS Git inspection." }
  ] as SkillItem[],
  studyColumns: [
    { id: "c1", num: "09/13", title: "Academic Degrees", sub: "University of Macedonia & TEI Kavalas" },
    { id: "c2", num: "23", title: "Bootcamps & Foundations", sub: "EPSILONNET, AUEB, Microsoft & freeCodeCamp" },
    { id: "c3", num: "25+", title: "Cloud & Active Practice", sub: "Microsoft Azure & Enterprise AI Systems" }
  ],
  credentials: [
    {
      id: "msc-mis",
      kind: "degree",
      kindLabel: "Academic Degree",
      column: "c1",
      date: "2013",
      yearSort: 201306,
      title: "Master's degree, Management Information Systems (General)",
      org: "University of Macedonia",
      track: "erp"
    },
    {
      id: "bs-it",
      kind: "degree",
      kindLabel: "Academic Degree",
      column: "c1",
      date: "Nov 2009",
      yearSort: 200911,
      title: "Bachelor of Science (BS), Information Technology",
      org: "Technologiko Ekpaideutiko Idrima, Kavalas",
      track: "lang"
    },
    {
      id: "coding-school",
      kind: "bootcamp",
      kindLabel: "Intensive Bootcamp",
      column: "c2",
      date: "Feb 2023",
      yearSort: 202302,
      title: "Coding School (3rd) — Intensive Bootcamp",
      org: "EPSILONNET",
      focus: "ASP.NET Core, C#",
      credentialId: "2000177",
      track: "lang"
    },
    {
      id: "coding-factory",
      kind: "bootcamp",
      kindLabel: "Full Stack Bootcamp",
      column: "c2",
      date: "Jan 2023",
      yearSort: 202301,
      title: "Coding Factory — Full Stack Development Bootcamp",
      org: "Athens University of Economics and Business",
      focus: "Hibernate, Spring Boot",
      credentialId: "3Δ061521A009",
      track: "lang"
    },
    {
      id: "fcc-csharp",
      kind: "cert",
      kindLabel: "Certification",
      column: "c2",
      date: "Sep 2023",
      yearSort: 202309,
      title: "Foundational C# with Microsoft",
      org: "freeCodeCamp",
      credentialId: "zacharidis-fcswm",
      track: "lang"
    },
    {
      id: "d365-fund",
      kind: "cert",
      kindLabel: "Certification",
      column: "c2",
      date: "Dec 2023",
      yearSort: 202312,
      title: "Microsoft Certified: Dynamics 365 Fundamentals",
      org: "Microsoft",
      credentialId: "80940E638259124C",
      track: "erp"
    },
    {
      id: "azure-func",
      kind: "cert",
      kindLabel: "Certification",
      column: "c2",
      date: "Dec 2023",
      yearSort: 202312,
      title: "Azure Functions for Developers",
      org: "LinkedIn",
      focus: "Microsoft Azure",
      track: "erp"
    },
    {
      id: "azure-fund",
      kind: "cert",
      kindLabel: "Certification",
      column: "c3",
      date: "Jun 2025",
      yearSort: 202506,
      title: "Microsoft Certified: Azure Fundamentals",
      org: "Microsoft",
      credentialId: "2D59EC53681DB4A6",
      track: "erp"
    },
    {
      id: "power-platform-fund",
      kind: "cert",
      kindLabel: "Certification",
      column: "c3",
      date: "Dec 2026",
      yearSort: 202612,
      title: "Microsoft Certified: Power Platform Fundamentals",
      org: "Microsoft",
      credentialId: "B0CF6428630512C8",
      track: "erp"
    }
  ] as CredentialItem[],
  interests: [
    {
      id: "mac-dev",
      label: "Mac Development",
      shortLabel: "macOS",
      category: "Native Desktop",
      description: "Building fast, offline-first native macOS applications with crisp visual inspection tools and zero cloud lock-in — including GitLoom and NeuroTalos.",
      highlights: [
        "Offline-first native tooling with local file and Git repository inspection",
        "Active builds: GitLoom (open source) and NeuroTalos (LLM security testing)"
      ],
      plan: { x: 1, y: 1, w: 18, h: 12, fill: "#A98BF7", text: "#162D3F", chip: "01" }
    },
    {
      id: "security-apps",
      label: "Security-Oriented Applications",
      shortLabel: "Security",
      category: "Safety & Privacy",
      description: "Engineering practical defense tools — from ad and scam blocking in Spartan Shield to authorized LLM red-teaming and baseline comparison in NeuroTalos.",
      highlights: [
        "Authorized LLM security evaluation, JSON schema validation & redacted exports",
        "Browser-level tracker, scam, adult and gambling site protection"
      ],
      plan: { x: 20, y: 1, w: 19, h: 12, fill: "#2370E8", text: "#FFFFFF", chip: "02" }
    },
    {
      id: "win-desktop",
      label: "Windows Desktop Apps",
      shortLabel: "Windows",
      category: "Native C# / .NET",
      description: "Crafting standalone Windows utilities and media software from the ground up in C# and Windows Forms, such as Edge Music Player on the Microsoft Store.",
      highlights: [
        "Native C# & .NET desktop architecture with custom skinnable interfaces",
        "Published on Microsoft Store: Edge Music Player"
      ],
      plan: { x: 1, y: 14, w: 13, h: 9, fill: "#2BA676", text: "#162D3F", chip: "03" }
    },
    {
      id: "ios-dev",
      label: "iOS Development",
      shortLabel: "iOS",
      category: "Apple Ecosystem",
      description: "Exploring native mobile experiences across the Apple ecosystem with focused utility design, clean performance and privacy-minded local state.",
      highlights: [
        "Mobile interaction craft alongside macOS desktop development",
        "Focus on fast, focused utility apps"
      ],
      plan: { x: 15, y: 14, w: 11, h: 9, fill: "#9EBAC9", text: "#162D3F", chip: "04" }
    },
    {
      id: "songwriting-ai",
      label: "Songwriting & Composition using AI",
      shortLabel: "Music / AI",
      category: "Georgie ZaXX",
      description: "Original lyrics and melodies composed with AI-assisted production workflows, released on Spotify under the artist name Georgie ZaXX.",
      highlights: [
        "Original songwriting, lyricism and melodic composition",
        "Streaming catalogue released as Georgie ZaXX on Spotify"
      ],
      link: { label: "Listen to Georgie ZaXX on Spotify", href: "https://open.spotify.com/search/Georgie%20ZaXX" },
      plan: { x: 27, y: 14, w: 12, h: 9, fill: "#F5B700", text: "#162D3F", chip: "05" }
    }
  ] as InterestItem[],
  copy: {
    siteTitleSuffix: " — GZVS",
    homeTitle: "GZVS — Georgios Zacharidis, Solutions Engineer",
    heroCycle: [
      { desktop: "GZVS", mobile: ["GZ", "VS"], caption: "(Identity · Press to morph)" },
      { desktop: "D365", mobile: ["D3", "65"], caption: "(Dynamics 365 F&O & Cloud)" },
      { desktop: "C#/AI", mobile: ["C#/", "AI"], caption: "(Languages, Agents & MCP)" },
      { desktop: "GR/VS", mobile: ["GR/", "VS"], caption: "(Greece · Virtutem Sequere)" }
    ],
    heroSplit: [
      { left: "", right: "Enterprise ERP, Cloud and AI Solutions," },
      { left: "built daily with Dynamics 365 F&O,", right: "X++, OData, Azure and Synapse" },
      { left: "C#, .NET, SQL,", right: "Copilot Agents and MCP" },
      { left: "plus native software for macOS,", right: "Windows and Chrome" }
    ],
    aboutLead: "Solutions Engineer bridging enterprise ERP architecture with AI agents and local-first software.",
    aboutP1: "Working daily across Dynamics 365 F&O, X++, OData, Azure, Synapse, C#, SQL, Copilot & Copilot Agents, Azure AI Services, MCP, Visual Studio, and Visual Studio Code.",
    aboutP2: "Beyond enterprise systems, I build focused native applications for macOS, Windows and Chrome — from Git history inspection and LLM security testing to ad-blocking, real-time audio visualizers, and original music as Georgie ZaXX.",
    tracksLead: "Four practice pillars. Select one to inspect every technology or software project.",
    studiesLead: "Two university degrees, two intensive bootcamps, and five Microsoft & developer certifications.",
    projectsLead: "Explore ERP systems, agent workflows, desktop apps, browser extensions and local AI tools.",
    posterLeftHead: ["GZVS", "GEORGIOS", "ZACHARIDIS", "Enterprise ERP,", "Cloud & AI"],
    posterRightHead: [
      "Solutions Engineer · Greece",
      "VS stands for Virtutem Sequere",
      "Dynamics 365 F&O, Azure, Synapse, C#, SQL",
      "Copilot Agents, MCP, Native Apps",
      "gzVS@icloud.com"
    ],
    colophon: "Portfolio of Georgios Zacharidis (gzvs). Set in Inter Tight and a custom 7×9 rectangle bitmap grid. VS stands for Virtutem Sequere."
  }
};
