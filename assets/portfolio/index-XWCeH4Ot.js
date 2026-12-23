(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={tokens:{sodium:`#DDEAF0`,ink:`#162D3F`,paper:`#FFFFFF`,blue:`#2370E8`,pink:`#9EBAC9`,green:`#2BA676`,lavender:`#A98BF7`,coral:`#FF5A5A`,mint:`#22C98A`,gold:`#F5B700`},meta:{brand:`GZVS`,fullName:`Georgios Zacharidis`,role:`Solutions Engineer`,subtitle:`Enterprise ERP, Cloud & AI Solutions`,motto:`VS stands for Virtutem Sequere`,location:`Greece`,email:`gzVS@icloud.com`,linkedin:`https://www.linkedin.com/in/zacharidis/`,github:`https://github.com/gzvs`,spotify:`https://open.spotify.com/search/Georgie%20ZaXX`,portraitSrc:`/assets/georgios-portfolio-portrait.jpg`},nav:[{label:`Experience`,href:`#experience`},{label:`Projects`,href:`#projects-home`},{label:`Stack`,href:`#pillars`},{label:`Studies`,href:`#studies-home`},{label:`Interests`,href:`#interests-home`},{label:`GitHub`,href:`#github-activity`}],glyphs:{0:[`.#####.`,`#.....#`,`#....##`,`#...#.#`,`#..#..#`,`#.#...#`,`##....#`,`#.....#`,`.#####.`],1:[`...#...`,`..##...`,`.#.#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`.#####.`],2:[`.#####.`,`#.....#`,`......#`,`.....#.`,`...##..`,`..#....`,`.#.....`,`#......`,`#######`],3:[`.#####.`,`#.....#`,`......#`,`......#`,`..####.`,`......#`,`......#`,`#.....#`,`.#####.`],4:[`....##.`,`...#.#.`,`..#..#.`,`.#...#.`,`#....#.`,`#######`,`.....#.`,`.....#.`,`.....#.`],5:[`#######`,`#......`,`#......`,`######.`,`......#`,`......#`,`......#`,`#.....#`,`.#####.`],6:[`..####.`,`.#.....`,`#......`,`#......`,`######.`,`#.....#`,`#.....#`,`#.....#`,`.#####.`],7:[`#######`,`......#`,`.....#.`,`....#..`,`...#...`,`...#...`,`..#....`,`..#....`,`..#....`],8:[`.#####.`,`#.....#`,`#.....#`,`#.....#`,`.#####.`,`#.....#`,`#.....#`,`#.....#`,`.#####.`],9:[`.#####.`,`#.....#`,`#.....#`,`#.....#`,`.######`,`......#`,`......#`,`.....#.`,`.####..`],"/":[`....##`,`....#.`,`....#.`,`...#..`,`...#..`,`..#...`,`..#...`,`.#....`,`##....`],"-":[`.....`,`.....`,`.....`,`.....`,`#####`,`.....`,`.....`,`.....`,`.....`],":":[`.`,`.`,`#`,`.`,`.`,`.`,`#`,`.`,`.`],".":[`.`,`.`,`.`,`.`,`.`,`.`,`.`,`.`,`#`],"+":[`.....`,`.....`,`..#..`,`..#..`,`#####`,`..#..`,`..#..`,`.....`,`.....`],"#":[`.......`,`.#...#.`,`.#...#.`,`#######`,`.#...#.`,`#######`,`.#...#.`,`.#...#.`,`.......`]," ":[`...`,`...`,`...`,`...`,`...`,`...`,`...`,`...`,`...`],A:[`..###..`,`.#...#.`,`#.....#`,`#.....#`,`#.....#`,`#######`,`#.....#`,`#.....#`,`#.....#`],B:[`######.`,`#.....#`,`#.....#`,`#.....#`,`######.`,`#.....#`,`#.....#`,`#.....#`,`######.`],C:[`.#####.`,`#.....#`,`#......`,`#......`,`#......`,`#......`,`#......`,`#.....#`,`.#####.`],D:[`#####..`,`#....#.`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#....#.`,`#####..`],E:[`#######`,`#......`,`#......`,`#......`,`######.`,`#......`,`#......`,`#......`,`#######`],F:[`#######`,`#......`,`#......`,`#......`,`######.`,`#......`,`#......`,`#......`,`#......`],G:[`.#####.`,`#.....#`,`#......`,`#......`,`#..####`,`#.....#`,`#.....#`,`#.....#`,`.#####.`],H:[`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#######`,`#.....#`,`#.....#`,`#.....#`,`#.....#`],I:[`.#####.`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`.#####.`],J:[`..#####`,`.....#.`,`.....#.`,`.....#.`,`.....#.`,`.....#.`,`#....#.`,`#....#.`,`.####..`],K:[`#.....#`,`#....#.`,`#...#..`,`#..#...`,`###....`,`#..#...`,`#...#..`,`#....#.`,`#.....#`],L:[`#......`,`#......`,`#......`,`#......`,`#......`,`#......`,`#......`,`#......`,`#######`],M:[`#.....#`,`##...##`,`#.#.#.#`,`#..#..#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`],N:[`#.....#`,`##....#`,`#.#...#`,`#..#..#`,`#...#.#`,`#....##`,`#.....#`,`#.....#`,`#.....#`],O:[`.#####.`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`.#####.`],P:[`######.`,`#.....#`,`#.....#`,`#.....#`,`######.`,`#......`,`#......`,`#......`,`#......`],Q:[`.#####.`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#..#..#`,`#...#.#`,`#....#.`,`.####.#`],R:[`######.`,`#.....#`,`#.....#`,`#.....#`,`######.`,`#...#..`,`#....#.`,`#.....#`,`#.....#`],S:[`.#####.`,`#.....#`,`#......`,`#......`,`.#####.`,`......#`,`......#`,`#.....#`,`.#####.`],T:[`#######`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`],U:[`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`.#####.`],V:[`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`.#...#.`,`.#...#.`,`..#.#..`,`...#...`],W:[`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#..#..#`,`#..#..#`,`#.#.#.#`,`##...##`,`#.....#`],X:[`#.....#`,`.#...#.`,`..#.#..`,`...#...`,`...#...`,`...#...`,`..#.#..`,`.#...#.`,`#.....#`],Y:[`#.....#`,`#.....#`,`.#...#.`,`..#.#..`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`],Z:[`#######`,`......#`,`.....#.`,`....#..`,`...#...`,`..#....`,`.#.....`,`#......`,`#######`]},glyphsBold:{0:[`.#####.`,`#######`,`##...##`,`##..###`,`##.#.##`,`###..##`,`##...##`,`#######`,`.#####.`],1:[`...##..`,`..###..`,`.####..`,`...##..`,`...##..`,`...##..`,`...##..`,`#######`,`#######`],2:[`.#####.`,`#######`,`##...##`,`....###`,`..####.`,`.###...`,`##.....`,`#######`,`#######`],3:[`.#####.`,`#######`,`.....##`,`..####.`,`..####.`,`.....##`,`##...##`,`#######`,`.#####.`],4:[`....##.`,`...###.`,`..####.`,`.##.##.`,`##..##.`,`#######`,`#######`,`....##.`,`....##.`],5:[`#######`,`#######`,`##.....`,`######.`,`#######`,`.....##`,`##...##`,`#######`,`.#####.`],6:[`..####.`,`.######`,`##.....`,`######.`,`#######`,`##...##`,`##...##`,`#######`,`.#####.`],7:[`#######`,`#######`,`.....##`,`....##.`,`...##..`,`..##...`,`..##...`,`..##...`,`..##...`],8:[`.#####.`,`#######`,`##...##`,`.#####.`,`.#####.`,`##...##`,`##...##`,`#######`,`.#####.`],9:[`.#####.`,`#######`,`##...##`,`##...##`,`#######`,`.######`,`.....##`,`######.`,`.#####.`],"/":[`....##`,`....##`,`...##.`,`...##.`,`..##..`,`..##..`,`.##...`,`##....`,`##....`],"-":[`.....`,`.....`,`.....`,`#####`,`#####`,`.....`,`.....`,`.....`,`.....`],":":[`.`,`.`,`#`,`#`,`.`,`.`,`#`,`#`,`.`],".":[`.`,`.`,`.`,`.`,`.`,`.`,`.`,`#`,`#`],"+":[`.....`,`.....`,`..##.`,`..##.`,`#####`,`#####`,`..##.`,`..##.`,`.....`],"#":[`.......`,`.##.##.`,`.##.##.`,`#######`,`.##.##.`,`#######`,`.##.##.`,`.##.##.`,`.......`]," ":[`...`,`...`,`...`,`...`,`...`,`...`,`...`,`...`,`...`],A:[`..###..`,`.#####.`,`##...##`,`##...##`,`#######`,`#######`,`##...##`,`##...##`,`##...##`],B:[`######.`,`#######`,`##...##`,`######.`,`######.`,`##...##`,`##...##`,`#######`,`######.`],C:[`.#####.`,`#######`,`##...##`,`##.....`,`##.....`,`##.....`,`##...##`,`#######`,`.#####.`],D:[`#####..`,`######.`,`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`######.`,`#####..`],E:[`#######`,`#######`,`##.....`,`######.`,`######.`,`##.....`,`##.....`,`#######`,`#######`],F:[`#######`,`#######`,`##.....`,`######.`,`######.`,`##.....`,`##.....`,`##.....`,`##.....`],G:[`.#####.`,`#######`,`##...##`,`##.....`,`##.####`,`##.####`,`##...##`,`#######`,`.#####.`],H:[`##...##`,`##...##`,`##...##`,`#######`,`#######`,`##...##`,`##...##`,`##...##`,`##...##`],I:[`.#####.`,`.#####.`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`,`.#####.`,`.#####.`],J:[`..#####`,`..#####`,`....##.`,`....##.`,`....##.`,`##..##.`,`##..##.`,`######.`,`.####..`],K:[`##...##`,`##..##.`,`##.##..`,`####...`,`####...`,`##.##..`,`##..##.`,`##...##`,`##...##`],L:[`##.....`,`##.....`,`##.....`,`##.....`,`##.....`,`##.....`,`##.....`,`#######`,`#######`],M:[`##...##`,`###.###`,`#######`,`##.#.##`,`##...##`,`##...##`,`##...##`,`##...##`,`##...##`],N:[`##...##`,`###..##`,`####.##`,`##.####`,`##..###`,`##...##`,`##...##`,`##...##`,`##...##`],O:[`.#####.`,`#######`,`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`#######`,`.#####.`],P:[`######.`,`#######`,`##...##`,`##...##`,`#######`,`######.`,`##.....`,`##.....`,`##.....`],Q:[`.#####.`,`#######`,`##...##`,`##...##`,`##...##`,`##.#.##`,`##..###`,`#######`,`.####.#`],R:[`######.`,`#######`,`##...##`,`##...##`,`#######`,`##.##..`,`##..##.`,`##...##`,`##...##`],S:[`.#####.`,`#######`,`##.....`,`.#####.`,`..#####`,`.....##`,`##...##`,`#######`,`.#####.`],T:[`#######`,`#######`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`],U:[`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`#######`,`.#####.`],V:[`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`.##.##.`,`.##.##.`,`..###..`,`...#...`],W:[`##...##`,`##...##`,`##...##`,`##...##`,`##.#.##`,`##.#.##`,`#######`,`###.###`,`##...##`],X:[`##...##`,`##...##`,`.##.##.`,`..###..`,`..###..`,`..###..`,`.##.##.`,`##...##`,`##...##`],Y:[`##...##`,`##...##`,`.##.##.`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`],Z:[`#######`,`#######`,`....##.`,`...##..`,`..##...`,`.##....`,`##.....`,`#######`,`#######`]},tracks:[{id:`erp`,label:`ERP & Cloud`,band:`#DDEAF0`,colA:`#DDEAF0`,colB:`#FF5A36`,chipBg:`#9EBAC9`,chipFg:`#162D3F`,weaveType:`plus`,desc:`Dynamics 365 F&O, X++, Azure, Synapse, PowerPlatform, Logic Apps, OData and REST API.`,targetRoute:`#/stack?domain=erp`},{id:`lang`,label:`Languages & Data`,band:`#18B47E`,colA:`#18B47E`,colB:`#2370E8`,chipBg:`#2BA676`,chipFg:`#162D3F`,weaveType:`cross`,desc:`C#, .NET, ASP.NET Core, Windows Forms, Blazor, SQL, Python, Java, Spring Boot and Web.`,targetRoute:`#/stack?domain=lang`},{id:`ai`,label:`AI & Tooling`,band:`#F5B700`,colA:`#F5B700`,colB:`#FF5A36`,chipBg:`#F5B700`,chipFg:`#162D3F`,weaveType:`basket`,desc:`MCP (Model Context Protocol), Copilot Agents, Claude Code, Codex, Antigravity and Visual Studio.`,targetRoute:`#/stack?domain=ai`},{id:`apps`,label:`Software Projects`,band:`#A98BF7`,colA:`#A98BF7`,colB:`#2370E8`,chipBg:`#A98BF7`,chipFg:`#162D3F`,weaveType:`tartan`,desc:`Native macOS and Windows apps, Chrome extensions, ERP and local AI tools.`,targetRoute:`#/projects`}],projects:[{id:`ergon`,name:`Ergon ERP`,platform:`Web · Java & Spring Boot`,platformGroup:`web`,status:`In development`,track:`erp`,summary:`Check a sales order against warehouse stock and see what it would cost to fill the gap.`,description:`Ergon is an educational ERP built with Java 21, Spring Boot and PostgreSQL. In this example, a customer orders 500 filters. The warehouse has 320, so the buyer needs another 180. At €35 each, the €6,300 purchase requires approval.`,decision:`Checking stock leaves inventory untouched. The movement ledger records receipts, issues and transfers so balances can be reconciled later.`,highlights:[`Maintain a product catalogue and track quantities by warehouse`,`Record inventory movements through a REST API`,`Review shortages, estimated costs and approval requirements in the development interface`],screenshot:{src:`/assets/ergon-order.webp`,width:1440,height:940,alt:`Ergon sales order showing a shortage of 180 filters and a €6,300 replenishment estimate`,caption:`Development build with sample data and simulated API responses.`},monogram:`ER`,pal:[`#98CBFA`,`#2766EF`,`#101A30`,`#FFFFFF`],links:[]},{id:`agentdna`,name:`AgentDNA`,platform:`Local web app`,platformGroup:`web`,status:`In development`,track:`ai`,summary:`Build a rule-based agent visually, test a request and see exactly why it took each step.`,description:`AgentDNA lets you assemble a workflow from capabilities such as inventory checks, pricing and approvals. In the sales example, a 5.30% discount exceeds the 5% limit. The agent pauses for a manager before drafting the quote.`,decision:`Explicit rules make decisions reproducible. Change the limit to 6% and replay the same request to see why it now produces a €6,250 quote.`,highlights:[`Arrange capabilities and configure business rules locally`,`Replay sample requests and inspect the execution trace`,`Export the workflow as Python`],screenshot:{src:`/assets/builder-light.webp`,width:1440,height:900,alt:`AgentDNA builder with a six-step sales agent and a capability library`,caption:`Building a sales agent in AgentDNA v0.1.5.`},secondScreenshot:{src:`/assets/test-result-light.webp`,width:1440,height:900,alt:`Test trace showing that a 5.30% discount requires manager approval`,caption:`The test stops at manager approval. No quote is drafted.`},monogram:`AD`,pal:[`#96CAFF`,`#2253EA`,`#172240`,`#FFFFFF`],links:[]},{id:`neurotalos`,screenshot:{src:`/assets/neurotalos-time-machine.webp`,width:1440,height:900,alt:`NeuroTalos Iris Time Machine showing a before-and-after comparison of saved assessments`,caption:`Comparing saved assessments in Iris Time Machine.`},name:`NeuroTalos`,platform:`macOS Desktop`,platformGroup:`macos`,status:`In development`,track:`ai`,summary:`Local-first macOS app for authorized LLM security testing and offline log review.`,description:`Local-first macOS app that runs authorized security tests against large language models (LLMs) through OpenAI-compatible endpoints. It also reviews saved responses and logs offline, validates JSON against schemas, flags potentially sensitive data, compares outputs against an approved baseline, and exports redacted reports.`,highlights:[`Runs authorized security tests against OpenAI-compatible LLM endpoints`,`Reviews saved responses and logs completely offline`,`Validates JSON payloads against schemas and flags sensitive data`,`Compares outputs against an approved baseline and exports redacted reports`],monogram:`NT`,pal:[`#F5B700`,`#162D3F`,`#2370E8`,`#FFFFFF`],links:[]},{id:`minimmr`,name:`MiniMMR`,platform:`macOS Desktop`,platformGroup:`macos`,status:`In development`,track:`ai`,summary:`Local-first developer tool for finding relevant code and seeing how it fits together.`,description:`MiniMMR helps developers find the right part of a codebase without starting from scratch every time. Its local engine, mmrDNA, indexes selected projects without changing their source files. The desktop app lets you search for excerpts verified against current files and explore how files and symbols are connected.`,highlights:[`Indexes selected projects on your Mac without modifying source files`,`Finds code excerpts and shows their source file and line numbers`,`Maps relationships between files and symbols in an interactive Memory Graph`],screenshot:{src:`/assets/minimmr-memory-graph.webp`,width:1440,height:900,alt:`MiniMMR Memory Graph showing relationships between files and symbols in a demo project`,caption:`MiniMMR Memory Graph on macOS, showing a demo project.`},monogram:`MM`,pal:[`#469CFF`,`#9E79FF`,`#111B2E`,`#FFFFFF`],links:[]},{id:`gitloom`,screenshot:{src:`/assets/gitloom-review-workspace.webp`,width:920,height:582,alt:`GitLoom Review Workspace with repository history, branch comparisons and release notes`,caption:`Comparing branches in GitLoom.`},decision:`Read-only access keeps reviews separate from changes to the working tree.`,name:`GitLoom`,platform:`macOS Desktop`,platformGroup:`macos`,status:`Open Source`,track:`apps`,summary:`Native offline macOS app for inspecting Git history, branch maps and release notes.`,description:`A native macOS app for reviewing Git history and local changes. Explore branch maps, compare branches and tags, and share PDF reports or Markdown release notes. Repository inspection runs offline and read-only.`,highlights:[`Native macOS architecture with offline, read-only repository inspection`,`Visual branch maps plus branch and tag comparison workflows`,`Exports shareable PDF reports and structured Markdown release notes`],iconSrc:`/assets/gitloom-icon.png`,pal:[`#A98BF7`,`#2370E8`,`#162D3F`,`#FFFFFF`],links:[{label:`View on GitHub`,href:`https://github.com/GZVS/GitLoom`,external:!0},{label:`Screenshots`,href:`https://github.com/GZVS/GitLoom#screenshots`,external:!0}]},{id:`cloudless`,screenshot:{src:`/assets/cloudless-workspace.jpg`,width:1280,height:720,alt:`Cloudless running Phi-4 locally, with the conversation and model library visible`,caption:`A local Phi-4 conversation and model library.`},decision:`Ollama runs inference and SQLite stores the chat history, keeping both on the same machine.`,name:`Cloudless`,platform:`Local web app`,platformGroup:`web`,status:`Available on GitHub`,track:`ai`,summary:`On-device browser workspace for Microsoft’s Phi-4 text models.`,description:`Cloudless is a browser workspace for chatting with Microsoft’s Phi-4 family. FastAPI serves the interface, Ollama runs the models locally, and SQLite stores conversations on the device. Once dependencies and model files are installed, chat works offline.`,highlights:[`Run Phi-4 and Phi-4 reasoning models locally through Ollama`,`Find, download, and switch between models from the model library`,`Keep conversation history in a local SQLite database`,`Run on macOS, Windows, or Linux`],monogram:`CL`,pal:[`#8BB8FA`,`#5C63E7`,`#161B30`,`#FFFFFF`],links:[{label:`View on GitHub`,href:`https://github.com/GZVS/Cloudless`,external:!0}]},{id:`spartan-shield`,name:`Spartan Shield`,platform:`Chrome Extension`,platformGroup:`chrome`,status:`Published`,track:`apps`,summary:`Ad, tracker, scam, adult and gambling blocker for Chrome.`,description:`Chrome extension that blocks ads, trackers, scam pages, adult content, and gambling sites.`,highlights:[`Blocks ads, trackers, scam pages, adult content and gambling domains`,`Published directly on the Chrome Web Store with transparent privacy documentation`],iconSrc:`/spartan-shield/icon.png`,pal:[`#9EBAC9`,`#2370E8`,`#162D3F`,`#FFFFFF`],links:[{label:`Chrome Web Store`,href:`https://chromewebstore.google.com/detail/spartan-shield-%E2%80%94-ad-scam/ddbkeiegnoplmobkcnbnnoneicmdchal?authuser=0&hl=en-US`,external:!0},{label:`Privacy Policy`,href:`https://gzvs.github.io/spartan-shield/privacy.html`,external:!0}]},{id:`crimson-pulse`,name:`Crimson Pulse`,platform:`Chrome Extension`,platformGroup:`chrome`,status:`Published`,track:`lang`,summary:`Audio-reactive real-time YouTube visualizer synchronized with video playback.`,description:`Chrome extension that overlays YouTube and renders real-time, audio-reactive visuals synchronized with active video playback.`,highlights:[`Overlays directly onto YouTube with live real-time audio reactivity`,`Synchronized tightly with active video playback state`,`Published on the Chrome Web Store with dedicated privacy notice`],iconSrc:`/crimson-pulse/icon.png`,pal:[`#FF5A5A`,`#162D3F`,`#DDEAF0`,`#FFFFFF`],links:[{label:`Chrome Web Store`,href:`https://chromewebstore.google.com/detail/crimson-pulse-youtube-vis/odhiojnfkdcbklanamllkpgdakkomaog?authuser=0&hl=en-US`,external:!0},{label:`Privacy Policy`,href:`https://gzvs.github.io/crimson-pulse/privacy.html`,external:!0}]},{id:`edge-music-player`,name:`Edge Music Player`,platform:`Windows Desktop · C#`,platformGroup:`windows`,status:`Published`,track:`lang`,summary:`Skinnable MP3 and video media player for Windows engineered from scratch in C#.`,description:`Full-fledged, skinnable MP3 and video media player for Windows, engineered from the ground up in C#.`,highlights:[`Supports both MP3 audio and video playback natively on Windows`,`Custom skinnable desktop UI engineered from the ground up in C#`,`Distributed via the Microsoft Store`],monogram:`EM`,pal:[`#2BA676`,`#2370E8`,`#162D3F`,`#FFFFFF`],links:[{label:`Microsoft Store`,href:`https://apps.microsoft.com/detail/9nzkkghddhjj?hl=el-GR&gl=GR`,external:!0}]}],skills:[{id:`d365`,name:`Dynamics 365 F&O`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`Daily ERP architecture`,detail:`Enterprise Finance & Operations engineering, customization, extensions and end-to-end integration delivery.`},{id:`xpp`,name:`X++`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`ERP business logic`,detail:`Native Dynamics 365 F&O business logic, data entities, batch jobs and performance-tuned extensions.`},{id:`azure`,name:`Azure`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`Cloud infrastructure`,detail:`Cloud services, serverless integration, security and enterprise workload orchestration on Microsoft Azure.`},{id:`azure-ai`,name:`Azure AI Services`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`Applied cloud AI`,detail:`Integrating Azure AI capabilities into enterprise workflows, document automation and intelligent agents.`},{id:`synapse`,name:`Synapse`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`Analytics & pipelines`,detail:`Azure Synapse Analytics data pipelines, Dynamics 365 data export integration and enterprise reporting.`},{id:`powerplatform`,name:`PowerPlatform`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!1,focus:`Low-code extensibility`,detail:`Connecting ERP back-ends with rapid business workflows across the Microsoft Power Platform.`},{id:`powerapps`,name:`PowerApps`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!1,focus:`Business apps`,detail:`Building operational interfaces tied to enterprise data sources and Dynamics 365 entities.`},{id:`logic-apps`,name:`Logic Apps`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!1,focus:`Integration workflows`,detail:`Event-driven cloud orchestration connecting ERP services, APIs and external partner systems.`},{id:`odata`,name:`OData`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`ERP data endpoints`,detail:`Designing and consuming Dynamics 365 F&O OData services for real-time integrations and queries.`},{id:`rest-api`,name:`REST API`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!1,focus:`Service integration`,detail:`HTTP API design, authentication, schema validation and reliable cross-system messaging.`},{id:`csharp`,name:`C#`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!0,focus:`Primary language`,detail:`Daily enterprise services, integrations and standalone Windows desktop applications like Edge Music Player.`},{id:`dotnet`,name:`.NET`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!0,focus:`Core runtime`,detail:`Modern .NET platform engineering for web APIs, background services and native desktop utilities.`},{id:`aspnet`,name:`ASP.NET Core`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Web APIs & backend`,detail:`High-throughput backend services and enterprise web APIs; intensive EPSILONNET Coding School focus.`},{id:`winforms`,name:`Windows Forms`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Windows desktop UI`,detail:`Responsive native Windows desktop utilities and custom skinnable application interfaces.`},{id:`blazor`,name:`Blazor`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`C# web UI`,detail:`Interactive web applications written end-to-end in C# and .NET.`},{id:`sql`,name:`SQL`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!0,focus:`Relational data`,detail:`Query optimization, schema modeling, Synapse analytics and enterprise transactional reporting.`},{id:`python`,name:`Python`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Automation & AI`,detail:`Scripting, data automation, API tooling and AI evaluation utilities.`},{id:`java`,name:`Java`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Backend engineering`,detail:`Object-oriented backend development trained through AUEB Coding Factory.`},{id:`spring-boot`,name:`Spring Boot`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Java services`,detail:`RESTful backend architecture and enterprise service development in Java.`},{id:`hibernate`,name:`Hibernate`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`ORM persistence`,detail:`Object-relational mapping and database transaction management for Java applications.`},{id:`html`,name:`HTML`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Semantic web`,detail:`Accessible, standards-compliant document structure for web tools and Chrome extensions.`},{id:`css`,name:`CSS`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Visual layouts`,detail:`Responsive layouts, visual overlays and clean typography for web and browser extensions.`},{id:`javascript`,name:`JavaScript`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Browser & extensions`,detail:`Client-side engineering powering Chrome extensions like Spartan Shield and Crimson Pulse.`},{id:`mcp`,name:`MCP (Model Context Protocol)`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!0,focus:`Agent protocols`,detail:`Connecting AI agents securely to enterprise tools, repositories and structured data sources.`},{id:`copilot`,name:`Copilot & Copilot Agents`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!0,focus:`Enterprise AI agents`,detail:`Designing and operating Microsoft Copilot and custom Copilot Agents in daily solutions engineering.`},{id:`claude-code`,name:`Claude Code`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!1,focus:`Agentic coding`,detail:`Terminal-first AI-assisted engineering workflows for rapid prototyping and code review.`},{id:`codex`,name:`Codex`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!1,focus:`Code generation`,detail:`Automated coding tasks, refactoring workflows and software verification pipelines.`},{id:`antigravity`,name:`Antigravity`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!1,focus:`Agentic IDE`,detail:`Modern agent-driven software engineering workflows and multi-step execution.`},{id:`vs`,name:`Visual Studio`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!0,focus:`Primary IDE`,detail:`Daily IDE for Dynamics 365 F&O, X++, C# and .NET enterprise solution engineering.`},{id:`vscode`,name:`Visual Studio Code`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!0,focus:`Polyglot editor`,detail:`Lightweight editor for web extensions, Python, MCP tooling, Git workflows and AI agents.`},{id:`git`,name:`Git & GitHub`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!1,focus:`Version control`,detail:`Source control, release management and open-source publishing — plus building GitLoom for native macOS Git inspection.`}],studyColumns:[{id:`c1`,num:`09/13`,title:`Academic Degrees`,sub:`University of Macedonia & TEI Kavalas`},{id:`c2`,num:`23`,title:`Bootcamps & Foundations`,sub:`EPSILONNET, AUEB, Microsoft & freeCodeCamp`},{id:`c3`,num:`25+`,title:`Cloud & Active Practice`,sub:`Microsoft Azure & Enterprise AI Systems`}],credentials:[{id:`msc-mis`,kind:`degree`,kindLabel:`Academic Degree`,column:`c1`,date:`2013`,yearSort:201306,title:`Master's degree, Management Information Systems (General)`,org:`University of Macedonia`,track:`erp`},{id:`bs-it`,kind:`degree`,kindLabel:`Academic Degree`,column:`c1`,date:`Nov 2009`,yearSort:200911,title:`Bachelor of Science (BS), Information Technology`,org:`Technologiko Ekpaideutiko Idrima, Kavalas`,track:`lang`},{id:`coding-school`,kind:`bootcamp`,kindLabel:`Intensive Bootcamp`,column:`c2`,date:`Feb 2023`,yearSort:202302,title:`Coding School (3rd) — Intensive Bootcamp`,org:`EPSILONNET`,focus:`ASP.NET Core, C#`,credentialId:`2000177`,track:`lang`},{id:`coding-factory`,kind:`bootcamp`,kindLabel:`Full Stack Bootcamp`,column:`c2`,date:`Jan 2023`,yearSort:202301,title:`Coding Factory — Full Stack Development Bootcamp`,org:`Athens University of Economics and Business`,focus:`Hibernate, Spring Boot`,credentialId:`3Δ061521A009`,track:`lang`},{id:`fcc-csharp`,kind:`cert`,kindLabel:`Certification`,column:`c2`,date:`Sep 2023`,yearSort:202309,title:`Foundational C# with Microsoft`,org:`freeCodeCamp`,credentialId:`zacharidis-fcswm`,track:`lang`},{id:`d365-fund`,kind:`cert`,kindLabel:`Certification`,column:`c2`,date:`Dec 2023`,yearSort:202312,title:`Microsoft Certified: Dynamics 365 Fundamentals`,org:`Microsoft`,credentialId:`80940E638259124C`,track:`erp`},{id:`azure-func`,kind:`cert`,kindLabel:`Certification`,column:`c2`,date:`Dec 2023`,yearSort:202312,title:`Azure Functions for Developers`,org:`LinkedIn`,focus:`Microsoft Azure`,track:`erp`},{id:`azure-fund`,kind:`cert`,kindLabel:`Certification`,column:`c3`,date:`Jun 2025`,yearSort:202506,title:`Microsoft Certified: Azure Fundamentals`,org:`Microsoft`,credentialId:`2D59EC53681DB4A6`,track:`erp`},{id:`power-platform-fund`,kind:`cert`,kindLabel:`Certification`,column:`c3`,date:`Dec 2026`,yearSort:202612,title:`Microsoft Certified: Power Platform Fundamentals`,org:`Microsoft`,credentialId:`B0CF6428630512C8`,track:`erp`}],interests:[{id:`mac-dev`,label:`Mac Development`,shortLabel:`macOS`,category:`Native Desktop`,description:`Building fast, offline-first native macOS applications with crisp visual inspection tools and zero cloud lock-in — including GitLoom and NeuroTalos.`,highlights:[`Offline-first native tooling with local file and Git repository inspection`,`Active builds: GitLoom (open source) and NeuroTalos (LLM security testing)`],plan:{x:1,y:1,w:18,h:12,fill:`#A98BF7`,text:`#162D3F`,chip:`01`}},{id:`security-apps`,label:`Security-Oriented Applications`,shortLabel:`Security`,category:`Safety & Privacy`,description:`Engineering practical defense tools — from ad and scam blocking in Spartan Shield to authorized LLM red-teaming and baseline comparison in NeuroTalos.`,highlights:[`Authorized LLM security evaluation, JSON schema validation & redacted exports`,`Browser-level tracker, scam, adult and gambling site protection`],plan:{x:20,y:1,w:19,h:12,fill:`#2370E8`,text:`#FFFFFF`,chip:`02`}},{id:`win-desktop`,label:`Windows Desktop Apps`,shortLabel:`Windows`,category:`Native C# / .NET`,description:`Crafting standalone Windows utilities and media software from the ground up in C# and Windows Forms, such as Edge Music Player on the Microsoft Store.`,highlights:[`Native C# & .NET desktop architecture with custom skinnable interfaces`,`Published on Microsoft Store: Edge Music Player`],plan:{x:1,y:14,w:13,h:9,fill:`#2BA676`,text:`#162D3F`,chip:`03`}},{id:`ios-dev`,label:`iOS Development`,shortLabel:`iOS`,category:`Apple Ecosystem`,description:`Exploring native mobile experiences across the Apple ecosystem with focused utility design, clean performance and privacy-minded local state.`,highlights:[`Mobile interaction craft alongside macOS desktop development`,`Focus on fast, focused utility apps`],plan:{x:15,y:14,w:11,h:9,fill:`#9EBAC9`,text:`#162D3F`,chip:`04`}},{id:`songwriting-ai`,label:`Songwriting & Composition using AI`,shortLabel:`Music / AI`,category:`Georgie ZaXX`,description:`Original lyrics and melodies composed with AI-assisted production workflows, released on Spotify under the artist name Georgie ZaXX.`,highlights:[`Original songwriting, lyricism and melodic composition`,`Streaming catalogue released as Georgie ZaXX on Spotify`],link:{label:`Listen to Georgie ZaXX on Spotify`,href:`https://open.spotify.com/search/Georgie%20ZaXX`},plan:{x:27,y:14,w:12,h:9,fill:`#F5B700`,text:`#162D3F`,chip:`05`}}],copy:{siteTitleSuffix:` — GZVS`,homeTitle:`GZVS — Georgios Zacharidis, Solutions Engineer`,heroCycle:[{desktop:`GZVS`,mobile:[`GZ`,`VS`],caption:`(Identity · Press to morph)`},{desktop:`D365`,mobile:[`D3`,`65`],caption:`(Dynamics 365 F&O & Cloud)`},{desktop:`C#/AI`,mobile:[`C#/`,`AI`],caption:`(Languages, Agents & MCP)`},{desktop:`GR/VS`,mobile:[`GR/`,`VS`],caption:`(Greece · Virtutem Sequere)`}],heroSplit:[{left:``,right:`Enterprise ERP, Cloud and AI Solutions,`},{left:`built daily with Dynamics 365 F&O,`,right:`X++, OData, Azure and Synapse`},{left:`C#, .NET, SQL,`,right:`Copilot Agents and MCP`},{left:`plus native software for macOS,`,right:`Windows and Chrome`}],aboutLead:`Solutions Engineer bridging enterprise ERP architecture with AI agents and local-first software.`,aboutP1:`Working daily across Dynamics 365 F&O, X++, OData, Azure, Synapse, C#, SQL, Copilot & Copilot Agents, Azure AI Services, MCP, Visual Studio, and Visual Studio Code.`,aboutP2:`Beyond enterprise systems, I build focused native applications for macOS, Windows and Chrome — from Git history inspection and LLM security testing to ad-blocking, real-time audio visualizers, and original music as Georgie ZaXX.`,tracksLead:`Four practice pillars. Select one to inspect every technology or software project.`,studiesLead:`Two university degrees, two intensive bootcamps, and five Microsoft & developer certifications.`,projectsLead:`Explore ERP systems, agent workflows, desktop apps, browser extensions and local AI tools.`,posterLeftHead:[`GZVS`,`GEORGIOS`,`ZACHARIDIS`,`Enterprise ERP,`,`Cloud & AI`],posterRightHead:[`Solutions Engineer · Greece`,`VS stands for Virtutem Sequere`,`Dynamics 365 F&O, Azure, Synapse, C#, SQL`,`Copilot Agents, MCP, Native Apps`,`gzVS@icloud.com`],colophon:`Portfolio of Georgios Zacharidis (gzvs). Set in Inter Tight and a custom 7×9 rectangle bitmap grid. VS stands for Virtutem Sequere.`}},t=[e.tokens.blue,e.tokens.pink,e.tokens.lavender,e.tokens.green],n=[e.tokens.blue,e.tokens.pink,e.tokens.green,e.tokens.lavender,e.tokens.coral,e.tokens.mint];function r(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function i(e){return String(e).normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase()}function a(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function o(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function s(e,t,n,r){return function(i){if(i<=0)return 0;if(i>=1)return 1;let a=0,o=1,s=i;for(let t=0;t<12;t++){s=(a+o)*.5;let t=1-s;3*t*t*s*e+3*t*s*s*n+s*s*s<i?a=s:o=s}let c=1-s;return 3*c*c*s*t+3*c*s*s*r+s*s*s}}var c=s(.7,0,.3,1),l=s(.2,0,0,1),u=(()=>{let e=new Set,t=0;function n(r){if(t=0,document.visibilityState!==`hidden`&&e.size!==0){for(let t of Array.from(e))try{t(r)}catch{e.delete(t)}e.size>0&&(t=window.requestAnimationFrame(n))}}function r(){!t&&e.size>0&&document.visibilityState!==`hidden`&&(t=window.requestAnimationFrame(n))}return document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?t&&=(window.cancelAnimationFrame(t),0):r()}),{add(t){e.add(t),r()},remove(n){e.delete(n),e.size===0&&t&&(window.cancelAnimationFrame(t),t=0)}}})();function d(t,n=2,r=!1){let i=r?e.glyphsBold:e.glyphs,a=0,o=[],s=0;for(let e=0;e<t.length;e++){let r=t[e].toUpperCase(),c=0;for(let e=0;e<r.length;e++){let t=r[e],n=i[t]||i[` `],a=n[0].length;for(let e=0;e<9;e++)for(let r=0;r<a;r++)n[e][r]===`#`&&o.push({x:c+r,y:s+e,glyph:t});c+=a+ +(e<r.length-1)}c>a&&(a=c),s+=9+(e<t.length-1?n:0)}return{cols:a,rows:s,cells:o}}function f(e,t,n,i){let a=i||{},o=d(Array.isArray(e)?e:[e],2,!!a.bold),s=Math.max(1,o.cols*5),c=Math.max(1,o.rows*4),l=n||`currentColor`,u=``;if(a.perCell)for(let e=0;e<o.cells.length;e++){let t=o.cells[e];u+=`<rect x="${t.x*5}" y="${t.y*4}" width="5" height="4" data-gx="${t.x}" data-gy="${t.y}"/>`}else{let e=new Map;for(let t=0;t<o.cells.length;t++){let n=o.cells[t];e.has(n.y)||e.set(n.y,[]),e.get(n.y).push(n.x)}e.forEach((e,t)=>{e.sort((e,t)=>e-t);let n=e[0],r=e[0];for(let i=1;i<=e.length;i++)if(i<e.length&&e[i]===r+1)r=e[i];else{let a=r-n+1;u+=`<rect x="${n*5}" y="${t*4}" width="${a*5}" height="4.04"/>`,i<e.length&&(n=e[i],r=e[i])}})}let f=a.fluid?`width="100%"`:`width="${o.cols*t*1.25}" height="${o.rows*t}"`;return`<svg${a.className?` class="${r(a.className)}"`:``} viewBox="0 0 ${s} ${c}" ${f} shape-rendering="crispEdges" fill="${l}"${a.ariaHidden?` aria-hidden="true"`:``}>${u}</svg>`}function p(e,t=15){let n={plus:[`..#..`,`..#..`,`#####`,`..#..`,`..#..`],minus:[`.....`,`.....`,`#####`,`.....`,`.....`],check:[`....#`,`...#.`,`#.#..`,`.#...`,`.....`],"arrow-right":[`..#..`,`...#.`,`#####`,`...#.`,`..#..`],"tri-up":[`..#..`,`.###.`,`#####`,`.....`,`.....`],"tri-down":[`.....`,`.....`,`#####`,`.###.`,`..#..`],copy:[`####.`,`#..#.`,`#.###`,`###.#`,`..###`]},r=n[e]||n.plus,i=``;for(let e=0;e<5;e++)for(let t=0;t<5;t++)r[e][t]===`#`&&(i+=`<rect x="${t}" y="${e}" width="1" height="1"/>`);return`<svg width="${t}" height="${t}" viewBox="0 0 5 5" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${i}</svg>`}function m(e){return e===`plus`?(e,t,n)=>{let r=(e+n)%6,i=(t+n)%6;return+(r===1&&i<=2||i===1&&r<=2||r===4&&i>=3||i===4&&r>=3)}:e===`cross`?(e,t,n)=>{let r=(e+n)%4,i=(t+n)%4;return+(r===1||i===1)}:e===`tartan`?(e,t,n)=>{let r=(e+n)%4,i=(t+n)%4;return+(r<2!=i<2||r===1&&i===1)}:(e,t,n)=>{let r=(e+n)%4,i=(t+n)%4;return(Math.floor((e+n)/4)+Math.floor((t+n)/4))%2==0?+(i%2==0):+(r%2==0)}}function h(n,r,i,s,f){let p=n.getContext(`2d`);if(!p)return;let m=0,h=0,g=1,_=window.innerWidth<768,v=0,y=[],b=0,x=1100,S=!0,C=0,w=!0,T=!1,E=-9999,D=-9999;function O(t){let n=e.copy.heroCycle[t],r=d(_?n.mobile:[n.desktop],2,!0),i=_?22:Math.max(38,r.cols+2),a=_?20:9,o=Math.max(0,Math.floor((i-r.cols)/2));return{totalCols:i,totalRows:a,cells:r.cells.map(n=>({x:n.x+o,y:n.y,color:t===0&&n.glyph===`Z`?`#0078D4`:e.tokens.sodium}))}}function k(){let e=n.getBoundingClientRect();_=window.innerWidth<768,m=e.width,h=e.height,m<=0||h<=0||(g=Math.min(window.devicePixelRatio||1,2),n.width=Math.round(m*g),n.height=Math.round(h*g),p.setTransform(g,0,0,g,0,0))}function A(n,r){let s=O(n),c=o(a(`hero-`+n+`-`+Date.now())),l=[],u=s.cells,d=y;if(r||d.length===0){for(let e=0;e<u.length;e++){let t=u[e];l.push({sx:r?c()*s.totalCols:t.x,sy:r?c()*s.totalRows:t.y,tx:t.x,ty:t.y,x:t.x,y:t.y,vx:0,vy:0,delay:r?c()*380:0,color:t.color})}S=r,x=1100}else{let n=Math.max(d.length,u.length);for(let r=0;r<n;r++){let n=d[r%d.length],i=u[r%u.length],a=i.color===e.tokens.ink&&c()<.14;l.push({sx:n.x,sy:n.y,tx:i.x,ty:i.y,x:n.x,y:n.y,vx:0,vy:0,delay:i.x/s.totalCols*280,color:i.color,sparkleColor:a?t[Math.floor(c()*4)]:void 0})}S=!1,x=850}y=l,b=performance.now(),i.textContent=e.copy.heroCycle[n].caption}function j(t=0){if(k(),m<=0)return;let n=O(t),r=m/n.totalCols,a=Math.min(h/n.totalRows,r/1.2),o=Math.max(0,(h-a*n.totalRows)/2);p.clearRect(0,0,m,h);for(let e of n.cells){p.fillStyle=e.color;let t=Math.round(e.x*r*g)/g,n=Math.round((o+e.y*a)*g)/g,i=Math.round((e.x+1)*r*g)/g,s=Math.round((o+(e.y+1)*a)*g)/g;p.fillRect(t,n,i-t,s-n)}i.textContent=e.copy.heroCycle[t].caption}function M(e){if(!s()){T=!1,u.remove(M),j();return}if(m<=0&&k(),m<=0)return;let t=O(v),n=m/t.totalCols,r=Math.min(h/t.totalRows,n/1.2),i=Math.max(0,(h-r*t.totalRows)/2),a=e-b,o=S?l:c,d=n*3;p.clearRect(0,0,m,h);let f=new Map,_=E<-5e3;for(let e=0;e<y.length;e++){let t=y[e],s=Math.min(1,Math.max(0,(a-t.delay)/x)),c=o(s),l=t.sx+(t.tx-t.sx)*c,u=t.sy+(t.ty-t.sy)*c,p=0,m=0;if(E>-5e3){let e=(l+.5)*n,t=i+(u+.5)*r,a=e-E,o=t-D,s=Math.hypot(a,o);if(s>.001&&s<d){let e=(1-s/d)*1.5;p=a/s*e,m=o/s*e}}s>=1&&E<-5e3?(t.vx=0,t.vy=0,t.x=t.tx,t.y=t.ty):(_=!1,t.vx=(t.vx+(p-(t.x-l))*.12)*.8,t.vy=(t.vy+(m-(t.y-u))*.12)*.8,t.x=l+(t.x-l)+t.vx,t.y=u+(t.y-u)+t.vy);let h=a<400?t.sparkleColor??t.color:t.color;f.has(h)||f.set(h,[]),f.get(h).push(t)}_&&a>=400?f.forEach((e,t)=>{p.fillStyle=t;let a=new Map;for(let t of e)a.has(t.ty)||a.set(t.ty,[]),a.get(t.ty).push(t.tx);a.forEach((e,t)=>{e.sort((e,t)=>e-t);let a=e[0],o=e[0],s=Math.round((i+t*r)*g)/g,c=Math.round((i+(t+1)*r)*g)/g;for(let t=1;t<=e.length;t++)if(t<e.length&&(e[t]===o+1||e[t]===o))o=e[t];else{let r=Math.round(a*n*g)/g,i=Math.round((o+1)*n*g)/g;p.fillRect(r,s,i-r,c-s),t<e.length&&(a=e[t],o=e[t])}})}):f.forEach((e,t)=>{p.fillStyle=t;for(let t=0;t<e.length;t++){let a=e[t],o=Math.round(a.x*n*g)/g,s=Math.round((i+a.y*r)*g)/g,c=Math.round((a.x+1)*n*g)/g,l=Math.round((i+(a.y+1)*r)*g)/g;p.fillRect(o,s,c-o,l-s)}})}function N(){window.clearTimeout(C),s()&&w&&(C=window.setTimeout(()=>{s()&&w&&!document.hidden&&(v=(v+1)%e.copy.heroCycle.length,A(v,!1),N())},3400+x))}function P(){s()?(T||(T=!0,u.add(M)),N()):j()}function F(){window.clearTimeout(C),T&&(T=!1,u.remove(M))}k(),s()?(A(0,!0),P()):j(),r.addEventListener(`click`,()=>{v=(v+1)%e.copy.heroCycle.length,s()?(A(v,!1),N()):j(v)}),window.matchMedia&&window.matchMedia(`(pointer: fine)`).matches&&(n.addEventListener(`pointermove`,e=>{let t=n.getBoundingClientRect();E=e.clientX-t.left,D=e.clientY-t.top},{passive:!0}),n.addEventListener(`pointerleave`,()=>{E=-9999,D=-9999}));let I=new IntersectionObserver(e=>{for(let t of e)w=t.intersectionRatio>=.1,w&&s()?P():F()},{threshold:[0,.1]});I.observe(n);let L=0,R=new ResizeObserver(()=>{window.clearTimeout(L),L=window.setTimeout(()=>{let e=_;k(),s()?e!==_&&A(v,!1):j()},150)});R.observe(n);let z=()=>{s()?(v=0,A(0,!0),P()):(F(),j())};window.addEventListener(`gzvs:motionchange`,z),f(()=>{F(),I.disconnect(),R.disconnect(),window.clearTimeout(L),window.removeEventListener(`gzvs:motionchange`,z)})}function g(e){let t=[],n=e.id===`edge-music-player`;for(let e=0;e<32;e++){let r=``;for(let t=0;t<32;t++)if(n){let n=t-15.5,i=e-15.5,a=Math.hypot(n,i);a>13.2?r+=`0`:a>11.4?r+=`2`:a>9.5?r+=`1`:t>=12&&t<=22&&Math.abs(e-15.5)<=(22-t)*.62?r+=`3`:(t+e)%4==0&&a>6?r+=`2`:r+=`1`}else{let n=t===2||t===29||e===2||e===29;if(!(t>=4&&t<=27&&e>=4&&e<=27)&&!n)r+=`0`;else if(n)r+=`1`;else{let n=Math.abs(t-15.5),i=Math.abs(e-15.5);r+=n>9&&i>9||t===15||t===16||e===15||e===16?`2`:`1`}}t.push(r)}if(!n&&e.monogram){let n=d([e.monogram],1,!0),r=Math.floor((32-n.cols)/2),i=Math.floor((32-n.rows)/2),a=t.map(e=>e.split(``));for(let e=i-2;e<=i+n.rows+1;e++)for(let t=r-2;t<=r+n.cols+1;t++)e>=4&&e<=27&&t>=4&&t<=27&&(a[e][t]=`1`);for(let e of n.cells){let t=r+e.x,n=i+e.y;n>=0&&n<32&&t>=0&&t<32&&(a[n][t]=`3`)}return a.map(e=>e.join(``))}return t}function _(e,t){let n=t.initialResolution,r=t.initialQuantized,i=null,a=!1,o=!1,s=0,c=0,l=!1,d=0,f=t.project?g(t.project):null,p=document.createElement(`canvas`),m=p.getContext(`2d`,{willReadFrequently:!0});function h(){let t=e.getBoundingClientRect(),n=Math.round(t.width);if(n<=0||n===d)return n>0;d=n;let r=Math.min(window.devicePixelRatio||1,2);e.width=Math.round(n*r),e.height=Math.round(n*r);let i=e.getContext(`2d`);return i&&i.setTransform(r,0,0,r,0,0),!0}function _(h){let g=e.getContext(`2d`);if(!g||d<=0)return;let v=d,y=-1,b=!0;if(s!==0&&(y=h-c,y<320?b=!1:(o=s===1,s=0)),a&&i&&n===0&&!r){g.fillStyle=t.pal[0],g.fillRect(0,0,v,v),g.imageSmoothingEnabled=!0,g.drawImage(i,0,0,v,v),o&&(g.save(),g.globalCompositeOperation=`difference`,g.fillStyle=`rgba(158, 186, 201, 0.16)`,g.fillRect(0,0,v,v),g.restore()),b&&(l=!1,u.remove(_));return}let x=n===0?64:n,S=v/x;if(a&&i&&m){p.width=x,p.height=x,m.clearRect(0,0,x,x),m.fillStyle=t.pal[0],m.fillRect(0,0,x,x),m.drawImage(i,0,0,x,x);let e=m.getImageData(0,0,x,x).data;g.fillStyle=t.pal[0],g.fillRect(0,0,v,v);for(let n=0;n<x;n++)for(let i=0;i<x;i++){let a=(n*x+i)*4,c=e[a],l=e[a+1],u=e[a+2],d=e[a+3];if(r){let e=0;if(d<40)e=0;else{let t=.299*c+.587*l+.114*u;e=t<68?2:t<142?1:t<210?0:3}let r=o;if(s!==0){let e=(i+n)/(x*2)*320;r=s===1?y>=e:y<e}r&&(e===0||e===1)&&(e=+(e===0)),g.fillStyle=t.pal[e]}else g.fillStyle=d<20?t.pal[0]:`rgb(${c},${l},${u})`;g.fillRect(Math.floor(i*S),Math.floor(n*S),Math.ceil(S),Math.ceil(S))}}else if(f){let e=Math.max(1,Math.floor(32/Math.min(32,x))),n=Math.floor(32/e),r=v/n;g.fillStyle=t.pal[0],g.fillRect(0,0,v,v);for(let i=0;i<n;i++)for(let a=0;a<n;a++){let c=[0,0,0,0];for(let t=0;t<e;t++){let n=f[i*e+t];for(let t=0;t<e;t++)c[Number(n[a*e+t])||0]++}let l=0,u=-1;for(let e=0;e<4;e++)c[e]>u&&(u=c[e],l=e);let d=o;if(s!==0){let e=(a+i)/(n*2)*320;d=s===1?y>=e:y<e}d&&(l===0||l===1)&&(l=+(l===0)),g.fillStyle=t.pal[l],g.fillRect(Math.floor(a*r),Math.floor(i*r),Math.ceil(r),Math.ceil(r))}}b&&(l=!1,u.remove(_))}function v(){l||(l=!0,u.add(_))}function y(){h()&&_(performance.now())}t.imgSrc&&(i=new Image,i.referrerPolicy=`no-referrer`,i.onload=()=>{a=!0,y()},i.onerror=()=>{a=!1,y()},i.src=t.imgSrc);let b=0,x=new ResizeObserver(()=>{window.clearTimeout(b),b=window.setTimeout(()=>{let e=d;h(),d!==e&&_(performance.now())},120)});if(x.observe(e),t.enableHoverSwap!==!1&&window.matchMedia&&window.matchMedia(`(hover: hover)`).matches){let n=e.closest(`a`)||e,r=e=>{t.getMotionOn()?(s=e?1:-1,c=performance.now(),v()):(o=e,s=0,_(performance.now()))};n.addEventListener(`mouseenter`,()=>r(!0)),n.addEventListener(`mouseleave`,()=>r(!1)),n.addEventListener(`focusin`,()=>r(!0)),n.addEventListener(`focusout`,()=>r(!1))}return t.registerCleanup(()=>{x.disconnect(),window.clearTimeout(b),u.remove(_)}),window.requestAnimationFrame(y),{setResolution(e){n=e,_(performance.now())},setQuantized(e){r=e,_(performance.now())}}}function v(t,n,i,a){let o={erp:`${e.skills.filter(e=>e.domain===`erp`).length} technologies`,lang:`${e.skills.filter(e=>e.domain===`lang`).length} technologies`,ai:`${e.skills.filter(e=>e.domain===`ai`).length} tools & protocols`,apps:`${e.projects.length} software projects`};t.innerHTML=e.tracks.map(e=>{let t=`${e.label}: ${o[e.id]}. Open details.`;return`
        <div class="track-fig">
          <button type="button" class="track-panel-btn" data-track="${r(e.id)}" style="--track-band:${e.band}" aria-label="${r(t)}">
            <svg class="track-panel-svg" viewBox="0 0 80 72" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true"></svg>
            <div class="track-card-body">
              <div>
                <p class="track-card-title">${r(e.label)}</p>
                <p class="t-small track-card-desc">${r(e.desc)}</p>
              </div>
              <div class="track-card-foot">
                <span class="t-micro">${r(o[e.id])}</span>
                <svg class="track-card-arrow" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M2 12L12 2M12 2H4M12 2V10" stroke="currentColor" stroke-width="1.6" stroke-linecap="square"/>
                </svg>
              </div>
            </div>
          </button>
        </div>
      `}).join(``);let s=[];e.tracks.forEach(e=>{let r=t.querySelector(`.track-panel-btn[data-track="${e.id}"]`);if(!r)return;let o=r.querySelector(`.track-panel-svg`),c=m(e.weaveType),l=!1,u=0;function d(t){let n=`<rect x="0" y="0" width="80" height="72" fill="${e.colA}"/>`;for(let r=0;r<18;r++)for(let i=0;i<20;i++)c(i,r,t)===1&&(n+=`<rect x="${i*4}" y="${r*4}" width="4" height="4" fill="${e.colB}"/>`);o.innerHTML=n}d(0);function f(){if(!n()||l)return;l=!0;let e=0;u=window.setInterval(()=>{e++,d(e%6),e>=6&&(window.clearInterval(u),d(0),l=!1)},90)}r.addEventListener(`mouseenter`,f),r.addEventListener(`focus`,f),r.addEventListener(`click`,()=>i(e.targetRoute));let p=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(p.disconnect(),f())},{threshold:.4});p.observe(r),a(()=>{p.disconnect(),window.clearInterval(u)}),s.push(f)});let c=window.setInterval(()=>{if(!n()||document.hidden)return;let e=s[Math.floor(Math.random()*s.length)];e&&e()},6e3);a(()=>window.clearInterval(c))}function y(e,t,n){let i={tl:[{text:`GZVS · GEORGIOS ZACHARIDIS`,indent:0},{text:`Solutions Engineer`,indent:1},{text:`Enterprise ERP, Cloud & AI`,indent:0},{text:`Based in Greece`,indent:2}],mr:[{text:`DAILY ENTERPRISE STACK`,indent:1},{text:`Dynamics 365 F&O · X++ · OData`,indent:0},{text:`Azure · Synapse · C# · .NET · SQL`,indent:2},{text:`PowerPlatform · Logic Apps`,indent:1}],bl:[{text:`MOTTO · VIRTUTEM SEQUERE`,indent:1},{text:`MSc MIS · University of Macedonia`,indent:0},{text:`BS IT · TEI Kavalas`,indent:2},{text:`Azure · D365 · Power Platform`,indent:1}]},a={tl:[{text:`AI AGENTS & TOOLING`,indent:0},{text:`MCP (Model Context Protocol)`,indent:1},{text:`Copilot & Copilot Agents`,indent:0},{text:`Claude Code · Codex · Antigravity`,indent:2},{text:`Visual Studio · VS Code · Git`,indent:1}],mr:[{text:`SHIPPED & ACTIVE SOFTWARE`,indent:1},{text:`NeuroTalos · GitLoom (macOS)`,indent:0},{text:`Spartan Shield · Crimson Pulse`,indent:2},{text:`Edge Music Player (Windows C#)`,indent:1}],bl:[{text:`BEYOND ENTERPRISE`,indent:1},{text:`macOS, Windows, iOS & Security`,indent:0},{text:`Songwriting & AI Composition`,indent:2},{text:`Georgie ZaXX on Spotify`,indent:1}]},o=e=>`
    <div class="poster-chips-layer" aria-hidden="true">
      <div class="chip-group chip-group-tl">
        ${e.tl.map(e=>`<span class="poster-chip-line t-small chip-indent-${e.indent}">${r(e.text)}</span>`).join(``)}
      </div>
      <div class="chip-group chip-group-mr">
        ${e.mr.map(e=>`<span class="poster-chip-line t-small chip-rindent-${e.indent}">${r(e.text)}</span>`).join(``)}
      </div>
      <div class="chip-group chip-group-bl">
        ${e.bl.map(e=>`<span class="poster-chip-line t-small chip-indent-${e.indent}">${r(e.text)}</span>`).join(``)}
      </div>
    </div>
  `;e.innerHTML=`
    <div class="poster-stack poster-stack-left" id="poster-left">
      <button type="button" class="poster-mod" id="mod-m1" aria-label="Cycle palette: Plus weave"></button>
      <button type="button" class="poster-mod" id="mod-m3" aria-label="Cycle palette: Basket weave"></button>
      <button type="button" class="poster-mod" id="mod-m4" aria-label="Cycle palette: Tartan weave"></button>
      ${o(i)}
    </div>
    <div class="poster-stack poster-stack-right" id="poster-right">
      <button type="button" class="poster-mod" id="mod-m6" aria-label="Cycle palette: Tartan weave top"></button>
      <button type="button" class="poster-mod" id="mod-m2" aria-label="Cycle palette: Cross weave"></button>
      <button type="button" class="poster-mod" id="mod-m5" aria-label="Cycle palette: Basket weave side"></button>
      ${o(a)}
    </div>
  `;let s=()=>{let t=document.getElementById(`poster-left`);if(t){let n=t.getBoundingClientRect().width;e.style.setProperty(`--poster-u`,`${Math.round(n/8)}px`)}};s(),window.addEventListener(`resize`,s,{passive:!0}),n(()=>window.removeEventListener(`resize`,s));let c=[[`#DDEAF0`,`#FF5A36`],[`#2370E8`,`#18B47E`],[`#F5B700`,`#FF5A36`],[`#DDEAF0`,`#2370E8`],[`#18B47E`,`#F5B700`],[`#A98BF7`,`#FF5A36`]];[{id:`mod-m1`,cols:20,rows:25,paletteIdx:0,weave:m(`plus`),solidMask:(e,t)=>t<7?0:-1},{id:`mod-m2`,cols:20,rows:25,paletteIdx:1,weave:m(`cross`),solidMask:(e,t)=>e>=13?1:-1},{id:`mod-m3`,cols:20,rows:20,paletteIdx:2,weave:m(`basket`),solidMask:(e,t)=>t>=13?0:-1},{id:`mod-m4`,cols:20,rows:20,paletteIdx:3,weave:m(`tartan`),solidMask:(e,t)=>t>=16?1:-1},{id:`mod-m5`,cols:20,rows:20,paletteIdx:4,weave:m(`basket`),solidMask:(e,t)=>e<4?0:-1},{id:`mod-m6`,cols:20,rows:20,paletteIdx:5,weave:m(`tartan`),solidMask:(e,t)=>t<4?0:-1}].forEach(e=>{let r=document.getElementById(e.id);if(!r)return;let i=e.cols*4,a=e.rows*4,o=e.paletteIdx,s=0,l=0,u=()=>{let[t,n]=c[o],l=`<rect x="0" y="0" width="${i}" height="${a}" fill="${t}"/>`;for(let t=0;t<e.rows;t++)for(let r=0;r<e.cols;r++){let i=e.solidMask(r,t);(i===-1?e.weave(r,t,s):i)===1&&(l+=`<rect x="${r*4}" y="${t*4}" width="4" height="4" fill="${n}"/>`)}r.innerHTML=`<svg viewBox="0 0 ${i} ${a}" shape-rendering="crispEdges" aria-hidden="true">${l}</svg>`};u(),r.addEventListener(`click`,()=>{if(o=(o+1)%c.length,!t()){s=(s+1)%6,u();return}window.clearInterval(l);let e=0;u(),l=window.setInterval(()=>{s=(s+1)%6,u(),e++,e>=4&&window.clearInterval(l)},70)}),r.addEventListener(`mouseenter`,()=>{if(!t())return;window.clearInterval(l);let e=0;l=window.setInterval(()=>{s=(s+1)%6,u(),e++,e>=3&&window.clearInterval(l)},85)}),n(()=>window.clearInterval(l))})}function b(t,n){let r=[];e.skills.forEach(t=>{let n=t.domain===`erp`?e.tokens.blue:t.domain===`lang`?e.tokens.green:e.tokens.gold;r.push({idx:r.length,color:n,label:`${t.name} · ${t.domainLabel}${t.core?` (Core)`:``}`,route:`#/stack?domain=${t.domain}`})}),e.projects.forEach(t=>{r.push({idx:r.length,color:e.tokens.lavender,label:`Project: ${t.name} · ${t.platform}`,route:`#/projects/${t.id}`})}),e.credentials.forEach(t=>{r.push({idx:r.length,color:e.tokens.ink,label:`${t.title} · ${t.org} (${t.date})`,route:`#/studies`})});let i=r.length,a=window.innerWidth<768?4:2,o=Math.ceil(i/a),s=window.innerWidth>=1024?3:2,c=16+s,l=o*c-s,d=a*c-s,f=``;for(let t=0;t<i;t++){let n=t%o,r=Math.floor(t/o),i=n*c,a=r*c;f+=`<rect data-ci="${t}" x="${i+.5}" y="${a+.5}" width="15" height="15" fill="${e.tokens.sodium}" stroke="${e.tokens.ink}" stroke-width="1"/>`}t.innerHTML=`
    <figure class="capacity-fig">
      <div class="capacity-svg-wrap" tabindex="0" role="img" aria-label="Engineering matrix: ${i} cells covering ${e.skills.length} technologies, ${e.projects.length} projects, and ${e.credentials.length} credentials. Use arrow keys or hover to inspect, press Enter to open.">
        <svg class="capacity-svg" viewBox="0 0 ${l} ${d}" shape-rendering="crispEdges" aria-hidden="true">${f}<rect id="cap-focus-ring" x="0" y="0" width="16" height="16" fill="none" stroke="${e.tokens.paper}" stroke-width="2" visibility="hidden"/></svg>
      </div>
      <figcaption class="t-micro" style="margin-top:8px;">(Fig. 1 — ${i} cells: one per technology, software project, degree and certification. Hover or press any cell.)</figcaption>
      <ul class="capacity-legend t-micro">
        <li class="legend-item"><span class="legend-swatch" style="background:${e.tokens.blue}"></span>ERP &amp; Cloud, 10</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${e.tokens.green}"></span>Languages &amp; Data, 13</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${e.tokens.gold}"></span>AI &amp; Tooling, 8</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${e.tokens.lavender}"></span>Projects, ${e.projects.length}</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${e.tokens.ink}"></span>Studies &amp; Certs, 8</li>
      </ul>
    </figure>
  `;let p=t.querySelector(`.capacity-svg`),m=t.querySelector(`.capacity-svg-wrap`),h=p.querySelector(`#cap-focus-ring`),g=Array.from(p.querySelectorAll(`rect[data-ci]`)),_=0;function v(t){let n=r[t],i=g[t];i&&n&&(i.setAttribute(`fill`,n.color),i.setAttribute(`stroke`,e.tokens.ink),i.setAttribute(`stroke-width`,`1`))}function y(){_=i;for(let e=0;e<i;e++)v(e)}let b=!1;function x(){let e=Math.min(i,_+2);for(let t=_;t<e;t++)_=t+1,v(t);_>=i&&(b=!1,u.remove(x))}if(!n.getMotionOn())y();else{let e=new IntersectionObserver(t=>{for(let r of t)r.isIntersecting&&(e.disconnect(),n.getMotionOn()?b||(b=!0,u.add(x)):y())},{threshold:.3});e.observe(p),n.registerCleanup(()=>{e.disconnect(),u.remove(x)})}p.addEventListener(`pointermove`,e=>{let t=e.target?.closest(`rect[data-ci]`);if(!t){n.hideTip();return}let i=Number(t.dataset.ci);n.showTip(t.getBoundingClientRect(),r[i].label,!1)}),p.addEventListener(`pointerleave`,n.hideTip),p.addEventListener(`click`,e=>{let t=e.target?.closest(`rect[data-ci]`);if(!t)return;let i=Number(t.dataset.ci);n.hideTip(),n.onNavigate(r[i].route)});let S=0,C=()=>{let e=S%o,t=Math.floor(S/o);h.setAttribute(`x`,String(e*c)),h.setAttribute(`y`,String(t*c)),h.setAttribute(`visibility`,`visible`),n.showTip(g[S].getBoundingClientRect(),r[S].label,!0)};m.addEventListener(`focus`,C),m.addEventListener(`blur`,()=>{h.setAttribute(`visibility`,`hidden`),n.hideTip()}),m.addEventListener(`keydown`,e=>{if(e.key===`ArrowRight`)S=Math.min(i-1,S+1);else if(e.key===`ArrowLeft`)S=Math.max(0,S-1);else if(e.key===`ArrowDown`)S=Math.min(i-1,S+o);else if(e.key===`ArrowUp`)S=Math.max(0,S-o);else if(e.key===`Enter`||e.key===` `){e.preventDefault(),n.hideTip(),n.onNavigate(r[S].route);return}else return;e.preventDefault(),C()})}var x=[`gitloom`,`cloudless`,`spartan-shield`];function S(t){return t.flatMap(t=>e.projects.filter(e=>e.id===t)).map(C).join(``)}function C(e){let t=`showcase-${r(e.id)}-title`,n=e.screenshot,i=n?`<img loading="lazy" decoding="async" src="${r(n.src)}" width="${n.width}" height="${n.height}" alt="${r(n.alt)}">`:`<div class="midnight-project-emblem" aria-hidden="true">
        ${e.iconSrc?`<img loading="lazy" src="${r(e.iconSrc)}" alt="" width="68" height="68">`:`<span>${r(e.monogram??e.name.slice(0,2))}</span>`}
      </div>`;return`
    <article class="midnight-project${x.includes(e.id)?` showcase-card-featured`:``}" aria-labelledby="${t}">
      <div class="midnight-project-preview">${i}</div>
      <p class="midnight-project-tag">${r(e.platform)} · ${r(e.status)}</p>
      <h3 id="${t}">${r(e.name)}</h3>
      <p class="midnight-project-summary">${r(e.summary)}</p>
      <a class="midnight-project-link" href="/projects/${r(e.id)}/">View ${r(e.name)} <span aria-hidden="true">→</span></a>
    </article>
  `}function w(){return[[`ergon`,`Sales orders and stock checks`],[`agentdna`,`Visual builder for rule-based agents`],[`gitloom`,`Git review workspace for macOS`]].map(([t,n])=>{let i=e.projects.find(e=>e.id===t);return i?.screenshot?`<a href="/projects/${t}/">
      <div class="desktop-shot"><img src="${r(i.screenshot.src)}" alt=""></div>
      <strong>${r(i.name)} <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M3 19 18 4M4 4h14v14"/></svg></strong>
      ${r(n)}
    </a>`:``}).join(``)}function T(){let{email:t,fullName:n,role:i}=e.meta;return`
    <section class="midnight-showcase" data-surface="ink" aria-label="Profile and featured projects">
      <div class="midnight-layout">
        <div class="desktop">
          <section class="bio-window" aria-labelledby="midnight-profile-name">
            <div class="titlebar">About Me</div>
            <div class="bio-body">
              <div class="bio-media">
                <figure class="bio-photo">
                  <canvas class="portrait-canvas" id="home-portrait-canvas" role="img" aria-label="Portrait of Georgios Zacharidis with the GZVS logo and motto VS stands for Virtutem Sequere"></canvas>
                </figure>
                <details class="midnight-effects">
                  <summary>Portrait effects</summary>
                  <div class="scrubber-wrap">
                    <div class="scrubber-head">
                      <label class="t-micro" for="home-res-scrubber">Pixel resolution</label>
                      <output class="t-micro tnum" id="home-res-output" for="home-res-scrubber">Original</output>
                    </div>
                    <input class="scrubber-input" type="range" id="home-res-scrubber" min="0" max="3" step="1" value="3">
                    <button type="button" class="chip-toggle t-micro" id="home-quant-btn" aria-pressed="false">4-colour raster</button>
                  </div>
    </details>
              </div>
              <div>
                <h1 id="midnight-profile-name">Hello, I'm ${r(n)}.</h1>
                <p class="bio-role">${r(i)}</p>
                <p>I connect Dynamics 365 Finance &amp; Operations with Azure data pipelines and build tools that make agent decisions easier to inspect.</p>
              </div>
            </div>
          </section>
          <nav class="shortcuts" aria-label="Desktop shortcuts">
            <a href="#/stack"><svg viewBox="0 0 100 80"><path d="M5 8H40L49 17H94V73H5Z" fill="#ffb951" stroke="#111020" stroke-width="3"/><path d="M6 27H94V73H6Z" fill="#ffe47a" stroke="#111020" stroke-width="3"/><path d="M40 40v9m18-9v9M37 54q12 13 24 0" fill="none" stroke="#111020" stroke-width="4"/></svg><span>My Stack</span></a>
            <a href="mailto:${r(t)}"><svg viewBox="0 0 100 70"><g fill="#fff9eb" stroke="#141121" stroke-width="3"><path d="M5 5H95V65H5Z"/><path d="M5 65L50 30L95 65Z" fill="#ffa8ba"/><path d="M5 5L50 43L95 5Z"/></g></svg><span>Contact Me</span></a>
          </nav>
          <section class="work-window" aria-labelledby="selected-title">
            <h2 class="titlebar" id="selected-title">Selected Projects</h2>
            <div class="desktop-projects">${w()}</div>
          </section>
          <a class="explore" href="#projects-home">Explore my projects ↓</a>
        </div>

        <section class="project-showcase" id="experience" aria-labelledby="experience-title">
          <header class="glass-heading">
            <div>
              <h2 id="experience-title">Enterprise experience</h2>
              <p>I extend Dynamics 365 F&amp;O with X++, connect systems through OData and REST APIs, and build data pipelines in Azure Synapse.</p>
              <p>Two personal projects explore problems I encounter in ERP work. How much stock is missing? When should a quote go to a manager?</p>
            </div>
          </header>
          <div class="showcase-grid experience-grid">${S([`ergon`,`agentdna`])}</div>
        </section>

        <section class="project-showcase" id="projects-home" aria-labelledby="projects-home-title">
          <header class="glass-heading">
            <div>
              <h2 id="projects-home-title">Featured projects</h2>
              <p>Desktop apps, browser extensions, and local AI tools.</p>
            </div>
            <a class="glass-link" href="#/projects">All ${e.projects.length} projects <span aria-hidden="true">→</span></a>
          </header>
          <div class="showcase-grid">
            ${S(x)}
          </div>
        </section>
      </div>
    </section>
  `}var E=`gzvs.ghHeatmap.v2`,D=/^[\w.-]+\/[\w.-]+$/,O=/^[a-f0-9]{40,64}$/i,k=9e5,A=9,j=[`#1c344b`,`#235777`,`#297eaa`,`#50b4d7`,`#bde9fa`],M=`#426482`,N=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function P(e){return`${e.getUTCFullYear()}-${String(e.getUTCMonth()+1).padStart(2,`0`)}-${String(e.getUTCDate()).padStart(2,`0`)}`}function F(e){let[t,n,r]=e.split(`-`).map(Number);return!t||!n||!r?e:`${String(r).padStart(2,`0`)} ${N[n-1]||``} ${t}`}function I(e){let t=new Date(e);return`${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`}function L(e){try{let t=window.sessionStorage.getItem(E);if(!t)return null;let n=JSON.parse(t);return!n||n.username.toLowerCase()!==e.toLowerCase()||!Array.isArray(n.commits)||typeof n.fetchedAt!=`number`||Date.now()-n.fetchedAt>k?null:n}catch{return null}}function R(e){try{window.sessionStorage.setItem(E,JSON.stringify(e))}catch{}}async function z(e,t,n){if(!n){let t=L(e);if(t)return t}let r={Accept:`application/vnd.github+json`},i=new Date(new Date().getTime()-163296e5),a=i.toISOString(),o=`https://api.github.com/users/${encodeURIComponent(e)}/repos?sort=pushed&per_page=12&type=owner`,s=await fetch(o,{headers:r,signal:t});if(s.status===403||s.status===429){let e=s.headers.get(`x-ratelimit-reset`),t=e?new Date(Number(e)*1e3):null,n=t?` Resets around ${I(t.getTime())}.`:``;throw Error(`GitHub API rate limit reached for this network.${n}`)}if(!s.ok)throw Error(`GitHub REST API returned HTTP ${s.status}.`);let c=await s.json(),l=e.toLowerCase()+`/`,u=e=>D.test(e)&&e.toLowerCase().startsWith(l),d=(Array.isArray(c)?c:[]).filter(e=>e&&u(e.full_name)&&e.size>0&&e.pushed_at&&new Date(e.pushed_at).getTime()>=i.getTime()).slice(0,A),f=new Map,p=!1,m=d.map(async n=>{let i=new URLSearchParams({since:a,author:e,per_page:`100`}),o=`https://api.github.com/repos/${n.full_name}/commits?${i}`,s=await fetch(o,{headers:r,signal:t});if(s.status===403||s.status===429){p=!0;return}if(!s.ok)return;let c=await s.json();if(Array.isArray(c))for(let e of c){let t=e.sha,r=e.commit?.author?.date||e.commit?.committer?.date;if(!t||!O.test(t)||!r)continue;let i=new Date(r);if(Number.isNaN(i.getTime()))continue;let a=(e.commit?.message||`Commit`).split(`
`)[0].trim();f.set(t,{sha:t,repo:n.name,repoFull:n.full_name,dateKey:P(i),isoDate:r,message:a||`Commit`,url:`https://github.com/${n.full_name}/commit/${t}`})}}),h=(async()=>{try{let n=`https://api.github.com/users/${encodeURIComponent(e)}/events/public?per_page=100`,a=await fetch(n,{headers:r,signal:t});if(a.status===403||a.status===429){p=!0;return}if(!a.ok)return;let o=await a.json();if(!Array.isArray(o))return;for(let e of o){if(e.type!==`PushEvent`||!e.created_at)continue;let t=new Date(e.created_at);if(Number.isNaN(t.getTime())||t.getTime()<i.getTime())continue;let n=e.repo?.name;if(!n||!u(n))continue;let r=n.split(`/`)[1];if(Array.isArray(e.payload?.commits)&&e.payload.commits.length>0)for(let i of e.payload.commits){let a=i.sha;a&&O.test(a)&&!f.has(a)&&f.set(a,{sha:a,repo:r,repoFull:n,dateKey:P(t),isoDate:e.created_at,message:(i.message||`Push commit`).split(`
`)[0].trim(),url:`https://github.com/${n}/commit/${a}`})}else if(e.payload?.head){let i=e.payload.head;O.test(i)&&!f.has(i)&&f.set(i,{sha:i,repo:r,repoFull:n,dateKey:P(t),isoDate:e.created_at,message:`Push to ${r}`,url:`https://github.com/${n}/commit/${i}`})}}}catch{}})();await Promise.allSettled([...m,h]);let g=Array.from(f.values()).sort((e,t)=>new Date(t.isoDate).getTime()-new Date(e.isoDate).getTime()),_={username:e,fetchedAt:Date.now(),reposScanned:d.map(e=>e.name),commits:g,partialRateLimit:p};return(g.length>0||!p)&&R(_),_}function ee(e,t){let n=new Date,r=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())),i=P(r),a=r.getUTCDay(),o=new Date(r.getTime()+(6-a)*86400*1e3),s=new Date(o.getTime()-(e*7-1)*86400*1e3),c=P(s),l=new Map;for(let e of t){if(e.dateKey<c||e.dateKey>i)continue;let t=l.get(e.dateKey);t||(t={count:0,repos:new Map},l.set(e.dateKey,t)),t.count++,t.repos.set(e.repo,(t.repos.get(e.repo)||0)+1)}let u=[],d=[],f=-1,p=0,m=0,h=null,g=0,_=0,v=0;for(let t=0;t<e;t++){let e=[];for(let n=0;n<7;n++){let r=P(new Date(s.getTime()+(t*7+n)*86400*1e3)),a=r>i,o=a?void 0:l.get(r),c=o?o.count:0;a||(p+=c,c>0?(m++,v++,v>_&&(_=v),c>g&&(g=c,h={dateKey:r,count:c})):v=0),e.push({dateKey:r,weekIdx:t,dayIdx:n,inFuture:a,count:c,repos:o?o.repos:new Map})}let n=new Date(s.getTime()+t*7*86400*1e3).getUTCMonth();n!==f&&((d.length===0||t-d[d.length-1].weekIdx>=2)&&d.push({weekIdx:t,label:N[n]}),f=n),u.push(e)}return{weeks:u,monthLabels:d,totalCommits:p,activeDays:m,peakDay:h,longestStreak:_,maxCount:g,startKey:c,endKey:i}}function te(e,t){return e<=0?0:t<=4?Math.min(4,e):Math.max(1,Math.min(4,Math.ceil(e/t*4)))}function ne(e){let t=34+e*17-3+2,n=``;for(let t=0;t<e;t++)for(let e=0;e<7;e++){let r=34+t*17,i=20+e*17;n+=`<rect x="${r}" y="${i}" width="14" height="14" rx="2" fill="${j[0]}" stroke="${M}" stroke-width="1"/>`}return`
    <div class="gh-status-line t-micro">Fetching recent commits from GitHub…</div>
    <div class="gh-stats-row">
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Commits</span><span class="t-lead tnum t-paper">—</span></div>
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Active days</span><span class="t-lead tnum t-paper">—</span></div>
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Peak day</span><span class="t-lead tnum t-paper">—</span></div>
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Best streak</span><span class="t-lead tnum t-paper">—</span></div>
    </div>
    <div class="gh-scroll-wrap">
      <svg class="gh-heatmap-svg" viewBox="0 0 ${t} 138" aria-hidden="true">${n}</svg>
    </div>
  `}function B(t,n){let i=n.username||`gzvs`,a=26,o=null,s=null,c=null,l=null,u=!1,d=!1,f=[],p=null,m=()=>{for(;f.length>0;){let e=f.pop();e!==void 0&&window.clearTimeout(e)}p&&=(p.disconnect(),null)};n.registerCleanup(()=>{u=!0,m(),l&&l.abort(),n.hideTip()});function h(n){if(u)return;t.innerHTML=`
      <div class="gh-error-box">
        <p class="t-micro">GitHub activity is unavailable</p>
        <p class="t-body t-paper" style="margin-top:8px;">${r(n)}</p>
        <div class="gh-error-actions">
          <button type="button" class="btn-primary btn-sm t-micro" id="gh-retry-btn"><span>Retry API fetch</span></button>
          <a class="btn-text t-micro u-anim" href="${r(e.meta.github)}" target="_blank" rel="noopener noreferrer">(Open github.com/${r(i)} ↗)</a>
        </div>
      </div>
    `;let a=t.querySelector(`#gh-retry-btn`);a&&a.addEventListener(`click`,()=>_(!0))}function g(l){if(u||!c)return;m(),n.hideTip();let h=new Date,v=new Date(Date.UTC(h.getUTCFullYear(),h.getUTCMonth(),h.getUTCDate())),y=P(v),b=new Date(v.getTime()+(6-v.getUTCDay())*86400*1e3),x=P(new Date(b.getTime()-(a*7-1)*86400*1e3)),S=new Map;for(let e of c.commits)e.dateKey<x||e.dateKey>y||S.set(e.repo,(S.get(e.repo)||0)+1);let C=Array.from(S.entries()).sort((e,t)=>t[1]-e[1]).slice(0,6);o&&!S.has(o)&&(o=null);let w=o?c.commits.filter(e=>e.repo===o):c.commits,T=ee(a,w),E=a===26?14:22,D=a===26?3:4,O=E+D,k=36+a*O-D+2,A=22+7*O-D+2,N=[{idx:1,text:`Mon`},{idx:3,text:`Wed`},{idx:5,text:`Fri`}],L=T.monthLabels.map(t=>`<text x="${36+t.weekIdx*O}" y="13" fill="${e.tokens.sodium}" font-size="10" font-weight="500" font-family="Inter Tight, sans-serif">${r(t.label)}</text>`).join(``),R=N.map(t=>`<text x="0" y="${22+t.idx*O+E-3}" fill="${e.tokens.sodium}" font-size="10" font-weight="500" font-family="Inter Tight, sans-serif">${t.text}</text>`).join(``),z=``,ne=[];for(let t=0;t<T.weeks.length;t++)for(let i=0;i<7;i++){let a=T.weeks[t][i],o=36+t*O,c=22+i*O;if(a.inFuture)continue;let u=te(a.count,T.maxCount),d=j[u],f=s===a.dateKey,p=f?e.tokens.paper:u===0?M:e.tokens.ink,m=f?2:1,h=a.count>0?Array.from(a.repos.entries()).sort((e,t)=>t[1]-e[1]).slice(0,3).map(([e,t])=>a.repos.size>1?`${e} (${t})`:e).join(`, `):``,g=a.count===0?`No commits · ${F(a.dateKey)}`:`${a.count} ${a.count===1?`commit`:`commits`} · ${F(a.dateKey)} · ${h}`,_=ne.length;ne.push(a);let v=l&&n.getMotionOn()?`0`:`1`;z+=`<rect class="gh-cell" data-fidx="${_}" data-week="${t}" data-day="${i}" data-date="${a.dateKey}" data-count="${a.count}" data-level="${u}" data-tip="${r(g)}" x="${o}" y="${c}" width="${E}" height="${E}" rx="2" fill="${d}" stroke="${p}" stroke-width="${m}" style="opacity:${v};" tabindex="-1" role="gridcell" aria-label="${r(g)}"/>`}let B=w.filter(e=>!(e.dateKey<T.startKey||e.dateKey>T.endKey||s&&e.dateKey!==s)).slice(0,s?12:5),V=T.peakDay?`${T.peakDay.count} (${F(T.peakDay.dateKey).slice(0,6)})`:`0`,re=j.map((e,t)=>`<span class="gh-legend-swatch" style="background:${e};${t===0?`border-color:#426482`:``}" aria-hidden="true"></span>`).join(``);t.innerHTML=`
      <div class="gh-controls-bar">
        <div class="gh-controls-left">
          <div class="seg-group" role="group" aria-label="Activity timeframe">
            <button type="button" class="chip-toggle t-micro" data-weeks="12" aria-pressed="${a===12?`true`:`false`}">12 weeks</button>
            <button type="button" class="chip-toggle t-micro" data-weeks="26" aria-pressed="${a===26?`true`:`false`}">26 weeks</button>
          </div>
          <div class="gh-repo-chips" role="group" aria-label="Filter by repository">
            <button type="button" class="chip-toggle t-micro" data-repo="" aria-pressed="${o===null?`true`:`false`}">All repos</button>
            ${C.map(([e,t])=>`<button type="button" class="chip-toggle t-micro" data-repo="${r(e)}" aria-pressed="${o===e?`true`:`false`}">${r(e)} <span class="tnum">(${t})</span></button>`).join(``)}
          </div>
        </div>
        <div class="gh-controls-right t-micro">
          <button type="button" class="btn-text u-anim" id="gh-refresh-btn">Refresh data</button>
        </div>
      </div>

      <div class="gh-stats-row">
        <div class="gh-stat-box">
          <span class="t-micro gh-stat-label">Commits (${a}w)</span>
          <span class="t-lead tnum t-paper">${T.totalCommits}</span>
        </div>
        <div class="gh-stat-box">
          <span class="t-micro gh-stat-label">Active days</span>
          <span class="t-lead tnum t-paper">${T.activeDays}</span>
        </div>
        <div class="gh-stat-box">
          <span class="t-micro gh-stat-label">Peak day</span>
          <span class="t-lead tnum t-paper">${r(V)}</span>
        </div>
        <div class="gh-stat-box">
          <span class="t-micro gh-stat-label">Longest streak</span>
          <span class="t-lead tnum t-paper">${T.longestStreak} ${T.longestStreak===1?`day`:`days`}</span>
        </div>
      </div>

      <figure class="gh-heatmap-fig">
        <div class="gh-scroll-wrap">
          <svg
            class="gh-heatmap-svg"
            id="gh-heatmap-svg"
            viewBox="0 0 ${k} ${A}"

            role="grid"
            tabindex="0"
            aria-label="GitHub commit frequency heatmap for ${r(i)} across ${a} weeks: ${T.totalCommits} commits across ${T.activeDays} active days. Use arrow keys to inspect individual days."
          >
            ${L}
            ${R}
            ${z}
          </svg>
        </div>
        <figcaption class="gh-legend-row t-micro">
          <div class="gh-legend-scale" aria-label="Commit intensity legend from less to more">
            <span>Less</span>
            <span class="gh-legend-swatches">${re}</span>
            <span>More</span>
          </div>
          <div class="gh-legend-meta">
            ${s?`<span>Filtered to ${r(F(s))}</span> <button type="button" class="btn-text u-anim" id="gh-clear-day">(Show all days)</button>`:`<span>Live via GitHub REST API · ${c.reposScanned.length} public repos · Updated ${I(c.fetchedAt)}${c.partialRateLimit?` · Partial (rate limit)`:``}</span>`}
          </div>
        </figcaption>
      </figure>

      <div class="gh-commits-block">
        <div class="gh-commits-head">
          <p class="t-micro">(${s?`Commits on ${r(F(s))}`:`Latest public commits`}${o?` · ${r(o)}`:``})</p>
          <p class="t-micro tnum">${B.length} shown</p>
        </div>
        ${B.length>0?`<ul class="gh-commit-list">
                ${B.map(e=>`
                  <li class="gh-commit-row">
                    <a class="gh-commit-link" href="${r(e.url)}" target="_blank" rel="noopener noreferrer">
                      <span class="t-micro tnum gh-commit-date">${r(F(e.dateKey))}</span>
                      <span class="t-micro gh-commit-repo">${r(e.repo)}</span>
                      <span class="t-small t-paper gh-commit-msg">${r(e.message)}</span>
                      <span class="t-micro tnum gh-commit-sha">${r(e.sha.slice(0,7))} ↗</span>
                    </a>
                  </li>
                `).join(``)}
              </ul>`:`<p class="t-small gh-empty-note">No public commits recorded for this selection in the ${a}-week window.</p>`}
      </div>
    `,t.querySelectorAll(`[data-weeks]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.weeks)===12?12:26;t!==a&&(a=t,s=null,g(!1))})}),t.querySelectorAll(`[data-repo]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.repo||``;o=t===``?null:t,s=null,g(!1)})});let H=t.querySelector(`#gh-refresh-btn`);H&&H.addEventListener(`click`,()=>{s=null,_(!0)});let U=t.querySelector(`#gh-clear-day`);U&&U.addEventListener(`click`,()=>{s=null,g(!1)});let W=t.querySelector(`#gh-heatmap-svg`);if(!W)return;let G=Array.from(W.querySelectorAll(`.gh-cell`)),K=-1,q=t=>{let n=t.dataset.date||``,r=Number(t.dataset.level||`0`);s===n?(t.setAttribute(`stroke`,e.tokens.paper),t.setAttribute(`stroke-width`,`2`)):(t.setAttribute(`stroke`,r===0?M:e.tokens.ink),t.setAttribute(`stroke-width`,`1`))},J=(t,r)=>{K>=0&&G[K]&&q(G[K]),K=t;let i=G[t];if(!i){n.hideTip();return}i.setAttribute(`stroke`,e.tokens.paper),i.setAttribute(`stroke-width`,`2`);let a=i.dataset.tip||``;n.showTip(i.getBoundingClientRect(),a,r)};if(W.addEventListener(`pointermove`,e=>{let t=e.target.closest(`.gh-cell`);if(!t){K>=0&&G[K]&&q(G[K]),K=-1,n.hideTip();return}let r=Number(t.dataset.fidx);r!==K&&J(r,!1)}),W.addEventListener(`pointerleave`,()=>{K>=0&&G[K]&&q(G[K]),K=-1,n.hideTip()}),W.addEventListener(`click`,e=>{let t=e.target.closest(`.gh-cell`);if(!t)return;let n=t.dataset.date||``;n&&(s=s===n?null:n,g(!1))}),W.addEventListener(`focus`,()=>{K<0&&G.length>0&&J(G.length-1,!0)}),W.addEventListener(`blur`,()=>{K>=0&&G[K]&&q(G[K]),K=-1,n.hideTip()}),W.addEventListener(`keydown`,e=>{if(G.length===0)return;K<0&&(K=G.length-1);let t=K;if(e.key===`ArrowRight`)t=Math.min(G.length-1,K+7);else if(e.key===`ArrowLeft`)t=Math.max(0,K-7);else if(e.key===`ArrowDown`)t=Math.min(G.length-1,K+1);else if(e.key===`ArrowUp`)t=Math.max(0,K-1);else if(e.key===`Home`)t=0;else if(e.key===`End`)t=G.length-1;else if(e.key===`Enter`||e.key===` `){e.preventDefault();let t=G[K]?.dataset.date||``;t&&(s=s===t?null:t,g(!1));return}else if(e.key===`Escape`){n.hideTip(),s&&(s=null,g(!1));return}else return;e.preventDefault(),J(t,!0)}),l&&n.getMotionOn()&&!d){d=!0;let e=()=>{for(let e=0;e<a;e++){let t=window.setTimeout(()=>{u||G.forEach(t=>{Number(t.dataset.week)===e&&(t.style.opacity=`1`)})},e*22);f.push(t)}};p=new IntersectionObserver(t=>{for(let n of t)if(n.isIntersecting){p?.disconnect(),p=null,e();break}},{threshold:.15}),p.observe(W)}}async function _(e){l&&l.abort(),l=new AbortController;let n=l.signal;t.innerHTML=ne(a);try{let t=await z(i,n,e);if(u||n.aborted)return;c=t,g(!d)}catch(e){if(u||n.aborted)return;h(e instanceof Error?e.message:`Could not reach api.github.com.`)}}_(!1)}function V(e,t){if(!t.trim())return r(e);let n=i(t.trim()),a=i(e).indexOf(n);if(a===-1)return r(e);let o=a+n.length;return`${r(e.slice(0,a))}<mark>${r(e.slice(a,o))}</mark>${r(e.slice(o))}`}function re(t,n){document.title=`Projects`+e.copy.siteTitleSuffix;let{state:i}=n;t.innerHTML=`
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full glass-route-heading">
          <h1 class="t-h1" tabindex="-1">Projects</h1>
          <p class="t-body" style="margin-top:16px;">Hover any emblem to swap its raster palette, or open a project to inspect the full architecture, highlights and store links.</p>
          <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
            <div class="seg-group" role="group" aria-label="Filter projects by platform" id="proj-plat-group">
              ${[`all`,`macos`,`chrome`,`windows`,`web`].map(e=>`<button type="button" class="chip-toggle t-small" data-plat="${e}" aria-pressed="${i.projectsFilter.platform===e?`true`:`false`}">(${{all:`All`,macos:`macOS`,chrome:`Chrome`,windows:`Windows`,web:`Web & API`}[e]})</button>`).join(``)}
            </div>
          </div>
        </div>
        <div class="col-full" id="proj-grid-wrap"></div>
      </div>
    </section>
  `;let a=document.getElementById(`proj-grid-wrap`),o=Array.from(document.querySelectorAll(`#proj-plat-group .chip-toggle`));function s(){let t=e.projects.filter(e=>i.projectsFilter.platform===`all`||e.platformGroup===i.projectsFilter.platform);a.innerHTML=`<div class="projects-index-grid">
      ${t.map(e=>`<figure class="project-card" data-pid="${r(e.id)}">
            <a class="project-card-link" href="/projects/${r(e.id)}/">
              <canvas class="portrait-canvas" data-pid="${r(e.id)}" role="img" aria-label="Raster emblem for ${r(e.name)}"></canvas>
            </a>
            <figcaption class="project-card-figcap">
              <p class="t-micro">${r(e.platform)} · ${r(e.status)}</p>
              <h2 class="t-lead project-card-name"><a class="u-anim" href="/projects/${r(e.id)}/">${r(e.name)}</a></h2>
              <p class="t-small project-card-desc">${r(e.description)}</p>
              <div class="project-card-actions">
                <a class="btn-text t-micro u-anim" href="/projects/${r(e.id)}/">(Inspect)</a>
                ${e.links.map(e=>`<a class="btn-text t-micro u-anim" href="${r(e.href)}" target="_blank" rel="noopener noreferrer">(${r(e.label)} ↗)</a>`).join(``)}
              </div>
            </figcaption>
          </figure>`).join(``)}
    </div>`,t.forEach(e=>{let t=a.querySelector(`canvas[data-pid="${e.id}"]`);t&&_(t,{id:e.id,imgSrc:e.iconSrc,project:e,pal:e.pal,initialResolution:32,initialQuantized:!e.iconSrc,getMotionOn:()=>i.motionOn,registerCleanup:e=>i.routeCleanup.push(e)})})}o.forEach(e=>{e.addEventListener(`click`,()=>{i.projectsFilter.platform=e.dataset.plat,o.forEach(t=>t.setAttribute(`aria-pressed`,t===e?`true`:`false`)),s()})}),s()}function H(t,n,i){let{state:a}=i,o=e.projects.findIndex(e=>e.id===n);if(o===-1){K(t);return}let s=e.projects[o],c=e.projects[(o-1+e.projects.length)%e.projects.length],l=e.projects[(o+1)%e.projects.length],u=s.iconSrc?[8,16,32,64,0]:[8,16,32],d=s.iconSrc?[`8 × 8`,`16 × 16`,`32 × 32`,`64 × 64`,`Original`]:[`8 × 8`,`16 × 16`,`32 × 32`],f=s.iconSrc?4:2,p=!s.iconSrc;document.title=s.name+e.copy.siteTitleSuffix,t.innerHTML=`
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-1-5">
          <figure>
            <canvas class="portrait-canvas" id="detail-proj-canvas" role="img" aria-label="Visual emblem of ${r(s.name)}"></canvas>
            <div class="scrubber-wrap">
              <div class="scrubber-head">
                <label class="t-micro" for="proj-res-scrubber">Resolution</label>
                <output class="t-micro tnum" id="proj-res-output" for="proj-res-scrubber">${d[f]}</output>
              </div>
              <input class="scrubber-input" type="range" id="proj-res-scrubber" min="0" max="${u.length-1}" step="1" value="${f}">
              ${s.iconSrc?`<div class="scrubber-controls-row">
                      <span class="t-micro">Palette mode</span>
                      <button type="button" class="chip-toggle t-micro" id="proj-quant-btn" aria-pressed="false">(4-colour raster)</button>
                    </div>`:``}
            </div>
            <figcaption class="t-micro" style="margin-top:8px;">(Scrub resolution to inspect how the icon reduces onto the pixel grid.)</figcaption>
          </figure>
        </div>

        <div class="col-7-12">
          <p class="t-micro"><a class="u-anim" href="#/projects">← All projects</a></p>
          <h1 class="t-h1" tabindex="-1" style="margin-top:8px;">${r(s.name)}</h1>
          <p class="t-lead" style="margin-top:16px;">${r(s.platform)} · ${r(s.status)}</p>
          <p class="t-body" style="margin-top:24px;">${r(s.description)}</p>
          ${s.decision?`<h2 class="t-micro" style="margin-top:24px;">Design decision</h2>
            <p class="t-body">${r(s.decision)}</p>`:``}
          ${[s.screenshot,s.secondScreenshot].map(e=>e?`<figure class="project-detail-screenshot">
            <a href="${r(e.src)}" aria-label="Full-size screenshot of ${r(e.alt)}">
              <img loading="lazy" src="${r(e.src)}" width="${e.width}" height="${e.height}" alt="${r(e.alt)}">
            </a>
            <figcaption class="t-micro">${r(e.caption)} · Open full size</figcaption>
          </figure>`:``).join(``)}

          <h2 class="t-micro" style="margin-top:40px;">(Key capabilities)</h2>
          <ul class="access-list t-body">
            ${s.highlights.map(e=>`<li>${r(e)}</li>`).join(``)}
          </ul>

          <div class="passes-cta-row" style="margin-top:36px;">
            ${s.links.length>0?s.links.map((e,t)=>t===0?`<a class="btn-primary t-small" href="${r(e.href)}" target="_blank" rel="noopener noreferrer"><span>${r(e.label)} ↗</span></a>`:`<a class="btn-text t-small u-anim" href="${r(e.href)}" target="_blank" rel="noopener noreferrer">(${r(e.label)} ↗)</a>`).join(``):`<a class="btn-text t-small u-anim" href="mailto:${r(e.meta.email)}?subject=${encodeURIComponent(s.name)}">Ask about ${r(s.name)} ↗</a>`}
          </div>

          <div class="speaker-prev-next">
            <a class="btn-text t-small u-anim" href="/projects/${r(c.id)}/">(Previous: ${r(c.name)})</a>
            <a class="btn-text t-small u-anim" href="/projects/${r(l.id)}/">(Next: ${r(l.name)})</a>
          </div>
        </div>
      </div>
    </section>
  `;let m=_(document.getElementById(`detail-proj-canvas`),{id:s.id,imgSrc:s.iconSrc,project:s,pal:s.pal,initialResolution:u[f],initialQuantized:p,getMotionOn:()=>a.motionOn,registerCleanup:e=>a.routeCleanup.push(e)}),h=document.getElementById(`proj-res-scrubber`),g=document.getElementById(`proj-res-output`);h.addEventListener(`input`,()=>{let e=Number(h.value);g.textContent=d[e]||`32 × 32`,m.setResolution(u[e])});let v=document.getElementById(`proj-quant-btn`);v&&v.addEventListener(`click`,()=>{p=!p,v.setAttribute(`aria-pressed`,p?`true`:`false`),m.setQuantized(p)})}function U(t,n,a){document.title=`Tech Knowledge`+e.copy.siteTitleSuffix;let{state:o}=a;n&&[`erp`,`lang`,`ai`].includes(n)&&(o.stackFilter.domains=[n]),t.innerHTML=`
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full glass-route-heading">
          <h1 class="t-h1" tabindex="-1">Technology stack</h1>
          <p class="t-body" style="margin-top:16px;">Search by language, cloud service or AI agent tool. Press any row to inspect how it is applied in enterprise and personal work.</p>
        </div>
      </div>

      <div class="route-controls">
        <div class="grid">
          <div class="col-full route-controls-inner">
            <div class="field-group">
              <label class="visually-hidden" for="stack-search">Search technologies</label>
              <input class="text-input" type="search" id="stack-search" placeholder="Search technologies" value="${r(o.stackFilter.query)}">
            </div>
            <div class="track-toggles-wrap" id="stack-domain-toggles">
              ${e.tracks.filter(e=>e.id!==`apps`).map(t=>{let n=o.stackFilter.domains.includes(t.id);return`<button type="button" class="chip-toggle t-small" data-track="${r(t.id)}" aria-pressed="${n?`true`:`false`}">
                    <svg width="10" height="10" viewBox="0 0 10 10" shape-rendering="crispEdges" aria-hidden="true"><rect x="0" y="0" width="10" height="10" fill="${e.tokens.ink}"/><rect x="1" y="1" width="8" height="8" fill="${t.chipBg}"/></svg>
                    (${r(t.label)})
                  </button>`}).join(``)}
            </div>
            <button type="button" class="chip-toggle t-small" id="stack-core-btn" aria-pressed="${o.stackFilter.coreOnly?`true`:`false`}">(Daily core only)</button>
            <button type="button" class="btn-text t-micro u-anim" id="stack-reset-btn">(Reset)</button>
          </div>
        </div>
      </div>

      <div class="grid">
        <p class="col-full t-micro" style="margin-top:16px;" id="stack-count" aria-live="polite"></p>
        <div class="col-full" id="stack-table-wrap"></div>
      </div>
    </section>
  `;let s=document.getElementById(`stack-search`),c=Array.from(document.querySelectorAll(`#stack-domain-toggles .chip-toggle`)),l=document.getElementById(`stack-core-btn`),u=document.getElementById(`stack-reset-btn`),d=document.getElementById(`stack-count`),f=document.getElementById(`stack-table-wrap`);function m(){let t=i(o.stackFilter.query.trim()),n=e.skills.filter(e=>!(o.stackFilter.domains.length>0&&!o.stackFilter.domains.includes(e.domain)||o.stackFilter.coreOnly&&!e.core||t&&!i(`${e.name} ${e.domainLabel} ${e.focus} ${e.detail}`).includes(t))),a=o.stackFilter.sortDir===`asc`?1:-1;if(n=n.slice().sort((e,t)=>o.stackFilter.sortCol===`name`?e.name.localeCompare(t.name)*a:o.stackFilter.sortCol===`domain`?e.domainLabel.localeCompare(t.domainLabel)*a:(+!!t.core-!!e.core)*a),d.textContent=`${n.length} of ${e.skills.length} technologies shown`,n.length===0){f.innerHTML=`<p class="t-lead" style="margin-top:32px;">No technologies match your current filters.</p>`;return}let s=e=>o.stackFilter.sortCol===e?p(o.stackFilter.sortDir===`asc`?`tri-up`:`tri-down`,10):``;f.innerHTML=`
      <table class="data-table responsive-table">
        <caption class="visually-hidden">Technical knowledge inventory</caption>
        <thead>
          <tr>
            <th class="t-micro"><button type="button" class="sort-btn" data-sort="name">Technology ${s(`name`)}</button></th>
            <th class="t-micro"><button type="button" class="sort-btn" data-sort="domain">Domain ${s(`domain`)}</button></th>
            <th class="t-micro">Focus</th>
            <th class="t-micro"><button type="button" class="sort-btn" data-sort="core">Cadence ${s(`core`)}</button></th>
          </tr>
        </thead>
        <tbody>
          ${n.map(e=>{let t=o.stackFilter.openId===e.id;return`
                <tr class="talk-row" data-track="${r(e.domain)}" data-sid="${r(e.id)}" tabindex="0" aria-expanded="${t?`true`:`false`}">
                  <td data-label="Technology" class="t-small fw-600">${V(e.name,o.stackFilter.query)}</td>
                  <td data-label="Domain" class="t-small">${V(e.domainLabel,o.stackFilter.query)}</td>
                  <td data-label="Focus" class="t-small">${V(e.focus,o.stackFilter.query)}</td>
                  <td data-label="Cadence" class="t-micro">${e.core?`Daily core`:`Active stack`}</td>
                </tr>
                ${t?`<tr class="talk-expand-row">
                        <td colspan="4">
                          <p class="t-body">${V(e.detail,o.stackFilter.query)}</p>
                        </td>
                      </tr>`:``}
              `}).join(``)}
        </tbody>
      </table>
    `,f.querySelectorAll(`[data-sort]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.sort;o.stackFilter.sortCol===t?o.stackFilter.sortDir=o.stackFilter.sortDir===`asc`?`desc`:`asc`:(o.stackFilter.sortCol=t,o.stackFilter.sortDir=`asc`),m()})}),f.querySelectorAll(`.talk-row`).forEach(e=>{let t=()=>{let t=e.dataset.sid||null;o.stackFilter.openId=o.stackFilter.openId===t?null:t,m()};e.addEventListener(`click`,t),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t())})})}s.addEventListener(`input`,()=>{o.stackFilter.query=s.value,m()}),c.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.track,n=o.stackFilter.domains.indexOf(t);n===-1?o.stackFilter.domains.push(t):o.stackFilter.domains.splice(n,1),e.setAttribute(`aria-pressed`,n===-1?`true`:`false`),m()})}),l.addEventListener(`click`,()=>{o.stackFilter.coreOnly=!o.stackFilter.coreOnly,l.setAttribute(`aria-pressed`,o.stackFilter.coreOnly?`true`:`false`),m()}),u.addEventListener(`click`,()=>{o.stackFilter.query=``,o.stackFilter.domains=[],o.stackFilter.coreOnly=!1,o.stackFilter.openId=null,s.value=``,c.forEach(e=>e.setAttribute(`aria-pressed`,`false`)),l.setAttribute(`aria-pressed`,`false`),m()}),m()}function W(t,n){document.title=`Studies & Certifications`+e.copy.siteTitleSuffix;let{state:i,copyText:a}=n;t.innerHTML=`
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full glass-route-heading">
          <h1 class="t-h1" tabindex="-1">Studies &amp; credentials</h1>
          <p class="t-body" style="margin-top:16px;">Academic degrees in Information Technology and Management Information Systems, intensive C# and Java bootcamps, and verified Microsoft certifications.</p>
        </div>
      </div>

      <div class="route-controls">
        <div class="grid">
          <div class="col-full route-controls-inner">
            <div class="seg-group" role="group" aria-label="Filter credential type" id="study-kind-group">
              ${[`all`,`degree`,`bootcamp`,`cert`].map(e=>`<button type="button" class="chip-toggle t-small" data-kind="${e}" aria-pressed="${i.studiesFilter.kind===e?`true`:`false`}">(${{all:`All`,degree:`Degrees`,bootcamp:`Bootcamps`,cert:`Certifications`}[e]})</button>`).join(``)}
            </div>
            <div class="seg-group" role="group" aria-label="Display layout" id="study-view-group">
              <button type="button" class="chip-toggle t-small" data-view="cards" aria-pressed="${i.studiesFilter.view===`cards`?`true`:`false`}">(Columns)</button>
              <button type="button" class="chip-toggle t-small" data-view="table" aria-pressed="${i.studiesFilter.view===`table`?`true`:`false`}">(Table)</button>
            </div>
          </div>
        </div>
      </div>

      <div class="grid">
        <div class="col-full" id="studies-body" style="margin-top:24px;"></div>
      </div>
    </section>
  `;let o=Array.from(document.querySelectorAll(`#study-kind-group .chip-toggle`)),s=Array.from(document.querySelectorAll(`#study-view-group .chip-toggle`)),c=document.getElementById(`studies-body`);function l(){let t=e.credentials.filter(e=>i.studiesFilter.kind===`all`||e.kind===i.studiesFilter.kind).sort((e,t)=>t.yearSort-e.yearSort);i.studiesFilter.view===`table`?c.innerHTML=`
        <table class="data-table responsive-table">
          <caption class="t-micro">${t.length} verified records</caption>
          <thead>
            <tr>
              <th class="t-micro">Date</th>
              <th class="t-micro">Type</th>
              <th class="t-micro">Title</th>
              <th class="t-micro">Institution</th>
              <th class="t-micro">Credential ID</th>
            </tr>
          </thead>
          <tbody>
            ${t.map(e=>`
                <tr class="talk-row" data-track="${r(e.track)}">
                  <td data-label="Date" class="t-small tnum">${r(e.date)}</td>
                  <td data-label="Type" class="t-small">${r(e.kindLabel)}</td>
                  <td data-label="Title" class="t-small fw-600">${r(e.title)}${e.focus?`<div class="t-micro" style="margin-top:4px;font-weight:400;">Focus: ${r(e.focus)}</div>`:``}</td>
                  <td data-label="Institution" class="t-small">${r(e.org)}</td>
                  <td data-label="Credential ID" class="t-micro tnum">
                    ${e.credentialId?`<button type="button" class="btn-text t-micro u-anim" data-copy="${r(e.credentialId)}">(${r(e.credentialId)})</button>`:`—`}
                  </td>
                </tr>
              `).join(``)}
          </tbody>
        </table>
      `:c.innerHTML=`
        <div class="day-session-list">
          ${t.map(e=>`
              <div class="day-session-row" data-track="${r(e.track)}" style="padding-block:20px;">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:baseline;">
                  <div>
                    <div class="t-micro tnum">${r(e.date)} · ${r(e.kindLabel)}</div>
                    <h2 class="t-lead" style="margin-top:6px;">${r(e.title)}</h2>
                    <p class="t-small" style="margin-top:6px;">${r(e.org)}${e.focus?` · Focus: ${r(e.focus)}`:``}</p>
                  </div>
                  ${e.credentialId?`<button type="button" class="chip-toggle t-micro" data-copy="${r(e.credentialId)}">(Copy ID: ${r(e.credentialId)})</button>`:``}
                </div>
              </div>
            `).join(``)}
        </div>
      `,c.querySelectorAll(`[data-copy]`).forEach(e=>{let t=e.dataset.copy||``,n=e.textContent||``;e.addEventListener(`click`,()=>a(t,e,n))})}o.forEach(e=>{e.addEventListener(`click`,()=>{i.studiesFilter.kind=e.dataset.kind,o.forEach(t=>t.setAttribute(`aria-pressed`,t===e?`true`:`false`)),l()})}),s.forEach(e=>{e.addEventListener(`click`,()=>{i.studiesFilter.view=e.dataset.view,s.forEach(t=>t.setAttribute(`aria-pressed`,t===e?`true`:`false`)),l()})}),l()}function G(t,n){document.title=`Interests & Creative Focus`+e.copy.siteTitleSuffix;let{state:i}=n;t.innerHTML=`
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full glass-route-heading">
          <h1 class="t-h1" tabindex="-1">Interests &amp; creative work</h1>
          <p class="t-body" style="margin-top:16px;">Native platforms, security-oriented tools, and original songwriting with AI as Georgie ZaXX on Spotify. Select any block on the grid or list to inspect.</p>
        </div>
      </div>

      <div class="grid venue-grid">
        <div class="col-1-8">
          <svg class="venue-svg" id="interest-map-svg" viewBox="0 0 40 24" shape-rendering="crispEdges" role="group" aria-label="Interactive pixel map of creative and engineering interests"></svg>
          <p class="t-micro" style="margin-top:8px;">(Map: five focus areas beyond enterprise ERP. Click any zone to focus.)</p>
        </div>
        <div class="col-9-12">
          <div class="venue-room-list" id="interest-list">
            ${e.interests.map(e=>`
                <button type="button" class="venue-room-btn t-small" data-iid="${r(e.id)}" aria-pressed="${i.selectedInterest===e.id?`true`:`false`}">
                  <span class="fw-600">${r(e.label)}</span>
                  <span class="t-micro">${r(e.category)}</span>
                </button>
              `).join(``)}
          </div>
          <div class="venue-details" id="interest-detail" aria-live="polite"></div>
        </div>
      </div>
    </section>
  `;let a=document.getElementById(`interest-map-svg`),o=document.getElementById(`interest-detail`),s=Array.from(document.querySelectorAll(`#interest-list .venue-room-btn`));function c(){let t=`<rect x="0" y="0" width="40" height="24" fill="${e.tokens.paper}"/>`;e.interests.forEach(n=>{let a=n.plan,o=i.selectedInterest===n.id;t+=`<g class="venue-room-shape" data-iid="${r(n.id)}" tabindex="0" role="button" aria-label="${r(n.label)}">
        <rect x="${a.x}" y="${a.y}" width="${a.w}" height="${a.h}" fill="${a.fill}" stroke="${e.tokens.ink}" stroke-width="${o?`0.45`:`0.18`}"/>
        ${o?`<rect x="${a.x+.45}" y="${a.y+.45}" width="${a.w-.9}" height="${a.h-.9}" fill="none" stroke="${a.text}" stroke-width="0.22"/>`:``}
        <text x="${a.x+.9}" y="${a.y+2.2}" font-family="Inter Tight, sans-serif" font-size="1.4" font-weight="600" fill="${a.text}">${r(n.shortLabel)}</text>
        <text x="${a.x+.9}" y="${a.y+3.8}" font-family="Inter Tight, sans-serif" font-size="0.95" font-weight="500" fill="${a.text}" opacity="0.85">${r(n.category)}</text>
      </g>`}),a.innerHTML=t,a.querySelectorAll(`.venue-room-shape`).forEach(e=>{let t=()=>{i.selectedInterest=e.dataset.iid,l()};e.addEventListener(`click`,t),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t())})})}function l(){let t=e.interests.find(e=>e.id===i.selectedInterest)||e.interests[0];s.forEach(e=>e.setAttribute(`aria-pressed`,e.dataset.iid===t.id?`true`:`false`)),o.innerHTML=`
      <p class="t-micro">(${r(t.category)})</p>
      <h2 class="t-lead" style="margin-top:6px;">${r(t.label)}</h2>
      <p class="t-small" style="margin-top:12px;">${r(t.description)}</p>
      <ul class="access-list t-small">
        ${t.highlights.map(e=>`<li>${r(e)}</li>`).join(``)}
      </ul>
      ${t.link?`<div style="margin-top:20px;"><a class="btn-primary btn-sm t-small" href="${r(t.link.href)}" target="_blank" rel="noopener noreferrer"><span>${r(t.link.label)} ↗</span></a></div>`:``}
    `,c()}s.forEach(e=>{e.addEventListener(`click`,()=>{i.selectedInterest=e.dataset.iid,l()})}),l()}function K(t){document.title=`Not found`+e.copy.siteTitleSuffix,t.innerHTML=`
    <section class="sub-sec glass-route" data-surface="ink">
      <div class="grid">
        <div class="col-full">
          ${f(`404`,window.innerWidth>=768?16:8,e.tokens.sodium,{className:`notfound-bitmap`,ariaHidden:!0,bold:!0})}
          <h1 class="t-h1" tabindex="-1">Nothing at this address.</h1>
          <div style="margin-top:32px;">
            <a class="btn-text t-lead u-anim" href="#/">(Back to the front page)</a>
          </div>
        </div>
      </div>
    </section>
  `}function q(e,t){try{let n=window.localStorage.getItem(e);return n===null?t:JSON.parse(n)}catch{return t}}function J(e,t){try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}var Y=window.matchMedia(`(prefers-reduced-motion: reduce)`),X=q(`gzvs.motion`,!0),Z={motionOn:X&&!Y.matches,projectsFilter:{platform:`all`,track:``},stackFilter:{query:``,domains:[],coreOnly:!1,sortCol:`name`,sortDir:`asc`,openId:null},studiesFilter:{kind:`all`,view:`cards`},selectedInterest:`mac-dev`,routeCleanup:[]};function ie(e,t,n){let r=t.querySelector(`span`)||t,i=e=>{r.textContent=e,window.setTimeout(()=>{r.textContent=n},2200)};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e).then(()=>i(`Copied: ${e}`)).catch(()=>{e.includes(`@`)?window.location.href=`mailto:${e}`:i(`ID: ${e}`)}):e.includes(`@`)?window.location.href=`mailto:${e}`:i(`ID: ${e}`)}function ae(e){X=e,J(`gzvs.motion`,X),oe()}function oe(){Z.motionOn=X&&!Y.matches,document.documentElement.classList.toggle(`motion-on`,Z.motionOn);let e=Z.motionOn?`(Motion: on)`:`(Motion: off)`;[`motion-toggle-desktop`,`motion-toggle-mobile`].forEach(t=>{let n=document.getElementById(t);n.textContent=e,n.setAttribute(`aria-pressed`,String(Z.motionOn)),n.disabled=Y.matches}),window.dispatchEvent(new CustomEvent(`gzvs:motionchange`,{detail:{on:Z.motionOn}}))}var se=0;function ce(e){let t=document.getElementById(`tip`);if(!t)return;let n=window.innerWidth,r=window.innerHeight;t.classList.add(`is-visible`);let i=t.offsetWidth,a=t.offsetHeight,o=e.right+8,s=e.top-a-8;o+i>n-8&&(o=Math.max(8,e.left-i-8)),s<8&&(s=Math.min(r-a-8,e.bottom+8)),t.style.left=`${Math.round(o)}px`,t.style.top=`${Math.round(s)}px`}function le(e,t,n){let r=document.getElementById(`tip`);if(!r||!t)return;window.clearTimeout(se);let i=()=>{r.textContent=t,ce(e)};n?i():se=window.setTimeout(i,100)}function Q(){window.clearTimeout(se);let e=document.getElementById(`tip`);e&&e.classList.remove(`is-visible`)}function ue(){if(!window.matchMedia||!window.matchMedia(`(pointer: fine)`).matches)return;let e=document.getElementById(`trail-canvas`);if(!e)return;let t=[],r=!1,i=0,a=``;function o(){let t=window.innerWidth,n=window.innerHeight,r=Math.min(window.devicePixelRatio||1,2);e.width=Math.round(t*r),e.height=Math.round(n*r);let i=e.getContext(`2d`);i&&i.setTransform(r,0,0,r,0,0)}function s(n){let i=e.getContext(`2d`);if(!i){r=!1,u.remove(s);return}let a=window.innerWidth,o=window.innerHeight;if(i.clearRect(0,0,a,o),!Z.motionOn){t=[],r=!1,u.remove(s);return}let c=[];for(let e of t){let t=n-e.born;t>=420||(c.push(e),i.fillStyle=e.color,t<140?i.fillRect(e.gx*16,e.gy*16,16,16):t<280?i.fillRect(e.gx*16+4,e.gy*16+4,8,8):i.fillRect(e.gx*16+6,e.gy*16+6,4,4))}t=c,t.length===0&&(r=!1,u.remove(s))}o(),window.addEventListener(`resize`,o,{passive:!0}),window.addEventListener(`pointermove`,e=>{if(!Z.motionOn||document.documentElement.classList.contains(`menu-open`))return;let o=document.elementFromPoint(e.clientX,e.clientY),c=o&&o.closest?o.closest(`[data-surface]`):null;if((c?c.getAttribute(`data-surface`):`sodium`)===`ink`)return;let l=Math.floor(e.clientX/16),d=Math.floor(e.clientY/16),f=`${l},${d}`;if(f===a)return;a=f;let p=n[i%n.length];i++,t.push({gx:l,gy:d,born:performance.now(),color:p}),t.length>14&&t.shift(),r||(r=!0,u.add(s))},{passive:!0})}function de(t){document.title=e.copy.homeTitle;let n=e.copy;t.innerHTML=`
    ${T()}

    <div class="glass-flow">
      <section class="glass-panel glass-identity" id="hero" aria-label="Animated GZVS logo">
        <figure>
          <button type="button" class="glass-logo-button" id="hero-morph" aria-label="Change the animated GZVS logo">
            <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
          </button>
          <figcaption class="hero-caption t-micro">
            <span id="hero-cycle-caption">${r(n.heroCycle[0].caption)}</span>
            <span>${r(e.meta.motto)}</span>
          </figcaption>
        </figure>
      </section>

      <section class="glass-panel" id="pillars" aria-labelledby="stack-home-title">
        <header class="glass-heading">
          <div>
            <h2 id="stack-home-title">Stack</h2>
            <p>Enterprise ERP, cloud, data, and AI agents.</p>
          </div>
          <a class="glass-link" href="#/stack">Explore ${e.skills.length} technologies <span aria-hidden="true">→</span></a>
        </header>
        <div class="grid tracks-grid" id="tracks-grid"></div>
      </section>

      <section class="glass-panel" id="studies-home" aria-labelledby="studies-home-title">
        <header class="glass-heading">
          <div>
            <h2 id="studies-home-title">Studies</h2>
            <p>Degrees, intensive development programs, and professional certifications.</p>
          </div>
          <a class="glass-link" href="#/studies">View credentials <span aria-hidden="true">→</span></a>
        </header>
        <div class="glass-studies" id="studies-cols"></div>
      </section>

      <section class="glass-panel" id="interests-home" aria-labelledby="interests-home-title">
        <header class="glass-heading">
          <div>
            <h2 id="interests-home-title">Interests</h2>
            <p>Native development, security tools, and original music as Georgie ZaXX.</p>
          </div>
          <a class="glass-link" href="#/interests">Explore interests <span aria-hidden="true">→</span></a>
        </header>
        <div class="glass-interests">
          ${e.interests.map(e=>`
            <article class="glass-tile glass-interest">
              <p class="glass-kicker">${r(e.category)}</p>
              <h3>${r(e.label)}</h3>
              <p>${r(e.description)}</p>
              ${e.link?`<a class="glass-link" href="${r(e.link.href)}" target="_blank" rel="noopener noreferrer">${r(e.link.label)} <span aria-hidden="true">↗</span></a>`:``}
            </article>
          `).join(``)}
        </div>
      </section>

      <section class="glass-panel" id="github-activity" aria-labelledby="github-activity-title">
        <header class="glass-heading">
          <div>
            <h2 id="github-activity-title">GitHub activity</h2>
            <p>Commit frequency across public repositories, fetched from GitHub.</p>
          </div>
          <a class="glass-link" href="${r(e.meta.github)}" target="_blank" rel="noopener noreferrer">GitHub profile <span aria-hidden="true">↗</span></a>
        </header>
        <div class="gh-heatmap-shell" id="github-heatmap-wrap"></div>
      </section>

      <section class="glass-panel" id="about" aria-labelledby="about-title">
        <header class="glass-heading">
          <div>
            <h2 id="about-title">About</h2>
            <p>${r(n.aboutLead)}</p>
          </div>
          <a class="glass-link" href="mailto:${r(e.meta.email)}">Get in touch <span aria-hidden="true">→</span></a>
        </header>
        <div class="about-paras">
          <p>${r(n.aboutP1)}</p>
          <p>${r(n.aboutP2)}</p>
        </div>
        <dl class="glass-facts" id="numbers">
          <div><dt>Projects</dt><dd>${e.projects.length}</dd></div>
          <div><dt>Technologies</dt><dd>${e.skills.length}</dd></div>
          <div><dt>Credentials</dt><dd>${e.credentials.length}</dd></div>
          <div><dt>Local time in Greece</dt><dd><time id="clock-wrap"></time></dd></div>
        </dl>
      </section>

      <section class="glass-panel glass-playground" aria-labelledby="playground-title">
        <header class="glass-heading">
          <div>
            <h2 id="playground-title">Playground</h2>
            <p>Explore the portfolio as a pixel grid or recolour an interactive weave.</p>
          </div>
        </header>
        <details id="matrix">
          <summary>Engineering matrix</summary>
          <div id="home-matrix-wrap"></div>
        </details>
        <details id="poster">
          <summary>Interactive pixel weaves</summary>
          <div class="poster-wall-wrap" id="poster-wall"></div>
        </details>
      </section>
    </div>
  `;function i(e,t){if(!(`IntersectionObserver`in window))return t();let n=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(n.disconnect(),t())},{rootMargin:`400px`});n.observe(document.getElementById(e)),Z.routeCleanup.push(()=>n.disconnect())}i(`hero-canvas`,()=>h(document.getElementById(`hero-canvas`),document.getElementById(`hero-morph`),document.getElementById(`hero-cycle-caption`),()=>Z.motionOn,e=>Z.routeCleanup.push(e)));let a=[16,32,64,0],o=[`16 × 16`,`32 × 32`,`64 × 64`,`Original`],s=!1,c=_(document.getElementById(`home-portrait-canvas`),{id:`georgios-portrait`,imgSrc:e.meta.portraitSrc,pal:[e.tokens.sodium,e.tokens.blue,e.tokens.ink,e.tokens.paper],initialResolution:0,initialQuantized:!1,getMotionOn:()=>Z.motionOn,registerCleanup:e=>Z.routeCleanup.push(e),enableHoverSwap:!1}),l=document.getElementById(`home-res-scrubber`),u=document.getElementById(`home-res-output`),d=document.getElementById(`home-quant-btn`);l.addEventListener(`input`,()=>{let e=Number(l.value);u.textContent=o[e]||`Original`,c.setResolution(a[e])}),d.addEventListener(`click`,()=>{s=!s,d.setAttribute(`aria-pressed`,s?`true`:`false`),c.setQuantized(s),s&&Number(l.value)===3&&(l.value=`1`,u.textContent=`32 × 32`,c.setResolution(32))}),fe(),v(document.getElementById(`tracks-grid`),()=>Z.motionOn,e=>{window.location.hash=e},e=>Z.routeCleanup.push(e)),pe(),i(`github-heatmap-wrap`,()=>B(document.getElementById(`github-heatmap-wrap`),{username:`gzvs`,getMotionOn:()=>Z.motionOn,showTip:le,hideTip:Q,registerCleanup:e=>Z.routeCleanup.push(e)})),i(`poster-wall`,()=>y(document.getElementById(`poster-wall`),()=>Z.motionOn,e=>Z.routeCleanup.push(e))),b(document.getElementById(`home-matrix-wrap`),{getMotionOn:()=>Z.motionOn,showTip:le,hideTip:Q,onNavigate:e=>{window.location.hash=e},registerCleanup:e=>Z.routeCleanup.push(e)})}function fe(){let e=document.getElementById(`clock-wrap`),t=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Europe/Athens`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`}),n=()=>{e.textContent=t.format(new Date),e.setAttribute(`datetime`,e.textContent)};n();let r=window.setInterval(n,1e3);Z.routeCleanup.push(()=>window.clearInterval(r))}function pe(){let t=[{kind:`degree`,title:`Degrees`},{kind:`bootcamp`,title:`Bootcamps`},{kind:`cert`,title:`Certifications`}];document.getElementById(`studies-cols`).innerHTML=t.map(t=>`
    <article class="glass-tile glass-study">
      <h3>${t.title}</h3>
      <ul>
        ${e.credentials.filter(e=>e.kind===t.kind).sort((e,t)=>t.yearSort-e.yearSort).map(e=>`<li><span class="glass-kicker">${r(e.date)}</span><strong>${r(e.title)}</strong><span>${r(e.org)}</span></li>`).join(``)}
      </ul>
    </article>
  `).join(``)}function me(){let t=document.getElementById(`header-logo-link`);if(t.innerHTML=f(e.meta.brand,3,`currentColor`,{perCell:!0,className:`logo-svg`,ariaHidden:!0,bold:!0}),window.matchMedia&&window.matchMedia(`(pointer: fine)`).matches){let e=0;t.addEventListener(`mouseenter`,()=>{if(!Z.motionOn)return;let n=Array.from(t.querySelectorAll(`rect`)),r=[[5,0],[-5,0],[0,4],[0,-4],[5,4],[-5,-4]],i=o(Date.now()),a=0;window.clearInterval(e);let s=()=>{a++,a>3?(n.forEach(e=>{e.setAttribute(`x`,String(Number(e.dataset.gx)*5)),e.setAttribute(`y`,String(Number(e.dataset.gy)*4))}),window.clearInterval(e)):n.forEach(e=>{let t=Number(e.dataset.gx)*5,n=Number(e.dataset.gy)*4;if(a===3)e.setAttribute(`x`,String(t)),e.setAttribute(`y`,String(n));else{let a=r[Math.floor(i()*r.length)];e.setAttribute(`x`,String(t+a[0])),e.setAttribute(`y`,String(n+a[1]))}})};s(),e=window.setInterval(s,60)})}let n=document.getElementById(`header-nav`);n.innerHTML=e.nav.map(e=>`<a class="nav-link t-micro u-anim" href="${r(e.href)}">${r(e.label)}</a>`).join(``);let i=document.getElementById(`menu-nav`);i.innerHTML=e.nav.map(e=>`<a class="t-h1" href="${r(e.href)}">${r(e.label)}</a>`).join(``);let a=document.getElementById(`header-contact-btn`);a&&a.addEventListener(`click`,()=>ie(e.meta.email,a,`Get in touch`));let s=document.getElementById(`menu-contact-btn`);s&&s.addEventListener(`click`,()=>ie(e.meta.email,s,`Copy ${e.meta.email}`));let c=document.getElementById(`site-footer`),l=new Date().getFullYear();c.innerHTML=`
    <div class="glass-footer">
      <div>
        <a class="glass-footer-brand" href="#/" aria-label="GZVS home">${f(e.meta.brand,4,`currentColor`,{ariaHidden:!0,bold:!0})}</a>
        <p>${r(e.meta.fullName)}</p>
        <p class="glass-kicker">${r(e.meta.motto)}</p>
      </div>
      <nav aria-label="Footer">
        ${e.nav.map(e=>`<a href="${r(e.href)}">${r(e.label)}</a>`).join(``)}
      </nav>
      <div class="glass-footer-contact">
        <a href="mailto:${r(e.meta.email)}">${r(e.meta.email)}</a>
        <a href="${r(e.meta.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
        <a href="${r(e.meta.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        <a href="${r(e.meta.spotify)}" target="_blank" rel="noopener noreferrer">Georgie ZaXX ↗</a>
      </div>
      <small>© ${l} ${r(e.meta.fullName)}</small>
    </div>
  `,document.getElementById(`motion-toggle-desktop`).addEventListener(`click`,()=>ae(!Z.motionOn)),document.getElementById(`motion-toggle-mobile`).addEventListener(`click`,()=>ae(!Z.motionOn)),Y.addEventListener(`change`,oe),oe(),document.querySelector(`.skip-link`).addEventListener(`click`,e=>{e.preventDefault(),document.getElementById(`main`).focus()});let u=document.getElementById(`menu`),d=document.getElementById(`menu-open-btn`),p=document.getElementById(`menu-close-btn`),m=document.querySelectorAll(`.skip-link, #site-header, #main, #site-footer, #top-btn`);function h(e){u.classList.remove(`is-open`),document.documentElement.classList.remove(`menu-open`),d.setAttribute(`aria-expanded`,`false`),m.forEach(e=>{e.inert=!1}),e&&d.focus()}d.addEventListener(`click`,()=>{u.classList.add(`is-open`),document.documentElement.classList.add(`menu-open`),d.setAttribute(`aria-expanded`,`true`),m.forEach(e=>{e.inert=!0}),p.focus()}),p.addEventListener(`click`,()=>h(!0)),u.addEventListener(`click`,e=>{let t=e.target.closest(`a`);t&&h(t.hash===window.location.hash)}),u.addEventListener(`keydown`,e=>{if(e.key===`Escape`)e.preventDefault(),h(!0);else if(e.key===`Tab`){let t=Array.from(u.querySelectorAll(`a[href], button:not([disabled])`)),n=e.shiftKey?t[0]:t.at(-1),r=e.shiftKey?t.at(-1):t[0];document.activeElement===n&&(e.preventDefault(),r?.focus())}});let g=document.getElementById(`top-btn`);g.addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:Z.motionOn?`smooth`:`auto`})}),window.addEventListener(`scroll`,()=>g.classList.toggle(`is-visible`,window.scrollY>=window.innerHeight*.8),{passive:!0}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&Q()})}function he(t){let[n,r]=(t&&t!==`#main`?t:location.pathname).replace(/^#/,``).split(`?`),i=new URLSearchParams(r||``).get(`domain`);if(n===``||n===`/`||n===`main`)return{view:`home`,key:`home`};if(!n.startsWith(`/`)&&e.nav.some(e=>e.href===`#`+n)||[`about`,`hero`,`numbers`,`poster`,`matrix`].includes(n))return{view:`home`,key:`home:`+n,anchor:n};if(n===`tech-knowledge`)return{view:`stack`,key:`stack:`};if(e.projects.some(e=>e.id===n))return{view:`project`,param:n,key:`project:`+n};let a=n.split(`/`).filter(Boolean);return a[0]===`projects`&&a.length===1?{view:`projects`,key:`projects`}:a[0]===`projects`&&a.length===2?{view:`project`,param:a[1],key:`project:`+a[1]}:a[0]===`stack`&&a.length===1?{view:`stack`,queryDomain:i,key:`stack:`+(i||``)}:a[0]===`studies`&&a.length===1?{view:`studies`,key:`studies`}:a[0]===`interests`&&a.length===1?{view:`interests`,key:`interests`}:a[0]===`card`&&a.length===1?(window.history.replaceState(window.history.state,``,`#projects-home`),{view:`home`,key:`home:projects-home`,anchor:`projects-home`}):{view:`404`,key:`404`}}function ge(e){let t=e.anchor?`#`+e.anchor:{projects:`#projects-home`,project:`#projects-home`,stack:`#pillars`,studies:`#studies-home`,interests:`#interests-home`}[e.view];document.querySelectorAll(`#header-nav a, #menu-nav a`).forEach(n=>{n.getAttribute(`href`)===t?n.setAttribute(`aria-current`,e.anchor?`location`:`page`):n.removeAttribute(`aria-current`)})}var _e,$={state:Z,copyText:ie};function ve(e,t=!1){let n=document.getElementById(`main`),r=_e?.view===`home`&&e.view===`home`;if(_e=e,Q(),!r){for(let e of Z.routeCleanup.splice(0).reverse())e();e.view===`home`?de(n):e.view===`projects`?re(n,$):e.view===`project`&&e.param?H(n,e.param,$):e.view===`stack`?U(n,e.queryDomain||null,$):e.view===`studies`?W(n,$):e.view===`interests`?G(n,$):K(n)}ge(e),location.pathname.startsWith(`/projects/`)&&document.querySelectorAll(`a[href^="#"]:not([href="#main"])`).forEach(e=>e.href=`/`+e.hash);let i=e.anchor?document.getElementById(e.anchor):null;if(i?(i instanceof HTMLDetailsElement&&(i.open=!0),i.scrollIntoView({behavior:`instant`})):window.scrollTo({top:0,behavior:`instant`}),!t){let e=i?i.querySelector(`h2, summary`)??i:n.querySelector(`h1`);e&&(e.tabIndex=-1,e.focus({preventScroll:!0}))}}document.addEventListener(`DOMContentLoaded`,()=>{me(),ue(),ve(he(window.location.hash),!0),window.addEventListener(`hashchange`,()=>{let e=he(window.location.hash);e.key!==_e?.key&&ve(e)})});