(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={tokens:{sodium:`#DDEAF0`,ink:`#162D3F`,paper:`#FFFFFF`,blue:`#2370E8`,pink:`#9EBAC9`,green:`#2BA676`,lavender:`#A98BF7`,coral:`#FF5A5A`,mint:`#22C98A`,gold:`#F5B700`},meta:{brand:`GZVS`,fullName:`Georgios Zacharidis`,role:`Senior Solutions Engineer`,subtitle:`Enterprise ERP, Cloud & AI Solutions`,motto:`VS stands for Virtutem Sequere`,location:`Greece`,email:`gzVS@icloud.com`,linkedin:`https://www.linkedin.com/in/zacharidis/`,github:`https://github.com/gzvs`,spotify:`https://open.spotify.com/search/Georgie%20ZaXX`,portraitSrc:`/assets/georgios-portfolio-portrait.jpg`},nav:[{label:`Projects`,href:`#/projects`},{label:`Stack`,href:`#/stack`},{label:`Studies`,href:`#/studies`},{label:`Interests`,href:`#/interests`},{label:`Card`,href:`#/card`}],glyphs:{0:[`.#####.`,`#.....#`,`#....##`,`#...#.#`,`#..#..#`,`#.#...#`,`##....#`,`#.....#`,`.#####.`],1:[`...#...`,`..##...`,`.#.#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`.#####.`],2:[`.#####.`,`#.....#`,`......#`,`.....#.`,`...##..`,`..#....`,`.#.....`,`#......`,`#######`],3:[`.#####.`,`#.....#`,`......#`,`......#`,`..####.`,`......#`,`......#`,`#.....#`,`.#####.`],4:[`....##.`,`...#.#.`,`..#..#.`,`.#...#.`,`#....#.`,`#######`,`.....#.`,`.....#.`,`.....#.`],5:[`#######`,`#......`,`#......`,`######.`,`......#`,`......#`,`......#`,`#.....#`,`.#####.`],6:[`..####.`,`.#.....`,`#......`,`#......`,`######.`,`#.....#`,`#.....#`,`#.....#`,`.#####.`],7:[`#######`,`......#`,`.....#.`,`....#..`,`...#...`,`...#...`,`..#....`,`..#....`,`..#....`],8:[`.#####.`,`#.....#`,`#.....#`,`#.....#`,`.#####.`,`#.....#`,`#.....#`,`#.....#`,`.#####.`],9:[`.#####.`,`#.....#`,`#.....#`,`#.....#`,`.######`,`......#`,`......#`,`.....#.`,`.####..`],"/":[`....##`,`....#.`,`....#.`,`...#..`,`...#..`,`..#...`,`..#...`,`.#....`,`##....`],"-":[`.....`,`.....`,`.....`,`.....`,`#####`,`.....`,`.....`,`.....`,`.....`],":":[`.`,`.`,`#`,`.`,`.`,`.`,`#`,`.`,`.`],".":[`.`,`.`,`.`,`.`,`.`,`.`,`.`,`.`,`#`],"+":[`.....`,`.....`,`..#..`,`..#..`,`#####`,`..#..`,`..#..`,`.....`,`.....`],"#":[`.......`,`.#...#.`,`.#...#.`,`#######`,`.#...#.`,`#######`,`.#...#.`,`.#...#.`,`.......`]," ":[`...`,`...`,`...`,`...`,`...`,`...`,`...`,`...`,`...`],A:[`..###..`,`.#...#.`,`#.....#`,`#.....#`,`#.....#`,`#######`,`#.....#`,`#.....#`,`#.....#`],B:[`######.`,`#.....#`,`#.....#`,`#.....#`,`######.`,`#.....#`,`#.....#`,`#.....#`,`######.`],C:[`.#####.`,`#.....#`,`#......`,`#......`,`#......`,`#......`,`#......`,`#.....#`,`.#####.`],D:[`#####..`,`#....#.`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#....#.`,`#####..`],E:[`#######`,`#......`,`#......`,`#......`,`######.`,`#......`,`#......`,`#......`,`#######`],F:[`#######`,`#......`,`#......`,`#......`,`######.`,`#......`,`#......`,`#......`,`#......`],G:[`.#####.`,`#.....#`,`#......`,`#......`,`#..####`,`#.....#`,`#.....#`,`#.....#`,`.#####.`],H:[`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#######`,`#.....#`,`#.....#`,`#.....#`,`#.....#`],I:[`.#####.`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`.#####.`],J:[`..#####`,`.....#.`,`.....#.`,`.....#.`,`.....#.`,`.....#.`,`#....#.`,`#....#.`,`.####..`],K:[`#.....#`,`#....#.`,`#...#..`,`#..#...`,`###....`,`#..#...`,`#...#..`,`#....#.`,`#.....#`],L:[`#......`,`#......`,`#......`,`#......`,`#......`,`#......`,`#......`,`#......`,`#######`],M:[`#.....#`,`##...##`,`#.#.#.#`,`#..#..#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`],N:[`#.....#`,`##....#`,`#.#...#`,`#..#..#`,`#...#.#`,`#....##`,`#.....#`,`#.....#`,`#.....#`],O:[`.#####.`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`.#####.`],P:[`######.`,`#.....#`,`#.....#`,`#.....#`,`######.`,`#......`,`#......`,`#......`,`#......`],Q:[`.#####.`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#..#..#`,`#...#.#`,`#....#.`,`.####.#`],R:[`######.`,`#.....#`,`#.....#`,`#.....#`,`######.`,`#...#..`,`#....#.`,`#.....#`,`#.....#`],S:[`.#####.`,`#.....#`,`#......`,`#......`,`.#####.`,`......#`,`......#`,`#.....#`,`.#####.`],T:[`#######`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`],U:[`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`.#####.`],V:[`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#.....#`,`.#...#.`,`.#...#.`,`..#.#..`,`...#...`],W:[`#.....#`,`#.....#`,`#.....#`,`#.....#`,`#..#..#`,`#..#..#`,`#.#.#.#`,`##...##`,`#.....#`],X:[`#.....#`,`.#...#.`,`..#.#..`,`...#...`,`...#...`,`...#...`,`..#.#..`,`.#...#.`,`#.....#`],Y:[`#.....#`,`#.....#`,`.#...#.`,`..#.#..`,`...#...`,`...#...`,`...#...`,`...#...`,`...#...`],Z:[`#######`,`......#`,`.....#.`,`....#..`,`...#...`,`..#....`,`.#.....`,`#......`,`#######`]},glyphsBold:{0:[`.#####.`,`#######`,`##...##`,`##..###`,`##.#.##`,`###..##`,`##...##`,`#######`,`.#####.`],1:[`...##..`,`..###..`,`.####..`,`...##..`,`...##..`,`...##..`,`...##..`,`#######`,`#######`],2:[`.#####.`,`#######`,`##...##`,`....###`,`..####.`,`.###...`,`##.....`,`#######`,`#######`],3:[`.#####.`,`#######`,`.....##`,`..####.`,`..####.`,`.....##`,`##...##`,`#######`,`.#####.`],4:[`....##.`,`...###.`,`..####.`,`.##.##.`,`##..##.`,`#######`,`#######`,`....##.`,`....##.`],5:[`#######`,`#######`,`##.....`,`######.`,`#######`,`.....##`,`##...##`,`#######`,`.#####.`],6:[`..####.`,`.######`,`##.....`,`######.`,`#######`,`##...##`,`##...##`,`#######`,`.#####.`],7:[`#######`,`#######`,`.....##`,`....##.`,`...##..`,`..##...`,`..##...`,`..##...`,`..##...`],8:[`.#####.`,`#######`,`##...##`,`.#####.`,`.#####.`,`##...##`,`##...##`,`#######`,`.#####.`],9:[`.#####.`,`#######`,`##...##`,`##...##`,`#######`,`.######`,`.....##`,`######.`,`.#####.`],"/":[`....##`,`....##`,`...##.`,`...##.`,`..##..`,`..##..`,`.##...`,`##....`,`##....`],"-":[`.....`,`.....`,`.....`,`#####`,`#####`,`.....`,`.....`,`.....`,`.....`],":":[`.`,`.`,`#`,`#`,`.`,`.`,`#`,`#`,`.`],".":[`.`,`.`,`.`,`.`,`.`,`.`,`.`,`#`,`#`],"+":[`.....`,`.....`,`..##.`,`..##.`,`#####`,`#####`,`..##.`,`..##.`,`.....`],"#":[`.......`,`.##.##.`,`.##.##.`,`#######`,`.##.##.`,`#######`,`.##.##.`,`.##.##.`,`.......`]," ":[`...`,`...`,`...`,`...`,`...`,`...`,`...`,`...`,`...`],A:[`..###..`,`.#####.`,`##...##`,`##...##`,`#######`,`#######`,`##...##`,`##...##`,`##...##`],B:[`######.`,`#######`,`##...##`,`######.`,`######.`,`##...##`,`##...##`,`#######`,`######.`],C:[`.#####.`,`#######`,`##...##`,`##.....`,`##.....`,`##.....`,`##...##`,`#######`,`.#####.`],D:[`#####..`,`######.`,`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`######.`,`#####..`],E:[`#######`,`#######`,`##.....`,`######.`,`######.`,`##.....`,`##.....`,`#######`,`#######`],F:[`#######`,`#######`,`##.....`,`######.`,`######.`,`##.....`,`##.....`,`##.....`,`##.....`],G:[`.#####.`,`#######`,`##...##`,`##.....`,`##.####`,`##.####`,`##...##`,`#######`,`.#####.`],H:[`##...##`,`##...##`,`##...##`,`#######`,`#######`,`##...##`,`##...##`,`##...##`,`##...##`],I:[`.#####.`,`.#####.`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`,`.#####.`,`.#####.`],J:[`..#####`,`..#####`,`....##.`,`....##.`,`....##.`,`##..##.`,`##..##.`,`######.`,`.####..`],K:[`##...##`,`##..##.`,`##.##..`,`####...`,`####...`,`##.##..`,`##..##.`,`##...##`,`##...##`],L:[`##.....`,`##.....`,`##.....`,`##.....`,`##.....`,`##.....`,`##.....`,`#######`,`#######`],M:[`##...##`,`###.###`,`#######`,`##.#.##`,`##...##`,`##...##`,`##...##`,`##...##`,`##...##`],N:[`##...##`,`###..##`,`####.##`,`##.####`,`##..###`,`##...##`,`##...##`,`##...##`,`##...##`],O:[`.#####.`,`#######`,`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`#######`,`.#####.`],P:[`######.`,`#######`,`##...##`,`##...##`,`#######`,`######.`,`##.....`,`##.....`,`##.....`],Q:[`.#####.`,`#######`,`##...##`,`##...##`,`##...##`,`##.#.##`,`##..###`,`#######`,`.####.#`],R:[`######.`,`#######`,`##...##`,`##...##`,`#######`,`##.##..`,`##..##.`,`##...##`,`##...##`],S:[`.#####.`,`#######`,`##.....`,`.#####.`,`..#####`,`.....##`,`##...##`,`#######`,`.#####.`],T:[`#######`,`#######`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`],U:[`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`#######`,`.#####.`],V:[`##...##`,`##...##`,`##...##`,`##...##`,`##...##`,`.##.##.`,`.##.##.`,`..###..`,`...#...`],W:[`##...##`,`##...##`,`##...##`,`##...##`,`##.#.##`,`##.#.##`,`#######`,`###.###`,`##...##`],X:[`##...##`,`##...##`,`.##.##.`,`..###..`,`..###..`,`..###..`,`.##.##.`,`##...##`,`##...##`],Y:[`##...##`,`##...##`,`.##.##.`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`,`..###..`],Z:[`#######`,`#######`,`....##.`,`...##..`,`..##...`,`.##....`,`##.....`,`#######`,`#######`]},tracks:[{id:`erp`,label:`ERP & Cloud`,band:`#DDEAF0`,colA:`#DDEAF0`,colB:`#FF5A36`,chipBg:`#9EBAC9`,chipFg:`#162D3F`,weaveType:`plus`,desc:`Dynamics 365 F&O, X++, Azure, Synapse, PowerPlatform, Logic Apps, OData and REST API.`,targetRoute:`#/stack?domain=erp`},{id:`lang`,label:`Languages & Data`,band:`#18B47E`,colA:`#18B47E`,colB:`#2370E8`,chipBg:`#2BA676`,chipFg:`#162D3F`,weaveType:`cross`,desc:`C#, .NET, ASP.NET Core, Windows Forms, Blazor, SQL, Python, Java, Spring Boot and Web.`,targetRoute:`#/stack?domain=lang`},{id:`ai`,label:`AI & Tooling`,band:`#F5B700`,colA:`#F5B700`,colB:`#FF5A36`,chipBg:`#F5B700`,chipFg:`#162D3F`,weaveType:`basket`,desc:`MCP (Model Context Protocol), Copilot Agents, Claude Code, Codex, Antigravity and Visual Studio.`,targetRoute:`#/stack?domain=ai`},{id:`apps`,label:`Shipped Apps`,band:`#A98BF7`,colA:`#A98BF7`,colB:`#2370E8`,chipBg:`#A98BF7`,chipFg:`#162D3F`,weaveType:`tartan`,desc:`Independent native macOS, Windows desktop and Chrome security & media applications.`,targetRoute:`#/projects`}],projects:[{id:`neurotalos`,name:`NeuroTalos`,platform:`macOS Desktop`,platformGroup:`macos`,status:`In development`,track:`ai`,summary:`Local-first macOS app for authorized LLM security testing and offline log review.`,description:`Local-first macOS app that runs authorized security tests against large language models (LLMs) through OpenAI-compatible endpoints. It also reviews saved responses and logs offline, validates JSON against schemas, flags potentially sensitive data, compares outputs against an approved baseline, and exports redacted reports.`,highlights:[`Runs authorized security tests against OpenAI-compatible LLM endpoints`,`Reviews saved responses and logs completely offline`,`Validates JSON payloads against schemas and flags sensitive data`,`Compares outputs against an approved baseline and exports redacted reports`],monogram:`NT`,pal:[`#F5B700`,`#162D3F`,`#2370E8`,`#FFFFFF`],links:[]},{id:`gitloom`,name:`GitLoom`,platform:`macOS Desktop`,platformGroup:`macos`,status:`Open Source`,track:`apps`,summary:`Native offline macOS app for inspecting Git history, branch maps and release notes.`,description:`A native macOS app for reviewing Git history and local changes. Explore branch maps, compare branches and tags, and share PDF reports or Markdown release notes. Repository inspection runs offline and read-only.`,highlights:[`Native macOS architecture with offline, read-only repository inspection`,`Visual branch maps plus branch and tag comparison workflows`,`Exports shareable PDF reports and structured Markdown release notes`],iconSrc:`/assets/gitloom-icon.png`,pal:[`#A98BF7`,`#2370E8`,`#162D3F`,`#FFFFFF`],links:[{label:`View on GitHub`,href:`https://github.com/GZVS/GitLoom`,external:!0},{label:`Screenshots`,href:`https://github.com/GZVS/GitLoom#screenshots`,external:!0}]},{id:`spartan-shield`,name:`Spartan Shield`,platform:`Chrome Extension`,platformGroup:`chrome`,status:`Published`,track:`apps`,summary:`High-accuracy ad, tracker, scam, adult and gambling blocker for Chrome.`,description:`Chrome extension that blocks ads, trackers, scam pages, adult content, and gambling sites—achieving up to a 100% ad-blocking success rate in benchmark tests.`,highlights:[`Blocks ads, trackers, scam pages, adult content and gambling domains`,`Achieves up to a 100% ad-blocking success rate in benchmark tests`,`Published directly on the Chrome Web Store with transparent privacy documentation`],iconSrc:`/spartan-shield/icon.png`,pal:[`#9EBAC9`,`#2370E8`,`#162D3F`,`#FFFFFF`],links:[{label:`Chrome Web Store`,href:`https://chromewebstore.google.com/detail/spartan-shield-%E2%80%94-ad-scam/ddbkeiegnoplmobkcnbnnoneicmdchal?authuser=0&hl=en-US`,external:!0},{label:`Privacy Policy`,href:`https://gzvs.github.io/spartan-shield/privacy.html`,external:!0}]},{id:`crimson-pulse`,name:`Crimson Pulse`,platform:`Chrome Extension`,platformGroup:`chrome`,status:`Published`,track:`lang`,summary:`Audio-reactive real-time YouTube visualizer synchronized with video playback.`,description:`Chrome extension that overlays YouTube and renders real-time, audio-reactive visuals synchronized with active video playback.`,highlights:[`Overlays directly onto YouTube with live real-time audio reactivity`,`Synchronized tightly with active video playback state`,`Published on the Chrome Web Store with dedicated privacy notice`],iconSrc:`/crimson-pulse/icon.png`,pal:[`#FF5A5A`,`#162D3F`,`#DDEAF0`,`#FFFFFF`],links:[{label:`Chrome Web Store`,href:`https://chromewebstore.google.com/detail/crimson-pulse-youtube-vis/odhiojnfkdcbklanamllkpgdakkomaog?authuser=0&hl=en-US`,external:!0},{label:`Privacy Policy`,href:`https://gzvs.github.io/crimson-pulse/privacy.html`,external:!0}]},{id:`edge-music-player`,name:`Edge Music Player`,platform:`Windows Desktop · C#`,platformGroup:`windows`,status:`Published`,track:`lang`,summary:`Skinnable MP3 and video media player for Windows engineered from scratch in C#.`,description:`Full-fledged, skinnable MP3 and video media player for Windows, engineered from the ground up in C#.`,highlights:[`Supports both MP3 audio and video playback natively on Windows`,`Custom skinnable desktop UI engineered from the ground up in C#`,`Distributed via the Microsoft Store`],monogram:`EM`,pal:[`#2BA676`,`#2370E8`,`#162D3F`,`#FFFFFF`],links:[{label:`Microsoft Store`,href:`https://apps.microsoft.com/detail/9nzkkghddhjj?hl=el-GR&gl=GR`,external:!0}]}],skills:[{id:`d365`,name:`Dynamics 365 F&O`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`Daily ERP architecture`,detail:`Enterprise Finance & Operations engineering, customization, extensions and end-to-end integration delivery.`},{id:`xpp`,name:`X++`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`ERP business logic`,detail:`Native Dynamics 365 F&O business logic, data entities, batch jobs and performance-tuned extensions.`},{id:`azure`,name:`Azure`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`Cloud infrastructure`,detail:`Cloud services, serverless integration, security and enterprise workload orchestration on Microsoft Azure.`},{id:`azure-ai`,name:`Azure AI Services`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`Applied cloud AI`,detail:`Integrating Azure AI capabilities into enterprise workflows, document automation and intelligent agents.`},{id:`synapse`,name:`Synapse`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`Analytics & pipelines`,detail:`Azure Synapse Analytics data pipelines, Dynamics 365 data export integration and enterprise reporting.`},{id:`powerplatform`,name:`PowerPlatform`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!1,focus:`Low-code extensibility`,detail:`Connecting ERP back-ends with rapid business workflows across the Microsoft Power Platform.`},{id:`powerapps`,name:`PowerApps`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!1,focus:`Business apps`,detail:`Building operational interfaces tied to enterprise data sources and Dynamics 365 entities.`},{id:`logic-apps`,name:`Logic Apps`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!1,focus:`Integration workflows`,detail:`Event-driven cloud orchestration connecting ERP services, APIs and external partner systems.`},{id:`odata`,name:`OData`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!0,focus:`ERP data endpoints`,detail:`Designing and consuming Dynamics 365 F&O OData services for real-time integrations and queries.`},{id:`rest-api`,name:`REST API`,domain:`erp`,domainLabel:`Enterprise ERP, Cloud & Integration`,core:!1,focus:`Service integration`,detail:`HTTP API design, authentication, schema validation and reliable cross-system messaging.`},{id:`csharp`,name:`C#`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!0,focus:`Primary language`,detail:`Daily enterprise services, integrations and standalone Windows desktop applications like Edge Music Player.`},{id:`dotnet`,name:`.NET`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!0,focus:`Core runtime`,detail:`Modern .NET platform engineering for web APIs, background services and native desktop utilities.`},{id:`aspnet`,name:`ASP.NET Core`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Web APIs & backend`,detail:`High-throughput backend services and enterprise web APIs; intensive EPSILONNET Coding School focus.`},{id:`winforms`,name:`Windows Forms`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Windows desktop UI`,detail:`Responsive native Windows desktop utilities and custom skinnable application interfaces.`},{id:`blazor`,name:`Blazor`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`C# web UI`,detail:`Interactive web applications written end-to-end in C# and .NET.`},{id:`sql`,name:`SQL`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!0,focus:`Relational data`,detail:`Query optimization, schema modeling, Synapse analytics and enterprise transactional reporting.`},{id:`python`,name:`Python`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Automation & AI`,detail:`Scripting, data automation, API tooling and AI evaluation utilities.`},{id:`java`,name:`Java`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Backend engineering`,detail:`Object-oriented backend development trained through AUEB Coding Factory.`},{id:`spring-boot`,name:`Spring Boot`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Java services`,detail:`RESTful backend architecture and enterprise service development in Java.`},{id:`hibernate`,name:`Hibernate`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`ORM persistence`,detail:`Object-relational mapping and database transaction management for Java applications.`},{id:`html`,name:`HTML`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Semantic web`,detail:`Accessible, standards-compliant document structure for web tools and Chrome extensions.`},{id:`css`,name:`CSS`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Visual layouts`,detail:`Responsive layouts, visual overlays and clean typography for web and browser extensions.`},{id:`javascript`,name:`JavaScript`,domain:`lang`,domainLabel:`Languages, Frameworks & Data`,core:!1,focus:`Browser & extensions`,detail:`Client-side engineering powering Chrome extensions like Spartan Shield and Crimson Pulse.`},{id:`mcp`,name:`MCP (Model Context Protocol)`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!0,focus:`Agent protocols`,detail:`Connecting AI agents securely to enterprise tools, repositories and structured data sources.`},{id:`copilot`,name:`Copilot & Copilot Agents`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!0,focus:`Enterprise AI agents`,detail:`Designing and operating Microsoft Copilot and custom Copilot Agents in daily solutions engineering.`},{id:`claude-code`,name:`Claude Code`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!1,focus:`Agentic coding`,detail:`Terminal-first AI-assisted engineering workflows for rapid prototyping and code review.`},{id:`codex`,name:`Codex`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!1,focus:`Code generation`,detail:`Automated coding tasks, refactoring workflows and software verification pipelines.`},{id:`antigravity`,name:`Antigravity`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!1,focus:`Agentic IDE`,detail:`Modern agent-driven software engineering workflows and multi-step execution.`},{id:`vs`,name:`Visual Studio`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!0,focus:`Primary IDE`,detail:`Daily IDE for Dynamics 365 F&O, X++, C# and .NET enterprise solution engineering.`},{id:`vscode`,name:`Visual Studio Code`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!0,focus:`Polyglot editor`,detail:`Lightweight editor for web extensions, Python, MCP tooling, Git workflows and AI agents.`},{id:`git`,name:`Git & GitHub`,domain:`ai`,domainLabel:`AI Agents & Developer Tooling`,core:!1,focus:`Version control`,detail:`Source control, release management and open-source publishing — plus building GitLoom for native macOS Git inspection.`}],studyColumns:[{id:`c1`,num:`09/13`,title:`Academic Degrees`,sub:`University of Macedonia & TEI Kavalas`},{id:`c2`,num:`23`,title:`Bootcamps & Foundations`,sub:`EPSILONNET, AUEB, Microsoft & freeCodeCamp`},{id:`c3`,num:`25+`,title:`Cloud & Active Practice`,sub:`Microsoft Azure & Enterprise AI Systems`}],credentials:[{id:`msc-mis`,kind:`degree`,kindLabel:`Academic Degree`,column:`c1`,date:`2013`,yearSort:201306,title:`Master's degree, Management Information Systems (General)`,org:`University of Macedonia`,track:`erp`},{id:`bs-it`,kind:`degree`,kindLabel:`Academic Degree`,column:`c1`,date:`Nov 2009`,yearSort:200911,title:`Bachelor of Science (BS), Information Technology`,org:`Technologiko Ekpaideutiko Idrima, Kavalas`,track:`lang`},{id:`coding-school`,kind:`bootcamp`,kindLabel:`Intensive Bootcamp`,column:`c2`,date:`Feb 2023`,yearSort:202302,title:`Coding School (3rd) — Intensive Bootcamp`,org:`EPSILONNET`,focus:`ASP.NET Core, C#`,credentialId:`2000177`,track:`lang`},{id:`coding-factory`,kind:`bootcamp`,kindLabel:`Full Stack Bootcamp`,column:`c2`,date:`Jan 2023`,yearSort:202301,title:`Coding Factory — Full Stack Development Bootcamp`,org:`Athens University of Economics and Business`,focus:`Hibernate, Spring Boot`,credentialId:`3Δ061521A009`,track:`lang`},{id:`fcc-csharp`,kind:`cert`,kindLabel:`Certification`,column:`c2`,date:`Sep 2023`,yearSort:202309,title:`Foundational C# with Microsoft`,org:`freeCodeCamp`,credentialId:`zacharidis-fcswm`,track:`lang`},{id:`d365-fund`,kind:`cert`,kindLabel:`Certification`,column:`c2`,date:`Dec 2023`,yearSort:202312,title:`Microsoft Certified: Dynamics 365 Fundamentals`,org:`Microsoft`,credentialId:`80940E638259124C`,track:`erp`},{id:`azure-func`,kind:`cert`,kindLabel:`Certification`,column:`c2`,date:`Dec 2023`,yearSort:202312,title:`Azure Functions for Developers`,org:`LinkedIn`,focus:`Microsoft Azure`,track:`erp`},{id:`azure-fund`,kind:`cert`,kindLabel:`Certification`,column:`c3`,date:`Jun 2025`,yearSort:202506,title:`Microsoft Certified: Azure Fundamentals`,org:`Microsoft`,credentialId:`2D59EC53681DB4A6`,track:`erp`}],interests:[{id:`mac-dev`,label:`Mac Development`,shortLabel:`macOS`,category:`Native Desktop`,description:`Building fast, offline-first native macOS applications with crisp visual inspection tools and zero cloud lock-in — including GitLoom and NeuroTalos.`,highlights:[`Offline-first native tooling with local file and Git repository inspection`,`Active builds: GitLoom (open source) and NeuroTalos (LLM security testing)`],plan:{x:1,y:1,w:18,h:12,fill:`#A98BF7`,text:`#162D3F`,chip:`01`}},{id:`security-apps`,label:`Security-Oriented Applications`,shortLabel:`Security`,category:`Safety & Privacy`,description:`Engineering practical defense tools — from 100%-benchmark ad and scam blocking in Spartan Shield to authorized LLM red-teaming and baseline comparison in NeuroTalos.`,highlights:[`Authorized LLM security evaluation, JSON schema validation & redacted exports`,`Browser-level tracker, scam, adult and gambling site protection`],plan:{x:20,y:1,w:19,h:12,fill:`#2370E8`,text:`#FFFFFF`,chip:`02`}},{id:`win-desktop`,label:`Windows Desktop Apps`,shortLabel:`Windows`,category:`Native C# / .NET`,description:`Crafting standalone Windows utilities and media software from the ground up in C# and Windows Forms, such as Edge Music Player on the Microsoft Store.`,highlights:[`Native C# & .NET desktop architecture with custom skinnable interfaces`,`Published on Microsoft Store: Edge Music Player`],plan:{x:1,y:14,w:13,h:9,fill:`#2BA676`,text:`#162D3F`,chip:`03`}},{id:`ios-dev`,label:`iOS Development`,shortLabel:`iOS`,category:`Apple Ecosystem`,description:`Exploring native mobile experiences across the Apple ecosystem with focused utility design, clean performance and privacy-minded local state.`,highlights:[`Mobile interaction craft alongside macOS desktop development`,`Focus on fast, focused utility apps`],plan:{x:15,y:14,w:11,h:9,fill:`#9EBAC9`,text:`#162D3F`,chip:`04`}},{id:`songwriting-ai`,label:`Songwriting & Composition using AI`,shortLabel:`Music / AI`,category:`Georgie ZaXX`,description:`Original lyrics and melodies composed with AI-assisted production workflows, released on Spotify under the artist name Georgie ZaXX.`,highlights:[`Original songwriting, lyricism and melodic composition`,`Streaming catalogue released as Georgie ZaXX on Spotify`],link:{label:`Listen to Georgie ZaXX on Spotify`,href:`https://open.spotify.com/search/Georgie%20ZaXX`},plan:{x:27,y:14,w:12,h:9,fill:`#F5B700`,text:`#162D3F`,chip:`05`}}],copy:{siteTitleSuffix:` — GZVS`,homeTitle:`GZVS — Georgios Zacharidis, Senior Solutions Engineer`,heroCycle:[{desktop:`GZVS`,mobile:[`GZ`,`VS`],caption:`(Identity · Press to morph)`},{desktop:`D365`,mobile:[`D3`,`65`],caption:`(Dynamics 365 F&O & Cloud)`},{desktop:`C#/AI`,mobile:[`C#/`,`AI`],caption:`(Languages, Agents & MCP)`},{desktop:`GR/VS`,mobile:[`GR/`,`VS`],caption:`(Greece · Virtutem Sequere)`}],heroSplit:[{left:``,right:`Enterprise ERP, Cloud and AI Solutions,`},{left:`built daily with Dynamics 365 F&O,`,right:`X++, OData, Azure and Synapse`},{left:`C#, .NET, SQL,`,right:`Copilot Agents and MCP`},{left:`plus native software for macOS,`,right:`Windows and Chrome`}],aboutLead:`Senior Solutions Engineer bridging enterprise ERP architecture with AI agents and local-first software.`,aboutP1:`Working daily across Dynamics 365 F&O, X++, OData, Azure, Synapse, C#, SQL, Copilot & Copilot Agents, Azure AI Services, MCP, Visual Studio, and Visual Studio Code.`,aboutP2:`Beyond enterprise systems, I build focused native applications for macOS, Windows and Chrome — from Git history inspection and LLM security testing to ad-blocking, real-time audio visualizers, and original music as Georgie ZaXX.`,tracksLead:`Four practice pillars. Select one to inspect every technology or shipped build.`,studiesLead:`Two university degrees, two intensive bootcamps, and four Microsoft & developer certifications.`,projectsLead:`Five software builds across macOS, Windows and Chrome — inspect any project in full.`,posterLeftHead:[`GZVS`,`GEORGIOS`,`ZACHARIDIS`,`Enterprise ERP,`,`Cloud & AI`],posterRightHead:[`Senior Solutions Engineer · Greece`,`VS stands for Virtutem Sequere`,`Dynamics 365 F&O, Azure, Synapse, C#, SQL`,`Copilot Agents, MCP, Native Apps`,`gzVS@icloud.com`],colophon:`Portfolio of Georgios Zacharidis (gzvs). Set in Inter Tight and a custom 7×9 rectangle bitmap grid. VS stands for Virtutem Sequere.`}},t=[e.tokens.blue,e.tokens.pink,e.tokens.lavender,e.tokens.green],n=[e.tokens.blue,e.tokens.pink,e.tokens.green,e.tokens.lavender,e.tokens.coral,e.tokens.mint];function r(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function i(e){return String(e).normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase()}function a(e){let t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return t>>>0}function o(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function s(e,t,n,r){return function(i){if(i<=0)return 0;if(i>=1)return 1;let a=0,o=1,s=i;for(let t=0;t<12;t++){s=(a+o)*.5;let t=1-s;3*t*t*s*e+3*t*s*s*n+s*s*s<i?a=s:o=s}let c=1-s;return 3*c*c*s*t+3*c*s*s*r+s*s*s}}var c=s(.7,0,.3,1),l=s(.2,0,0,1),u=(()=>{let e=new Set,t=0;function n(r){if(t=0,document.visibilityState!==`hidden`&&e.size!==0){for(let t of Array.from(e))try{t(r)}catch{e.delete(t)}e.size>0&&(t=window.requestAnimationFrame(n))}}function r(){!t&&e.size>0&&document.visibilityState!==`hidden`&&(t=window.requestAnimationFrame(n))}return document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?t&&=(window.cancelAnimationFrame(t),0):r()}),{add(t){e.add(t),r()},remove(n){e.delete(n),e.size===0&&t&&(window.cancelAnimationFrame(t),t=0)}}})();function d(t,n=2,r=!1){let i=r?e.glyphsBold:e.glyphs,a=0,o=[],s=0;for(let e=0;e<t.length;e++){let r=t[e].toUpperCase(),c=0;for(let e=0;e<r.length;e++){let t=r[e],n=i[t]||i[` `],a=n[0].length;for(let e=0;e<9;e++)for(let r=0;r<a;r++)n[e][r]===`#`&&o.push({x:c+r,y:s+e,glyph:t});c+=a+ +(e<r.length-1)}c>a&&(a=c),s+=9+(e<t.length-1?n:0)}return{cols:a,rows:s,cells:o}}function f(e,t,n,i){let a=i||{},o=d(Array.isArray(e)?e:[e],2,!!a.bold),s=Math.max(1,o.cols*5),c=Math.max(1,o.rows*4),l=n||`currentColor`,u=``;if(a.perCell)for(let e=0;e<o.cells.length;e++){let t=o.cells[e];u+=`<rect x="${t.x*5}" y="${t.y*4}" width="5" height="4" data-gx="${t.x}" data-gy="${t.y}"/>`}else{let e=new Map;for(let t=0;t<o.cells.length;t++){let n=o.cells[t];e.has(n.y)||e.set(n.y,[]),e.get(n.y).push(n.x)}e.forEach((e,t)=>{e.sort((e,t)=>e-t);let n=e[0],r=e[0];for(let i=1;i<=e.length;i++)if(i<e.length&&e[i]===r+1)r=e[i];else{let a=r-n+1;u+=`<rect x="${n*5}" y="${t*4}" width="${a*5}" height="4.04"/>`,i<e.length&&(n=e[i],r=e[i])}})}let f=a.fluid?`width="100%"`:`width="${o.cols*t*1.25}" height="${o.rows*t}"`;return`<svg${a.className?` class="${r(a.className)}"`:``} viewBox="0 0 ${s} ${c}" ${f} shape-rendering="crispEdges" fill="${l}"${a.ariaHidden?` aria-hidden="true"`:``}>${u}</svg>`}function p(e,t=15){let n={plus:[`..#..`,`..#..`,`#####`,`..#..`,`..#..`],minus:[`.....`,`.....`,`#####`,`.....`,`.....`],check:[`....#`,`...#.`,`#.#..`,`.#...`,`.....`],"arrow-right":[`..#..`,`...#.`,`#####`,`...#.`,`..#..`],"tri-up":[`..#..`,`.###.`,`#####`,`.....`,`.....`],"tri-down":[`.....`,`.....`,`#####`,`.###.`,`..#..`],copy:[`####.`,`#..#.`,`#.###`,`###.#`,`..###`]},r=n[e]||n.plus,i=``;for(let e=0;e<5;e++)for(let t=0;t<5;t++)r[e][t]===`#`&&(i+=`<rect x="${t}" y="${e}" width="1" height="1"/>`);return`<svg width="${t}" height="${t}" viewBox="0 0 5 5" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${i}</svg>`}function m(e){return e===`plus`?(e,t,n)=>{let r=(e+n)%6,i=(t+n)%6;return+(r===1&&i<=2||i===1&&r<=2||r===4&&i>=3||i===4&&r>=3)}:e===`cross`?(e,t,n)=>{let r=(e+n)%4,i=(t+n)%4;return+(r===1||i===1)}:e===`tartan`?(e,t,n)=>{let r=(e+n)%4,i=(t+n)%4;return+(r<2!=i<2||r===1&&i===1)}:(e,t,n)=>{let r=(e+n)%4,i=(t+n)%4;return(Math.floor((e+n)/4)+Math.floor((t+n)/4))%2==0?+(i%2==0):+(r%2==0)}}function h(n,r,i,s){let f=n.getContext(`2d`);if(!f)return;let p=0,m=0,h=1,g=window.innerWidth<768,_=0,v=[],y=0,b=1100,x=!0,S=0,C=!0,w=!1,T=-9999,E=-9999;function D(t){let n=e.copy.heroCycle[t],r=d(g?n.mobile:[n.desktop],2,!0),i=g?22:Math.max(38,r.cols+2),a=g?20:9,o=Math.max(0,Math.floor((i-r.cols)/2));return{totalCols:i,totalRows:a,cells:r.cells.map(n=>({x:n.x+o,y:n.y,color:t===0&&n.glyph===`Z`?`#0078D4`:e.tokens.ink}))}}function O(){let e=n.getBoundingClientRect();g=window.innerWidth<768,p=e.width,m=e.height,p<=0||m<=0||(h=Math.min(window.devicePixelRatio||1,2),n.width=Math.round(p*h),n.height=Math.round(m*h),f.setTransform(h,0,0,h,0,0))}function k(n,i){let s=D(n),c=o(a(`hero-`+n+`-`+Date.now())),l=[],u=s.cells,d=v;if(i||d.length===0){for(let e=0;e<u.length;e++){let t=u[e];l.push({sx:i?c()*s.totalCols:t.x,sy:i?c()*s.totalRows:t.y,tx:t.x,ty:t.y,x:t.x,y:t.y,vx:0,vy:0,delay:i?c()*380:0,color:t.color})}x=i,b=1100}else{let n=Math.max(d.length,u.length);for(let r=0;r<n;r++){let n=d[r%d.length],i=u[r%u.length],a=i.color===e.tokens.ink&&c()<.14;l.push({sx:n.x,sy:n.y,tx:i.x,ty:i.y,x:n.x,y:n.y,vx:0,vy:0,delay:i.x/s.totalCols*280,color:i.color,sparkleColor:a?t[Math.floor(c()*4)]:void 0})}x=!1,b=850}v=l,y=performance.now(),r.textContent=e.copy.heroCycle[n].caption}function A(t=0){if(O(),p<=0)return;let n=D(t),i=p/n.totalCols,a=Math.min(m/n.totalRows,i/1.2),o=Math.max(0,(m-a*n.totalRows)/2);f.fillStyle=e.tokens.sodium,f.fillRect(0,0,p,m);for(let e of n.cells){f.fillStyle=e.color;let t=Math.round(e.x*i*h)/h,n=Math.round((o+e.y*a)*h)/h,r=Math.round((e.x+1)*i*h)/h,s=Math.round((o+(e.y+1)*a)*h)/h;f.fillRect(t,n,r-t,s-n)}r.textContent=e.copy.heroCycle[t].caption}function j(t){if(!i()){w=!1,u.remove(j),A();return}if(p<=0&&O(),p<=0)return;let n=D(_),r=p/n.totalCols,a=Math.min(m/n.totalRows,r/1.2),o=Math.max(0,(m-a*n.totalRows)/2),s=t-y,d=x?l:c,g=r*3;f.fillStyle=e.tokens.sodium,f.fillRect(0,0,p,m);let S=new Map,C=T<-5e3;for(let e=0;e<v.length;e++){let t=v[e],n=Math.min(1,Math.max(0,(s-t.delay)/b)),i=d(n),c=t.sx+(t.tx-t.sx)*i,l=t.sy+(t.ty-t.sy)*i,u=0,f=0;if(T>-5e3){let e=(c+.5)*r,t=o+(l+.5)*a,n=e-T,i=t-E,s=Math.hypot(n,i);if(s>.001&&s<g){let e=(1-s/g)*1.5;u=n/s*e,f=i/s*e}}n>=1&&T<-5e3?(t.vx=0,t.vy=0,t.x=t.tx,t.y=t.ty):(C=!1,t.vx=(t.vx+(u-(t.x-c))*.12)*.8,t.vy=(t.vy+(f-(t.y-l))*.12)*.8,t.x=c+(t.x-c)+t.vx,t.y=l+(t.y-l)+t.vy);let p=s<400?t.sparkleColor??t.color:t.color;S.has(p)||S.set(p,[]),S.get(p).push(t)}C&&s>=400?S.forEach((e,t)=>{f.fillStyle=t;let n=new Map;for(let t of e)n.has(t.ty)||n.set(t.ty,[]),n.get(t.ty).push(t.tx);n.forEach((e,t)=>{e.sort((e,t)=>e-t);let n=e[0],i=e[0],s=Math.round((o+t*a)*h)/h,c=Math.round((o+(t+1)*a)*h)/h;for(let t=1;t<=e.length;t++)if(t<e.length&&(e[t]===i+1||e[t]===i))i=e[t];else{let a=Math.round(n*r*h)/h,o=Math.round((i+1)*r*h)/h;f.fillRect(a,s,o-a,c-s),t<e.length&&(n=e[t],i=e[t])}})}):S.forEach((e,t)=>{f.fillStyle=t;for(let t=0;t<e.length;t++){let n=e[t],i=Math.round(n.x*r*h)/h,s=Math.round((o+n.y*a)*h)/h,c=Math.round((n.x+1)*r*h)/h,l=Math.round((o+(n.y+1)*a)*h)/h;f.fillRect(i,s,c-i,l-s)}})}function M(){window.clearTimeout(S),i()&&C&&(S=window.setTimeout(()=>{i()&&C&&!document.hidden&&(_=(_+1)%e.copy.heroCycle.length,k(_,!1),M())},3400+b))}function N(){i()?(w||(w=!0,u.add(j)),M()):A()}function P(){window.clearTimeout(S),w&&(w=!1,u.remove(j))}O(),i()?(k(0,!0),N()):A(),n.addEventListener(`click`,()=>{_=(_+1)%e.copy.heroCycle.length,i()?(k(_,!1),M()):A(_)}),window.matchMedia&&window.matchMedia(`(pointer: fine)`).matches&&(n.addEventListener(`pointermove`,e=>{let t=n.getBoundingClientRect();T=e.clientX-t.left,E=e.clientY-t.top},{passive:!0}),n.addEventListener(`pointerleave`,()=>{T=-9999,E=-9999}));let F=new IntersectionObserver(e=>{for(let t of e)C=t.intersectionRatio>=.1,C&&i()?N():P()},{threshold:[0,.1]});F.observe(n);let I=0,L=new ResizeObserver(()=>{window.clearTimeout(I),I=window.setTimeout(()=>{let e=g;O(),i()?e!==g&&k(_,!1):A()},150)});L.observe(n);let ee=()=>{i()?(_=0,k(0,!0),N()):(P(),A())};window.addEventListener(`gzvs:motionchange`,ee),s(()=>{P(),F.disconnect(),L.disconnect(),window.clearTimeout(I),window.removeEventListener(`gzvs:motionchange`,ee)})}function g(e){let t=[],n=e.id===`edge-music-player`;for(let e=0;e<32;e++){let r=``;for(let t=0;t<32;t++)if(n){let n=t-15.5,i=e-15.5,a=Math.hypot(n,i);a>13.2?r+=`0`:a>11.4?r+=`2`:a>9.5?r+=`1`:t>=12&&t<=22&&Math.abs(e-15.5)<=(22-t)*.62?r+=`3`:(t+e)%4==0&&a>6?r+=`2`:r+=`1`}else{let n=t===2||t===29||e===2||e===29;if(!(t>=4&&t<=27&&e>=4&&e<=27)&&!n)r+=`0`;else if(n)r+=`1`;else{let n=Math.abs(t-15.5),i=Math.abs(e-15.5);r+=n>9&&i>9||t===15||t===16||e===15||e===16?`2`:`1`}}t.push(r)}if(!n&&e.monogram){let n=d([e.monogram],1,!0),r=Math.floor((32-n.cols)/2),i=Math.floor((32-n.rows)/2),a=t.map(e=>e.split(``));for(let e=i-2;e<=i+n.rows+1;e++)for(let t=r-2;t<=r+n.cols+1;t++)e>=4&&e<=27&&t>=4&&t<=27&&(a[e][t]=`1`);for(let e of n.cells){let t=r+e.x,n=i+e.y;n>=0&&n<32&&t>=0&&t<32&&(a[n][t]=`3`)}return a.map(e=>e.join(``))}return t}function _(e,t){let n=t.initialResolution,r=t.initialQuantized,i=null,a=!1,o=!1,s=0,c=0,l=!1,d=0,f=t.project?g(t.project):null,p=document.createElement(`canvas`),m=p.getContext(`2d`,{willReadFrequently:!0});function h(){let t=e.getBoundingClientRect(),n=Math.round(t.width);if(n<=0||n===d)return n>0;d=n;let r=Math.min(window.devicePixelRatio||1,2);e.width=Math.round(n*r),e.height=Math.round(n*r);let i=e.getContext(`2d`);return i&&i.setTransform(r,0,0,r,0,0),!0}function _(h){let g=e.getContext(`2d`);if(!g||d<=0)return;let v=d,y=-1,b=!0;if(s!==0&&(y=h-c,y<320?b=!1:(o=s===1,s=0)),a&&i&&n===0&&!r){g.fillStyle=t.pal[0],g.fillRect(0,0,v,v),g.imageSmoothingEnabled=!0,g.drawImage(i,0,0,v,v),o&&(g.save(),g.globalCompositeOperation=`difference`,g.fillStyle=`rgba(158, 186, 201, 0.16)`,g.fillRect(0,0,v,v),g.restore()),b&&(l=!1,u.remove(_));return}let x=n===0?64:n,S=v/x;if(a&&i&&m){p.width=x,p.height=x,m.clearRect(0,0,x,x),m.fillStyle=t.pal[0],m.fillRect(0,0,x,x),m.drawImage(i,0,0,x,x);let e=m.getImageData(0,0,x,x).data;g.fillStyle=t.pal[0],g.fillRect(0,0,v,v);for(let n=0;n<x;n++)for(let i=0;i<x;i++){let a=(n*x+i)*4,c=e[a],l=e[a+1],u=e[a+2],d=e[a+3];if(r){let e=0;if(d<40)e=0;else{let t=.299*c+.587*l+.114*u;e=t<68?2:t<142?1:t<210?0:3}let r=o;if(s!==0){let e=(i+n)/(x*2)*320;r=s===1?y>=e:y<e}r&&(e===0||e===1)&&(e=+(e===0)),g.fillStyle=t.pal[e]}else g.fillStyle=d<20?t.pal[0]:`rgb(${c},${l},${u})`;g.fillRect(Math.floor(i*S),Math.floor(n*S),Math.ceil(S),Math.ceil(S))}}else if(f){let e=Math.max(1,Math.floor(32/Math.min(32,x))),n=Math.floor(32/e),r=v/n;g.fillStyle=t.pal[0],g.fillRect(0,0,v,v);for(let i=0;i<n;i++)for(let a=0;a<n;a++){let c=[0,0,0,0];for(let t=0;t<e;t++){let n=f[i*e+t];for(let t=0;t<e;t++)c[Number(n[a*e+t])||0]++}let l=0,u=-1;for(let e=0;e<4;e++)c[e]>u&&(u=c[e],l=e);let d=o;if(s!==0){let e=(a+i)/(n*2)*320;d=s===1?y>=e:y<e}d&&(l===0||l===1)&&(l=+(l===0)),g.fillStyle=t.pal[l],g.fillRect(Math.floor(a*r),Math.floor(i*r),Math.ceil(r),Math.ceil(r))}}b&&(l=!1,u.remove(_))}function v(){l||(l=!0,u.add(_))}function y(){h()&&_(performance.now())}t.imgSrc&&(i=new Image,i.referrerPolicy=`no-referrer`,i.onload=()=>{a=!0,y()},i.onerror=()=>{a=!1,y()},i.src=t.imgSrc);let b=0,x=new ResizeObserver(()=>{window.clearTimeout(b),b=window.setTimeout(()=>{let e=d;h(),d!==e&&_(performance.now())},120)});if(x.observe(e),t.enableHoverSwap!==!1&&window.matchMedia&&window.matchMedia(`(hover: hover)`).matches){let n=e.closest(`a`)||e,r=e=>{t.getMotionOn()?(s=e?1:-1,c=performance.now(),v()):(o=e,s=0,_(performance.now()))};n.addEventListener(`mouseenter`,()=>r(!0)),n.addEventListener(`mouseleave`,()=>r(!1)),n.addEventListener(`focusin`,()=>r(!0)),n.addEventListener(`focusout`,()=>r(!1))}return t.registerCleanup(()=>{x.disconnect(),window.clearTimeout(b),u.remove(_)}),window.requestAnimationFrame(y),{setResolution(e){n=e,_(performance.now())},setQuantized(e){r=e,_(performance.now())}}}function v(t,n,i,a){let o={erp:`${e.skills.filter(e=>e.domain===`erp`).length} technologies`,lang:`${e.skills.filter(e=>e.domain===`lang`).length} technologies`,ai:`${e.skills.filter(e=>e.domain===`ai`).length} tools & protocols`,apps:`${e.projects.length} software projects`};t.innerHTML=e.tracks.map(e=>{let t=`${e.label}: ${o[e.id]}. Open details.`;return`
        <div class="track-fig">
          <button type="button" class="track-panel-btn" data-track="${r(e.id)}" style="--track-band:${e.band}" aria-label="${r(t)}">
            <svg class="track-panel-svg" viewBox="0 0 80 72" shape-rendering="crispEdges" aria-hidden="true"></svg>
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
      `}).join(``);let s=[];e.tracks.forEach(e=>{let r=t.querySelector(`.track-panel-btn[data-track="${e.id}"]`);if(!r)return;let o=r.querySelector(`.track-panel-svg`),c=m(e.weaveType),l=!1,u=0;function d(t){let n=`<rect x="0" y="0" width="80" height="72" fill="${e.colA}"/>`;for(let r=0;r<18;r++)for(let i=0;i<20;i++)c(i,r,t)===1&&(n+=`<rect x="${i*4}" y="${r*4}" width="4" height="4" fill="${e.colB}"/>`);o.innerHTML=n}d(0);function f(){if(!n()||l)return;l=!0;let e=0;u=window.setInterval(()=>{e++,d(e%6),e>=6&&(window.clearInterval(u),d(0),l=!1)},90)}r.addEventListener(`mouseenter`,f),r.addEventListener(`focus`,f),r.addEventListener(`click`,()=>i(e.targetRoute));let p=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(p.disconnect(),f())},{threshold:.4});p.observe(r),a(()=>{p.disconnect(),window.clearInterval(u)}),s.push(f)});let c=window.setInterval(()=>{if(!n()||document.hidden)return;let e=s[Math.floor(Math.random()*s.length)];e&&e()},6e3);a(()=>window.clearInterval(c))}function y(e,t,n){let i={tl:[{text:`GZVS · GEORGIOS ZACHARIDIS`,indent:0},{text:`Senior Solutions Engineer`,indent:1},{text:`Enterprise ERP, Cloud & AI`,indent:0},{text:`Based in Greece`,indent:2}],mr:[{text:`DAILY ENTERPRISE STACK`,indent:1},{text:`Dynamics 365 F&O · X++ · OData`,indent:0},{text:`Azure · Synapse · C# · .NET · SQL`,indent:2},{text:`PowerPlatform · Logic Apps`,indent:1}],bl:[{text:`MOTTO · VIRTUTEM SEQUERE`,indent:1},{text:`MSc MIS · University of Macedonia`,indent:0},{text:`BS IT · TEI Kavalas`,indent:2},{text:`Microsoft Certified Azure & D365`,indent:1}]},a={tl:[{text:`AI AGENTS & TOOLING`,indent:0},{text:`MCP (Model Context Protocol)`,indent:1},{text:`Copilot & Copilot Agents`,indent:0},{text:`Claude Code · Codex · Antigravity`,indent:2},{text:`Visual Studio · VS Code · Git`,indent:1}],mr:[{text:`SHIPPED & ACTIVE SOFTWARE`,indent:1},{text:`NeuroTalos · GitLoom (macOS)`,indent:0},{text:`Spartan Shield · Crimson Pulse`,indent:2},{text:`Edge Music Player (Windows C#)`,indent:1}],bl:[{text:`BEYOND ENTERPRISE`,indent:1},{text:`macOS, Windows, iOS & Security`,indent:0},{text:`Songwriting & AI Composition`,indent:2},{text:`Georgie ZaXX on Spotify`,indent:1}]},o=e=>`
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
  `;let s=()=>{let t=document.getElementById(`poster-left`);if(t){let n=t.getBoundingClientRect().width;e.style.setProperty(`--poster-u`,`${Math.round(n/8)}px`)}};s(),window.addEventListener(`resize`,s,{passive:!0}),n(()=>window.removeEventListener(`resize`,s));let c=[[`#DDEAF0`,`#FF5A36`],[`#2370E8`,`#18B47E`],[`#F5B700`,`#FF5A36`],[`#DDEAF0`,`#2370E8`],[`#18B47E`,`#F5B700`],[`#A98BF7`,`#FF5A36`]];[{id:`mod-m1`,cols:20,rows:25,paletteIdx:0,weave:m(`plus`),solidMask:(e,t)=>t<7?0:-1},{id:`mod-m2`,cols:20,rows:25,paletteIdx:1,weave:m(`cross`),solidMask:(e,t)=>e>=13?1:-1},{id:`mod-m3`,cols:20,rows:20,paletteIdx:2,weave:m(`basket`),solidMask:(e,t)=>t>=13?0:-1},{id:`mod-m4`,cols:20,rows:20,paletteIdx:3,weave:m(`tartan`),solidMask:(e,t)=>t>=16?1:-1},{id:`mod-m5`,cols:20,rows:20,paletteIdx:4,weave:m(`basket`),solidMask:(e,t)=>e<4?0:-1},{id:`mod-m6`,cols:20,rows:20,paletteIdx:5,weave:m(`tartan`),solidMask:(e,t)=>t<4?0:-1}].forEach(e=>{let r=document.getElementById(e.id);if(!r)return;let i=e.cols*4,a=e.rows*4,o=e.paletteIdx,s=0,l=0,u=()=>{let[t,n]=c[o],l=`<rect x="0" y="0" width="${i}" height="${a}" fill="${t}"/>`;for(let t=0;t<e.rows;t++)for(let r=0;r<e.cols;r++){let i=e.solidMask(r,t);(i===-1?e.weave(r,t,s):i)===1&&(l+=`<rect x="${r*4}" y="${t*4}" width="4" height="4" fill="${n}"/>`)}r.innerHTML=`<svg viewBox="0 0 ${i} ${a}" shape-rendering="crispEdges" aria-hidden="true">${l}</svg>`};u(),r.addEventListener(`click`,()=>{if(o=(o+1)%c.length,!t()){s=(s+1)%6,u();return}window.clearInterval(l);let e=0;u(),l=window.setInterval(()=>{s=(s+1)%6,u(),e++,e>=4&&window.clearInterval(l)},70)}),r.addEventListener(`mouseenter`,()=>{if(!t())return;window.clearInterval(l);let e=0;l=window.setInterval(()=>{s=(s+1)%6,u(),e++,e>=3&&window.clearInterval(l)},85)}),n(()=>window.clearInterval(l))})}function b(t,n){let r=[];e.skills.forEach(t=>{let n=t.domain===`erp`?e.tokens.blue:t.domain===`lang`?e.tokens.green:e.tokens.gold;r.push({idx:r.length,color:n,label:`${t.name} · ${t.domainLabel}${t.core?` (Core)`:``}`,route:`#/stack?domain=${t.domain}`})}),e.projects.forEach(t=>{r.push({idx:r.length,color:e.tokens.lavender,label:`Project: ${t.name} · ${t.platform}`,route:`#/projects/${t.id}`})}),e.credentials.forEach(t=>{r.push({idx:r.length,color:e.tokens.ink,label:`${t.title} · ${t.org} (${t.date})`,route:`#/studies`})});let i=r.length,a=window.innerWidth<768?11:22,o=Math.ceil(i/a),s=window.innerWidth>=1024?3:2,c=16+s,l=a*c-s,d=o*c-s,f=``;for(let t=0;t<i;t++){let n=t%a,r=Math.floor(t/a),i=n*c,o=r*c;f+=`<rect data-ci="${t}" x="${i+.5}" y="${o+.5}" width="15" height="15" fill="${e.tokens.sodium}" stroke="${e.tokens.ink}" stroke-width="1"/>`}t.innerHTML=`
    <figure class="capacity-fig">
      <div class="capacity-svg-wrap" tabindex="0" role="img" aria-label="Engineering matrix: ${i} cells covering 31 technologies, 5 projects, and 8 studies and certifications. Use arrow keys or hover to inspect, press Enter to open.">
        <svg class="capacity-svg" viewBox="0 0 ${l} ${d}" shape-rendering="crispEdges" aria-hidden="true">${f}<rect id="cap-focus-ring" x="0" y="0" width="16" height="16" fill="none" stroke="${e.tokens.paper}" stroke-width="2" visibility="hidden"/></svg>
      </div>
      <figcaption class="t-micro" style="margin-top:8px;">(Fig. 1 — ${i} cells: one per technology, software project, degree and certification. Hover or press any cell.)</figcaption>
      <ul class="capacity-legend t-micro">
        <li class="legend-item"><span class="legend-swatch" style="background:${e.tokens.blue}"></span>ERP &amp; Cloud, 10</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${e.tokens.green}"></span>Languages &amp; Data, 13</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${e.tokens.gold}"></span>AI &amp; Tooling, 8</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${e.tokens.lavender}"></span>Shipped Projects, 5</li>
        <li class="legend-item"><span class="legend-swatch" style="background:${e.tokens.ink}"></span>Studies &amp; Certs, 8</li>
      </ul>
    </figure>
  `;let p=t.querySelector(`.capacity-svg`),m=t.querySelector(`.capacity-svg-wrap`),h=p.querySelector(`#cap-focus-ring`),g=Array.from(p.querySelectorAll(`rect[data-ci]`)),_=0;function v(t){let n=r[t],i=g[t];i&&n&&(i.setAttribute(`fill`,n.color),i.setAttribute(`stroke`,e.tokens.ink),i.setAttribute(`stroke-width`,`1`))}function y(){_=i;for(let e=0;e<i;e++)v(e)}let b=!1;function x(){let e=Math.min(i,_+2);for(let t=_;t<e;t++)_=t+1,v(t);_>=i&&(b=!1,u.remove(x))}if(!n.getMotionOn())y();else{let e=new IntersectionObserver(t=>{for(let r of t)r.isIntersecting&&(e.disconnect(),n.getMotionOn()?b||(b=!0,u.add(x)):y())},{threshold:.3});e.observe(p),n.registerCleanup(()=>{e.disconnect(),u.remove(x)})}p.addEventListener(`pointermove`,e=>{let t=e.target?.closest(`rect[data-ci]`);if(!t){n.hideTip();return}let i=Number(t.dataset.ci);n.showTip(t.getBoundingClientRect(),r[i].label,!1)}),p.addEventListener(`pointerleave`,n.hideTip),p.addEventListener(`click`,e=>{let t=e.target?.closest(`rect[data-ci]`);if(!t)return;let i=Number(t.dataset.ci);n.hideTip(),n.onNavigate(r[i].route)});let S=0,C=()=>{let e=S%a,t=Math.floor(S/a);h.setAttribute(`x`,String(e*c)),h.setAttribute(`y`,String(t*c)),h.setAttribute(`visibility`,`visible`),n.showTip(g[S].getBoundingClientRect(),r[S].label,!0)};m.addEventListener(`focus`,C),m.addEventListener(`blur`,()=>{h.setAttribute(`visibility`,`hidden`),n.hideTip()}),m.addEventListener(`keydown`,e=>{if(e.key===`ArrowRight`)S=Math.min(i-1,S+1);else if(e.key===`ArrowLeft`)S=Math.max(0,S-1);else if(e.key===`ArrowDown`)S=Math.min(i-1,S+a);else if(e.key===`ArrowUp`)S=Math.max(0,S-a);else if(e.key===`Enter`||e.key===` `){e.preventDefault(),n.hideTip(),n.onNavigate(r[S].route);return}else return;e.preventDefault(),C()})}var x=[`gitloom`,`neurotalos`,`crimson-pulse`].map(t=>e.projects.find(e=>e.id===t));function S(e){let t=e.id===`gitloom`?e.links[0]?.href:void 0,n=t?`<img src="/assets/gitloom-review-workspace.webp" width="920" height="582" alt="GitLoom Review Workspace with repository history, branch comparisons and release notes">`:`<div class="midnight-project-emblem">
        ${e.iconSrc?`<img src="${r(e.iconSrc)}" alt="" width="68" height="68">`:`<span aria-hidden="true">${r(e.monogram??e.name.slice(0,2))}</span>`}
        <p>${r(e.highlights[0])}</p>
      </div>`;return`
    <p class="midnight-project-tag">${r(e.platform.replace(` Desktop`,``))} · ${r(e.status)}</p>
    <h2 id="midnight-project-title">${r(e.name)}</h2>
    <p class="midnight-project-summary">${r(e.id===`gitloom`?`Inspect commits, compare branches and export reports in a native, offline Git workspace.`:e.summary)}</p>
    <div class="midnight-project-preview">${n}</div>
    <a class="midnight-project-link" href="${r(t??`#/projects/${e.id}`)}"${t?` target="_blank" rel="noopener noreferrer"`:``}>View ${r(e.name)} <span aria-hidden="true">${t?`↗`:`→`}</span></a>
  `}function C(){let{brand:t,email:n,fullName:i,github:a,role:o}=e.meta;return`
    <section class="midnight-showcase" data-surface="ink" aria-label="Featured projects and profile">
      <div class="midnight-layout">
        <aside class="midnight-sidebar" aria-label="Featured projects">
          <div class="midnight-brand" role="img" aria-label="${r(t)}">${f(t,5,`currentColor`,{fluid:!0,ariaHidden:!0,bold:!0})}</div>
          <div class="midnight-picker" role="group" aria-label="Select a featured project">
            ${x.map((e,t)=>`<button type="button" data-midnight-project="${e.id}" aria-controls="midnight-project" aria-pressed="${t===0}">${r(e.name)}</button>`).join(``)}
          </div>
          <a class="midnight-github" href="${r(a)}" target="_blank" rel="noopener noreferrer">GitHub profile <span aria-hidden="true">↗</span></a>
        </aside>

        <article class="midnight-project" id="midnight-project" aria-labelledby="midnight-project-title" aria-live="polite">
          ${S(x[0])}
        </article>

        <aside class="midnight-profile" aria-labelledby="midnight-profile-name">
          <figure class="midnight-portrait">
            <canvas class="portrait-canvas" id="home-portrait-canvas" role="img" aria-label="Portrait of Georgios Zacharidis with the GZVS logo and motto VS stands for Virtutem Sequere"></canvas>
          </figure>
          <div class="midnight-profile-copy">
            <h1 id="midnight-profile-name">${r(i)}</h1>
            <p>${r(o)}</p>
            <p class="midnight-profile-specialty">Dynamics 365 F&amp;O, Azure, C# and AI agents</p>
            <a class="midnight-contact" href="mailto:${r(n)}">Get in touch</a>
          </div>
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
        </aside>
      </div>
    </section>
  `}function w(e){let t=e.querySelector(`#midnight-project`),n=e.querySelectorAll(`[data-midnight-project]`);for(let e of n)e.addEventListener(`click`,()=>{if(e.getAttribute(`aria-pressed`)===`true`)return;let r=x.find(t=>t.id===e.dataset.midnightProject);if(r){for(let t of n)t.setAttribute(`aria-pressed`,String(t===e));t.innerHTML=S(r)}})}var T=`gzvs.ghHeatmap.v2`,E=/^[\w.-]+\/[\w.-]+$/,D=/^[a-f0-9]{40,64}$/i,O=9e5,k=9,A=[`#161616`,e.tokens.green,e.tokens.blue,e.tokens.lavender,e.tokens.sodium],j=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`];function M(e){return`${e.getUTCFullYear()}-${String(e.getUTCMonth()+1).padStart(2,`0`)}-${String(e.getUTCDate()).padStart(2,`0`)}`}function N(e){let[t,n,r]=e.split(`-`).map(Number);return!t||!n||!r?e:`${String(r).padStart(2,`0`)} ${j[n-1]||``} ${t}`}function P(e){let t=new Date(e);return`${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`}function F(e){try{let t=window.sessionStorage.getItem(T);if(!t)return null;let n=JSON.parse(t);return!n||n.username.toLowerCase()!==e.toLowerCase()||!Array.isArray(n.commits)||typeof n.fetchedAt!=`number`||Date.now()-n.fetchedAt>O?null:n}catch{return null}}function I(e){try{window.sessionStorage.setItem(T,JSON.stringify(e))}catch{}}async function L(e,t,n){if(!n){let t=F(e);if(t)return t}let r={Accept:`application/vnd.github+json`},i=new Date(new Date().getTime()-163296e5),a=i.toISOString(),o=`https://api.github.com/users/${encodeURIComponent(e)}/repos?sort=pushed&per_page=12&type=owner`,s=await fetch(o,{headers:r,signal:t});if(s.status===403||s.status===429){let e=s.headers.get(`x-ratelimit-reset`),t=e?new Date(Number(e)*1e3):null,n=t?` Resets around ${P(t.getTime())}.`:``;throw Error(`GitHub API rate limit reached for this network.${n}`)}if(!s.ok)throw Error(`GitHub REST API returned HTTP ${s.status}.`);let c=await s.json(),l=e.toLowerCase()+`/`,u=e=>E.test(e)&&e.toLowerCase().startsWith(l),d=(Array.isArray(c)?c:[]).filter(e=>e&&u(e.full_name)&&e.size>0&&e.pushed_at&&new Date(e.pushed_at).getTime()>=i.getTime()).slice(0,k),f=new Map,p=!1,m=d.map(async n=>{let i=new URLSearchParams({since:a,author:e,per_page:`100`}),o=`https://api.github.com/repos/${n.full_name}/commits?${i}`,s=await fetch(o,{headers:r,signal:t});if(s.status===403||s.status===429){p=!0;return}if(!s.ok)return;let c=await s.json();if(Array.isArray(c))for(let e of c){let t=e.sha,r=e.commit?.author?.date||e.commit?.committer?.date;if(!t||!D.test(t)||!r)continue;let i=new Date(r);if(Number.isNaN(i.getTime()))continue;let a=(e.commit?.message||`Commit`).split(`
`)[0].trim();f.set(t,{sha:t,repo:n.name,repoFull:n.full_name,dateKey:M(i),isoDate:r,message:a||`Commit`,url:`https://github.com/${n.full_name}/commit/${t}`})}}),h=(async()=>{try{let n=`https://api.github.com/users/${encodeURIComponent(e)}/events/public?per_page=100`,a=await fetch(n,{headers:r,signal:t});if(a.status===403||a.status===429){p=!0;return}if(!a.ok)return;let o=await a.json();if(!Array.isArray(o))return;for(let e of o){if(e.type!==`PushEvent`||!e.created_at)continue;let t=new Date(e.created_at);if(Number.isNaN(t.getTime())||t.getTime()<i.getTime())continue;let n=e.repo?.name;if(!n||!u(n))continue;let r=n.split(`/`)[1];if(Array.isArray(e.payload?.commits)&&e.payload.commits.length>0)for(let i of e.payload.commits){let a=i.sha;a&&D.test(a)&&!f.has(a)&&f.set(a,{sha:a,repo:r,repoFull:n,dateKey:M(t),isoDate:e.created_at,message:(i.message||`Push commit`).split(`
`)[0].trim(),url:`https://github.com/${n}/commit/${a}`})}else if(e.payload?.head){let i=e.payload.head;D.test(i)&&!f.has(i)&&f.set(i,{sha:i,repo:r,repoFull:n,dateKey:M(t),isoDate:e.created_at,message:`Push to ${r}`,url:`https://github.com/${n}/commit/${i}`})}}}catch{}})();await Promise.allSettled([...m,h]);let g=Array.from(f.values()).sort((e,t)=>new Date(t.isoDate).getTime()-new Date(e.isoDate).getTime()),_={username:e,fetchedAt:Date.now(),reposScanned:d.map(e=>e.name),commits:g,partialRateLimit:p};return(g.length>0||!p)&&I(_),_}function ee(e,t){let n=new Date,r=new Date(Date.UTC(n.getUTCFullYear(),n.getUTCMonth(),n.getUTCDate())),i=M(r),a=r.getUTCDay(),o=new Date(r.getTime()+(6-a)*86400*1e3),s=new Date(o.getTime()-(e*7-1)*86400*1e3),c=M(s),l=new Map;for(let e of t){if(e.dateKey<c||e.dateKey>i)continue;let t=l.get(e.dateKey);t||(t={count:0,repos:new Map},l.set(e.dateKey,t)),t.count++,t.repos.set(e.repo,(t.repos.get(e.repo)||0)+1)}let u=[],d=[],f=-1,p=0,m=0,h=null,g=0,_=0,v=0;for(let t=0;t<e;t++){let e=[];for(let n=0;n<7;n++){let r=M(new Date(s.getTime()+(t*7+n)*86400*1e3)),a=r>i,o=a?void 0:l.get(r),c=o?o.count:0;a||(p+=c,c>0?(m++,v++,v>_&&(_=v),c>g&&(g=c,h={dateKey:r,count:c})):v=0),e.push({dateKey:r,weekIdx:t,dayIdx:n,inFuture:a,count:c,repos:o?o.repos:new Map})}let n=new Date(s.getTime()+t*7*86400*1e3).getUTCMonth();n!==f&&((d.length===0||t-d[d.length-1].weekIdx>=2)&&d.push({weekIdx:t,label:j[n]}),f=n),u.push(e)}return{weeks:u,monthLabels:d,totalCommits:p,activeDays:m,peakDay:h,longestStreak:_,maxCount:g,startKey:c,endKey:i}}function te(e,t){return e<=0?0:t<=4?Math.min(4,e):Math.max(1,Math.min(4,Math.ceil(e/t*4)))}function ne(e){let t=34+e*17-3+2,n=``;for(let t=0;t<e;t++)for(let e=0;e<7;e++){let r=34+t*17,i=20+e*17;n+=`<rect x="${r}" y="${i}" width="14" height="14" fill="#141414" stroke="#242424" stroke-width="1"/>`}return`
    <div class="gh-status-line t-micro">(Fetching recent commits via GitHub REST API...)</div>
    <div class="gh-stats-row">
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Commits</span><span class="t-lead tnum t-paper">—</span></div>
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Active days</span><span class="t-lead tnum t-paper">—</span></div>
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Peak day</span><span class="t-lead tnum t-paper">—</span></div>
      <div class="gh-stat-box"><span class="t-micro gh-stat-label">Best streak</span><span class="t-lead tnum t-paper">—</span></div>
    </div>
    <div class="gh-scroll-wrap">
      <svg class="gh-heatmap-svg" viewBox="0 0 ${t} 138" shape-rendering="crispEdges" aria-hidden="true">${n}</svg>
    </div>
  `}function re(t,n){let i=n.username||`gzvs`,a=26,o=null,s=null,c=null,l=null,u=!1,d=!1,f=[],p=null,m=()=>{for(;f.length>0;){let e=f.pop();e!==void 0&&window.clearTimeout(e)}p&&=(p.disconnect(),null)};n.registerCleanup(()=>{u=!0,m(),l&&l.abort(),n.hideTip()});function h(n){if(u)return;t.innerHTML=`
      <div class="gh-error-box">
        <p class="t-micro">(GitHub REST API unavailable)</p>
        <p class="t-body t-paper" style="margin-top:8px;">${r(n)}</p>
        <div class="gh-error-actions">
          <button type="button" class="btn-primary btn-sm t-micro" id="gh-retry-btn"><span>Retry API fetch</span></button>
          <a class="btn-text t-micro u-anim" href="${r(e.meta.github)}" target="_blank" rel="noopener noreferrer">(Open github.com/${r(i)} ↗)</a>
        </div>
      </div>
    `;let a=t.querySelector(`#gh-retry-btn`);a&&a.addEventListener(`click`,()=>_(!0))}function g(l){if(u||!c)return;m(),n.hideTip();let h=new Date,v=new Date(Date.UTC(h.getUTCFullYear(),h.getUTCMonth(),h.getUTCDate())),y=M(v),b=new Date(v.getTime()+(6-v.getUTCDay())*86400*1e3),x=M(new Date(b.getTime()-(a*7-1)*86400*1e3)),S=new Map;for(let e of c.commits)e.dateKey<x||e.dateKey>y||S.set(e.repo,(S.get(e.repo)||0)+1);let C=Array.from(S.entries()).sort((e,t)=>t[1]-e[1]).slice(0,6);o&&!S.has(o)&&(o=null);let w=o?c.commits.filter(e=>e.repo===o):c.commits,T=ee(a,w),E=a===26?14:22,D=a===26?3:4,O=E+D,k=36+a*O-D+2,j=22+7*O-D+2,F=[{idx:1,text:`Mon`},{idx:3,text:`Wed`},{idx:5,text:`Fri`}],I=T.monthLabels.map(t=>`<text x="${36+t.weekIdx*O}" y="13" fill="${e.tokens.sodium}" font-size="10" font-weight="500" font-family="Inter Tight, sans-serif">${r(t.label)}</text>`).join(``),L=F.map(t=>`<text x="0" y="${22+t.idx*O+E-3}" fill="${e.tokens.sodium}" font-size="10" font-weight="500" font-family="Inter Tight, sans-serif">${t.text}</text>`).join(``),ne=``,re=[];for(let t=0;t<T.weeks.length;t++)for(let i=0;i<7;i++){let a=T.weeks[t][i],o=36+t*O,c=22+i*O;if(a.inFuture)continue;let u=te(a.count,T.maxCount),d=A[u],f=s===a.dateKey,p=f?e.tokens.paper:u===0?`#2E2E2E`:e.tokens.ink,m=f?2:1,h=a.count>0?Array.from(a.repos.entries()).sort((e,t)=>t[1]-e[1]).slice(0,3).map(([e,t])=>a.repos.size>1?`${e} (${t})`:e).join(`, `):``,g=a.count===0?`No commits · ${N(a.dateKey)}`:`${a.count} ${a.count===1?`commit`:`commits`} · ${N(a.dateKey)} · ${h}`,_=re.length;re.push(a);let v=l&&n.getMotionOn()?`0`:`1`;ne+=`<rect class="gh-cell" data-fidx="${_}" data-week="${t}" data-day="${i}" data-date="${a.dateKey}" data-count="${a.count}" data-level="${u}" data-tip="${r(g)}" x="${o}" y="${c}" width="${E}" height="${E}" fill="${d}" stroke="${p}" stroke-width="${m}" style="opacity:${v};" tabindex="-1" role="gridcell" aria-label="${r(g)}"/>`}let R=w.filter(e=>!(e.dateKey<T.startKey||e.dateKey>T.endKey||s&&e.dateKey!==s)).slice(0,s?12:5),ie=T.peakDay?`${T.peakDay.count} (${N(T.peakDay.dateKey).slice(0,6)})`:`0`,z=A.map((e,t)=>`<span class="gh-legend-swatch" style="background:${e};${t===0?`border-color:#444;`:``}" aria-hidden="true"></span>`).join(``);t.innerHTML=`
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
          <button type="button" class="btn-text u-anim" id="gh-refresh-btn">(Refresh API)</button>
          <a class="btn-text u-anim" href="${r(e.meta.github)}" target="_blank" rel="noopener noreferrer">(github.com/${r(i)} ↗)</a>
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
          <span class="t-lead tnum t-paper">${r(ie)}</span>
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
            viewBox="0 0 ${k} ${j}"
            shape-rendering="crispEdges"
            role="grid"
            tabindex="0"
            aria-label="GitHub commit frequency heatmap for ${r(i)} across ${a} weeks: ${T.totalCommits} commits across ${T.activeDays} active days. Use arrow keys to inspect individual days."
          >
            ${I}
            ${L}
            ${ne}
          </svg>
        </div>
        <figcaption class="gh-legend-row t-micro">
          <div class="gh-legend-scale" aria-label="Commit intensity legend from less to more">
            <span>Less</span>
            <span class="gh-legend-swatches">${z}</span>
            <span>More</span>
          </div>
          <div class="gh-legend-meta">
            ${s?`<span>Filtered to ${r(N(s))}</span> <button type="button" class="btn-text u-anim" id="gh-clear-day">(Show all days)</button>`:`<span>Live via GitHub REST API · ${c.reposScanned.length} public repos · Updated ${P(c.fetchedAt)}${c.partialRateLimit?` · Partial (rate limit)`:``}</span>`}
          </div>
        </figcaption>
      </figure>

      <div class="gh-commits-block">
        <div class="gh-commits-head">
          <p class="t-micro">(${s?`Commits on ${r(N(s))}`:`Latest public commits`}${o?` · ${r(o)}`:``})</p>
          <p class="t-micro tnum">${R.length} shown</p>
        </div>
        ${R.length>0?`<ul class="gh-commit-list">
                ${R.map(e=>`
                  <li class="gh-commit-row">
                    <a class="gh-commit-link" href="${r(e.url)}" target="_blank" rel="noopener noreferrer">
                      <span class="t-micro tnum gh-commit-date">${r(N(e.dateKey))}</span>
                      <span class="t-micro gh-commit-repo">${r(e.repo)}</span>
                      <span class="t-small t-paper gh-commit-msg">${r(e.message)}</span>
                      <span class="t-micro tnum gh-commit-sha">${r(e.sha.slice(0,7))} ↗</span>
                    </a>
                  </li>
                `).join(``)}
              </ul>`:`<p class="t-small gh-empty-note">No public commits recorded for this selection in the ${a}-week window.</p>`}
      </div>
    `,t.querySelectorAll(`[data-weeks]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=Number(e.dataset.weeks)===12?12:26;t!==a&&(a=t,s=null,g(!1))})}),t.querySelectorAll(`[data-repo]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.repo||``;o=t===``?null:t,s=null,g(!1)})});let ae=t.querySelector(`#gh-refresh-btn`);ae&&ae.addEventListener(`click`,()=>{s=null,_(!0)});let oe=t.querySelector(`#gh-clear-day`);oe&&oe.addEventListener(`click`,()=>{s=null,g(!1)});let B=t.querySelector(`#gh-heatmap-svg`);if(!B)return;let V=Array.from(B.querySelectorAll(`.gh-cell`)),H=-1,U=t=>{let n=t.dataset.date||``,r=Number(t.dataset.level||`0`);s===n?(t.setAttribute(`stroke`,e.tokens.paper),t.setAttribute(`stroke-width`,`2`)):(t.setAttribute(`stroke`,r===0?`#2E2E2E`:e.tokens.ink),t.setAttribute(`stroke-width`,`1`))},W=(t,r)=>{H>=0&&V[H]&&U(V[H]),H=t;let i=V[t];if(!i){n.hideTip();return}i.setAttribute(`stroke`,e.tokens.paper),i.setAttribute(`stroke-width`,`2`);let a=i.dataset.tip||``;n.showTip(i.getBoundingClientRect(),a,r)};if(B.addEventListener(`pointermove`,e=>{let t=e.target.closest(`.gh-cell`);if(!t){H>=0&&V[H]&&U(V[H]),H=-1,n.hideTip();return}let r=Number(t.dataset.fidx);r!==H&&W(r,!1)}),B.addEventListener(`pointerleave`,()=>{H>=0&&V[H]&&U(V[H]),H=-1,n.hideTip()}),B.addEventListener(`click`,e=>{let t=e.target.closest(`.gh-cell`);if(!t)return;let n=t.dataset.date||``;n&&(s=s===n?null:n,g(!1))}),B.addEventListener(`focus`,()=>{H<0&&V.length>0&&W(V.length-1,!0)}),B.addEventListener(`blur`,()=>{H>=0&&V[H]&&U(V[H]),H=-1,n.hideTip()}),B.addEventListener(`keydown`,e=>{if(V.length===0)return;H<0&&(H=V.length-1);let t=H;if(e.key===`ArrowRight`)t=Math.min(V.length-1,H+7);else if(e.key===`ArrowLeft`)t=Math.max(0,H-7);else if(e.key===`ArrowDown`)t=Math.min(V.length-1,H+1);else if(e.key===`ArrowUp`)t=Math.max(0,H-1);else if(e.key===`Home`)t=0;else if(e.key===`End`)t=V.length-1;else if(e.key===`Enter`||e.key===` `){e.preventDefault();let t=V[H]?.dataset.date||``;t&&(s=s===t?null:t,g(!1));return}else if(e.key===`Escape`){n.hideTip(),s&&(s=null,g(!1));return}else return;e.preventDefault(),W(t,!0)}),l&&n.getMotionOn()&&!d){d=!0;let e=()=>{for(let e=0;e<a;e++){let t=window.setTimeout(()=>{u||V.forEach(t=>{Number(t.dataset.week)===e&&(t.style.opacity=`1`)})},e*22);f.push(t)}};p=new IntersectionObserver(t=>{for(let n of t)if(n.isIntersecting){p?.disconnect(),p=null,e();break}},{threshold:.15}),p.observe(B)}}async function _(e){l&&l.abort(),l=new AbortController;let n=l.signal;t.innerHTML=ne(a);try{let t=await L(i,n,e);if(u||n.aborted)return;c=t,g(!d)}catch(e){if(u||n.aborted)return;h(e instanceof Error?e.message:`Could not reach api.github.com.`)}}_(!1)}var R=[{id:`0`,name:`ink`,hex:e.tokens.ink},{id:`1`,name:`paper`,hex:e.tokens.paper},{id:`2`,name:`mist blue`,hex:e.tokens.sodium},{id:`3`,name:`blue`,hex:e.tokens.blue},{id:`4`,name:`dusty blue`,hex:e.tokens.pink},{id:`5`,name:`green`,hex:e.tokens.green},{id:`6`,name:`lavender`,hex:e.tokens.lavender},{id:`7`,name:`coral`,hex:e.tokens.coral},{id:`8`,name:`gold`,hex:e.tokens.gold}];function ie(){return`1111111111111111100000000000000110111111111111011013111311333101101311131311110110131113131111011013111311331101101131311111310110113131111131011011131113331101101111111111110110144444444441011011111111111101100000000000000111111111111111111111111111111111`}function z(e,t){if(!t.trim())return r(e);let n=i(t.trim()),a=i(e).indexOf(n);if(a===-1)return r(e);let o=a+n.length;return`${r(e.slice(0,a))}<mark>${r(e.slice(a,o))}</mark>${r(e.slice(o))}`}function ae(t,n){document.title=`Projects`+e.copy.siteTitleSuffix;let{state:i}=n;t.innerHTML=`
    <section class="sub-sec" data-surface="sodium">
      <div class="grid">
        <p class="col-1-3 t-micro">(Projects)</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">Five builds, three platforms.</h1>
          <p class="t-body" style="margin-top:16px;">Hover any emblem to swap its raster palette, or open a project to inspect the full architecture, highlights and store links.</p>
          <div style="margin-top:24px;display:flex;flex-wrap:wrap;gap:12px;align-items:center;">
            <div class="seg-group" role="group" aria-label="Filter projects by platform" id="proj-plat-group">
              ${[`all`,`macos`,`chrome`,`windows`].map(e=>`<button type="button" class="chip-toggle t-small" data-plat="${e}" aria-pressed="${i.projectsFilter.platform===e?`true`:`false`}">(${{all:`All`,macos:`macOS`,chrome:`Chrome`,windows:`Windows`}[e]})</button>`).join(``)}
            </div>
          </div>
        </div>
        <div class="col-full" id="proj-grid-wrap"></div>
      </div>
    </section>
  `;let a=document.getElementById(`proj-grid-wrap`),o=Array.from(document.querySelectorAll(`#proj-plat-group .chip-toggle`));function s(){let t=e.projects.filter(e=>i.projectsFilter.platform===`all`||e.platformGroup===i.projectsFilter.platform);a.innerHTML=`<div class="projects-index-grid">
      ${t.map(e=>`<figure class="project-card" data-pid="${r(e.id)}">
            <a class="project-card-link" href="#/projects/${r(e.id)}">
              <canvas class="portrait-canvas" data-pid="${r(e.id)}" role="img" aria-label="Raster emblem for ${r(e.name)}"></canvas>
            </a>
            <figcaption class="project-card-figcap">
              <p class="t-micro">${r(e.platform)} · ${r(e.status)}</p>
              <h2 class="t-lead project-card-name"><a class="u-anim" href="#/projects/${r(e.id)}">${r(e.name)}</a></h2>
              <p class="t-small project-card-desc">${r(e.description)}</p>
              <div class="project-card-actions">
                <a class="btn-text t-micro u-anim" href="#/projects/${r(e.id)}">(Inspect)</a>
                ${e.links.map(e=>`<a class="btn-text t-micro u-anim" href="${r(e.href)}" target="_blank" rel="noopener noreferrer">(${r(e.label)} ↗)</a>`).join(``)}
              </div>
            </figcaption>
          </figure>`).join(``)}
    </div>`,t.forEach(e=>{let t=a.querySelector(`canvas[data-pid="${e.id}"]`);t&&_(t,{id:e.id,imgSrc:e.iconSrc,project:e,pal:e.pal,initialResolution:32,initialQuantized:!e.iconSrc,getMotionOn:()=>i.motionOn,registerCleanup:e=>i.routeCleanup.push(e)})})}o.forEach(e=>{e.addEventListener(`click`,()=>{i.projectsFilter.platform=e.dataset.plat,o.forEach(t=>t.setAttribute(`aria-pressed`,t===e?`true`:`false`)),s()})}),s()}function oe(t,n,i){let{state:a}=i,o=e.projects.findIndex(e=>e.id===n);if(o===-1){W(t);return}let s=e.projects[o],c=e.projects[(o-1+e.projects.length)%e.projects.length],l=e.projects[(o+1)%e.projects.length],u=s.iconSrc?[8,16,32,64,0]:[8,16,32],d=s.iconSrc?[`8 × 8`,`16 × 16`,`32 × 32`,`64 × 64`,`Original`]:[`8 × 8`,`16 × 16`,`32 × 32`],f=s.iconSrc?4:2,p=!s.iconSrc;document.title=s.name+e.copy.siteTitleSuffix,t.innerHTML=`
    <section class="sub-sec" data-surface="paper">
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
          <p class="t-micro">(Project ${String(o+1).padStart(2,`0`)}/${String(e.projects.length).padStart(2,`0`)}) · <a class="u-anim" href="#/projects">(All projects)</a></p>
          <h1 class="t-h1" tabindex="-1" style="margin-top:8px;">${r(s.name)}</h1>
          <p class="t-lead" style="margin-top:16px;">${r(s.platform)} · ${r(s.status)}</p>
          <p class="t-body" style="margin-top:24px;">${r(s.description)}</p>

          <h2 class="t-micro" style="margin-top:40px;">(Key capabilities)</h2>
          <ul class="access-list t-body">
            ${s.highlights.map(e=>`<li>${r(e)}</li>`).join(``)}
          </ul>

          <div class="passes-cta-row" style="margin-top:36px;">
            ${s.links.length>0?s.links.map((e,t)=>t===0?`<a class="btn-primary t-small" href="${r(e.href)}" target="_blank" rel="noopener noreferrer"><span>${r(e.label)} ↗</span></a>`:`<a class="btn-text t-small u-anim" href="${r(e.href)}" target="_blank" rel="noopener noreferrer">(${r(e.label)} ↗)</a>`).join(``):`<span class="t-small fw-600">Status: ${r(s.status)} — local-first macOS build</span>`}
          </div>

          <div class="speaker-prev-next">
            <a class="btn-text t-small u-anim" href="#/projects/${r(c.id)}">(Previous: ${r(c.name)})</a>
            <a class="btn-text t-small u-anim" href="#/projects/${r(l.id)}">(Next: ${r(l.name)})</a>
          </div>
        </div>
      </div>
    </section>
  `;let m=_(document.getElementById(`detail-proj-canvas`),{id:s.id,imgSrc:s.iconSrc,project:s,pal:s.pal,initialResolution:u[f],initialQuantized:p,getMotionOn:()=>a.motionOn,registerCleanup:e=>a.routeCleanup.push(e)}),h=document.getElementById(`proj-res-scrubber`),g=document.getElementById(`proj-res-output`);h.addEventListener(`input`,()=>{let e=Number(h.value);g.textContent=d[e]||`32 × 32`,m.setResolution(u[e])});let v=document.getElementById(`proj-quant-btn`);v&&v.addEventListener(`click`,()=>{p=!p,v.setAttribute(`aria-pressed`,p?`true`:`false`),m.setQuantized(p)})}function B(t,n,a){document.title=`Tech Knowledge`+e.copy.siteTitleSuffix;let{state:o}=a;n&&[`erp`,`lang`,`ai`].includes(n)&&(o.stackFilter.domains=[n]),t.innerHTML=`
    <section class="sub-sec" data-surface="paper">
      <div class="grid">
        <p class="col-1-3 t-micro">(Tech knowledge)</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">31 technologies, three domains.</h1>
          <p class="t-body" style="margin-top:16px;">Search by language, cloud service or AI agent tool. Press any row to inspect how it is applied in enterprise and personal work.</p>
        </div>
      </div>

      <div class="route-controls">
        <div class="grid">
          <div class="col-full route-controls-inner">
            <div class="field-group">
              <label class="visually-hidden" for="stack-search">Search technologies</label>
              <input class="text-input" type="search" id="stack-search" placeholder="Search C#, Azure, MCP, X++..." value="${r(o.stackFilter.query)}">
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
                  <td data-label="Technology" class="t-small fw-600">${z(e.name,o.stackFilter.query)}</td>
                  <td data-label="Domain" class="t-small">${z(e.domainLabel,o.stackFilter.query)}</td>
                  <td data-label="Focus" class="t-small">${z(e.focus,o.stackFilter.query)}</td>
                  <td data-label="Cadence" class="t-micro">${e.core?`Daily core`:`Active stack`}</td>
                </tr>
                ${t?`<tr class="talk-expand-row">
                        <td colspan="4">
                          <p class="t-body">${z(e.detail,o.stackFilter.query)}</p>
                        </td>
                      </tr>`:``}
              `}).join(``)}
        </tbody>
      </table>
    `,f.querySelectorAll(`[data-sort]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.sort;o.stackFilter.sortCol===t?o.stackFilter.sortDir=o.stackFilter.sortDir===`asc`?`desc`:`asc`:(o.stackFilter.sortCol=t,o.stackFilter.sortDir=`asc`),m()})}),f.querySelectorAll(`.talk-row`).forEach(e=>{let t=()=>{let t=e.dataset.sid||null;o.stackFilter.openId=o.stackFilter.openId===t?null:t,m()};e.addEventListener(`click`,t),e.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t())})})}s.addEventListener(`input`,()=>{o.stackFilter.query=s.value,m()}),c.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.track,n=o.stackFilter.domains.indexOf(t);n===-1?o.stackFilter.domains.push(t):o.stackFilter.domains.splice(n,1),e.setAttribute(`aria-pressed`,n===-1?`true`:`false`),m()})}),l.addEventListener(`click`,()=>{o.stackFilter.coreOnly=!o.stackFilter.coreOnly,l.setAttribute(`aria-pressed`,o.stackFilter.coreOnly?`true`:`false`),m()}),u.addEventListener(`click`,()=>{o.stackFilter.query=``,o.stackFilter.domains=[],o.stackFilter.coreOnly=!1,o.stackFilter.openId=null,s.value=``,c.forEach(e=>e.setAttribute(`aria-pressed`,`false`)),l.setAttribute(`aria-pressed`,`false`),m()}),m()}function V(t,n){document.title=`Studies & Certifications`+e.copy.siteTitleSuffix;let{state:i,copyText:a}=n;t.innerHTML=`
    <section class="sub-sec" data-surface="paper">
      <div class="grid">
        <p class="col-1-3 t-micro">(Studies)</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">Education &amp; credentials.</h1>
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
      `,c.querySelectorAll(`[data-copy]`).forEach(e=>{let t=e.dataset.copy||``,n=e.textContent||``;e.addEventListener(`click`,()=>a(t,e,n))})}o.forEach(e=>{e.addEventListener(`click`,()=>{i.studiesFilter.kind=e.dataset.kind,o.forEach(t=>t.setAttribute(`aria-pressed`,t===e?`true`:`false`)),l()})}),s.forEach(e=>{e.addEventListener(`click`,()=>{i.studiesFilter.view=e.dataset.view,s.forEach(t=>t.setAttribute(`aria-pressed`,t===e?`true`:`false`)),l()})}),l()}function H(t,n){document.title=`Interests & Creative Focus`+e.copy.siteTitleSuffix;let{state:i}=n;t.innerHTML=`
    <section class="sub-sec" data-surface="paper">
      <div class="grid">
        <p class="col-1-3 t-micro">(Beyond enterprise)</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">Interests &amp; creative focus.</h1>
          <p class="t-body" style="margin-top:16px;">Native platforms, security-oriented tools, and original songwriting with AI as Georgie ZaXX on Spotify. Select any block on the grid or list to inspect.</p>
        </div>
      </div>

      <div class="grid venue-grid">
        <div class="col-1-8">
          <svg class="venue-svg" id="interest-map-svg" viewBox="0 0 40 24" shape-rendering="crispEdges" role="img" aria-label="Interactive pixel map of creative and engineering interests"></svg>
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
    `,c()}s.forEach(e=>{e.addEventListener(`click`,()=>{i.selectedInterest=e.dataset.iid,l()})}),l()}function U(t,i){document.title=`GZVS Pixel Card`+e.copy.siteTitleSuffix;let{state:a,saveCard:s}=i;t.innerHTML=`
    <section class="sub-sec" data-surface="ink">
      <div class="grid">
        <p class="col-1-3 t-micro">(Pixel card)</p>
        <div class="col-5-12">
          <h1 class="t-h1" tabindex="-1">Make a GZVS pixel card.</h1>
          <p class="t-body" style="margin-top:16px;">Draw a 16 × 16 pixel emblem, set your name or greeting, and download a crisp 320 × 480 printable SVG card.</p>
        </div>
      </div>

      <div class="grid badge-layout">
        <div class="col-1-6">
          <canvas class="badge-editor-canvas" id="badge-canvas" tabindex="0" role="img" aria-label="16 by 16 pixel drawing grid. Use arrow keys to move, Space to paint."></canvas>
          <p class="t-micro badge-status" id="badge-status" aria-live="polite">Row 1, column 1, paper.</p>
          <div class="palette-group" role="radiogroup" aria-label="Card colour palette" id="badge-palette">
            ${R.map((e,t)=>`
              <button type="button" class="palette-swatch" role="radio" aria-checked="${t===3?`true`:`false`}" aria-label="${t+1}: ${r(e.name)}" data-col="${r(e.id)}" style="background-color:${e.hex};"></button>
            `).join(``)}
          </div>
          <div class="badge-tools" id="badge-tools">
            <button type="button" class="chip-toggle t-small" data-tool="pen" aria-pressed="true">(Pen)</button>
            <button type="button" class="chip-toggle t-small" data-tool="erase" aria-pressed="false">(Erase)</button>
            <button type="button" class="chip-toggle t-small" data-tool="fill" aria-pressed="false">(Fill)</button>
            <button type="button" class="chip-toggle t-small" data-tool="mirror" aria-pressed="false">(Mirror)</button>
            <button type="button" class="chip-toggle t-small" id="badge-random">(Random)</button>
            <button type="button" class="chip-toggle t-small" id="badge-reset">(VS Emblem)</button>
            <button type="button" class="chip-toggle t-small" id="badge-clear">(Clear)</button>
            <button type="button" class="chip-toggle t-small" id="badge-undo">(Undo)</button>
          </div>
        </div>
        <div class="col-8-12">
          <figure>
            <svg class="badge-preview-svg" id="badge-preview" viewBox="0 0 320 480" shape-rendering="crispEdges" role="img" aria-label="Pixel card for ${r(a.card.name)}"></svg>
            <figcaption class="t-micro" style="margin-top:8px;">(Preview: 320 × 480 printable SVG card.)</figcaption>
          </figure>
          <div class="field-group badge-name-field">
            <label class="t-micro" for="badge-name-input">Label on card</label>
            <input class="text-input" type="text" id="badge-name-input" maxlength="22" value="${r(a.card.name)}">
          </div>
          <div class="badge-dl-wrap">
            <button type="button" class="btn-primary t-small" id="badge-dl-btn"><span>Download SVG</span></button>
          </div>
        </div>
      </div>
    </section>
  `;let c=document.getElementById(`badge-canvas`),l=document.getElementById(`badge-status`),u=document.getElementById(`badge-preview`),f=document.getElementById(`badge-name-input`),p=Array.from(document.querySelectorAll(`#badge-palette .palette-swatch`)),m=Array.from(document.querySelectorAll(`#badge-tools [data-tool]`)),h=a.card.grid.split(``),g=[],_=`3`,v=`pen`,y=!1,b=0,x=0,S=!1,C=!1,w=null;function T(){g.push(h.join(``)),g.length>20&&g.shift()}function E(){a.card.grid=h.join(``),s()}function D(){let t=c.getBoundingClientRect(),n=Math.min(t.width||320,560),r=Math.max(12,Math.floor(n/16)),i=r*16,a=Math.min(window.devicePixelRatio||1,2);c.width!==Math.round(i*a)&&(c.width=Math.round(i*a),c.height=Math.round(i*a));let o=c.getContext(`2d`);if(o){o.setTransform(a,0,0,a,0,0),o.fillStyle=e.tokens.ink,o.fillRect(0,0,i,i);for(let e=0;e<16;e++)for(let t=0;t<16;t++){let n=h[e*16+t];o.fillStyle=(R[Number(n)]||R[1]).hex,o.fillRect(t*r+1,e*r+1,r-1,r-1)}S&&(o.strokeStyle=e.tokens.sodium,o.lineWidth=2,o.strokeRect(x*r+2,b*r+2,r-4,r-4))}}function O(){let e=h[b*16+x],t=R[Number(e)]||R[1];l.textContent=`Row ${b+1}, column ${x+1}, ${t.name}.`}function k(){let t=d([e.meta.brand],2,!0),i=``,o=2.4;for(let n of t.cells)i+=`<rect x="${(16+n.x*3).toFixed(2)}" y="${(13+n.y*o).toFixed(2)}" width="3" height="${o}" fill="${e.tokens.sodium}"/>`;let s=``;for(let e=0;e<16;e++)for(let t=0;t<16;t++){let n=h[e*16+t],r=R[Number(n)]||R[1];s+=`<rect x="${40+t*15}" y="${68+e*15}" width="15" height="15" fill="${r.hex}"/>`}let c=``;for(let e=0;e<2;e++)for(let t=0;t<16;t++)c+=`<rect x="${t*20}" y="${432+e*24}" width="20" height="24" fill="${n[(t+e*3)%n.length]}"/>`;let l=a.card.name||`Georgios Zacharidis`;u.setAttribute(`aria-label`,`Pixel card for ${l}`),u.innerHTML=`
      <rect x="0" y="0" width="320" height="480" fill="${e.tokens.sodium}"/>
      <rect x="0" y="0" width="320" height="48" fill="${e.tokens.ink}"/>
      ${i}
      <text x="304" y="29" text-anchor="end" font-family="Inter Tight, Helvetica Neue, Arial, sans-serif" font-size="11" font-weight="500" fill="${e.tokens.sodium}">VIRTUTEM SEQUERE</text>
      ${s}
      <text x="16" y="356" font-family="Inter Tight, Helvetica Neue, Arial, sans-serif" font-size="24" font-weight="600" fill="${e.tokens.ink}">${r(l)}</text>
      <text x="16" y="388" font-family="Inter Tight, Helvetica Neue, Arial, sans-serif" font-size="13" font-weight="500" fill="${e.tokens.ink}">gzvs.github.io · Greece</text>
      ${c}
    `}function A(e,t,n){e<0||e>=16||t<0||t>=16||(h[e*16+t]=n,y&&(h[e*16+(15-t)]=n))}function j(e,t,n){let r=h[e*16+t];if(r===n)return;let i=[[e,t]],a=new Set;for(;i.length>0;){let[e,t]=i.shift(),o=e*16+t;e<0||e>=16||t<0||t>=16||a.has(o)||h[o]!==r||(a.add(o),h[o]=n,i.push([e-1,t],[e+1,t],[e,t-1],[e,t+1]))}}function M(e){let t=c.getBoundingClientRect(),n=Math.min(15,Math.max(0,Math.floor((e.clientX-t.left)/t.width*16)));return{r:Math.min(15,Math.max(0,Math.floor((e.clientY-t.top)/t.height*16))),c:n}}c.addEventListener(`contextmenu`,e=>e.preventDefault()),c.addEventListener(`pointerdown`,e=>{e.preventDefault(),c.focus();let{r:t,c:n}=M(e);b=t,x=n,T(),e.button===2?(C=!0,w=`1`,A(t,n,`1`)):v===`fill`?j(t,n,_):(C=!0,w=v===`erase`?`1`:_,A(t,n,w));try{c.setPointerCapture(e.pointerId)}catch{}E(),D(),k(),O()}),c.addEventListener(`pointermove`,e=>{if(!C||!w)return;let{r:t,c:n}=M(e);b=t,x=n,A(t,n,w),E(),D(),k(),O()});let N=()=>{C=!1,w=null};c.addEventListener(`pointerup`,N),c.addEventListener(`pointercancel`,N),c.addEventListener(`focus`,()=>{S=!0,D(),O()}),c.addEventListener(`blur`,()=>{S=!1,D()});function P(e){_=e,p.forEach(t=>t.setAttribute(`aria-checked`,t.dataset.col===e?`true`:`false`))}c.addEventListener(`keydown`,e=>{if(e.key===`ArrowRight`)x=Math.min(15,x+1);else if(e.key===`ArrowLeft`)x=Math.max(0,x-1);else if(e.key===`ArrowDown`)b=Math.min(15,b+1);else if(e.key===`ArrowUp`)b=Math.max(0,b-1);else if(e.key===` `||e.key===`Enter`)e.preventDefault(),T(),v===`fill`?j(b,x,_):A(b,x,v===`erase`?`1`:_),E(),k();else if(e.key===`Delete`||e.key===`Backspace`)e.preventDefault(),T(),A(b,x,`1`),E(),k();else if(e.key>=`1`&&e.key<=`9`)P(String(Number(e.key)-1));else return;e.preventDefault(),D(),O()}),p.forEach(e=>e.addEventListener(`click`,()=>P(e.dataset.col))),m.forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.tool;t===`mirror`?(y=!y,e.setAttribute(`aria-pressed`,y?`true`:`false`)):(v=t,m.forEach(e=>{e.dataset.tool!==`mirror`&&e.setAttribute(`aria-pressed`,e.dataset.tool===v?`true`:`false`)}))})}),document.getElementById(`badge-random`).addEventListener(`click`,()=>{T();let e=o(Date.now()),t=String(3+Math.floor(e()*6)),n=Array(256).fill(`1`);for(let r=2;r<=13;r++)for(let i=0;i<8;i++)e()<.42&&(n[r*16+i]=t,n[r*16+(15-i)]=t);h=n,E(),D(),k(),O()}),document.getElementById(`badge-reset`).addEventListener(`click`,()=>{T(),h=ie().split(``),E(),D(),k(),O()}),document.getElementById(`badge-clear`).addEventListener(`click`,()=>{T(),h=Array(256).fill(`1`),E(),D(),k(),O()});let F=()=>{g.length!==0&&(h=g.pop().split(``),E(),D(),k(),O())};document.getElementById(`badge-undo`).addEventListener(`click`,F);let I=e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`z`&&(e.preventDefault(),F())};document.addEventListener(`keydown`,I),f.addEventListener(`input`,()=>{a.card.name=f.value.slice(0,22),s(),k()}),document.getElementById(`badge-dl-btn`).addEventListener(`click`,()=>{let e=new XMLSerializer,t=u.cloneNode(!0);t.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`),t.setAttribute(`width`,`320`),t.setAttribute(`height`,`480`);let n=`<?xml version="1.0" encoding="UTF-8"?>
`+e.serializeToString(t),r=new Blob([n],{type:`image/svg+xml;charset=utf-8`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=`gzvs-pixel-card.svg`,document.body.appendChild(a),a.click(),a.remove(),window.setTimeout(()=>URL.revokeObjectURL(i),1e3)});let L=new ResizeObserver(D);L.observe(c),a.routeCleanup.push(()=>{L.disconnect(),document.removeEventListener(`keydown`,I)}),D(),k(),O()}function W(t){document.title=`Not found`+e.copy.siteTitleSuffix,t.innerHTML=`
    <section class="sub-sec" data-surface="sodium">
      <div class="grid">
        <div class="col-full">
          ${f(`404`,window.innerWidth>=768?16:8,e.tokens.ink,{className:`notfound-bitmap`,ariaHidden:!0,bold:!0})}
          <h1 class="t-h1" tabindex="-1">Nothing at this address.</h1>
          <div style="margin-top:32px;">
            <a class="btn-text t-lead u-anim" href="#/">(Back to the front page)</a>
          </div>
        </div>
      </div>
    </section>
  `}function se(e,t){try{let n=window.localStorage.getItem(e);return n===null?t:JSON.parse(n)}catch{return t}}function ce(e,t){try{window.localStorage.setItem(e,JSON.stringify(t))}catch{}}var G=window.matchMedia(`(prefers-reduced-motion: reduce)`),K=se(`gzvs.motion`,!0),q=se(`gzvs.card`,{}),J={motionOn:K&&!G.matches,projectsFilter:{platform:`all`,track:``},stackFilter:{query:``,domains:[],coreOnly:!1,sortCol:`name`,sortDir:`asc`,openId:null},studiesFilter:{kind:`all`,view:`cards`},selectedInterest:`mac-dev`,card:{grid:typeof q.grid==`string`&&q.grid.length===256?q.grid:ie(),name:typeof q.name==`string`?q.name:`Georgios Zacharidis`},routeCleanup:[]};function le(){ce(`gzvs.card`,J.card)}function Y(e,t,n){let r=t.querySelector(`span`)||t,i=e=>{r.textContent=e,window.setTimeout(()=>{r.textContent=n},2200)};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(e).then(()=>i(`Copied: ${e}`)).catch(()=>{e.includes(`@`)?window.location.href=`mailto:${e}`:i(`ID: ${e}`)}):e.includes(`@`)?window.location.href=`mailto:${e}`:i(`ID: ${e}`)}function ue(e){K=e,ce(`gzvs.motion`,K),de()}function de(){J.motionOn=K&&!G.matches,document.documentElement.classList.toggle(`motion-on`,J.motionOn);let e=J.motionOn?`(Motion: on)`:`(Motion: off)`;[`motion-toggle-desktop`,`motion-toggle-mobile`].forEach(t=>{let n=document.getElementById(t);n.textContent=e,n.setAttribute(`aria-pressed`,String(J.motionOn)),n.disabled=G.matches}),window.dispatchEvent(new CustomEvent(`gzvs:motionchange`,{detail:{on:J.motionOn}}))}var fe=0;function pe(e){let t=document.getElementById(`tip`);if(!t)return;let n=window.innerWidth,r=window.innerHeight;t.classList.add(`is-visible`);let i=t.offsetWidth,a=t.offsetHeight,o=e.right+8,s=e.top-a-8;o+i>n-8&&(o=Math.max(8,e.left-i-8)),s<8&&(s=Math.min(r-a-8,e.bottom+8)),t.style.left=`${Math.round(o)}px`,t.style.top=`${Math.round(s)}px`}function me(e,t,n){let r=document.getElementById(`tip`);if(!r||!t)return;window.clearTimeout(fe);let i=()=>{r.textContent=t,pe(e)};n?i():fe=window.setTimeout(i,100)}function X(){window.clearTimeout(fe);let e=document.getElementById(`tip`);e&&e.classList.remove(`is-visible`)}var he=!1;function ge(e){let n=document.getElementById(`wipe-canvas`);if(!J.motionOn||he||!n){e&&e();return}let r=n.getContext(`2d`);if(!r){e&&e();return}he=!0;let i=window.innerWidth,a=window.innerHeight,o=Math.min(window.devicePixelRatio||1,2);n.width=Math.round(i*o),n.height=Math.round(a*o),n.classList.add(`is-active`),r.setTransform(o,0,0,o,0,0);let s=i>=768?48:32,c=Math.ceil(i/s),l=Math.ceil(a/s),d=c+l-2||1,f=performance.now(),p=!1;function m(o){let h=o-f;if(r.clearRect(0,0,i,a),h<240){let e=h/240*(d+1);for(let n=0;n<l;n++)for(let i=0;i<c;i++)i+n<=e&&(r.fillStyle=t[(i+n)%4],r.fillRect(i*s,n*s,s,s))}else{p||(p=!0,e&&e());let i=Math.min(1,(h-240)/240),a=i*(d+1);for(let e=0;e<l;e++)for(let n=0;n<c;n++)n+e>a&&(r.fillStyle=t[(n+e)%4],r.fillRect(n*s,e*s,s,s));i>=1&&(n.classList.remove(`is-active`),he=!1,u.remove(m))}}u.add(m)}function _e(){if(!window.matchMedia||!window.matchMedia(`(pointer: fine)`).matches)return;let e=document.getElementById(`trail-canvas`);if(!e)return;let t=[],r=!1,i=0,a=``;function o(){let t=window.innerWidth,n=window.innerHeight,r=Math.min(window.devicePixelRatio||1,2);e.width=Math.round(t*r),e.height=Math.round(n*r);let i=e.getContext(`2d`);i&&i.setTransform(r,0,0,r,0,0)}function s(n){let i=e.getContext(`2d`);if(!i){r=!1,u.remove(s);return}let a=window.innerWidth,o=window.innerHeight;if(i.clearRect(0,0,a,o),!J.motionOn){t=[],r=!1,u.remove(s);return}let c=[];for(let e of t){let t=n-e.born;t>=420||(c.push(e),i.fillStyle=e.color,t<140?i.fillRect(e.gx*16,e.gy*16,16,16):t<280?i.fillRect(e.gx*16+4,e.gy*16+4,8,8):i.fillRect(e.gx*16+6,e.gy*16+6,4,4))}t=c,t.length===0&&(r=!1,u.remove(s))}o(),window.addEventListener(`resize`,o,{passive:!0}),window.addEventListener(`pointermove`,e=>{if(!J.motionOn||document.documentElement.classList.contains(`menu-open`))return;let o=document.elementFromPoint(e.clientX,e.clientY),c=o&&o.closest?o.closest(`[data-surface]`):null;if((c?c.getAttribute(`data-surface`):`sodium`)===`ink`)return;let l=Math.floor(e.clientX/16),d=Math.floor(e.clientY/16),f=`${l},${d}`;if(f===a)return;a=f;let p=n[i%n.length];i++,t.push({gx:l,gy:d,born:performance.now(),color:p}),t.length>14&&t.shift(),r||(r=!0,u.add(s))},{passive:!0})}function ve(t){document.title=e.copy.homeTitle;let n=e.copy;t.innerHTML=`
    ${C()}

    <section class="hero-sec" id="hero" data-surface="sodium" aria-label="Animated GZVS logo">
      <figure class="hero-display-wrap">
        <canvas class="hero-canvas" id="hero-canvas" aria-hidden="true"></canvas>
        <figcaption class="hero-caption hero-sub-row t-micro">
          <span id="hero-cycle-caption">${r(n.heroCycle[0].caption)}</span>
          <span>Dynamics 365 F&amp;O · Azure · C# · AI Agents</span>
        </figcaption>
      </figure>

      <div class="grid hero-bottom-row" style="padding-inline:0;">
        <div class="hero-split-wrap t-lead reveal-text">
          ${n.heroSplit.map(e=>`<div class="split-line${!e.left&&e.right?` only-right`:``}"><span>${r(e.left)}</span><span class="frag-right">${r(e.right)}</span></div>`).join(``)}
        </div>
        <div class="hero-final-wrap">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:16px;">
            <a class="btn-primary t-small" href="#/projects"><span>View projects</span></a>
            <button type="button" class="btn-text t-small u-anim" id="hero-copy-email">(${r(e.meta.email)})</button>
          </div>
          <div style="display:flex;align-items:center;gap:16px;" class="t-micro">
            <a class="u-anim" href="${r(e.meta.linkedin)}" target="_blank" rel="noopener noreferrer">(LinkedIn ↗)</a>
            <a class="u-anim" href="${r(e.meta.github)}" target="_blank" rel="noopener noreferrer">(GitHub ↗)</a>
            <a class="u-anim" href="${r(e.meta.spotify)}" target="_blank" rel="noopener noreferrer">(Spotify ↗)</a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec" id="about" data-surface="sodium" aria-labelledby="about-title">
      <div class="grid about-layout">
        <div class="col-full">
          <p class="t-micro about-location">${r(e.meta.location)}</p>
          <h2 class="t-h1" id="about-title">About</h2>
          <h3 class="t-h2 about-lead reveal-text">${r(n.aboutLead)}</h3>
          <div class="about-paras">
            <p class="t-body reveal-text">${r(n.aboutP1)}</p>
            <p class="t-body reveal-text">${r(n.aboutP2)}</p>
          </div>
          <div class="about-links-row t-micro">
            <a class="btn-text u-anim" href="#/stack">(Browse 31 technologies)</a>
            <a class="btn-text u-anim" href="#/studies">(View degrees &amp; certifications)</a>
            <a class="btn-text u-anim" href="#/interests">(Interests &amp; Georgie ZaXX)</a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec" id="numbers" data-surface="ink">
      <h2 class="visually-hidden">Engineering summary numbers and local time in Greece</h2>
      <div class="grid">
        <p class="col-1-3 t-micro">(In numbers)</p>
      </div>
      <div class="grid stats-grid-row">
        <div class="stats-items" id="stats-items"></div>
      </div>
      <div class="grid countdown-block">
        <div class="col-full">
          <p class="t-micro">(Greece local time · Europe/Athens)</p>
          <div id="clock-wrap"></div>
        </div>
      </div>
    </section>

    <section class="sec" id="pillars" data-surface="ink">
      <div class="grid">
        <p class="col-1-3 t-micro">(Core stack)</p>
        <h2 class="col-5-12 t-h2 t-paper reveal-text">${r(n.tracksLead)}</h2>
      </div>
      <div class="grid tracks-grid" id="tracks-grid"></div>
    </section>

    <section class="sec" id="studies-home" data-surface="paper">
      <div class="grid">
        <p class="col-1-3 t-micro">(Studies &amp; credentials)</p>
        <h2 class="col-5-12 t-h2 reveal-text">${r(n.studiesLead)}</h2>
      </div>
      <div class="grid days-cols" id="studies-cols"></div>
    </section>

    <section class="sec" id="projects-home" data-surface="sodium">
      <div class="grid">
        <p class="col-1-3 t-micro">(Selected projects)</p>
        <h2 class="col-5-12 t-h2 reveal-text">${r(n.projectsLead)}</h2>
        <div class="col-full projects-preview-grid" id="projects-preview-grid"></div>
        <div class="col-full projects-footer-link">
          <a class="btn-text t-micro u-anim" href="#/projects">(Open full projects index)</a>
          <a class="btn-text t-micro u-anim" href="${r(e.meta.github)}" target="_blank" rel="noopener noreferrer">(github.com/gzvs ↗)</a>
        </div>
      </div>
    </section>

    <section class="sec" id="github-activity" data-surface="ink">
      <div class="grid">
        <p class="col-1-3 t-micro">(GitHub activity)</p>
        <h2 class="col-5-12 t-h2 t-paper reveal-text">Recent commit frequency pulled live from the GitHub REST API.</h2>
        <div class="col-full gh-heatmap-shell" id="github-heatmap-wrap"></div>
      </div>
    </section>

    <section class="sec" id="poster" data-surface="paper">
      <div class="grid">
        <div class="poster-head-left t-small">
          ${n.posterLeftHead.map(e=>`<div>${r(e)}</div>`).join(``)}
        </div>
        <h2 class="poster-head-right t-h2">
          ${n.posterRightHead.map(e=>`<div>${r(e)}</div>`).join(``)}
        </h2>
      </div>
      <div class="grid">
        <figure class="col-full">
          <div class="poster-wall-wrap" id="poster-wall"></div>
          <figcaption class="poster-caption t-micro">(Press any pixel weave tile to cycle palettes. Explore <a class="u-anim" href="#/interests">Interests &amp; Georgie ZaXX</a> or draw your own <a class="u-anim" href="#/card">GZVS Pixel Card</a>.)</figcaption>
        </figure>
      </div>
    </section>

    <section class="sec" id="matrix" data-surface="sodium">
      <div class="grid">
        <p class="col-1-3 t-micro">(Engineering matrix)</p>
        <h2 class="col-5-12 t-h2 reveal-text">44 cells: every skill, project and credential on one grid.</h2>
        <div class="col-full" id="home-matrix-wrap"></div>
        <div class="col-full passes-cta-row">
          <button type="button" class="btn-primary t-small" id="bottom-copy-email"><span>Copy ${r(e.meta.email)}</span></button>
          <a class="btn-text t-small u-anim" href="mailto:${r(e.meta.email)}">(Open mail client)</a>
          <a class="btn-text t-small u-anim" href="#/card">(Make a GZVS pixel card)</a>
        </div>
      </div>
    </section>
  `;let i=document.getElementById(`hero-copy-email`);i.addEventListener(`click`,()=>Y(e.meta.email,i,`(${e.meta.email})`));let a=document.getElementById(`bottom-copy-email`);a.addEventListener(`click`,()=>Y(e.meta.email,a,`Copy ${e.meta.email}`)),w(t),h(document.getElementById(`hero-canvas`),document.getElementById(`hero-cycle-caption`),()=>J.motionOn,e=>J.routeCleanup.push(e));let o=t.querySelector(`.hero-split-wrap`),s=()=>{if(!o)return;let e=Array.from(o.querySelectorAll(`.split-line`));if(window.innerWidth<768){e.forEach(e=>e.classList.remove(`is-stacked`));return}let t=o.clientWidth;e.forEach(e=>{e.classList.remove(`is-stacked`);let n=e.querySelectorAll(`span`);if(n.length<2)return;let r=n[0].textContent?n[0].getBoundingClientRect().width:0,i=n[1].textContent?n[1].getBoundingClientRect().width:0;r>0&&i>0&&r+i+32>t&&e.classList.add(`is-stacked`)})};s(),document.fonts&&document.fonts.ready&&document.fonts.ready.then(s);let c=new ResizeObserver(s);o&&c.observe(o),J.routeCleanup.push(()=>c.disconnect());let l=[16,32,64,0],u=[`16 × 16`,`32 × 32`,`64 × 64`,`Original`],d=!1,f=_(document.getElementById(`home-portrait-canvas`),{id:`georgios-portrait`,imgSrc:e.meta.portraitSrc,pal:[e.tokens.sodium,e.tokens.blue,e.tokens.ink,e.tokens.paper],initialResolution:0,initialQuantized:!1,getMotionOn:()=>J.motionOn,registerCleanup:e=>J.routeCleanup.push(e),enableHoverSwap:!1}),p=document.getElementById(`home-res-scrubber`),m=document.getElementById(`home-res-output`),g=document.getElementById(`home-quant-btn`);p.addEventListener(`input`,()=>{let e=Number(p.value);m.textContent=u[e]||`Original`,f.setResolution(l[e])}),g.addEventListener(`click`,()=>{d=!d,g.setAttribute(`aria-pressed`,d?`true`:`false`),f.setQuantized(d),d&&Number(p.value)===3&&(p.value=`1`,m.textContent=`32 × 32`,f.setResolution(32))}),ye(),v(document.getElementById(`tracks-grid`),()=>J.motionOn,e=>{window.location.hash=e},e=>J.routeCleanup.push(e)),be(),xe(),re(document.getElementById(`github-heatmap-wrap`),{username:`gzvs`,getMotionOn:()=>J.motionOn,showTip:me,hideTip:X,registerCleanup:e=>J.routeCleanup.push(e)}),y(document.getElementById(`poster-wall`),()=>J.motionOn,e=>J.routeCleanup.push(e)),b(document.getElementById(`home-matrix-wrap`),{getMotionOn:()=>J.motionOn,showTip:me,hideTip:X,onNavigate:e=>{window.location.hash=e},registerCleanup:e=>J.routeCleanup.push(e)})}function ye(){let t=document.getElementById(`stats-items`),n=[{val:e.projects.length,label:`software projects`},{val:e.skills.length,label:`core technologies`},{val:e.credentials.filter(e=>e.kind===`cert`).length,label:`certifications`},{val:e.credentials.filter(e=>e.kind!==`cert`).length,label:`degrees & bootcamps`},{val:e.interests.length,label:`creative focuses`}];if(t.innerHTML=n.map((t,n)=>`
      <div class="stat-item" data-sidx="${n}">
        <div class="stat-glyph">${f(String(t.val).padStart(2,`0`),10,e.tokens.sodium,{className:`stat-svg`,ariaHidden:!0,bold:!0})}</div>
        <p class="t-small t-sodium stat-label">${r(t.label)}</p>
      </div>
    `).join(``),J.motionOn){let r=new IntersectionObserver(i=>{for(let a of i)a.isIntersecting&&(r.disconnect(),n.forEach((n,r)=>{let i=t.querySelector(`[data-sidx="${r}"] .stat-glyph`);i&&window.setTimeout(()=>{let t=0,r=window.setInterval(()=>{t++;let a=t>=10?n.val:Math.round(n.val*t/10);i.innerHTML=f(String(a).padStart(2,`0`),10,e.tokens.sodium,{className:`stat-svg`,ariaHidden:!0,bold:!0}),t>=10&&window.clearInterval(r)},80)},r*70)}))},{threshold:.4});r.observe(t),J.routeCleanup.push(()=>r.disconnect())}let i=document.getElementById(`clock-wrap`),a=0;function o(){let e=window.innerWidth;return e>=1440?11:e>=1024?9:e>=768?7:e>=390?5.5:4.5}function s(){let t=new Date,n=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Europe/Athens`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hour12:!1}).formatToParts(t),r=n.find(e=>e.type===`hour`)?.value||`00`,c=n.find(e=>e.type===`minute`)?.value||`00`,l=n.find(e=>e.type===`second`)?.value||`00`,u=o(),d=Math.max(4,Math.floor(u*.7));i.innerHTML=`
      <div class="countdown-row">
        <div class="cd-pair">
          <div class="cd-group">
            ${f(r,u,e.tokens.sodium,{ariaHidden:!0,bold:!0})}
            <span class="t-micro cd-group-label">hours</span>
          </div>
          <div style="margin:0 ${d}px;">${f(`:`,u,e.tokens.sodium,{ariaHidden:!0,bold:!0})}</div>
          <div class="cd-group">
            ${f(c,u,e.tokens.sodium,{ariaHidden:!0,bold:!0})}
            <span class="t-micro cd-group-label">minutes</span>
          </div>
          <div style="margin:0 ${d}px;">${f(`:`,u,e.tokens.sodium,{ariaHidden:!0,bold:!0})}</div>
          <div class="cd-group">
            ${f(l,u,e.tokens.sodium,{ariaHidden:!0,bold:!0})}
            <span class="t-micro cd-group-label">seconds</span>
          </div>
        </div>
      </div>
    `;let p=1e3-Date.now()%1e3+15;a=window.setTimeout(s,p)}s();let c=()=>{window.clearTimeout(a),s()};window.addEventListener(`resize`,c,{passive:!0}),J.routeCleanup.push(()=>{window.clearTimeout(a),window.removeEventListener(`resize`,c)})}function be(){let t=document.getElementById(`studies-cols`);t.innerHTML=e.studyColumns.map(t=>{let n=e.credentials.filter(e=>e.column===t.id).sort((e,t)=>t.yearSort-e.yearSort);return`
        <div class="day-col">
          ${f(t.num,7,e.tokens.ink,{className:`day-num-svg`,ariaHidden:!0,bold:!0})}
          <h3 class="t-lead">${r(t.title)}</h3>
          <p class="t-micro day-doors">${r(t.sub)}</p>
          <div class="day-session-list">
            ${n.map(e=>`
              <a class="day-session-row" href="#/studies" data-track="${r(e.track)}">
                <div class="t-micro tnum">${r(e.date)} · ${r(e.kindLabel)}</div>
                <div class="t-small day-session-title">${r(e.title)}</div>
                <div class="t-micro day-session-meta">
                  <span>${r(e.org)}</span>
                  ${e.credentialId?`<span>· ID ${r(e.credentialId)}</span>`:``}
                </div>
              </a>
            `).join(``)}
          </div>
          <div class="day-col-footer">
            <a class="btn-text t-micro u-anim" href="#/studies">(All credentials)</a>
          </div>
        </div>
      `}).join(``)}function xe(){let t=document.getElementById(`projects-preview-grid`);t.innerHTML=e.projects.map(e=>`
      <figure class="project-card">
        <a class="project-card-link" href="#/projects/${r(e.id)}">
          <canvas class="portrait-canvas" data-pid="${r(e.id)}" role="img" aria-label="Raster emblem for ${r(e.name)}"></canvas>
          <figcaption class="project-card-figcap">
            <p class="t-micro">${r(e.platform)}</p>
            <h3 class="t-lead project-card-name">${r(e.name)}</h3>
            <p class="t-micro project-card-meta">${r(e.summary)}</p>
          </figcaption>
        </a>
      </figure>
    `).join(``),e.projects.forEach(e=>{let n=t.querySelector(`canvas[data-pid="${e.id}"]`);n&&_(n,{id:e.id,imgSrc:e.iconSrc,project:e,pal:e.pal,initialResolution:32,initialQuantized:!e.iconSrc,getMotionOn:()=>J.motionOn,registerCleanup:e=>J.routeCleanup.push(e)})})}function Se(){let n=document.getElementById(`header-logo-link`);if(n.innerHTML=f(e.meta.brand,3,`currentColor`,{perCell:!0,className:`logo-svg`,ariaHidden:!0,bold:!0}),window.matchMedia&&window.matchMedia(`(pointer: fine)`).matches){let e=0;n.addEventListener(`mouseenter`,()=>{if(!J.motionOn)return;let t=Array.from(n.querySelectorAll(`rect`)),r=[[5,0],[-5,0],[0,4],[0,-4],[5,4],[-5,-4]],i=o(Date.now()),a=0;window.clearInterval(e);let s=()=>{a++,a>3?(t.forEach(e=>{e.setAttribute(`x`,String(Number(e.dataset.gx)*5)),e.setAttribute(`y`,String(Number(e.dataset.gy)*4))}),window.clearInterval(e)):t.forEach(e=>{let t=Number(e.dataset.gx)*5,n=Number(e.dataset.gy)*4;if(a===3)e.setAttribute(`x`,String(t)),e.setAttribute(`y`,String(n));else{let a=r[Math.floor(i()*r.length)];e.setAttribute(`x`,String(t+a[0])),e.setAttribute(`y`,String(n+a[1]))}})};s(),e=window.setInterval(s,60)})}let i=document.getElementById(`header-nav`);i.innerHTML=e.nav.map(e=>`<a class="nav-link t-micro u-anim" href="${r(e.href)}">(${r(e.label)})</a>`).join(``);let a=document.getElementById(`menu-nav`);a.innerHTML=e.nav.map(e=>`<a class="t-h1" href="${r(e.href)}">${r(e.label)}</a>`).join(``);let s=document.getElementById(`header-contact-btn`);s&&s.addEventListener(`click`,()=>Y(e.meta.email,s,`Get in touch`));let c=document.getElementById(`menu-contact-btn`);c&&c.addEventListener(`click`,()=>Y(e.meta.email,c,`Copy ${e.meta.email}`));let l=document.getElementById(`site-footer`),u=``;for(let e=0;e<96;e++){let n=t[Math.floor(e/4)%4];u+=`<rect x="${e}" y="0" width="1" height="1" fill="${n}"/>`}let d=new Date().getFullYear();l.innerHTML=`
    <div class="grid">
      <div class="col-full">
        ${f(e.meta.brand,10,e.tokens.sodium,{fluid:!0,className:`footer-logo-svg`,ariaHidden:!0,bold:!0})}
      </div>
    </div>
    <div class="grid footer-cols">
      <div class="footer-block">
        <p class="t-micro footer-block-head">(Who)</p>
        <p class="t-small">${r(e.meta.fullName)}<br>${r(e.meta.role)}<br>${r(e.meta.location)}<br>${r(e.meta.motto)}</p>
      </div>
      <div class="footer-block">
        <p class="t-micro footer-block-head">(Contact &amp; Links)</p>
        <ul class="footer-nav-list">
          <li><a class="btn-text t-small u-anim" href="mailto:${r(e.meta.email)}">${r(e.meta.email)}</a></li>
          <li><a class="btn-text t-small u-anim" href="${r(e.meta.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          <li><a class="btn-text t-small u-anim" href="${r(e.meta.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
          <li><a class="btn-text t-small u-anim" href="${r(e.meta.spotify)}" target="_blank" rel="noopener noreferrer">Georgie ZaXX on Spotify ↗</a></li>
        </ul>
      </div>
      <div class="footer-block">
        <p class="t-micro footer-block-head">(Sections)</p>
        <ul class="footer-nav-list">
          <li><a class="btn-text t-small u-anim" href="#/">(Front page)</a></li>
          ${e.nav.map(e=>`<li><a class="btn-text t-small u-anim" href="${r(e.href)}">(${r(e.label)})</a></li>`).join(``)}
        </ul>
      </div>
      <div class="footer-block">
        <p class="t-micro footer-block-head">(Colophon)</p>
        <p class="t-small">${r(e.copy.colophon)}</p>
      </div>
    </div>
    <div class="grid footer-bottom">
      <p class="footer-honesty t-small">© ${d} ${r(e.meta.fullName)} (gzvs). All rights reserved.</p>
      <p class="footer-ver t-micro">gzvs.github.io</p>
    </div>
    <svg class="footer-staircase" viewBox="0 0 96 1" preserveAspectRatio="none" shape-rendering="crispEdges" aria-hidden="true">${u}</svg>
  `,document.getElementById(`motion-toggle-desktop`).addEventListener(`click`,()=>ue(!J.motionOn)),document.getElementById(`motion-toggle-mobile`).addEventListener(`click`,()=>ue(!J.motionOn)),G.addEventListener(`change`,de),de(),document.querySelector(`.skip-link`).addEventListener(`click`,e=>{e.preventDefault(),document.getElementById(`main`).focus()});let p=document.getElementById(`menu`),m=document.getElementById(`menu-open-btn`),h=document.getElementById(`menu-close-btn`),g=document.querySelectorAll(`.skip-link, #site-header, #main, #site-footer, #top-btn`);function _(e){p.classList.remove(`is-open`),document.documentElement.classList.remove(`menu-open`),m.setAttribute(`aria-expanded`,`false`),g.forEach(e=>{e.inert=!1}),e&&m.focus()}m.addEventListener(`click`,()=>{ge(()=>{p.classList.add(`is-open`),document.documentElement.classList.add(`menu-open`),m.setAttribute(`aria-expanded`,`true`),g.forEach(e=>{e.inert=!0}),h.focus()})}),h.addEventListener(`click`,()=>_(!0)),p.addEventListener(`click`,e=>{e.target.closest(`a`)&&_(!1)}),p.addEventListener(`keydown`,e=>{if(e.key===`Escape`)e.preventDefault(),_(!0);else if(e.key===`Tab`){let t=Array.from(p.querySelectorAll(`a[href], button:not([disabled])`)),n=e.shiftKey?t[0]:t.at(-1),r=e.shiftKey?t.at(-1):t[0];document.activeElement===n&&(e.preventDefault(),r?.focus())}}),document.getElementById(`top-btn`).addEventListener(`click`,()=>{window.scrollTo({top:0,behavior:J.motionOn?`smooth`:`auto`})}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&X()})}var Z=null,Q=null;function Ce(){Z&&Z.disconnect(),Q&&Q.disconnect();let e=document.getElementById(`site-header`),t=document.getElementById(`top-btn`),n=Array.from(document.querySelectorAll(`[data-surface]`)).filter(e=>e.id!==`site-header`&&e.id!==`menu`&&e.id!==`top-btn`),r=t=>{t&&e.setAttribute(`data-surface`,t)},i=e=>{e&&t.setAttribute(`data-surface`,e)},a=()=>{let a=(e.getBoundingClientRect().height||64)+4,o=window.innerHeight-20;for(let e of n){let t=e.getBoundingClientRect();t.top<=a&&t.bottom>=a&&r(e.getAttribute(`data-surface`)),t.top<=o&&t.bottom>=o&&i(e.getAttribute(`data-surface`))}t.classList.toggle(`is-visible`,window.scrollY>=window.innerHeight*.8)};Z=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&r(t.target.getAttribute(`data-surface`))},{rootMargin:`-65px 0px -88% 0px`}),n.forEach(e=>Z.observe(e)),window.addEventListener(`scroll`,a,{passive:!0}),J.routeCleanup.push(()=>window.removeEventListener(`scroll`,a)),a();let o=Array.from(document.querySelectorAll(`.reveal-text, .reveal-block`));J.motionOn?(o.forEach(e=>e.classList.add(`is-pending`)),Q=new IntersectionObserver(e=>{let t=0;for(let n of e)if(n.isIntersecting){let e=n.target,r=Math.min(t,6)*40;t++,window.setTimeout(()=>{e.classList.remove(`is-pending`),e.classList.add(`is-shown`)},r),Q.unobserve(e)}},{threshold:.1}),o.forEach(e=>Q.observe(e))):o.forEach(e=>{e.classList.remove(`is-pending`),e.classList.add(`is-shown`)})}function we(t){let[n,r]=(t||`#/`).replace(/^#/,``).split(`?`),i=new URLSearchParams(r||``).get(`domain`);if(n===``||n===`/`||n===`main`)return{view:`home`,key:`home`};if(n===`about`)return{view:`home`,key:`home:about`,anchor:`about`};if(n===`tech-knowledge`)return{view:`stack`,key:`stack:`};if(e.projects.some(e=>e.id===n))return{view:`project`,param:n,key:`project:`+n};let a=n.split(`/`).filter(Boolean);return a[0]===`projects`&&a.length===1?{view:`projects`,key:`projects`}:a[0]===`projects`&&a.length===2?{view:`project`,param:a[1],key:`project:`+a[1]}:a[0]===`stack`&&a.length===1?{view:`stack`,queryDomain:i,key:`stack:`+(i||``)}:a[0]===`studies`&&a.length===1?{view:`studies`,key:`studies`}:a[0]===`interests`&&a.length===1?{view:`interests`,key:`interests`}:a[0]===`card`&&a.length===1?{view:`card`,key:`card`}:{view:`404`,key:`404`}}function Te(e){let t={projects:`#/projects`,project:`#/projects`,stack:`#/stack`,studies:`#/studies`,interests:`#/interests`,card:`#/card`}[e.view]||``;document.querySelectorAll(`#header-nav a, #menu-nav a`).forEach(e=>{e.getAttribute(`href`)===t?e.setAttribute(`aria-current`,`page`):e.removeAttribute(`aria-current`)})}var Ee=null,De=0,$={state:J,saveCard:le,copyText:Y};function Oe(e,t){let n=document.getElementById(`main`),r=++De,i=()=>{if(r!==De)return;for(;J.routeCleanup.length>0;){let e=J.routeCleanup.pop();try{e&&e()}catch{}}X(),e.view===`home`?ve(n):e.view===`projects`?ae(n,$):e.view===`project`&&e.param?oe(n,e.param,$):e.view===`stack`?B(n,e.queryDomain||null,$):e.view===`studies`?V(n,$):e.view===`interests`?H(n,$):e.view===`card`?U(n,$):W(n),Te(e),Ce();let i=e.anchor?document.getElementById(e.anchor):null;if(i?i.scrollIntoView({behavior:`instant`}):window.scrollTo({top:0,behavior:`instant`}),!t){let e=(i||n).querySelector(`h1, h2`);e&&(e.tabIndex=-1,e.focus({preventScroll:!0}))}};t?i():ge(i)}document.addEventListener(`DOMContentLoaded`,()=>{Se(),_e();let e=we(window.location.hash);Ee=e.key,Oe(e,!0),window.addEventListener(`hashchange`,()=>{let e=we(window.location.hash);e.key!==Ee&&(Ee=e.key,Oe(e,!1))})});