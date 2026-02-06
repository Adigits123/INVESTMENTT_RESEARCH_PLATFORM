// --- CONFIGURATION ---
// Place your OpenAI API Key here for permanent integration
const CONFIG = {
    OPENAI_API_KEY: 'PASTE_YOUR_KEY_HERE',
};

// Initialize Lucide icons
lucide.createIcons();

// --- STATE MANAGEMENT ---
let currentTab = 'dashboard';
const authScreen = document.getElementById('auth-screen');
const mainApp = document.getElementById('main-app');

// --- ROUTER (Clean URLs) ---
function navigate(tabId, updateHistory = true) {
    currentTab = tabId;

    // Update UI Tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
        if (tab.id === `${tabId}-tab`) tab.classList.add('active');
    });

    // Update Nav Links
    document.querySelectorAll('.nav-links li').forEach(li => {
        li.classList.remove('active');
        if (li.querySelector('a').getAttribute('data-section') === tabId) {
            li.classList.add('active');
        }
    });

    // Update URL Hash (Fixes 404 on refresh)
    if (updateHistory) {
        window.location.hash = tabId;
    }
}

// Handle Browser Hash Change & Back/Forward
window.addEventListener('hashchange', () => {
    const tabId = window.location.hash.replace('#', '') || 'dashboard';
    navigate(tabId, false);
});

// --- AUTHENTICATION ---
function showApp(userData) {
    authScreen.classList.add('hide');
    mainApp.classList.remove('blur-content');
    mainApp.classList.add('active');

    document.getElementById('user-display-name').innerText = userData.name;
    document.getElementById('user-avatar').src = userData.avatar;
    document.querySelector('.btn-profile img').src = userData.avatar;

    // Initialize content
    initUI();

    // Determine initial tab from Hash
    const hashTab = window.location.hash.replace('#', '');
    const validTabs = ['dashboard', 'research', 'market', 'insights'];
    if (validTabs.includes(hashTab)) {
        navigate(hashTab, false);
    } else {
        navigate('dashboard', true);
    }
}

// --- APP CONTENT RENDERING ---
function initUI() {
    renderWatchlist();
    renderSectors();
    renderReports();
    renderSchemes();
    renderArticles();
    initChart();
    lucide.createIcons();
}

const watchlistData = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: '$189.43', change: '+1.43%', trend: 'up' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: '$402.12', change: '+0.89%', trend: 'up' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: '$721.33', change: '+4.21%', trend: 'up' },
    { symbol: 'TSLA', name: 'Tesla, Inc.', price: '$193.57', change: '-2.15%', trend: 'down' },
    { symbol: 'META', name: 'Meta Platforms', price: '$475.22', change: '+1.12%', trend: 'up' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: '$145.67', change: '-0.45%', trend: 'down' },
];

function renderWatchlist() {
    const containers = [document.getElementById('watchlist'), document.getElementById('market-watchlist-complete')];
    containers.forEach(container => {
        if (!container) return;
        container.innerHTML = '';
        watchlistData.forEach(item => {
            const card = document.createElement('div');
            card.className = 'stock-card';
            card.innerHTML = `
                <div class="stock-info">
                    <span class="stock-symbol">${item.symbol}</span>
                    <span class="stock-name">${item.name}</span>
                </div>
                <div class="stock-price">
                    <div class="stock-symbol">${item.price}</div>
                    <div class="stock-name ${item.trend === 'up' ? 'text-green' : 'text-red'}">${item.change}</div>
                </div>
            `;
            container.appendChild(card);
        });
    });
}

function renderSectors() {
    const grid = document.getElementById('sector-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const sectors = [
        { name: 'Technology', change: '+2.4%', trend: 'up' },
        { name: 'Energy', change: '-1.2%', trend: 'down' },
        { name: 'Healthcare', change: '+0.8%', trend: 'up' },
        { name: 'Financials', change: '+1.1%', trend: 'up' }
    ];
    sectors.forEach(s => {
        const div = document.createElement('div');
        div.className = 'sector-card';
        div.innerHTML = `<span>${s.name}</span><span class="${s.trend === 'up' ? 'text-green' : 'text-red'}">${s.change}</span>`;
        grid.appendChild(div);
    });
}

function renderReports() {
    const grid = document.getElementById('reports-grid');
    if (!grid) return;
    grid.innerHTML = '';
    const reports = [
        { title: 'AI Infrastructure Supercycle', date: 'Feb 5, 2024', author: 'Goldman Insights' },
        { title: 'Global Semi Outlook', date: 'Feb 4, 2024', author: 'JP Morgan' }
    ];
    reports.forEach(r => {
        const div = document.createElement('div');
        div.className = 'report-card';
        div.innerHTML = `<span class="report-date">${r.date} | ${r.author}</span><h3>${r.title}</h3>`;
        grid.appendChild(div);
    });
}

const schemeDetails = {
    'AI Momentum Index Fund': {
        fullTitle: 'AI Momentum Index Fund (AIMI)',
        meta: 'Category: Artificial Intelligence | Risk: High | Horizon: 5-10 Years',
        content: `<h4>Investment Thesis</h4>
                  <p>The AIMI fund captures the rapid expansion of the Generative AI market. It targets companies that are both hardware providers (GPUs) and software integrators.</p>
                  <h4>Core Holdings</h4>
                  <ul>
                    <li><strong>NVIDIA (22%):</strong> Primary compute provider.</li>
                    <li><strong>Microsoft (18%):</strong> Enterprise AI integration.</li>
                    <li><strong>Google (15%):</strong> DeepMind and LLM leadership.</li>
                  </ul>
                  <h4>Performance Outlook</h4>
                  <p>Expected 5-year CAGR of 28.5%. Risk includes high valuation sensitivity and regulatory shifts in data privacy.</p>`
    },
    'Global Energy ETF': {
        fullTitle: 'Global Energy Transition ETF (GET)',
        meta: 'Category: Renewables | Risk: Medium | Horizon: 3-7 Years',
        content: `<h4>Investment Thesis</h4>
                  <p>Capitalizing on the global shift toward net-zero emissions. Focuses on solar, wind, and next-gen battery storage technology.</p>
                  <h4>Core Holdings</h4>
                  <ul>
                    <li><strong>Enphase Energy (12%):</strong> Solar microinverters.</li>
                    <li><strong>NextEra Energy (10%):</strong> Largest renewable utility.</li>
                    <li><strong>Tesla (8%):</strong> Megapack storage and solar infrastructure.</li>
                  </ul>
                  <h4>Strategic Value</h4>
                  <p>GET provides a hedge against fossil fuel volatility and volatility. Government subsidies in the US (IRA) and EU remain strong tailwinds.</p>`
    }
};

const articleDetails = {
    'AI Bubble Concerns Rise as Data Center Capex Hits Records': {
        fullTitle: 'Analyzing the AI Infrastructure Capex Surge',
        meta: 'Source: Reuters | Analyst: Mark Vance | Feb 6, 2026',
        content: `<h4>Executive Summary</h4>
                  <p>Data center spending has reached $200B/yr. The market is questioning whether the returns on software offset the massive hardware costs.</p>
                  <h4>Critical Data Points</h4>
                  <ul>
                    <li>Hyperscalers (AWS, Azure) are increasing spending by 40% YoY.</li>
                    <li>OpenAI revenue has crossed $3.4B annualized, proving demand.</li>
                    <li>Power grid constraints are becoming the #1 bottleneck for growth.</li>
                  </ul>`
    }
};

function renderSchemes() {
    const list = document.getElementById('schemes-list');
    if (!list) return;
    list.innerHTML = '';
    const schemes = [
        { name: 'AI Momentum Index Fund', type: 'Equity', returns: '24.5%', risk: 'High', source: 'InvestIQ' },
        { name: 'Global Energy ETF', type: 'Thematic', returns: '12.8%', risk: 'Medium', source: 'BlackRock' },
        { name: 'Emerging Markets Value', type: 'Equity', returns: '9.2%', risk: 'High', source: 'Vanguard' }
    ];
    schemes.forEach(s => {
        const div = document.createElement('div');
        div.className = 'scheme-card interactive';
        div.innerHTML = `
            <span class="scheme-tag">${s.type}</span>
            <h3>${s.name}</h3>
            <div class="scheme-stats">
                <div class="stat-item"><span class="label">Returns</span><span class="value text-green">${s.returns}</span></div>
                <div class="stat-item"><span class="label">Risk</span><span class="value">${s.risk}</span></div>
                <div class="stat-item"><span class="label">Source</span><span class="value">${s.source}</span></div>
            </div>
            <div class="card-hint">Click for deep-dive analysis <i data-lucide="arrow-right"></i></div>
        `;
        div.onclick = () => showModal(s.name, 'scheme');
        list.appendChild(div);
    });
}

function renderArticles() {
    const list = document.getElementById('articles-list');
    if (!list) return;
    list.innerHTML = '';
    const articles = [
        { title: 'AI Bubble Concerns Rise as Data Center Capex Hits Records', source: 'Reuters', date: 'Feb 6, 2026', desc: 'Investors focus on AI ROI as earnings approach.' },
        { title: 'IMF Projects Steady 3.3% Global Growth Amidst AI Boom', source: 'Bloomberg', date: 'Feb 5, 2026', desc: 'Resilient consumer spending and productivity tailwinds.' },
        { title: 'The Great Rotation: Small-Caps Gain Hedge Fund Favor', source: 'Financial Times', date: 'Feb 4, 2026', desc: 'Shift from Magnificent Seven dominance observed.' }
    ];
    articles.forEach(a => {
        const div = document.createElement('div');
        div.className = 'article-card interactive';
        div.innerHTML = `
            <span class="article-source">${a.source} | ${a.date}</span>
            <h3>${a.title}</h3>
            <p class="text-muted" style="font-size: 0.9rem;">${a.desc}</p>
            <div class="card-hint-sm">Read full report <i data-lucide="chevron-right"></i></div>
        `;
        div.onclick = () => showModal(a.title, 'article');
        list.appendChild(div);
    });
}

function showModal(title, type) {
    const modal = document.getElementById('insight-modal');
    const mTitle = document.getElementById('modal-title');
    const mMeta = document.getElementById('modal-meta');
    const mContent = document.getElementById('modal-content');

    const details = type === 'scheme' ? schemeDetails[title] : articleDetails[title];

    if (!details) {
        mTitle.innerText = title;
        mMeta.innerText = 'Deep Analysis in progress...';
        mContent.innerHTML = `<p>Our analysts are currently finalizing the deep-dive report for <strong>${title}</strong>. For immediate insights, try asking our InvestIQ Assistant.</p>`;
    } else {
        mTitle.innerText = details.fullTitle;
        mMeta.innerText = details.meta;
        mContent.innerHTML = details.content;
    }

    modal.classList.remove('hide');
    lucide.createIcons();
}

// Refresh recommendations every 60 seconds (simulated)
function startRefreshTimer() {
    setInterval(() => {
        console.log('Refreshing market recommendations...');
        // In a real app, this would fetch new data. Here we slightly jitter the values.
        watchlistData.forEach(s => {
            const jitter = (Math.random() - 0.5) * 0.2;
            const price = parseFloat(s.price.replace('$', ''));
            s.price = '$' + (price + jitter).toFixed(2);
        });
        renderWatchlist();
    }, 60000);
}


let portfolioChart = null;
const chartDataSets = {
    '1D': { labels: ['9AM', '10AM', '11AM', '12PM', '1PM', '2PM', '3PM', '4PM'], data: [142000, 142200, 141800, 142500, 142700, 142400, 142800, 142654] },
    '1W': { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], data: [135000, 138000, 137500, 140000, 139000, 141000, 142654] },
    '1M': { labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], data: [128000, 132000, 138000, 142654] },
    '1Y': { labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov', 'Jan'], data: [110000, 115000, 120000, 125000, 135000, 140000, 142654] }
};

function initChart(range = '1W') {
    const canvas = document.getElementById('marketChart');
    if (!canvas) return;
    if (portfolioChart) portfolioChart.destroy();

    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(124, 58, 237, 0.4)');
    gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');

    const config = chartDataSets[range];

    portfolioChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: config.labels,
            datasets: [{
                data: config.data,
                fill: true,
                backgroundColor: gradient,
                borderColor: '#7c3aed',
                borderWidth: 3,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: '#7c3aed',
                pointBorderColor: 'rgba(255,255,255,0.8)',
                pointBorderWidth: 2,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#7c3aed',
                pointHoverBorderWidth: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                intersect: false,
                mode: 'index',
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(15, 17, 26, 0.9)',
                    titleFont: { size: 12, family: 'Inter' },
                    bodyFont: { size: 14, weight: 'bold', family: 'Inter' },
                    padding: 12,
                    displayColors: false,
                    callbacks: {
                        label: function (context) {
                            return ' $' + context.parsed.y.toLocaleString();
                        }
                    }
                }
            },
            scales: {
                x: {
                    display: true,
                    grid: { display: false, drawBorder: false },
                    ticks: { color: 'rgba(255,255,255,0.3)', font: { size: 10 } }
                },
                y: {
                    display: false,
                    grid: { display: true, color: 'rgba(255,255,255,0.05)', drawBorder: false }
                }
            }
        }
    });
}

// Add Click Handlers for Chart Controls
function setupChartControls() {
    document.querySelectorAll('.chart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.chart-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const range = btn.getAttribute('data-range');
            initChart(range);
        });
    });
}

// --- AI LOGIC ---
function getMockResponse(p) {
    const pl = p.toLowerCase();

    // Greetings & Small Talk
    if (pl.includes('hello') || pl.includes('hi ') || pl === 'hi' || pl.includes('hey')) {
        return "Hello! I'm the InvestIQ Assistant. I'm currently running in 'Intelligence Lite' mode. For full ChatGPT-4 live analysis, please enter your OpenAI API key in the settings below. <br><br>Otherwise, I can analyze specific tickers like **AAPL, NVDA, TSLA, MSFT**, or discuss general market trends.";
    }

    if (pl.includes('who are you') || pl.includes('what are you')) {
        return "I am InvestIQ's dedicated financial research agent. I use a combination of local data models and (if connected) the GPT-4 API to provide real-time investment insights.";
    }

    // Tickers
    if (pl.includes('aapl') || pl.includes('apple')) {
        return "<strong>Apple (AAPL) Intelligence:</strong> <br>• Sentiment: Bullish <br>• Key Driver: Expansion into AI-native hardware (M4 chips). <br>• Note: Institutional accumulation remains steady at $182 support level. <br>• <strong>Outlook:</strong> Expect 12% revenue growth in Services segment.";
    }
    if (pl.includes('nvda') || pl.includes('nvidia')) {
        return "<strong>NVIDIA (NVDA) Intelligence:</strong> <br>• Sentiment: High Momentum <br>• Key Driver: Data center Capex acceleration globally. <br>• Note: Despite high valuations ($700+), the forward P/E is supported by 200% year-over-year earnings growth.";
    }
    if (pl.includes('tsla') || pl.includes('tesla')) {
        return "<strong>Tesla (TSLA) Insight:</strong> <br>• Sentiment: Neutral / Consolidating <br>• Key Driver: Robotaxi event and FSD high-margin software licensing. <br>• Note: Heavy resistance at $215. A breakout above this level confirms a new bullish cycle.";
    }
    if (pl.includes('msft') || pl.includes('microsoft')) {
        return "<strong>Microsoft (MSFT):</strong> <br>• Sentiment: Core Buy <br>• Key Driver: Azure AI integration and Copilot monetization. <br>• Note: Microsoft is currently the 'safest' bet in the enterprise AI space due to its massive distribution network.";
    }

    // Market / Crypto
    if (pl.includes('market') || pl.includes('economy')) {
        return "<strong>Market Overview:</strong> We are currently in a 'Moderate Growth' phase. Inflation is cooling, which is positive for technology stocks. We recommend watching the **Small-Cap index (IWM)** for signs of a broader market rotation.";
    }
    if (pl.includes('crypto') || pl.includes('btc') || pl.includes('bitcoin')) {
        return "<strong>Bitcoin (BTC) Status:</strong> Holding firm above the $60k support. The 'Post-Halving' period is typically volatile but trends upward. We recommend keeping digital assets to 5% of your total portfolio.";
    }

    // Investment Plans & Strategies
    if (pl.includes('strategy') || pl.includes('plan') || pl.includes('where to invest') || pl.includes('recommendation')) {
        return `<strong>InvestIQ Strategic Allocation (Q1 2026):</strong><br><br>
        Based on current market volatility and sector rotation, we recommend the following 3-tier strategy:<br><br>
        1. <strong>Growth Core (40%):</strong> Allocate to Large-Cap Tech with strong AI revenue (e.g., MSFT, NVDA). These act as your 'Defensive Growth' stocks.<br>
        2. <strong>Speculative Edge (20%):</strong> Focus on the 'Energy Transition' sector. We recommend the <em>Global Energy Transition ETF</em> (found in our **Insights** tab).<br>
        3. <strong>Yield Stability (40%):</strong> High-yield treasury bonds or 'Dividend Aristocrat' stocks to hedge against potential interest rate shifts.<br><br>
        <em>Pro Tip: Check the **Insights** tab for specific high-performance schemes like the AI Momentum Index Fund.</em>`;
    }

    if (pl.includes('risk') || pl.includes('conservative')) {
        return "<strong>Conservative Portfolio Strategy:</strong><br><br>For a lower-risk profile, we recommend a 60/40 Split: 60% in AAA-rated Bonds and 40% in Blue-Chip Value stocks (like Coca-Cola or Johnson & Johnson). This strategy prioritizes capital preservation over high-speed growth.";
    }

    // --- FINANCIAL INTELLIGENCE LIBRARY (Broad Coverage) ---
    const financeLibrary = [
        { keys: ['dividend', 'passive income'], resp: "<strong>Dividends:</strong> These are distributions of a company's earnings to shareholders. For a growth-focused portfolio, look for 'Dividend Aristocrats'—companies that have increased dividends for 25+ consecutive years (e.g., KO, PEP)." },
        { keys: ['p/e ratio', 'valuation', 'expensive'], resp: "<strong>Valuation Metrics:</strong> The P/E (Price-to-Earnings) ratio tells you how much investors pay for $1 of profit. A high P/E (like NVDA at 70+) suggests high growth expectations, while a low P/E (like T at 8) suggests value or stagnation." },
        { keys: ['inflation', 'cpi', 'interest rate'], resp: "<strong>Macro Factors:</strong> Inflation erodes purchasing power. When the CPI (Consumer Price Index) is high, the Federal Reserve usually raises interest rates, which can be 'bearish' for growth stocks and 'bullish' for the US Dollar." },
        { keys: ['retirement', '401k', 'ira'], resp: "<strong>Retirement Planning:</strong> Focus on tax-advantaged accounts. A 401(k) often includes an employer match (free money), while a Roth IRA allows for tax-free growth and withdrawals. Diversify into target-date funds for a 'set it and forget it' strategy." },
        { keys: ['real estate', 'reit', 'property'], resp: "<strong>Real Estate Investment:</strong> If you don't want to manage physical property, consider REITs (Real Estate Investment Trusts). They pay out 90% of taxable income as dividends. Check out **O (Realty Income)** for monthly passive income." },
        { keys: ['tax', 'capital gains'], resp: "<strong>Tax Intelligence:</strong> Holding an asset for over a year qualifies you for 'Long-Term Capital Gains' tax rates (0%, 15%, or 20%), which are significantly lower than standard income tax rates." },
        { keys: ['index fund', 'etf', 's&p 500'], resp: "<strong>Index Investing:</strong> 90% of active fund managers fail to beat the S&P 500 over 10 years. For most investors, a low-cost ETF like **VOO** or **SPY** is the most reliable way to build long-term wealth." },
        { keys: ['ipo', 'listing'], resp: "<strong>IPO (Initial Public Offering):</strong> This is when a private company first sells shares to the public. Warning: IPOs are often highly volatile in the first 6 months. We recommend waiting for the 'lock-up' period to end before entry." }
    ];

    for (const item of financeLibrary) {
        if (item.keys.some(k => pl.includes(k))) return `<strong>Intelligence Insight:</strong><br><br>${item.resp}`;
    }

    // Default Fallback (Professional Prompt)
    return `You've asked a complex financial question about "${p}". <br><br>While my local 'Lite' engine covers core market concepts, a deep-dive analysis on this specific query requires **Live GPT-4 Intelligence**. <br><br>Please **connect your OpenAI API Key** at the bottom of this panel to unlock answers for any finance, economy, or investment question in the world!`;
}

async function callAI(prompt) {
    // Check hardcoded CONFIG key first, then fallback to UI input
    let key = CONFIG.OPENAI_API_KEY;

    if (!key || key === 'PASTE_YOUR_KEY_HERE') {
        key = document.getElementById('openai-key').value.trim();
    }

    if (!key) return getMockResponse(prompt);

    try {
        const res = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${key}`
            },
            body: JSON.stringify({
                model: "gpt-3.5-turbo",
                messages: [{ role: "user", content: prompt }]
            })
        });

        const data = await res.json();

        if (data.error) {
            return `<strong>API Error:</strong> ${data.error.message}<br><br><em>Falling back to local models:</em><br>${getMockResponse(prompt)}`;
        }

        return data.choices[0].message.content;
    } catch (e) {
        return "<strong>Connection Error:</strong> Could not reach the AI server. Please check your internet or API key. <br><br><em>Local Analysis:</em> " + getMockResponse(prompt);
    }
}

async function typeEffect(el, text) {
    el.innerHTML = "";
    const words = text.split(' ');
    for (const word of words) {
        el.innerHTML += word + ' ';
        await new Promise(r => setTimeout(r, 30));
    }
}

// --- EVENT LISTENERS ---
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navigate(link.getAttribute('data-section'));
        });
    });

    // Auth Toggles
    const authScreen = document.getElementById('auth-screen');
    const mainApp = document.getElementById('main-app');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const recoveryForm = document.getElementById('recovery-form');
    const showSignup = document.getElementById('show-signup');
    const showLogin = document.getElementById('show-login');
    const showRecovery = document.getElementById('show-recovery');
    const backToLogin = document.getElementById('back-to-login');

    // --- AUTH UI SWITCHING ---
    const hideAllForms = () => {
        loginForm.classList.add('hide');
        signupForm.classList.add('hide');
        recoveryForm.classList.add('hide');
    };

    showSignup.addEventListener('click', (e) => {
        e.preventDefault();
        hideAllForms();
        signupForm.classList.remove('hide');
        document.getElementById('auth-subtitle').innerText = 'Join the next generation of investors';
    });

    showLogin.addEventListener('click', (e) => {
        e.preventDefault();
        hideAllForms();
        loginForm.classList.remove('hide');
        document.getElementById('auth-subtitle').innerText = 'Analyze the markets with GPT-4 Intelligence';
    });

    showRecovery.addEventListener('click', (e) => {
        e.preventDefault();
        hideAllForms();
        recoveryForm.classList.remove('hide');
        document.getElementById('auth-subtitle').innerText = 'Account Recovery System';
    });

    backToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        hideAllForms();
        loginForm.classList.remove('hide');
    });

    // --- RECOVERY LOGIC ---
    const recoveryBtn = document.getElementById('recovery-btn');
    const recoveryStep2 = document.getElementById('recovery-step-2');
    let accountToRecover = null;

    recoveryBtn.addEventListener('click', () => {
        if (!accountToRecover) {
            const fullName = document.getElementById('recovery-fullname').value;
            // Find user in localStorage
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key.startsWith('user_')) {
                    const user = JSON.parse(localStorage.getItem(key));
                    if (user.name.toLowerCase() === fullName.toLowerCase()) {
                        accountToRecover = user;
                        recoveryStep2.classList.remove('hide');
                        document.getElementById('recovery-new-user').value = user.user;
                        recoveryBtn.innerText = 'Reset Credentials';
                        alert(`Account found for ${user.name}. You can now update your details.`);
                        return;
                    }
                }
            }
            alert('No account found with that name.');
        } else {
            const newU = document.getElementById('recovery-new-user').value;
            const newP = document.getElementById('recovery-new-pass').value;

            if (newU && newP) {
                // Delete old entry if username changed
                if (newU !== accountToRecover.user) {
                    localStorage.removeItem(`user_${accountToRecover.user}`);
                }
                accountToRecover.user = newU;
                accountToRecover.pass = newP;
                localStorage.setItem(`user_${newU}`, JSON.stringify(accountToRecover));
                alert('Credentials updated successfully. Please log in.');
                location.reload();
            } else {
                alert('Please fill in both fields.');
            }
        }
    });

    // --- ACCOUNT ACTIONS ---
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('signup-name').value;
        const user = document.getElementById('signup-username').value;
        const pass = document.getElementById('signup-password').value;

        const userData = { name, user, pass, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user}` };
        localStorage.setItem(`user_${user}`, JSON.stringify(userData));
        localStorage.setItem('investiq_user', JSON.stringify(userData));
        showApp(userData);
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('login-username').value;
        const pass = document.getElementById('login-password').value;

        const storedUser = JSON.parse(localStorage.getItem(`user_${user}`));
        if (storedUser && storedUser.pass === pass) {
            localStorage.setItem('investiq_user', JSON.stringify(storedUser));
            showApp(storedUser);
        } else {
            alert('Invalid username or password');
        }
    });


    // Chatbot
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotPanel = document.getElementById('chatbot-panel');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    const chatMessages = document.getElementById('chatbot-messages');
    const streamingStatus = document.getElementById('streaming-status');

    chatbotToggle.addEventListener('click', () => chatbotPanel.classList.toggle('hide'));
    chatbotClose.addEventListener('click', () => chatbotPanel.classList.add('hide'));

    const sendChat = async () => {
        const text = chatInput.value.trim();
        if (!text) return;
        const msg = document.createElement('div'); msg.className = 'chat-bubble user'; msg.innerText = text;
        chatMessages.appendChild(msg); chatInput.value = '';
        streamingStatus.classList.remove('hide');
        const resp = await callAI(text);
        streamingStatus.classList.add('hide');
        const bMsg = document.createElement('div'); bMsg.className = 'chat-bubble bot';
        chatMessages.appendChild(bMsg); await typeEffect(bMsg, resp);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };
    chatSend.addEventListener('click', sendChat);
    chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendChat(); });

    // Terminals
    const initTerm = (inId, btnId, outId) => {
        const input = document.getElementById(inId);
        const btn = document.getElementById(btnId);
        const out = document.getElementById(outId);
        if (!input || !btn) return;
        const handle = async () => {
            const q = input.value.trim();
            if (!q) return;
            out.innerHTML += `<div class="message user-query"><p>${q}</p></div>`;
            input.value = '';
            const resM = document.createElement('div'); resM.className = 'message ai-response';
            resM.innerHTML = `<span class="analysis-tag">Intelligence</span><p class="streaming-text">Analyzing...</p>`;
            out.appendChild(resM); out.scrollTop = out.scrollHeight;
            const resp = await callAI(q);
            resM.querySelector('p').classList.remove('streaming-text');
            await typeEffect(resM.querySelector('p'), resp);
        };
        btn.addEventListener('click', handle);
        input.addEventListener('keypress', (e) => { if (e.key === 'Enter') handle(); });
    };
    initTerm('research-input', 'send-btn', 'terminal-output');
    initTerm('quick-terminal-input', 'quick-terminal-btn', 'quick-terminal-output');

    // Dropdowns
    const nBtn = document.getElementById('notifications-btn');
    const pBtn = document.getElementById('profile-btn');
    const nDrop = document.getElementById('notification-dropdown');
    const pMenu = document.getElementById('profile-menu');

    const toggle = (el, other) => { el.classList.toggle('hide'); other.classList.add('hide'); };
    nBtn.addEventListener('click', (e) => { e.stopPropagation(); toggle(nDrop, pMenu); });
    pBtn.addEventListener('click', (e) => { e.stopPropagation(); toggle(pMenu, nDrop); });
    document.addEventListener('click', () => { nDrop.classList.add('hide'); pMenu.classList.add('hide'); });
    [nDrop, pMenu].forEach(el => el.addEventListener('click', (e) => e.stopPropagation()));

    // Profile Menu
    document.getElementById('menu-account').addEventListener('click', () => alert('Account Settings active.'));
    document.getElementById('menu-subscription').addEventListener('click', () => alert('Premium Status: Active'));
    document.getElementById('menu-logout').addEventListener('click', () => {
        localStorage.removeItem('investiq_user');
        location.href = '/';
    });

    document.getElementById('menu-delete').addEventListener('click', () => {
        const user = JSON.parse(localStorage.getItem('investiq_user'));
        if (confirm(`Are you sure you want to delete account "${user.user}"? This cannot be undone.`)) {
            localStorage.removeItem(`user_${user.user}`);
            localStorage.removeItem('investiq_user');
            location.reload();
        }
    });

    // Modal
    const modal = document.getElementById('insight-modal');
    const modalClose = document.getElementById('modal-close');
    const modalAction = document.getElementById('modal-action-btn');

    modalClose.addEventListener('click', () => modal.classList.add('hide'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hide');
    });
    modalAction.addEventListener('click', () => {
        modal.classList.add('hide');
        document.getElementById('chatbot-panel').classList.remove('hide');
        const title = document.getElementById('modal-title').innerText;
        document.getElementById('chat-input').value = `Tell me more about ${title}`;
    });
}

// --- APP INITIALIZATION ---
function init() {
    setupEventListeners();
    setupChartControls();
    startRefreshTimer();
    const user = JSON.parse(localStorage.getItem('investiq_user'));
    if (user) {
        showApp(user);
    }
}

// Start the app when script loads
init();
