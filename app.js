const translations = {
  en: {
    heroEyebrow: "India-focused market intelligence",
    heroTitle: "Trade, research, and monitor NSE, MCX, and Sensex movements from one clean dashboard.",
    heroText: "A TradingView-inspired frontend for traders and analysts with live market cards, chart automation, multilingual access, and a research library for videos and files.",
    heroPrimary: "Open research hub",
    heroSecondary: "See platform overview",
    marketsEyebrow: "Markets at a glance",
    marketsTitle: "Realtime watchlist with research-first context",
    chartEyebrow: "Chart engine",
    chartTitle: "Adaptive pulse chart",
    insightsEyebrow: "Automation layer",
    insightsTitle: "API pipeline for exchange feeds",
    insight1: "NSE index adapter with direct endpoint and proxy-ready fallback.",
    insight2: "MCX commodity cards prepared for market watch syncing.",
    insight3: "Sensex block ready for BSE-backed updates.",
    insight4: "Graceful demo data when the browser is blocked by CORS or feed licensing.",
    aboutEyebrow: "About the platform",
    aboutTitle: "Built for research teams, trading desks, and market educators.",
    aboutText1: "This interface is designed to feel like a modern market terminal: dense but readable, fast to scan, and ready for charts, watchlists, reports, and educational media.",
    aboutText2: "It supports multilingual navigation, a login flow, content management sections for research material, and a chart layer you can connect to official or licensed exchange data.",
    stackEyebrow: "What is included",
    stack1Title: "TradingView-inspired shell",
    stack1Text: "Hero dashboard, market widgets, dark terminal cards, and responsive chart areas.",
    stack2Title: "Research workspace",
    stack2Text: "Featured videos, downloadable files, editorial highlights, and topic filters.",
    stack3Title: "Exchange integration model",
    stack3Text: "Client-side adapters plus proxy-ready hooks for NSE, MCX, and Sensex sources.",
    researchEyebrow: "Research hub",
    researchTitle: "Publish video briefings and market files in one searchable space",
  },
  hi: {
    heroEyebrow: "भारत-केंद्रित मार्केट इंटेलिजेंस",
    heroTitle: "एक साफ डैशबोर्ड से NSE, MCX और Sensex को ट्रैक, रिसर्च और मॉनिटर करें।",
    heroText: "ट्रेडर्स और एनालिस्ट्स के लिए TradingView-प्रेरित फ्रंटएंड जिसमें लाइव मार्केट कार्ड्स, चार्ट ऑटोमेशन, मल्टीलिंगुअल एक्सेस और वीडियो व फाइल्स के लिए रिसर्च लाइब्रेरी शामिल है।",
    heroPrimary: "रिसर्च हब खोलें",
    heroSecondary: "प्लेटफॉर्म देखें",
    marketsEyebrow: "मार्केट एक नज़र में",
    marketsTitle: "रिसर्च-केंद्रित रीयलटाइम वॉचलिस्ट",
    chartEyebrow: "चार्ट इंजन",
    chartTitle: "एडैप्टिव पल्स चार्ट",
    insightsEyebrow: "ऑटोमेशन लेयर",
    insightsTitle: "एक्सचेंज फीड्स के लिए API पाइपलाइन",
    insight1: "डायरेक्ट एंडपॉइंट और प्रॉक्सी-रेडी फॉलबैक वाला NSE एडैप्टर।",
    insight2: "मार्केट वॉच सिंक के लिए तैयार MCX कमोडिटी कार्ड्स।",
    insight3: "BSE आधारित अपडेट्स के लिए तैयार Sensex ब्लॉक।",
    insight4: "CORS या लाइसेंसिंग ब्लॉक होने पर डेमो डेटा फॉलबैक।",
    aboutEyebrow: "प्लेटफॉर्म के बारे में",
    aboutTitle: "रिसर्च टीम्स, ट्रेडिंग डेस्क्स और मार्केट एजुकेटर्स के लिए बनाया गया।",
    aboutText1: "यह इंटरफेस आधुनिक मार्केट टर्मिनल जैसा अनुभव देने के लिए डिज़ाइन किया गया है: पढ़ने योग्य, तेज़ और चार्ट्स, वॉचलिस्ट्स, रिपोर्ट्स व एजुकेशनल मीडिया के लिए तैयार।",
    aboutText2: "इसमें मल्टीलिंगुअल नेविगेशन, लॉगिन फ्लो, रिसर्च कंटेंट सेक्शन और चार्ट लेयर है जिसे आप ऑफिशियल या लाइसेंस्ड डेटा से जोड़ सकते हैं।",
    stackEyebrow: "क्या शामिल है",
    stack1Title: "TradingView-प्रेरित शेल",
    stack1Text: "हीरो डैशबोर्ड, मार्केट विजेट्स, डार्क टर्मिनल कार्ड्स और रिस्पॉन्सिव चार्ट एरिया।",
    stack2Title: "रिसर्च वर्कस्पेस",
    stack2Text: "फीचर्ड वीडियो, डाउनलोडेबल फाइल्स, एडिटोरियल हाइलाइट्स और टॉपिक फिल्टर्स।",
    stack3Title: "एक्सचेंज इंटीग्रेशन मॉडल",
    stack3Text: "NSE, MCX और Sensex के लिए क्लाइंट-साइड एडैप्टर्स और प्रॉक्सी-रेडी हुक्स।",
    researchEyebrow: "रिसर्च हब",
    researchTitle: "वीडियो ब्रीफिंग्स और मार्केट फाइल्स को एक सर्चेबल स्पेस में प्रकाशित करें",
  },
};

const researchItems = [
  {
    type: "Video briefing",
    title: "Morning opening bell setup",
    description: "A template card for pre-market research videos, macro framing, and risk levels for the session.",
    meta: "12 min watch",
  },
  {
    type: "Research file",
    title: "NSE sector rotation note",
    description: "Attach PDFs, spreadsheets, or strategy notes for equity and derivatives coverage.",
    meta: "PDF / XLSX ready",
  },
  {
    type: "Commodity desk",
    title: "MCX crude and bullion tracker",
    description: "Designed for commodity briefings with support zones, event notes, and price snapshots.",
    meta: "Live feed slot",
  },
  {
    type: "Macro update",
    title: "Weekly Sensex breadth review",
    description: "Summarize participation, leaders, laggards, and institutional flow in a visual research card.",
    meta: "Slide deck ready",
  },
  {
    type: "Strategy clip",
    title: "Breakout strategy library",
    description: "Store educational clips for chart patterns, momentum entries, and trade management workflows.",
    meta: "Video archive",
  },
  {
    type: "Model output",
    title: "Automated price snapshot",
    description: "Use this area for generated summaries, signal notes, or exported data from your backend.",
    meta: "API connected",
  },
];

const demoSeries = {
  nifty50: [22110, 22145, 22120, 22190, 22230, 22210, 22285, 22320, 22310, 22375, 22330, 22390],
  sensex: [73010, 73140, 73110, 73320, 73460, 73390, 73510, 73680, 73710, 73830, 73775, 73940],
  gold: [68200, 68340, 68410, 68360, 68540, 68630, 68600, 68720, 68860, 68910, 68810, 68980],
  crudeoil: [6020, 6050, 6038, 6082, 6114, 6098, 6125, 6146, 6160, 6178, 6155, 6189],
};

const fallbackMarkets = [
  { key: "nifty50", name: "Nifty 50", exchange: "NSE", price: 22390.4, change: 154.25, percent: 0.69, series: demoSeries.nifty50, note: "Official direct feed when available" },
  { key: "sensex", name: "Sensex", exchange: "BSE", price: 73940.15, change: 412.6, percent: 0.56, series: demoSeries.sensex, note: "Proxy recommended for live BSE sync" },
  { key: "gold", name: "Gold", exchange: "MCX", price: 68980, change: 520, percent: 0.76, series: demoSeries.gold, note: "Commodity watch ready" },
  { key: "crudeoil", name: "Crude Oil", exchange: "MCX", price: 6189, change: 74, percent: 1.21, series: demoSeries.crudeoil, note: "Energy contract slot" },
];

const state = {
  language: "en",
  markets: fallbackMarkets,
};

function formatNumber(value) {
  return new Intl.NumberFormat("en-IN", { maximumFractionDigits: 2 }).format(value);
}

function renderHighlights() {
  const container = document.getElementById("marketHighlights");
  container.innerHTML = state.markets
    .slice(0, 4)
    .map((market) => `
      <article class="mini-card">
        <span class="market-meta">${market.exchange}</span>
        <strong>${market.name}</strong>
        <p class="market-price">${formatNumber(market.price)}</p>
        <span class="delta ${market.change >= 0 ? "is-up" : "is-down"}">
          ${market.change >= 0 ? "+" : ""}${formatNumber(market.change)} (${market.percent.toFixed(2)}%)
        </span>
      </article>
    `)
    .join("");
}

function createSparkline(series, isPositive) {
  const max = Math.max(...series);
  const min = Math.min(...series);
  const range = max - min || 1;
  const points = series
    .map((value, index) => {
      const x = (index / (series.length - 1)) * 100;
      const y = 100 - ((value - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return `
    <svg class="sparkline" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="spark-${isPositive ? "up" : "down"}" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="${isPositive ? "#9cffb0" : "#ff6b81"}" stop-opacity="0.35"></stop>
          <stop offset="100%" stop-color="${isPositive ? "#9cffb0" : "#ff6b81"}" stop-opacity="0"></stop>
        </linearGradient>
      </defs>
      <polyline fill="none" stroke="${isPositive ? "#9cffb0" : "#ff6b81"}" stroke-width="3" points="${points}"></polyline>
    </svg>
  `;
}

function renderWatchlist() {
  const watchlist = document.getElementById("watchlist");
  watchlist.innerHTML = state.markets
    .map((market) => `
      <article class="market-card">
        <header>
          <div>
            <span class="market-meta">${market.exchange}</span>
            <strong>${market.name}</strong>
          </div>
          <span class="tag">${market.note}</span>
        </header>
        <p class="market-price">${formatNumber(market.price)}</p>
        <div class="market-change ${market.change >= 0 ? "is-up" : "is-down"}">
          ${market.change >= 0 ? "+" : ""}${formatNumber(market.change)} / ${market.percent.toFixed(2)}%
        </div>
        <p class="market-meta">Last sync: ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
        ${createSparkline(market.series, market.change >= 0)}
      </article>
    `)
    .join("");
}

function renderResearch() {
  const grid = document.getElementById("researchGrid");
  grid.innerHTML = researchItems
    .map((item) => `
      <article class="research-card">
        <header>
          <div>
            <span class="research-type">${item.type}</span>
            <h3>${item.title}</h3>
          </div>
          <span class="tag">${item.meta}</span>
        </header>
        <p>${item.description}</p>
        <div class="actions">
          <button type="button" class="ghost-button">Preview</button>
          <button type="button" class="ghost-button">Open</button>
        </div>
      </article>
    `)
    .join("");
}

function drawChart() {
  const canvas = document.getElementById("marketChart");
  const ctx = canvas.getContext("2d");
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = rect.width * ratio;
  canvas.height = 360 * ratio;
  ctx.scale(ratio, ratio);

  const width = rect.width;
  const height = 360;

  ctx.clearRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(157, 176, 211, 0.12)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 6; i += 1) {
    const y = 28 + i * ((height - 56) / 5);
    ctx.beginPath();
    ctx.moveTo(18, y);
    ctx.lineTo(width - 18, y);
    ctx.stroke();
  }

  const chartSeries = [
    { values: state.markets[0]?.series || demoSeries.nifty50, color: "#9cffb0" },
    { values: state.markets[1]?.series || demoSeries.sensex, color: "#43d0ff" },
    { values: state.markets[2]?.series || demoSeries.gold, color: "#ffb44c" },
  ];

  chartSeries.forEach(({ values, color }) => {
    const max = Math.max(...values);
    const min = Math.min(...values);
    const range = max - min || 1;

    ctx.beginPath();
    values.forEach((value, index) => {
      const x = 26 + (index / (values.length - 1)) * (width - 52);
      const y = height - 28 - ((value - min) / range) * (height - 72);
      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.stroke();
    ctx.shadowBlur = 0;
  });
}

function applyTranslations(language) {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (translations[language][key]) {
      node.textContent = translations[language][key];
    }
  });
}

function setActiveRoute() {
  const route = window.location.hash.replace("#", "") || "home";
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("is-visible", page.dataset.page === route);
  });
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.route === route);
  });
}

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

function withSyntheticSeries(price, change, baseSeries) {
  const shift = price - baseSeries[baseSeries.length - 1];
  return baseSeries.map((value, index) => Number((value + shift + index * (change / 20)).toFixed(2)));
}

async function loadMarkets() {
  try {
    const nsePayload = await fetchJson("https://www.nseindia.com/api/allIndices", {
      headers: { accept: "application/json" },
      credentials: "include",
    });

    const nifty = nsePayload.data.find((item) => item.index === "NIFTY 50");
    const goldFallback = fallbackMarkets.find((item) => item.key === "gold");
    const crudeFallback = fallbackMarkets.find((item) => item.key === "crudeoil");
    const sensexFallback = fallbackMarkets.find((item) => item.key === "sensex");

    if (nifty) {
      state.markets = [
        {
          key: "nifty50",
          name: "Nifty 50",
          exchange: "NSE",
          price: Number(nifty.last),
          change: Number(nifty.change),
          percent: Number(nifty.percentChange),
          series: withSyntheticSeries(Number(nifty.last), Number(nifty.change), demoSeries.nifty50),
          note: "Live from NSE direct endpoint",
        },
        sensexFallback,
        goldFallback,
        crudeFallback,
      ];
    }
  } catch (error) {
    console.warn("Using fallback market data.", error);
    state.markets = fallbackMarkets;
  }

  renderHighlights();
  renderWatchlist();
  drawChart();
}

function initLanguage() {
  const select = document.getElementById("languageSelect");
  select.addEventListener("change", (event) => {
    state.language = event.target.value;
    applyTranslations(state.language);
  });
}

function initLogin() {
  const modal = document.getElementById("loginModal");
  const button = document.getElementById("loginButton");
  const form = document.getElementById("loginForm");

  button.addEventListener("click", () => {
    if (typeof modal.showModal === "function") {
      modal.showModal();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById("emailInput").value;
    button.textContent = email ? `Logged in: ${email.split("@")[0]}` : "Logged in";
    modal.close();
  });
}

function initEvents() {
  window.addEventListener("hashchange", setActiveRoute);
  window.addEventListener("resize", drawChart);
  document.getElementById("refreshButton").addEventListener("click", loadMarkets);
}

function init() {
  applyTranslations(state.language);
  renderResearch();
  renderHighlights();
  renderWatchlist();
  setActiveRoute();
  initLanguage();
  initLogin();
  initEvents();
  loadMarkets();
  setInterval(loadMarkets, 60000);
}

document.addEventListener("DOMContentLoaded", init);
