(() => {
  const languageKey = "portfolio-language";
  let language = "pl";
  try { language = localStorage.getItem(languageKey) === "en" ? "en" : "pl"; } catch {}

  const data = {
    "ai-chatbot": {
      title: "AI Chatbot",
      summary: "A character-level language model experiment built with Python and PyTorch.",
      description: [
        "The training script builds a character vocabulary from a local text file and trains a transformer to predict the next character. It reports training and validation loss and generates a sample.",
        "The terminal chat loads saved weights and generates text from the conversation history. Training uses CUDA when available and otherwise runs on the CPU."
      ],
      roles: ["Training and chat scripts.", "Character-level transformer and training.", "Optional GPU acceleration."],
      steps: ["Text file|Characters and training sequences", "PyTorch training|Next-character prediction", "Saved weights|Model and character vocabulary", "Terminal chat|Load the model and generate text"]
    },
    "dashpol": {
      title: "DashPol",
      summary: "A dashboard for the Polish economy and global financial markets.",
      description: [
        "DashPol brings together inflation, unemployment, GDP, exchange rates and market data. It supports asset comparisons, watchlists, sample portfolios, risk metrics and an economic calendar.",
        "A Python backend gathers public data from Eurostat, Statistics Poland, the National Bank of Poland and Yahoo Finance. An HTML, CSS and JavaScript frontend presents charts and tables."
      ],
      roles: ["Retrieves and prepares data and exposes JSON endpoints.", "Builds interactive charts, tables and views.", "Provides European economic indicators.", "Supplies exchange rates and market data."],
      steps: ["Public sources|Economic indicators and market quotes", "Python backend|Fetches, caches and prepares data", "JSON endpoints|Provide data to the interface", "Dashboard|Charts, comparisons and portfolio views"]
    },
    "exchange-lab": {
      title: "Exchange Lab",
      summary: "A C++ matching engine and virtual cryptocurrency trading simulator using Binance market data.",
      description: [
        "The project combines a price-time-priority order book with a paper-trading application for BTC, ETH and SOL. Users start with virtual USDT and can place market orders, buy limits and stop-loss rules.",
        "A C++ server maintains the simulated portfolio while a Vite interface displays prices, charts and trading history. Binance provides public market data; simulated orders stay local."
      ],
      roles: ["Matching engine and simulated trading server.", "Builds and serves the browser interface.", "Supplies public market prices and order-book snapshots."],
      steps: ["Web interface|Orders and portfolio overview", "Simulator API|Handles virtual orders", "Binance market data|Simulates execution using market depth", "Results|Trades and portfolio state"]
    },
    "lol-player-viewer": {
      title: "LoL Player Viewer",
      summary: "A desktop application for exploring League of Legends player statistics using the Riot Games API.",
      description: [
        "Search by Riot ID to view rank, match history, champion statistics and performance charts. The application supports player comparisons, favourites and active-game information.",
        "A Python backend retrieves Riot data while an HTML, CSS and JavaScript interface runs inside a Windows WebView. A Riot API key is required."
      ],
      roles: ["Retrieves and processes player data.", "Renders the desktop interface and charts.", "Provides account, match and live-game information."],
      steps: ["Riot ID|Select a player and region", "Riot Games API|Account, match and live data", "Python backend|Processes the responses", "Desktop interface|Statistics, comparisons and charts"]
    },
    "medcompare": {
      title: "ClinicDaddy (MedCompare)",
      summary: "A Windows application for drug registry and ICD-11 lookup, known interaction checks, and a local evidence assistant using medicinal product documents.",
      description: [
        "ClinicDaddy, formerly MedCompare, is a Windows desktop application in development. It combines Polish medicinal product registry and ICD-11 lookup, active substance browsing, known interaction checks, analysis history and audit logs. It also provides database diagnostics and local SQLite backup and restore.",
        "ChPL Navigator downloads Summary of Product Characteristics (SmPC) PDFs, extracts text, splits it into sections and chunks, and supports export and ingestion into a local knowledge base. The last documented local corpus comprises 6,255 documents, 282,678 chunks and 195,816 unique vectors.",
        "Evidence Assistant uses retrieval-augmented generation (RAG), combining FTS5 full-text search, vector similarity and Reciprocal Rank Fusion. Ollama runs embeddinggemma and qwen3:8b. For resolved medication pairs, the model selects evidence IDs; the application reproduces literal quotations and validates them against permitted sources.",
        "Application logic and SQLite adapters are extracted into libraries shared by WPF and an ASP.NET Core backend. The backend exposes read-only registry and medication suggestion endpoints against a separate database snapshot. Docker Compose runs local Ollama and optionally the API. The project is being prepared for an MVP as a local support tool. An absent interaction record does not establish safety."
      ],
      roles: [
        "Windows client code, application services, shared logic and backend libraries.",
        "Desktop interface and MVVM view models composed through dependency injection.",
        "Local registry, ICD, interactions, SmPC documents, full-text index and separate vector cache.",
        "Extracts text from PDFs before splitting documents into sections and chunks.",
        "Embeddings, hybrid full-text and vector ranking, evidence selection and citation validation. Default models are embeddinggemma and qwen3:8b.",
        "Read-only HTTP endpoints for registry search and medication suggestions over a separate SQLite snapshot.",
        "Runs local Ollama and the optional containerised read-only API.",
        "Contract, repository, parser, retrieval and view-state tests."
      ],
      steps: [
        "WPF interface|XAML views and MVVM commands",
        "Application services|Contracts, query logic and source policy",
        "SQLite and retrieval|SmPCs, FTS5, embeddings and rank fusion",
        "Ollama and validator|Evidence selection, quotations and results",
        "Active SQLite database|Managed by the desktop client",
        "Snapshot exporter|Creates a separate, consistent database copy",
        "ASP.NET Core in Docker|Read-only registry and medication suggestions"
      ]
    },
    "optizak": {
      title: "OptiŻak",
      summary: "A planned platform for optimising students' spending, travel and schedules.",
      description: [
        "OptiŻak is an early-stage plan for a platform combining prices, travel costs, time and user preferences to support everyday decisions.",
        "The proposed modules include shopping basket and route optimisation, scheduling, price maps and receipt processing. The architecture and technology choices remain plans."
      ],
      roles: ["Planned interface for maps, costs and scheduling.", "Planned modular backend and business logic.", "Planned optimisation service and internal API.", "Planned application and spatial database.", "Planned travel time and distance provider.", "Planned reproducible runtime."],
      steps: ["React interface|Needs, budget and time constraints", "ASP.NET Core backend|Collects prices and travel information", "Python optimisation service|Compares options and returns a solution", "Backend and interface|Validate and display the plan"]
    },
    "pdf-ocr-xlsx": {
      title: "PDFtoXLSX",
      summary: "A local OCR tool that converts tables in PDF files into Excel worksheets.",
      description: [
        "The application processes a single PDF or a folder of files. OCR reads scanned pages, Docling detects table structures and each detected table is written to a separate Excel worksheet.",
        "A desktop interface and command-line tool support the workflow. JSON reports contain extracted text, cell positions and warnings; tests cover table reconstruction and XLSX export."
      ],
      roles: ["Coordinates conversion and batch processing.", "Detects tables and their structure.", "Prepares scanned images for OCR.", "Recognises text in scanned pages.", "Writes Excel workbooks."],
      steps: ["PDF files|Individual documents or a folder", "OCR and Docling|Read text and detect tables", "Table reconstruction|Organise rows and columns", "XLSX and JSON|Worksheets and conversion reports"]
    },
    "prognozowanie-grypy": {
      title: "Regional Epidemiological Model",
      summary: "Weekly forecasts of influenza, COVID-19 and RSV across Poland's 16 regions.",
      description: [
        "A HistGradientBoostingRegressor forecasts reported incidence per 100,000 residents for one to eight weeks ahead using public health data.",
        "The project prepares features, runs chronological backtests and exports forecasts and benchmark results. The repository notes that COVID-19 performance and prediction interval calibration need further improvement."
      ],
      roles: ["Prepares data and runs forecasts.", "Trains the forecasting model.", "Evaluates forecasts against historical data."],
      steps: ["Public health data|Weekly reported incidence", "Data preparation|Regional and historical features", "Forecast model|One- to eight-week predictions", "Reports|Forecasts and backtest comparisons"]
    },
    "symulator-wywiadu": {
      title: "Medical Interview Simulator",
      summary: "Practise medical interviews with a virtual patient using a local language model.",
      description: [
        "Choose from 30 synthetic cases, interview a virtual patient by text or voice, order tests and enter a diagnosis to compare with the case record.",
        "FastAPI manages conversations and retrieves cases from SQLite. Bielik runs locally through Ollama, faster-whisper transcribes speech and Piper reads responses aloud. The application also supports Docker."
      ],
      roles: ["Browser interface and interaction.", "Backend and conversation API.", "Stores synthetic cases and source scenarios.", "Runs the local patient language model.", "Transcribes questions and reads responses aloud.", "Packages the application for local deployment."],
      steps: ["Text or voice|Questions from the clinician", "FastAPI backend|Conversation and case data", "Local language model|Patient responses through Ollama", "Results|Tests and diagnosis compared with the case"]
    },
    "vaccindate": {
      title: "VaccinDate",
      summary: "An educational Windows application that estimates vaccination dates from a date of birth.",
      description: [
        "VaccinDate calculates indicative vaccination dates using a schedule stored in a JSON file. Users can filter past and upcoming dates and save a reminder.",
        "A C# WPF interface works with a separate calculator that loads the schedule and performs date calculations."
      ],
      roles: ["Date calculations and application logic.", "Windows desktop interface.", "Stores the vaccination schedule."],
      steps: ["WPF form|Date of birth", "C# calculator|Reads the JSON schedule and calculates dates", "Results|Past and upcoming vaccination dates"]
    },
    "reactshopify": {
      title: "React Shopify",
      summary: "A frontend project exploring an online shop interface.",
      description: ["The interface includes a catalogue, product pages, a shopping cart and a sales view with shared navigation and footer.", "React divides the interface into reusable components, TypeScript describes the data and Vite runs and builds the application."],
      roles: ["Builds the interface."],
      steps: ["Browser|User interface"]
    }
  };

  function setText(selector, value, root = document) {
    const element = root.querySelector(selector);
    if (element && value !== undefined) element.textContent = value;
  }
  function replaceTextNodes(mapping) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const key = node.nodeValue.trim().replace(/\s+/g, " ");
      if (Object.hasOwn(mapping, key)) node.nodeValue = node.nodeValue.replace(node.nodeValue.trim(), mapping[key]);
    }
  }
  function applyEnglish() {
    document.documentElement.lang = "en";
    if (location.pathname.endsWith("index.html") || location.pathname.endsWith("/")) document.title = "Project Portfolio";
    if (location.pathname.endsWith("o-mnie.html")) document.title = "About | Portfolio";
    if (location.pathname.endsWith("muzyka.html")) document.title = "Music | Portfolio";
    document.querySelectorAll('[aria-label="Szybkie filtry technologii"]').forEach(el => el.setAttribute("aria-label", "Quick technology filters"));
    document.querySelectorAll('[aria-label="Kontakt"]').forEach(el => el.setAttribute("aria-label", "Contact"));
    document.querySelectorAll('[aria-label="Nawigacja główna"]').forEach(el => el.setAttribute("aria-label", "Main navigation"));
    document.querySelectorAll('[aria-label="Motyw kolorystyczny"]').forEach(el => el.setAttribute("aria-label", "Colour theme"));
    document.querySelectorAll('[aria-label="Jasny motyw"]').forEach(el => el.setAttribute("aria-label", "Light theme"));
    document.querySelectorAll('[aria-label="Ciemny motyw"]').forEach(el => el.setAttribute("aria-label", "Dark theme"));
    replaceTextNodes({
      "O mnie":"About", "Projekty":"Projects", "Technologie":"Technologies", "Kontakt":"Contact",
      "Muzyka":"Music", "Wszystkie projekty":"All projects", "Wróć do projektów":"Back to projects",
      "Wróć do portfolio":"Back to portfolio", "Wróć na górę":"Back to top", "Zobacz projekty":"View projects",
      "Na początek":"Featured projects", "Szukaj projektu":"Search projects", "Technologia":"Technology",
      "Wszystkie technologie":"All technologies", "Wyczyść filtry":"Clear filters", "Wszystkie":"All",
      "Kod na GitHubie":"View code on GitHub", "Zobacz wynik na GitHubie":"View GitHub Actions run", "Repozytorium i plan rozwoju":"Repository and development plan",
      "O projekcie":"About the project", "Odczytowe API":"Read-only API", "Dokumentacja techniczna":"Technical documentation", "Stos technologiczny":"Technology stack",
      "Technologie i ich rola":"Technologies and their roles", "Planowane technologie i ich rola":"Planned technologies and their roles",
      "Rola w projekcie":"Role in the project", "Schemat architektury":"Architecture",
      "Planowany przepływ danych":"Planned data flow", "Weryfikacja kodu":"Code verification",
      "Gotowy do demonstracji":"Ready for demonstration", "Regionalny model epidemiologiczny":"Regional Epidemiological Model", "Planowany stos technologiczny":"Planned technology stack", "Wybrane języki, biblioteki i narzędzia użyte w projektach.":"Selected languages, libraries and tools used in the projects.", "Prototyp":"Prototype", "Prace zakończone":"Complete", "Prace trwają":"In progress", "Planowanie":"Planning"
    });
    const mainTitle = document.querySelector(".hero-layout h1");
    if (mainTitle) mainTitle.innerHTML = "Project <span>portfolio</span>";
    setText(".hero-intro", "I build web and desktop applications that combine API integrations, data automation and machine learning. For now, my projects are non-commercial.");
    const featured = document.querySelectorAll(".featured-grid small");
    const featuredText = [
      "A C++ matching engine and cryptocurrency trading simulator using Binance market data.",
      "A Windows application combining drug registry lookup, interaction checks and hybrid evidence retrieval from medicinal product documents.",
      "Forecasts of influenza, COVID-19 and RSV across Poland's regions for up to eight weeks."
    ];
    featured.forEach((element, index) => { if (featuredText[index]) element.textContent = featuredText[index]; });
    const query = document.querySelector("#project-query");
    if (query) query.placeholder = "e.g. OCR or Python";
    document.querySelectorAll(".project-list article").forEach(card => {
      const link = card.querySelector(".project-title");
      const key = link?.getAttribute("href")?.split("/").pop().replace(".html", "");
      const item = data[key];
      if (!item) return;
      link.textContent = item.title;
      setText(".project-copy p", item.summary, card);
    });
    setText(".portfolio-extras p", "Find my code and professional profiles.");
    setText(".music-label", "Music for coding");
    const spotifyFrame = document.querySelector(".music-player iframe");
    if (spotifyFrame) spotifyFrame.title = "Localhost:music — Spotify playlist";
    setText(".music-copy p:not(.music-label)", "Music is an important part of programming for me. It helps me focus, lifts my mood and keeps me creative.");
    const spotify = document.querySelector(".music-copy .button");
    if (spotify) spotify.textContent = "Open in Spotify";
    setText(".profile-copy h1", "Yes, that's me");
    setText(".profile-copy > p", "I study economics at the University of Warsaw and teach programming. My projects bring together software, data analysis, medicine and finance.");
    setText(".profile-projects", "View my projects");
    const about = document.querySelectorAll(".about-grid .about-card");
    const aboutData = [
      ["Student Research Group", [["Group", "Student research group at the Department of Infectious Diseases, Tropical Diseases and Hepatology, Medical University of Warsaw."], ["Involvement", "Member since 2026. I contribute to interdisciplinary work and am writing a paper with colleagues."]]],
      ["Experience", [["Since July 2026", "Programming instructor at Giganci Programowania. I teach children and teenagers, help them build projects, diagnose errors and learn good programming practices in C# and Python."], ["July–November 2025", "Call centre consultant at Databroker. I assisted customers in English by phone and email, prepared training materials, onboarded colleagues, reviewed CCTV and handled complaints."]]],
      ["Interests", [["Technology", "Programming, data analysis and applications of computing in medicine."], ["Economics", "Financial markets and applied mathematics."], ["Away from the computer", "Swimming and bodybuilding."]]]
    ];
    about.forEach((section, index) => {
      const entry = aboutData[index]; if (!entry) return;
      const heading = section.querySelector("h2"); if (heading) { const icon = heading.querySelector(".about-icon"); heading.textContent = ""; if (icon) heading.append(icon, " "); heading.append(entry[0]); }
      section.querySelectorAll("tr").forEach((row, i) => { if (!entry[1][i]) return; setText("th", entry[1][i][0], row); setText("td", entry[1][i][1], row); });
    });
    const page = location.pathname.split("/").pop().replace(".html", "");
    const item = data[page];
    if (item) {
      document.title = item.title + " | Portfolio";
      setText(".project-hero h1", item.title);
      setText(".project-hero p", item.summary);
      const paragraphs = document.querySelectorAll(".project-description p");
      paragraphs.forEach((p, index) => { if (item.description[index]) p.textContent = item.description[index]; else p.hidden = true; });
      document.querySelectorAll(".tech-table tbody th").forEach(header => { header.textContent = header.textContent.replace(/\s+i\s+/g, " and ").replace(/\s+lub\s+/g, " or "); });
      const cells = document.querySelectorAll(".tech-table tbody td");
      cells.forEach((cell, index) => { cell.textContent = item.roles[index] || "Supports this part of the application."; });
      const steps = document.querySelectorAll(".architecture-flow li");
      steps.forEach((step, index) => { const parts = item.steps[index]?.split("|"); if (!parts) { step.hidden = true; return; } setText("strong", parts[0], step); setText("span", parts[1], step); });
      const note = document.querySelector(".architecture-note");
      if (page === "reactshopify") { const legacyRoles = ["Reusable interface components for product cards, navigation and cart.", "Types for data and component properties.", "Development server and static production build."]; document.querySelectorAll(".tech-list dd").forEach((element, index) => { if (legacyRoles[index]) element.textContent = legacyRoles[index]; }); }
      if (note) { const notes = { "medcompare": "SmPC PDFs are imported into the local knowledge base. Core and SQLite libraries are shared by the WPF client and HTTP backend.", "optizak": "The planned MVP uses an internal REST API. The backend manages persistent state and reservations.", "exchange-lab": "The diagram shows paper trading using Binance data. The project also includes a separate matching engine with its own order book.", "symulator-wywiadu": "YAML scenarios are imported into SQLite. On macOS, the containerised backend connects to Ollama running on the host." }; if (notes[page]) note.textContent = notes[page]; }
      const checks = document.querySelector(".project-checks p");
      if (checks) { const checkDescriptions = { "dashpol": "A regression test checks that other indicators remain available when one data source fails.", "exchange-lab": "GitHub Actions builds the engine on Windows and runs order-book, event-replay and paper-trading tests.", "lol-player-viewer": "Tests cover combined match-history filters for game mode, result and champion, as well as result ordering.", "pdf-ocr-xlsx": "GitHub Actions runs 12 tests, including workbook export and table reconstruction.", "prognozowanie-grypy": "GitHub Actions runs 11 tests, including data chronology and running the program outside its project directory.", "symulator-wywiadu": "Tests use mock model responses to check conversation handling and the message shown when Ollama is unavailable.", "vaccindate": "GitHub Actions checks that the WPF application builds in Release configuration on Windows." }; if (checkDescriptions[page]) checks.textContent = checkDescriptions[page]; }
    }
  }

  function start() {
    const nav = document.querySelector("header nav");
    if (!nav) return;
    const switcher = document.createElement("div");
    switcher.className = "language-switch";
    switcher.setAttribute("role", "group");
    switcher.setAttribute("aria-label", "Language / Język");
    for (const choice of ["pl", "en"]) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = choice.toUpperCase();
      button.setAttribute("aria-pressed", String(choice === language));
      button.setAttribute("aria-label", choice === "pl" ? "Polski" : "English");
      button.addEventListener("click", () => {
        if (choice === language) return;
        try { localStorage.setItem(languageKey, choice); } catch {}
        const url = new URL(location.href);
        url.searchParams.set("lang", choice);
        location.assign(url.href);
      });
      switcher.append(button);
    }
    const requested = new URLSearchParams(location.search).get("lang");
    if (requested === "pl" || requested === "en") {
      language = requested;
      try { localStorage.setItem(languageKey, language); } catch {}
      switcher.querySelectorAll("button").forEach((button, index) => button.setAttribute("aria-pressed", String(["pl", "en"][index] === language)));
      const url = new URL(location.href);
      url.searchParams.delete("lang");
      try { history.replaceState(null, "", url.pathname + url.search + url.hash); } catch {}
    }
    nav.append(switcher);
    if (language === "en") applyEnglish();
    window.portfolioLanguage = language;
  }
  start();
})();