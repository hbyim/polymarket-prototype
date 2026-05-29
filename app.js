const markets = [
  {
    id: "btc-110",
    category: "Crypto",
    symbol: "₿",
    title: "Will Bitcoin close above $110,000 on June 30?",
    description:
      "Resolves to Yes if the BTC/USD reference price is greater than 110,000 at the specified market close.",
    yes: 0.64,
    volume: "$18.4M",
    liquidity: "$820K",
    end: "Jun 30",
    trend: [41, 43, 45, 48, 44, 51, 55, 53, 59, 61, 64],
  },
  {
    id: "fed-cut",
    category: "Economy",
    symbol: "⌁",
    title: "Will the Fed cut rates at the June meeting?",
    description:
      "Tracks the next FOMC policy decision. Market resolves on the announced target rate range.",
    yes: 0.31,
    volume: "$9.7M",
    liquidity: "$410K",
    end: "Jun 18",
    trend: [36, 34, 32, 35, 33, 29, 27, 28, 30, 32, 31],
  },
  {
    id: "ai-bill",
    category: "Politics",
    symbol: "AI",
    title: "Will a federal AI safety bill pass the Senate before August?",
    description:
      "Resolves to Yes if the Senate passes a bill primarily regulating frontier AI systems before August 1.",
    yes: 0.44,
    volume: "$6.1M",
    liquidity: "$265K",
    end: "Aug 1",
    trend: [22, 25, 28, 31, 37, 39, 42, 40, 43, 46, 44],
  },
  {
    id: "ucl-goals",
    category: "Sports",
    symbol: "⚽",
    title: "Champions League final: over 2.5 total goals?",
    description:
      "Resolves based on total goals scored in regulation and stoppage time. Extra time is excluded.",
    yes: 0.58,
    volume: "$12.9M",
    liquidity: "$670K",
    end: "Final whistle",
    trend: [52, 51, 54, 55, 57, 56, 60, 62, 59, 57, 58],
  },
  {
    id: "movie-billion",
    category: "Culture",
    symbol: "★",
    title: "Will the summer's top film pass $1B worldwide?",
    description:
      "Resolves to Yes if any film released between May and August crosses $1B global box office by year end.",
    yes: 0.72,
    volume: "$2.3M",
    liquidity: "$130K",
    end: "Dec 31",
    trend: [63, 65, 66, 69, 70, 68, 71, 73, 72, 74, 72],
  },
  {
    id: "eth-etf",
    category: "Crypto",
    symbol: "Ξ",
    title: "Will ETH outperform BTC this month?",
    description:
      "Resolves to Yes if ETH/USD percentage return exceeds BTC/USD percentage return for the calendar month.",
    yes: 0.49,
    volume: "$7.5M",
    liquidity: "$390K",
    end: "Month end",
    trend: [46, 48, 50, 52, 51, 47, 45, 48, 50, 49, 49],
  },
];

const portfolio = [
  { label: "BTC above $110k", side: "Yes", value: "$1,820", pnl: "+$246" },
  { label: "Fed cut in June", side: "No", value: "$1,140", pnl: "+$88" },
  { label: "AI bill passes Senate", side: "Yes", value: "$760", pnl: "-$42" },
];

const categories = ["All", ...new Set(markets.map((market) => market.category))];

let selectedCategory = "All";
let selectedMarket = markets[0];
let selectedSide = "Yes";

const els = {
  searchInput: document.querySelector("#searchInput"),
  categoryTabs: document.querySelector("#categoryTabs"),
  marketList: document.querySelector("#marketList"),
  detailCategory: document.querySelector("#detailCategory"),
  detailVolume: document.querySelector("#detailVolume"),
  detailTitle: document.querySelector("#detailTitle"),
  detailDescription: document.querySelector("#detailDescription"),
  yesPrice: document.querySelector("#yesPrice"),
  noPrice: document.querySelector("#noPrice"),
  yesButton: document.querySelector("#yesButton"),
  noButton: document.querySelector("#noButton"),
  ticketSide: document.querySelector("#ticketSide"),
  ticketPrice: document.querySelector("#ticketPrice"),
  amountInput: document.querySelector("#amountInput"),
  leaderboardButton: document.querySelector("#leaderboardButton"),
  connectButton: document.querySelector("#connectButton"),
  sharesOutput: document.querySelector("#sharesOutput"),
  payoutOutput: document.querySelector("#payoutOutput"),
  returnOutput: document.querySelector("#returnOutput"),
  orderMessage: document.querySelector("#orderMessage"),
  placeOrderButton: document.querySelector("#placeOrderButton"),
  portfolioList: document.querySelector("#portfolioList"),
  oddsChart: document.querySelector("#oddsChart"),
};

function formatCents(probability) {
  return `${Math.round(probability * 100)}¢`;
}

function activePrice() {
  return selectedSide === "Yes" ? selectedMarket.yes : 1 - selectedMarket.yes;
}

function filteredMarkets() {
  const query = els.searchInput.value.trim().toLowerCase();
  return markets.filter((market) => {
    const inCategory = selectedCategory === "All" || market.category === selectedCategory;
    const inSearch =
      market.title.toLowerCase().includes(query) ||
      market.category.toLowerCase().includes(query) ||
      market.description.toLowerCase().includes(query);
    return inCategory && inSearch;
  });
}

function syncSelectedMarket() {
  const list = filteredMarkets();
  if (list.length && !list.some((market) => market.id === selectedMarket.id)) {
    selectedMarket = list[0];
    selectedSide = "Yes";
  }
  return list;
}

function renderCategories() {
  els.categoryTabs.innerHTML = categories
    .map(
      (category) =>
        `<button type="button" class="${category === selectedCategory ? "active" : ""}" data-category="${category}">${category}</button>`,
    )
    .join("");
}

function renderMarkets() {
  const list = syncSelectedMarket();
  els.marketList.innerHTML = list
    .map(
      (market) => `
        <button class="market-card ${market.id === selectedMarket.id ? "active" : ""}" type="button" data-market="${market.id}">
          <span class="market-visual">${market.symbol}</span>
          <span class="market-copy">
            <span class="market-meta">
              <span class="pill">${market.category}</span>
              <span class="pill">Ends ${market.end}</span>
            </span>
            <h3>${market.title}</h3>
            <span class="market-stats">
              <span>Vol ${market.volume}</span>
              <span>Liq ${market.liquidity}</span>
            </span>
          </span>
          <span class="probability">
            <strong>${Math.round(market.yes * 100)}%</strong>
            <span>Yes</span>
          </span>
        </button>
      `,
    )
    .join("");

  if (!list.length) {
    els.marketList.innerHTML = `<div class="activity-line"><span>No markets match this search.</span><strong>0</strong></div>`;
  }
}

function drawChart() {
  const canvas = els.oddsChart;
  const context = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const padding = 28;
  const values = selectedMarket.trend;
  const max = 90;
  const min = 10;

  context.clearRect(0, 0, width, height);
  context.fillStyle = "#091018";
  context.fillRect(0, 0, width, height);

  context.strokeStyle = "rgba(148, 163, 184, 0.18)";
  context.lineWidth = 1;
  for (let i = 0; i < 4; i += 1) {
    const y = padding + (i * (height - padding * 2)) / 3;
    context.beginPath();
    context.moveTo(padding, y);
    context.lineTo(width - padding, y);
    context.stroke();
  }

  const points = values.map((value, index) => {
    const x = padding + (index * (width - padding * 2)) / (values.length - 1);
    const y = height - padding - ((value - min) / (max - min)) * (height - padding * 2);
    return { x, y };
  });

  const gradient = context.createLinearGradient(0, padding, 0, height - padding);
  gradient.addColorStop(0, "rgba(24, 201, 139, 0.32)");
  gradient.addColorStop(1, "rgba(24, 201, 139, 0)");

  context.beginPath();
  points.forEach((point, index) => {
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  });
  context.lineTo(width - padding, height - padding);
  context.lineTo(padding, height - padding);
  context.closePath();
  context.fillStyle = gradient;
  context.fill();

  context.beginPath();
  points.forEach((point, index) => {
    if (index === 0) context.moveTo(point.x, point.y);
    else context.lineTo(point.x, point.y);
  });
  context.strokeStyle = "#18c98b";
  context.lineWidth = 4;
  context.lineJoin = "round";
  context.lineCap = "round";
  context.stroke();

  const last = points.at(-1);
  context.beginPath();
  context.arc(last.x, last.y, 7, 0, Math.PI * 2);
  context.fillStyle = "#18c98b";
  context.fill();
  context.fillStyle = "#c8d3df";
  context.font = "20px Inter, sans-serif";
  context.fillText(`${Math.round(selectedMarket.yes * 100)}%`, last.x - 52, last.y - 16);
}

function renderDetail() {
  els.detailCategory.textContent = selectedMarket.category;
  els.detailVolume.textContent = `${selectedMarket.volume} traded`;
  els.detailTitle.textContent = selectedMarket.title;
  els.detailDescription.textContent = selectedMarket.description;
  els.yesPrice.textContent = formatCents(selectedMarket.yes);
  els.noPrice.textContent = formatCents(1 - selectedMarket.yes);
  els.yesButton.classList.toggle("selected", selectedSide === "Yes");
  els.noButton.classList.toggle("selected", selectedSide === "No");
  drawChart();
  renderTicket();
}

function renderTicket() {
  const amount = Math.max(Number(els.amountInput.value) || 0, 0);
  const price = activePrice();
  const shares = price > 0 ? amount / price : 0;
  const payout = shares;
  const possibleReturn = payout - amount;

  els.ticketSide.textContent = `Buy ${selectedSide}`;
  els.ticketPrice.textContent = formatCents(price);
  els.sharesOutput.textContent = shares.toFixed(2);
  els.payoutOutput.textContent = `$${payout.toFixed(2)}`;
  els.returnOutput.textContent = `$${possibleReturn.toFixed(2)}`;
}

function renderPortfolio() {
  els.portfolioList.innerHTML = portfolio
    .map(
      (position) => `
        <div class="position-item">
          <div>
            <strong>${position.label}</strong>
            <span>${position.side} shares</span>
          </div>
          <div>
            <strong>${position.value}</strong>
            <span>${position.pnl}</span>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderActivityView() {
  els.marketList.innerHTML = [
    ["Bought 340 Yes shares", "BTC above $110k", "2m ago"],
    ["Sold 190 No shares", "Fed cut in June", "12m ago"],
    ["Added liquidity", "Champions final goals", "28m ago"],
    ["Bought 600 Yes shares", "AI bill passes Senate", "1h ago"],
  ]
    .map(
      ([action, market, time]) => `
        <div class="activity-line">
          <span><strong>${action}</strong><br />${market}</span>
          <span>${time}</span>
        </div>
      `,
    )
    .join("");
}

function render() {
  renderCategories();
  renderMarkets();
  renderDetail();
  renderPortfolio();
}

els.categoryTabs.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  els.orderMessage.textContent = "";
  renderCategories();
  renderMarkets();
  renderDetail();
});

els.marketList.addEventListener("click", (event) => {
  const card = event.target.closest("[data-market]");
  if (!card) return;
  selectedMarket = markets.find((market) => market.id === card.dataset.market);
  els.orderMessage.textContent = "";
  renderMarkets();
  renderDetail();
});

els.searchInput.addEventListener("input", () => {
  els.orderMessage.textContent = "";
  renderMarkets();
  renderDetail();
});

els.yesButton.addEventListener("click", () => {
  selectedSide = "Yes";
  els.orderMessage.textContent = "";
  renderDetail();
});

els.noButton.addEventListener("click", () => {
  selectedSide = "No";
  els.orderMessage.textContent = "";
  renderDetail();
});

els.amountInput.addEventListener("input", renderTicket);

els.placeOrderButton.addEventListener("click", () => {
  const amount = Math.max(Number(els.amountInput.value) || 0, 0);
  if (!amount) {
    els.orderMessage.textContent = "Enter an amount to preview this order.";
    return;
  }

  els.orderMessage.textContent = `Mock order ready: Buy ${selectedSide} on "${selectedMarket.title}" for $${amount.toFixed(2)}.`;
});

els.leaderboardButton.addEventListener("click", () => {
  els.orderMessage.textContent = "Leaderboard is a demo control in this prototype.";
});

els.connectButton.addEventListener("click", () => {
  els.orderMessage.textContent = "Wallet connection is disabled. This prototype uses mock balances only.";
});

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    const view = button.dataset.view;
    if (view === "activity") {
      renderActivityView();
      return;
    }

    if (view === "portfolio") {
      selectedCategory = "All";
      els.searchInput.value = "";
      renderMarkets();
      document.querySelector(".portfolio-panel").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    render();
  });
});

render();
