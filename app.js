/* P0 app v3: same learning engine and game layer, rebuilt on one visual system (design fixes 1–5, decision D29).
   Learning engine: practice with informative feedback, mastery checks, spaced review, forgiving streak, auto-checked
   explanations (grader.js + rubrics.js). Game layer: sound, accuracy combos, career-ladder ranks, daily XP ring,
   surprise bonus chest. Excluded on purpose: lives, timers, speed scoring, celebrating trades or profit, anything paid.
   Plain JavaScript, no build step. Progress lives in this browser's localStorage only. */
(function () {
  "use strict";

  var C = window.P0_CONTENT;
  var STALL = window.P0Stall;
  var UI = window.P0UI;
  var art = UI.art, icon = UI.icon;
  var STORE_KEY = "p0_state_v1";
  var INTERVALS = [1, 3, 7, 16];      // days until the next review, by review stage
  var CHECK_SIZE = 3;                 // mastery check size, drawn from the skill's mastery pool
  var XP = { practice: 10, mastery: 50, review: 5, combo: 5, chest: 15, explain: 10 };
  var CHEST_CHANCE = 0.4;             // surprise bonus after a first-time mastery (open decision D27)
  var DAILY_GOAL = 50;                // daily XP goal shown as a ring
  // Career-ladder ranks (placeholder names and thresholds for the founder to change).
  var RANKS = [
    { name: "Intern", xp: 0, art: "backpack" },
    { name: "Analyst", xp: 150, art: "barchart" },
    { name: "Associate", xp: 400, art: "briefcase" },
    { name: "Vice President", xp: 800, art: "chartup" },
    { name: "Director", xp: 1400, art: "bank" },
    { name: "Desk Head", xp: 2200, art: "crown" }
  ];
  var SKILL_ART = { "0.1": "label", "0.2": "pizza", "0.3": "rocket", "0.4": "building", "0.5": "scroll", "0.6": "banknote", "0.7": "basket", "1.1": "ticket", "1.2": "crown", "1.3": "memo", "1.4": "apple", "stall": "store",
    "1.5": "briefcase", "1.6": "barchart", "1.7": "bank", "1.8": "people", "1.9": "package", "1.10": "noentry",
    "2.1": "scale", "2.2": "harvest", "2.3": "moneybag", "2.4": "juicebox", "2.5": "banknote", "2.6": "gift", "2.7": "numbers", "2.8": "puzzle",
    "2.9": "chartup", "2.10": "medal", "2.11": "sparkles", "2.12": "news", "2.13": "informed",
    "3.1": "brain", "3.2": "pizza", "3.3": "building", "3.4": "barchart", "3.5": "trophy",
    "3.6": "umbrella", "3.7": "gift", "3.8": "people", "3.9": "puzzle", "3.10": "scale",
    "4.1": "umbrella", "4.2": "label", "4.3": "people", "4.4": "shield",
    "4.5": "crown", "4.6": "bolt", "4.7": "shopper", "4.8": "trophy",
    "5.1": "sunrise", "5.2": "target", "5.3": "moneybag", "5.4": "rocket",
    "5.5": "bolt", "5.6": "numbers", "5.7": "people", "5.8": "medal",
    "5.9": "news", "5.10": "informed", "5.11": "bulb", "5.12": "trophy" };
  var CARD_ART = {
    "0.1": ["puzzle", "ticket"], "0.2": ["numbers", "pizza"], "0.3": ["rocket", "tshirt"], "0.4": ["building", "people"], "0.5": ["scroll", "lemon"],
    "0.6": ["banknote", "juicebox"], "0.7": ["scale", "umbrella"], "1.1": ["ticket", "ticket"], "1.2": ["ticket", "shield"], "1.3": ["bolt", "lock"], "1.4": ["apple", "snowflake"],
    "1.5": ["people", "package"], "1.6": ["people", "chartup"], "1.7": ["scale", "store"], "1.8": ["people", "news"],
    "1.9": ["sunrise", "shield"], "1.10": ["umbrella", "bolt"], "2.1": ["lemon", "scale"], "2.2": ["harvest", "sunrise"],
    "2.3": ["numbers", "moneybag"], "2.4": ["juicebox", "banknote"], "2.5": ["bank", "scroll"], "2.6": ["package", "fire"],
    "2.7": ["building", "banknote"], "2.8": ["puzzle", "scale"], "2.9": ["banknote", "bulb"], "2.10": ["pizza", "scale"],
    "2.11": ["sparkles", "shield"], "2.12": ["scroll", "informed"], "2.13": ["fire", "noentry"],
    "3.1": ["target", "scale"], "3.2": ["pizza", "fire"], "3.3": ["building", "scale"], "3.4": ["numbers", "basket"],
    "3.5": ["moneybag", "bank"], "3.6": ["scale", "shield"], "3.7": ["banknote", "fire"], "3.8": ["pizza", "people"],
    "3.9": ["bank", "store"], "3.10": ["people", "numbers"],
    "4.1": ["umbrella", "tshirt"], "4.2": ["juicebox", "crown"], "4.3": ["harvest", "fire"], "4.4": ["pizza", "rocket"],
    "4.5": ["shield", "noentry"], "4.6": ["building", "chartup"], "4.7": ["shopper", "moneybag"], "4.8": ["scale", "rocket"],
    "5.1": ["harvest", "sunrise"], "5.2": ["shield", "fire"], "5.3": ["lemon", "scale"], "5.4": ["harvest", "chartup"],
    "5.5": ["rocket", "bank"], "5.6": ["puzzle", "scale"], "5.7": ["building", "noentry"], "5.8": ["crown", "target"],
    "5.9": ["medal", "fire"], "5.10": ["memo", "scale"], "5.11": ["bulb", "snowflake"], "5.12": ["memo", "people"]
  };
  var UNITS = [
    { n: 1, title: "Market basics", sub: "How stocks, prices and markets work", cls: "u1", art: "building", ids: ["0.1", "0.2", "0.3", "0.4", "0.5", "0.6", "0.7"] },
    { n: 2, title: "The trading desk", sub: "Quotes, orders and how market makers earn", cls: "u2", art: "store", ids: ["1.1", "1.2", "1.3", "1.4", "stall", "1.5", "1.6"] },
    { n: 3, title: "How the market is run", sub: "Desk roles, the Volcker Rule, settlement and circuit breakers", cls: "u3", art: "bank", ids: ["1.7", "1.8", "1.9", "1.10"] },
    { n: 4, title: "Financial statements", sub: "What a business owns, owes and earns, and where its cash goes", cls: "u4", art: "lemon",
      ids: ["2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8"] },
    { n: 5, title: "Reading real companies", sub: "Free cash flow, EPS, adjusted numbers, SEC filings and red flags", cls: "u5", art: "informed",
      ids: ["2.9", "2.10", "2.11", "2.12", "2.13"] },
    { n: 6, title: "Reading the numbers", sub: "Ratios: how expensive and how good a company is", cls: "u6", art: "target",
      ids: ["3.1", "3.2", "3.3", "3.4", "3.5"] },
    { n: 7, title: "Debt, payouts and peers", sub: "Debt risk, dividends, dilution, industry yardsticks and fair comparisons", cls: "u7", art: "scale",
      ids: ["3.6", "3.7", "3.8", "3.9", "3.10"] },
    { n: 8, title: "What makes a business good", sub: "Supply and demand, pricing power, competition, the five forces and moats", cls: "u8", art: "store",
      ids: ["4.1", "4.2", "4.3", "4.4", "4.5"] },
    { n: 9, title: "Costs, customers and value", sub: "Operating leverage, unit economics and when a business creates value", cls: "u9", art: "trophy",
      ids: ["4.6", "4.7", "4.8"] },
    { n: 10, title: "What a stock is worth", sub: "Money over time, the discount rate, future cash, when growth earns a higher price and why rates hit growers", cls: "u10", art: "moneybag",
      ids: ["5.1", "5.2", "5.3", "5.4", "5.5"] },
    { n: 11, title: "Valuing a company", sub: "DCF models, peer multiples and what today's price already assumes", cls: "u11", art: "medal",
      ids: ["5.6", "5.7", "5.8"] },
    { n: 12, title: "Thinking like an analyst", sub: "Earnings surprises, analyst ratings, signals that fade and the 90-second pitch", cls: "u12", art: "briefcase",
      ids: ["5.9", "5.10", "5.11", "5.12"] }
  ];
  var ZIG = [0, 58, 86, 58, 0, -58, -86, -58];
  var PRAISE = ["Nailed it!", "Sharp!", "Spot on!", "Exactly right!", "You've got it!", "Nice read!"];

  // Concept diagrams: art that carries the idea (design fix 5). Keyed by "skill:card".
  var DIAGRAMS = {
    "0.2:0": function () {
      return '<div class="diagram"><p class="label">Market cap = share price × number of shares</p>' +
        '<div class="dg-row"><span><b>Company X</b><br><span class="small num">$5 × 10 billion</span></span><div><div class="dg-bar" style="width:100%"></div><span class="small num">= $50 billion</span></div></div>' +
        '<div class="dg-row"><span><b>Company Y</b><br><span class="small num">$500 × 10 million</span></span><div><div class="dg-bar alt" style="width:10%"></div><span class="small num">= $5 billion</span></div></div>' +
        '<p class="small">The $500 share belongs to the company one-tenth the size.</p></div>';
    },
    "0.5:0": function () {
      return '<div class="diagram"><p class="label">Same stand, two different deals</p><div class="dg-two">' +
        "<div><b>Stock: you own</b><ul><li>Share the profits and losses</li><li>No promised payment</li><li>Paid last if it fails</li></ul></div>" +
        "<div><b>Bond: you lend</b><ul><li>Earn interest, get the money back</li><li>Payments are promised</li><li>Paid before the owners</li></ul></div>" +
        "</div></div>";
    },
    "0.6:1": function () {
      return '<div class="diagram"><p class="label">A $3 dividend on a $60 share</p><div class="dg-sum num">' +
        "<span>Before: share $60</span>" + icon("arrow", 18) + "<span>After: share ≈ $57 + $3 cash</span>" + icon("arrow", 18) + "<span>Still ≈ $60 in total</span>" +
        "</div></div>";
    },
    "1.1:1": function () {
      return '<div class="diagram"><p class="label">Reading a quote: 20.10 / 20.14</p><div class="dg-quote num">' +
        '<div class="dg-side"><span class="label">Bid</span><b>$20.10</b><span class="small">You get this if you sell</span></div>' +
        '<div class="dg-gap"><span>spread</span><span>4¢</span></div>' +
        '<div class="dg-side"><span class="label">Ask</span><b>$20.14</b><span class="small">You pay this if you buy</span></div>' +
        "</div></div>";
    },
    "1.2:0": function () {
      function row(x, b, a, bb, ba) { return "<span>" + x + '</span><span class="' + (bb ? "best" : "") + '">$' + b + '</span><span class="' + (ba ? "best" : "") + '">$' + a + "</span>"; }
      return '<div class="diagram"><p class="label">Three exchanges, one national best price</p><div class="dg-book num">' +
        '<span class="h">Exchange</span><span class="h">Bid</span><span class="h">Offer</span>' +
        row("A", "20.10", "20.14", true, false) + row("B", "20.09", "20.13", false, true) + row("C", "20.08", "20.15", false, false) +
        '<span class="tot">NBBO</span><span class="tot">$20.10</span><span class="tot">$20.13</span>' +
        '</div><p class="small" style="margin-top:8px">The highest bid and the lowest offer can sit on different exchanges.</p></div>';
    },
    "1.3:1": function () {
      return '<div class="diagram"><p class="label">Two ways to say "buy"</p><div class="dg-two">' +
        "<div><b>Market order</b><ul><li>Fills now, almost always</li><li>Price not guaranteed</li><li>Can slip in fast or thin markets</li></ul></div>" +
        "<div><b>Limit order</b><ul><li>Your price or better</li><li>May fill partly, or not at all</li><li>Waits in line if the market isn't there</li></ul></div>" +
        "</div></div>";
    },
    "1.5:1": function () {
      return '<div class="diagram"><p class="label">Same trade, two roles</p><div class="dg-two">' +
        "<div><b>Agent</b><ul><li>Finds the other side</li><li>Paid a commission</li><li>Never owns the shares: no price risk</li></ul></div>" +
        "<div><b>Principal</b><ul><li>Is the other side</li><li>Paid the spread or a markup</li><li>Owns the shares: takes price risk</li></ul></div>" +
        "</div></div>";
    },
    "1.6:1": function () {
      function row(p, s, f) { return '<div class="dg-row"><span><b>$' + p + '</b><br><span class="small num">' + s + ' offered</span></span><div><div class="dg-bar" style="width:' + Math.max(f / s * 100, 2) + '%"></div><span class="small num">' + (f ? f + " bought" + (f < s ? ", " + (s - f) + " left" : ", all used up") : "not reached") + "</span></div></div>"; }
      return '<div class="diagram"><p class="label">Buying 300 shares right now</p>' + row("10.00", 100, 100) + row("10.05", 400, 200) + row("10.10", 500, 0) +
        '<p class="small num">100 at $10.00 + 200 at $10.05 = an average of about $10.03, above the $10.00 on screen.</p></div>';
    },
    "1.7:1": function () {
      return '<div class="diagram"><p class="label">What a U.S. bank can and can\'t do</p><div class="dg-two">' +
        "<div><b>Still allowed</b><ul><li>Market making for clients</li><li>Underwriting new securities</li><li>Hedging its own risks</li><li>Trading U.S. government bonds</li></ul></div>" +
        "<div><b>Banned or limited</b><ul><li>Proprietary trading: betting the bank's own money</li><li>Big stakes in hedge funds and private equity funds</li></ul></div>" +
        "</div></div>";
    },
    "1.8:1": function () {
      return '<div class="diagram"><p class="label">Four roles, one desk</p><div class="dg-two">' +
        "<div><b>Sales</b><br>Looks after clients and takes their orders<br><span class=\"small\">The host</span></div>" +
        "<div><b>Trader</b><br>Prices trades and manages the desk's risk<br><span class=\"small\">The chef</span></div>" +
        "<div><b>Sales trader</b><br>Works clients' orders through the day<br><span class=\"small\">The server</span></div>" +
        "<div><b>Research</b><br>Studies companies and publishes views<br><span class=\"small\">The food critic</span></div>" +
        "</div></div>";
    },
    "1.9:0": function () {
      return '<div class="diagram"><p class="label">T+1: one business day</p><div class="dg-flow">' +
        '<span class="dg-node">' + art("memo", 40) + "Monday<br><span class=\"small\">Trade date:<br>price agreed</span></span>" +
        '<span class="dg-arrow num">T+1<br>' + icon("arrow", 18) + "</span>" +
        '<span class="dg-node">' + art("package", 40) + "Tuesday<br><span class=\"small\">Settles:<br>cash for shares</span></span>" +
        '</div><p class="small" style="margin-top:8px">A Friday trade settles on Monday: weekends and market holidays don\'t count.</p></div>';
    },
    "1.10:0": function () {
      function row(lv, f, w, what) { return '<div class="dg-row"><span><b>Level ' + lv + '</b><br><span class="small num">S&amp;P 500 down ' + f + '</span></span><div><div class="dg-bar alt" style="width:' + w + '%"></div><span class="small">' + what + "</span></div></div>"; }
      return '<div class="diagram"><p class="label">Market-wide circuit breakers</p>' +
        row(1, "7%", 35, "15-minute pause (until 3:25 p.m.)") + row(2, "13%", 65, "Another 15-minute pause (until 3:25 p.m.)") + row(3, "20%", 100, "Closed for the rest of the day") +
        '<p class="small">Measured from the previous day\'s close.</p></div>';
    },
    "2.1:1": function () {
      return '<div class="diagram"><p class="label">Lily\'s balance sheet, after buying lemons on credit</p><div class="dg-two num">' +
        "<div><b>Assets</b><ul><li>Cash $1,000</li><li>Lemons $300</li></ul><b>Total $1,300</b></div>" +
        "<div><b>Liabilities + Equity</b><ul><li>Owed to the grocer $300</li><li>Lily's equity $1,000</li></ul><b>Total $1,300</b></div>" +
        '</div><p class="small" style="margin-top:8px">The lemons added $300 to each side, so it still balances.</p></div>';
    },
    "2.2:1": function () {
      return '<div class="diagram"><p class="label">Split by time: within a year, or longer</p><div class="dg-two">' +
        "<div><b>Current assets</b><br><span class=\"small\">Cash, receivables, inventory</span></div>" +
        "<div><b>Long-term assets</b><br><span class=\"small\">Equipment, buildings, bought patents</span></div>" +
        "<div><b>Current liabilities</b><br><span class=\"small\">Supplier bills, wages owed, taxes due</span></div>" +
        "<div><b>Long-term liabilities</b><br><span class=\"small\">Loans and bonds due after a year</span></div>" +
        "</div></div>";
    },
    "2.3:0": function () {
      function row(name, v, w, note) { return '<div class="dg-row"><span><b>' + name + '</b><br><span class="small">' + note + '</span></span><div><div class="dg-bar" style="width:' + w + '%"></div><span class="small num">' + v + "</span></div></div>"; }
      return '<div class="diagram"><p class="label">Lily\'s June, top line to bottom line</p>' +
        row("Revenue", "$500", 100, "Lemonade sold") + row("Gross profit", "$200", 40, "− lemons $300") +
        row("Operating profit", "$150", 30, "− helper $50") + row("Net income", "$105", 21, "− interest $10, tax $35") + "</div>";
    },
    "2.4:1": function () {
      return '<div class="diagram"><p class="label">Same two months, profit vs cash</p><div class="dg-two num">' +
        "<div><b>Profit (accrual)</b><ul><li>June: $500 sales − $300 lemons = <b>$200</b></li><li>July: nothing new earned = <b>$0</b></li><li>Total: <b>$200</b></li></ul></div>" +
        "<div><b>Cash</b><ul><li>June: +$400 collected</li><li>July: −$300 to grocer, +$100 from PTA = −$200</li><li>Total: <b>+$200</b></li></ul></div>" +
        '</div><p class="small" style="margin-top:8px">Over both months they match; in any one month they don\'t.</p></div>';
    },
    "2.5:0": function () {
      return '<div class="diagram"><p class="label">Lily\'s summer, sorted into three sections</p><div class="dg-book wide-mid">' +
        '<span class="h">Section</span><span class="h">What</span><span class="h">Cash</span>' +
        "<span>Operating</span><span class=\"small\">Sales in, running costs out</span><span class=\"num\">+$105</span>" +
        "<span>Investing</span><span class=\"small\">The cart</span><span class=\"num\">−$400</span>" +
        "<span>Financing</span><span class=\"small\">Her $1,000 + uncle's $200</span><span class=\"num\">+$1,200</span>" +
        '<span class="tot">Change</span><span class="tot"></span><span class="tot num">+$905</span></div></div>';
    },
    "2.6:0": function () {
      return '<div class="diagram"><p class="label">Lily\'s June: from profit to cash</p><div class="dg-sum num">' +
        "<span>Profit $200</span>" + icon("arrow", 18) + "<span>− PTA still owes $100</span>" + icon("arrow", 18) +
        "<span>+ grocer not paid yet $300</span>" + icon("arrow", 18) + "<span>= cash +$400</span>" +
        '</div><p class="small" style="margin-top:8px">In July both settle: cash −$200. Over the two months, cash +$200 = profit.</p></div>';
    },
    "2.7:1": function () {
      function row(y, v, w) { return '<div class="dg-row"><span><b>End of year ' + y + '</b></span><div><div class="dg-bar" style="width:' + Math.max(w, 2) + '%"></div><span class="small num">Book value ' + v + "</span></div></div>"; }
      return '<div class="diagram"><p class="label">Sunny Cup\'s $250,000 roaster over five years</p>' +
        row(1, "$200,000", 80) + row(2, "$150,000", 60) + row(3, "$100,000", 40) + row(4, "$50,000", 20) + row(5, "$0", 0) +
        '<p class="small num">Cash: −$250,000 once, in year one (investing). Profit: −$50,000 of depreciation every year.</p></div>';
    },
    "2.8:0": function () {
      return '<div class="diagram"><p class="label">Sunny Cup, year one (in $ thousands)</p><div class="dg-stack num">' +
        "<div><b>Income statement</b><br>Net income <b>60</b> (after depreciation 50)</div>" +
        "<div><b>Cash flow statement</b><br>60 + 50 depreciation − 10 working capital = operating 100; investing −250; financing +290; cash <b>+140</b></div>" +
        "<div><b>Balance sheet</b><br>Cash <b>140</b>, roaster 200 (250 − 50), loan 200, equity 150 = owners 90 + retained <b>60</b></div>" +
        "</div></div>";
    },
    "2.9:1": function () {
      return '<div class="diagram"><p class="label">Sunny Cup, year one (in $ thousands)</p><div class="dg-two num">' +
        "<div><b>EBITDA +140</b><ul><li>EBIT 90</li><li>+ D&amp;A 50</li></ul></div>" +
        "<div><b>Free cash flow −150</b><ul><li>EBITDA 140</li><li>− working capital 10</li><li>− interest 10, tax 20</li><li>= operating 100</li><li>− capex 250</li></ul></div>" +
        '</div><p class="small" style="margin-top:8px">Same company, same year: EBITDA leaves out working capital, interest, tax and capex.</p></div>';
    },
    "2.10:1": function () {
      return '<div class="diagram"><p class="label">Sunny Cup: same $60,000 profit, different share counts</p><div class="dg-book num">' +
        '<span class="h">Case</span><span class="h">Shares</span><span class="h">EPS</span>' +
        "<span>Today</span><span>60,000</span><span>$1.00</span>" +
        "<span>Buy back 5%</span><span>57,000</span><span>$1.053</span>" +
        "<span>Issue 20%</span><span>72,000</span><span>$0.83</span>" +
        '</div><p class="small" style="margin-top:8px">EPS rose 5.3% or fell about 17%, with no change in the coffee business.</p></div>';
    },
    "2.11:0": function () {
      return '<div class="diagram"><p class="label">From GAAP EPS to adjusted EPS</p><div class="dg-sum num">' +
        "<span>GAAP EPS $1.10</span>" + icon("arrow", 18) + "<span>+ restructuring $0.30</span>" + icon("arrow", 18) +
        "<span>+ stock-based pay $0.20</span>" + icon("arrow", 18) + "<span>= adjusted EPS $1.60</span>" +
        '</div><p class="small" style="margin-top:8px">Every add-back is a real cost the company chose to leave out. Ask whether it comes back next year.</p></div>';
    },
    "2.12:0": function () {
      return '<div class="diagram"><p class="label">The main filings on EDGAR</p><div class="dg-book wide-mid">' +
        '<span class="h">Filing</span><span class="h">What</span><span class="h">When</span>' +
        "<span>10-K</span><span class=\"small\">Annual report, audited statements</span><span class=\"small\">Yearly</span>" +
        "<span>10-Q</span><span class=\"small\">Quarterly report, unaudited</span><span class=\"small\">3 a year</span>" +
        "<span>8-K</span><span class=\"small\">Major events, often earnings</span><span class=\"small\">Within 4 business days</span>" +
        "</div></div>";
    },
    "2.13:0": function () {
      return '<div class="diagram"><p class="label">Four levers and their famous cases</p><div class="dg-two">' +
        "<div><b>Early or fake revenue</b><br><span class=\"small\">Bristol-Myers Squibb, Luckin Coffee</span></div>" +
        "<div><b>Capitalized expenses</b><br><span class=\"small\">WorldCom</span></div>" +
        "<div><b>Hidden debt</b><br><span class=\"small\">Enron</span></div>" +
        "<div><b>Invented assets</b><br><span class=\"small\">Wirecard</span></div>" +
        "</div></div>";
    },
    "3.1:0": function () {
      return '<div class="diagram"><p class="label">Four questions, four kinds of ratio</p><div class="dg-two">' +
        "<div><b>How expensive?</b><br><span class=\"small\">P/E, EV/EBITDA</span></div>" +
        "<div><b>How good a business?</b><br><span class=\"small\">Margins, return on equity</span></div>" +
        "<div><b>How risky?</b><br><span class=\"small\">Debt-to-equity, interest coverage</span></div>" +
        "<div><b>My slice?</b><br><span class=\"small\">EPS, dividends, share count</span></div>" +
        "</div></div>";
    },
    "3.2:0": function () {
      return '<div class="diagram"><p class="label">Two pizza shops, each for sale at $300,000</p><div class="dg-book num">' +
        '<span class="h">Shop</span><span class="h">Profit a year</span><span class="h">P/E</span>' +
        "<span>A</span><span>$60,000</span><span>5</span>" +
        "<span>B</span><span>$15,000</span><span>20</span>" +
        '</div><p class="small" style="margin-top:8px">Same price, four times the price per $1 of profit. Whether B is worth it depends on how fast its profit grows.</p></div>';
    },
    "3.3:0": function () {
      return '<div class="diagram"><p class="label">Sunny Cup, if its shares sold at $15</p><div class="dg-sum num">' +
        "<span>Market cap $900,000</span>" + icon("arrow", 18) + "<span>+ loan $200,000</span>" + icon("arrow", 18) +
        "<span>− cash $140,000</span>" + icon("arrow", 18) + "<span>= EV $960,000</span>" +
        '</div><p class="small" style="margin-top:8px">EV/EBITDA: $960,000 ÷ $140,000 ≈ 6.9×. A buyer takes on the loan and gets the cash.</p></div>';
    },
    "3.4:0": function () {
      function row(name, v, p) { return '<div class="dg-row"><span><b>' + name + '</b><br><span class="small num">' + v + '</span></span><div><div class="dg-bar" style="width:' + p + '%"></div><span class="small num">' + p + "% of sales</span></div></div>"; }
      return '<div class="diagram"><p class="label">Sunny Cup, year one: where each sales dollar goes</p>' +
        row("Revenue", "$500,000", 100) + row("Gross profit", "$350,000", 70) + row("Operating profit", "$90,000", 18) + row("Net income", "$60,000", 12) +
        '<p class="small">Gross margin 70%, operating margin 18%, net margin 12%.</p></div>';
    },
    "4.1:0": function () {
      return '<div class="diagram"><p class="label">Where the price settles</p><div class="dg-book num">' +
        '<span class="h">Price</span><span class="h">Buyers want</span><span class="h">Sellers offer</span>' +
        "<span>$3</span><span>900</span><span>300</span>" +
        '<span class="best">$5</span><span class="best">600</span><span class="best">600</span>' +
        "<span>$7</span><span>300</span><span>900</span>" +
        '</div><p class="small" style="margin-top:8px">At $3 buyers want more than is offered (a shortage); at $7 more is offered than buyers want (a surplus). The price settles at $5, where they match.</p></div>';
    },
    "4.2:0": function () {
      return '<div class="diagram"><p class="label">The campus coffee shop raises prices 10%</p><div class="dg-book wide-mid num">' +
        '<span class="h">Week</span><span class="h">Price × cups</span><span class="h">Revenue</span>' +
        "<span>Before</span><span>$4.00 × 1,000</span><span>$4,000</span>" +
        '<span class="best">After</span><span class="best">$4.40 × 960</span><span class="best">$4,224</span>' +
        '</div><p class="small" style="margin-top:8px">Cups fell 4%, less than the 10% price rise: demand is inelastic, so revenue rose 5.6%.</p></div>';
    },
    "4.3:0": function () {
      return '<div class="diagram"><p class="label">From many sellers to one</p><div class="dg-two">' +
        "<div><b>Perfect competition</b><br><span class=\"small\">Many sellers, identical product: wheat</span></div>" +
        "<div><b>Monopolistic competition</b><br><span class=\"small\">Many sellers, each a bit different: restaurants</span></div>" +
        "<div><b>Oligopoly</b><br><span class=\"small\">A few big firms: airlines</span></div>" +
        "<div><b>Monopoly</b><br><span class=\"small\">One seller, often regulated: the water company</span></div>" +
        "</div></div>";
    },
    "4.4:0": function () {
      return '<div class="diagram"><p class="label">Five forces on a campus pizza shop</p><div class="dg-stack">' +
        "<div><b>Rivalry</b> · three shops on the same block</div>" +
        "<div><b>New entrants</b> · new shops open easily</div>" +
        "<div><b>Substitutes</b> · cheap instant noodles</div>" +
        "<div><b>Buyer power</b> · students compare prices on apps</div>" +
        "<div><b>Supplier power</b> · only one cheese supplier nearby</div>" +
        '</div><p class="small" style="margin-top:8px">Every force is strong, so expect thin margins.</p></div>';
    },
    "4.5:0": function () {
      return '<div class="diagram"><p class="label">Five sources of a moat</p><div class="dg-stack">' +
        "<div><b>Intangible assets</b> · brands, patents, licences</div>" +
        "<div><b>Switching costs</b> · leaving is costly or a hassle</div>" +
        "<div><b>Network effect</b> · more users, more value for each</div>" +
        "<div><b>Cost advantage</b> · cheapest to make or buy</div>" +
        "<div><b>Efficient scale</b> · room for only one or two firms</div>" +
        '</div><p class="small" style="margin-top:8px">Wide moat: expected to last 20+ years. Narrow: at least 10.</p></div>';
    },
    "4.6:1": function () {
      return '<div class="diagram"><p class="label">The gym: $80,000 of fixed costs a month</p><div class="dg-book wide-mid num">' +
        '<span class="h">Case</span><span class="h">Revenue</span><span class="h">Profit</span>' +
        "<span>Sales −10%</span><span>$90,000</span><span>$10,000</span>" +
        '<span class="best">Today</span><span class="best">$100,000</span><span class="best">$20,000</span>' +
        "<span>Sales +10%</span><span>$110,000</span><span>$30,000</span>" +
        '</div><p class="small" style="margin-top:8px">Sales move 10%; profit moves 50%. Operating leverage of 5.</p></div>';
    },
    "4.7:1": function () {
      return '<div class="diagram"><p class="label">Is each streaming customer worth it?</p><div class="dg-sum num">' +
        "<span>$15 × 40% margin = $6 a month</span>" + icon("arrow", 18) + "<span>÷ 3% churn = LTV ≈ $200</span>" + icon("arrow", 18) +
        "<span>÷ $60 to win them</span>" + icon("arrow", 18) + "<span>≈ 3.3×, payback 10 months</span>" +
        '</div><p class="small" style="margin-top:8px">If winning a customer cost more than $200, every new one would lose money.</p></div>';
    },
    "4.8:0": function () {
      return '<div class="diagram"><p class="label">Return on capital vs its cost (U.S., January 2026)</p><div class="dg-book num">' +
        '<span class="h">Industry</span><span class="h">ROIC</span><span class="h">Cost of capital</span>' +
        '<span class="best">Software</span><span class="best">29%</span><span class="best">9%</span>' +
        "<span>Utilities</span><span>6%</span><span>4.4%</span>" +
        "<span>Carmakers</span><span>2%</span><span>9%</span>" +
        '</div><p class="small" style="margin-top:8px">Only returns above the cost of capital create value: software by a wide margin, utilities just, carmakers not at all.</p></div>';
    },
    "5.1:0": function () {
      return '<div class="diagram"><p class="label">$100 invested at 5% a year</p>' +
        '<div class="dg-row"><span><b>Today</b></span><div><div class="dg-bar alt" style="width:48%"></div><span class="small num">$100</span></div></div>' +
        '<div class="dg-row"><span><b>After 1 year</b></span><div><div class="dg-bar" style="width:50%"></div><span class="small num">$105</span></div></div>' +
        '<div class="dg-row"><span><b>After 2 years</b></span><div><div class="dg-bar" style="width:53%"></div><span class="small num">$110.25</span></div></div>' +
        '<div class="dg-row"><span><b>After 15 years</b></span><div><div class="dg-bar" style="width:100%"></div><span class="small num">about $208</span></div></div>' +
        '<p class="small">Read it backwards and that\'s discounting: about $208 in 15 years is worth $100 today at 5%.</p></div>';
    },
    "5.2:1": function () {
      return '<div class="diagram"><p class="label">$100 due in 10 years, worth today at…</p>' +
        '<div class="dg-row"><span><b>A 4% rate</b></span><div><div class="dg-bar" style="width:68%"></div><span class="small num">about $68</span></div></div>' +
        '<div class="dg-row"><span><b>A 7% rate</b></span><div><div class="dg-bar" style="width:51%"></div><span class="small num">about $51</span></div></div>' +
        '<div class="dg-row"><span><b>A 10% rate</b></span><div><div class="dg-bar" style="width:39%"></div><span class="small num">about $39</span></div></div>' +
        '<p class="small">Same cash, same date. Only the rate changed.</p></div>';
    },
    "5.3:1": function () {
      return '<div class="diagram"><p class="label">The stand: $10 next year ÷ (required return − growth)</p><div class="dg-book wide-mid num">' +
        '<span class="h">Case</span><span class="h">Required return, growth</span><span class="h">Value</span>' +
        '<span class="best">Today</span><span class="best">7%, 2%</span><span class="best">$200</span>' +
        "<span>Rates up</span><span>8%, 2%</span><span>≈ $167</span>" +
        "<span>Faster growth</span><span>7%, 3%</span><span>$250</span>" +
        '</div><p class="small" style="margin-top:8px">One point on either input moves the value by a sixth or more.</p></div>';
    },
    "5.4:1": function () {
      return '<div class="diagram"><p class="label">Required return 9%, every company growing 4%</p><div class="dg-book num">' +
        '<span class="h">ROE</span><span class="h">Fair P/E</span><span class="h">Growth…</span>' +
        '<span class="best">15%</span><span class="best">≈ 14.7</span><span class="best">adds value</span>' +
        "<span>9%</span><span>≈ 11.1</span><span>adds nothing</span>" +
        "<span>8%</span><span>10</span><span>destroys value</span>" +
        '</div><p class="small" style="margin-top:8px">With no growth at all, the fair P/E would be 1 ÷ 9% ≈ 11.1.</p></div>';
    },
    "5.5:0": function () {
      return '<div class="diagram"><p class="label">The same rate rise, 8% to 9%</p><div class="dg-book wide-mid num">' +
        '<span class="h">Company</span><span class="h">Value at 8% → 9%</span><span class="h">Change</span>' +
        "<span>Cash Cow Co.</span><span>$62.50 → $55.56</span><span>−11%</span>" +
        '<span class="best">Rocket Co.</span><span class="best">$50 → $33.33</span><span class="best">−33%</span>' +
        '</div><p class="small" style="margin-top:8px">Rocket Co.\'s cash is mostly years away, so the same one-point rise costs it three times as much.</p></div>';
    },
    "5.6:0": function () {
      return '<div class="diagram"><p class="label">A DCF in four steps</p><div class="dg-sum">' +
        "<span>Forecast free cash flow for 5–10 years</span>" + icon("arrow", 18) + "<span>Add a terminal value for the years after</span>" + icon("arrow", 18) +
        "<span>Discount it all back at the cost of capital</span>" + icon("arrow", 18) + "<span>Subtract net debt, divide by shares</span>" +
        '</div><p class="small" style="margin-top:8px">The terminal value is often most of the total, so its growth rate matters most.</p></div>';
    },
    "5.7:0": function () {
      return '<div class="diagram"><p class="label">Five peers\' P/E ratios</p>' +
        '<div class="dg-row"><span><b>Peer A</b></span><div><div class="dg-bar" style="width:60%"></div><span class="small num">15×</span></div></div>' +
        '<div class="dg-row"><span><b>Peer B</b></span><div><div class="dg-bar" style="width:72%"></div><span class="small num">18×</span></div></div>' +
        '<div class="dg-row"><span><b>Peer C (median)</b></span><div><div class="dg-bar alt" style="width:80%"></div><span class="small num">20×</span></div></div>' +
        '<div class="dg-row"><span><b>Peer D</b></span><div><div class="dg-bar" style="width:88%"></div><span class="small num">22×</span></div></div>' +
        '<div class="dg-row"><span><b>Peer E</b></span><div><div class="dg-bar" style="width:100%"></div><span class="small num">25×</span></div></div>' +
        '<p class="small">Median 20 × $3 of earnings a share = about $60 a share on comps.</p></div>';
    },
    "5.8:1": function () {
      return '<div class="diagram"><p class="label">$100 of capital earning 20% vs a 10% cost: worth…</p>' +
        '<div class="dg-row"><span><b>No edge</b></span><div><div class="dg-bar alt" style="width:50%"></div><span class="small num">$100</span></div></div>' +
        '<div class="dg-row"><span><b>10 good years</b></span><div><div class="dg-bar" style="width:81%"></div><span class="small num">about $161</span></div></div>' +
        '<div class="dg-row"><span><b>20 good years</b></span><div><div class="dg-bar" style="width:93%"></div><span class="small num">about $185</span></div></div>' +
        '<div class="dg-row"><span><b>Forever</b></span><div><div class="dg-bar" style="width:100%"></div><span class="small num">$200</span></div></div>' +
        '<p class="small">Read it backwards: a price of $185 assumes about 20 good years.</p></div>';
    },
    "5.9:1": function () {
      return '<div class="diagram"><p class="label">Sunny Cup on results night</p><div class="dg-book num">' +
        '<span class="h">Measure</span><span class="h">Expected</span><span class="h">Reported</span>' +
        "<span>Earnings a share</span><span>$0.50 consensus</span><span>$0.52</span>" +
        "<span>Versus the whisper</span><span>$0.55</span><span>$0.52</span>" +
        "<span>Next-quarter guidance</span><span>$0.53</span><span>$0.48–0.50</span>" +
        "<span>Same-store sales</span><span>+4%</span><span>+2%</span>" +
        '</div><p class="small" style="margin-top:8px">A 4% beat on the headline number, but short of everything else investors watched: the stock fell 9%.</p></div>';
    },
    "5.10:0": function () {
      return '<div class="diagram"><p class="label">Ratings on S&amp;P 500 stocks, September 2026</p>' +
        '<div class="dg-row"><span><b>Buy</b></span><div><div class="dg-bar" style="width:100%"></div><span class="small num">about 60%</span></div></div>' +
        '<div class="dg-row"><span><b>Hold</b></span><div><div class="dg-bar" style="width:58%"></div><span class="small num">about 35%</span></div></div>' +
        '<div class="dg-row"><span><b>Sell</b></span><div><div class="dg-bar alt" style="width:8%"></div><span class="small num">about 5%</span></div></div>' +
        '<p class="small">With so few Sells, a Hold is often read as a polite warning.</p></div>';
    },
    "5.11:0": function () {
      return '<div class="diagram"><p class="label">Returns of 97 published signals</p>' +
        '<div class="dg-row"><span><b>Years first studied</b></span><div><div class="dg-bar" style="width:100%"></div><span class="small num">the full return</span></div></div>' +
        '<div class="dg-row"><span><b>Outside those years</b></span><div><div class="dg-bar" style="width:74%"></div><span class="small num">26% lower</span></div></div>' +
        '<div class="dg-row"><span><b>After publication</b></span><div><div class="dg-bar alt" style="width:42%"></div><span class="small num">58% lower</span></div></div>' +
        '<p class="small">Some of the edge was luck in the data; more was traded away once the study came out.</p></div>';
    },
    "5.12:0": function () {
      return '<div class="diagram"><p class="label">The six parts, in the Sunny Cup pitch</p><div class="dg-stack">' +
        "<div><b>1 · The idea</b> · buy Sunny Cup</div>" +
        "<div><b>2 · View versus consensus</b> · priced for 3% growth; new stores should give 8%</div>" +
        "<div><b>3 · Catalyst</b> · March investor day, when new-store sales come out</div>" +
        '<div><b>4 · Valuation</b> · <span class="num">20 × $3 = $60</span> versus $48 today</div>' +
        "<div><b>5 · Risks</b> · coffee costs rising faster than prices</div>" +
        "<div><b>6 · What proves you wrong</b> · same-store growth below 2%: sell</div>" +
        '</div><p class="small" style="margin-top:8px">Each part answers a question a skeptical listener will ask.</p></div>';
    },
    "3.5:0": function () {
      return '<div class="diagram"><p class="label">Same profit, different money put in</p><div class="dg-book wide-mid num">' +
        '<span class="h">Stand</span><span class="h">Profit / money in</span><span class="h">Return</span>' +
        "<span>A</span><span>$200 / $1,000</span><span>20%</span>" +
        "<span>B</span><span>$200 / $10,000</span><span>2%</span>" +
        '</div><p class="small" style="margin-top:8px">Sunny Cup: ROE 40% ($60,000 ÷ $150,000); ROIC about 32% ($67,500 ÷ $210,000).</p></div>';
    },
    "3.6:1": function () {
      return '<div class="diagram"><p class="label">How many times profit covers the interest</p><div class="dg-book wide-mid num">' +
        '<span class="h">Company</span><span class="h">Profit / interest</span><span class="h">Coverage</span>' +
        "<span>Sunny Cup</span><span>$90,000 / $10,000</span><span>9×</span>" +
        "<span>Stretched Co</span><span>$12,000 / $10,000</span><span>1.2×</span>" +
        '</div><p class="small" style="margin-top:8px">If profit fell by a third, Sunny Cup would still cover its interest 6 times; Stretched Co couldn\'t pay it.</p></div>';
    },
    "3.7:1": function () {
      return '<div class="diagram"><p class="label">A dividend trap, step by step</p><div class="dg-book wide-mid num">' +
        '<span class="h">Stage</span><span class="h">Price / dividend</span><span class="h">Yield</span>' +
        "<span>Before</span><span>$50 / $2.00</span><span>4%</span>" +
        "<span>Price falls</span><span>$20 / $2.00</span><span>10%</span>" +
        "<span>Dividend cut</span><span>$20 / $0.50</span><span>2.5%</span>" +
        '</div><p class="small" style="margin-top:8px">The 10% yield was a warning, not a bargain.</p></div>';
    },
    "3.8:0": function () {
      return '<div class="diagram"><p class="label">Sunny Cup: the same $60,000 profit, sliced differently</p><div class="dg-book num">' +
        '<span class="h">Case</span><span class="h">Shares</span><span class="h">EPS</span>' +
        "<span>Today</span><span>60,000</span><span>$1.00</span>" +
        "<span>3,000 to staff</span><span>63,000</span><span>$0.95</span>" +
        "<span>Then buy 3,000 back</span><span>60,000</span><span>$1.00</span>" +
        '</div><p class="small" style="margin-top:8px">The buyback only undid the dilution: the cash it cost, in effect, paid the staff.</p></div>';
    },
    "3.9:0": function () {
      return '<div class="diagram"><p class="label">Each industry\'s yardsticks</p><div class="dg-two">' +
        "<div><b>Banks</b><br><span class=\"small\">Price-to-book, ROE, net interest margin</span></div>" +
        "<div><b>REITs</b><br><span class=\"small\">FFO, price ÷ FFO</span></div>" +
        "<div><b>Software</b><br><span class=\"small\">EV/sales, growth, Rule of 40</span></div>" +
        "<div><b>Retailers</b><br><span class=\"small\">Same-store sales, inventory turnover</span></div>" +
        "</div></div>";
    },
    "3.10:1": function () {
      return '<div class="diagram"><p class="label">Five peers: which "average"?</p><div class="dg-book wide-mid num">' +
        '<span class="h">Peer</span><span class="h">Value / profit</span><span class="h">P/E</span>' +
        "<span>A to D</span><span>$1.2–1.6bn / $100m</span><span>12–16</span>" +
        "<span>E</span><span>$1.0bn / $5m</span><span>200</span>" +
        '<span class="tot">Simple average</span><span class="tot"></span><span class="tot">51.4</span>' +
        '<span class="tot">Median</span><span class="tot"></span><span class="tot">15</span>' +
        '<span class="tot">Aggregate</span><span class="tot"></span><span class="tot">16.5</span>' +
        '</div><p class="small" style="margin-top:8px">Aggregate = all five companies\' value ÷ all their profit ($6.7bn ÷ $405m).</p></div>';
    },
    "1.4:0": function () {
      return '<div class="diagram"><p class="label">The market maker\'s round trip</p><div class="dg-flow">' +
        '<span class="dg-node">' + art("farmer", 40) + "Farmer</span>" +
        '<span class="dg-arrow num">buys at $1.00<br>' + icon("arrow", 18) + "</span>" +
        '<span class="dg-node">' + art("store", 40) + "Your stall</span>" +
        '<span class="dg-arrow num">sells at $1.10<br>' + icon("arrow", 18) + "</span>" +
        '<span class="dg-node">' + art("shopper", 40) + "Shopper</span>" +
        '</div><p class="small num" style="margin-top:8px">+$0.10 per apple, every round trip, as long as the price doesn\'t move against you.</p></div>';
    }
  };

  var app = document.getElementById("app");
  var statsEl = document.getElementById("stats");
  var toastEl = document.getElementById("toast");
  var overlay = document.getElementById("overlay");
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dateStr(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return dateStr(new Date()); }
  function addDays(s, n) {
    var p = s.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dateStr(d);
  }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function shuffle(a) {
    var b = a.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }
  function pickOne(a) { return a[Math.floor(Math.random() * a.length)]; }
  function skillById(id) {
    for (var i = 0; i < C.skills.length; i++) if (C.skills[i].id === id) return C.skills[i];
    return null;
  }
  function correctOption(q) { for (var i = 0; i < q.o.length; i++) if (q.o[i].ok) return q.o[i]; return null; }
  // Phone vibration on answers; browsers only allow it after a real tap, so check first to avoid console errors.
  function buzz(p) {
    try {
      var ua = navigator.userActivation;
      if (navigator.vibrate && (!ua || ua.hasBeenActive)) navigator.vibrate(p);
    } catch (e) { /* not supported */ }
  }

  // ---------- state ----------
  function freshSkill() { return { mastered: false, stage: 0, next: null, checks: 0 }; }
  function defaultState() {
    var skills = {};
    C.skills.forEach(function (sk) { skills[sk.id] = freshSkill(); });
    return { v: 1, xp: 0, skills: skills, days: [], goalDays: [], xpDays: {}, soundOn: true, bestCombo: 0,
      stall: { plays: 0, best: null, debriefs: [] }, seen: {}, tough: {} };
  }
  // Checks saved progress (from this browser, or a pasted progress code) and fills in anything missing; null if unusable.
  function normalize(s) {
    if (!s || typeof s !== "object" || s.v !== 1 || typeof s.xp !== "number" || !isFinite(s.xp) || s.xp < 0 ||
      !s.skills || typeof s.skills !== "object") return null;
    C.skills.forEach(function (sk) { if (!s.skills[sk.id] || typeof s.skills[sk.id] !== "object") s.skills[sk.id] = freshSkill(); });
    s.days = Array.isArray(s.days) ? s.days : [];
    s.goalDays = Array.isArray(s.goalDays) ? s.goalDays : [];
    s.xpDays = s.xpDays && typeof s.xpDays === "object" ? s.xpDays : {};
    if (s.soundOn === undefined) s.soundOn = true;
    s.bestCombo = s.bestCombo || 0;
    s.stall = s.stall && typeof s.stall === "object" ? s.stall : { plays: 0, best: null, debriefs: [] };
    s.seen = s.seen && typeof s.seen === "object" ? s.seen : {};
    s.tough = s.tough && typeof s.tough === "object" ? s.tough : {};
    return s;
  }
  function load() {
    try {
      var s = normalize(JSON.parse(localStorage.getItem(STORE_KEY)));
      if (s) return s;
    } catch (e) { /* fall through to a fresh state */ }
    return defaultState();
  }
  function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ } }
  var state = load();

  function isAvailable(sk) { return sk.needs.every(function (n) { return state.skills[n] && state.skills[n].mastered; }); }
  function stallUnlocked() { return !!(state.skills["1.4"] && state.skills["1.4"].mastered); }
  function availableIds() {
    var ids = C.skills.filter(function (sk) { return !state.skills[sk.id].mastered && isAvailable(sk); })
      .map(function (sk) { return sk.id; });
    if (stallUnlocked()) ids.push("stall");
    // In path order, so an unlock list reads the way the path does (the stall comes before 1.5 and 1.6)
    return ids.sort(function (a, b) { return C.pathOrder.indexOf(a) - C.pathOrder.indexOf(b); });
  }
  function dueSkills() {
    var t = today();
    return C.skills.filter(function (sk) { var s = state.skills[sk.id]; return s.mastered && s.next && s.next <= t; });
  }
  function anyMastered() { return C.skills.some(function (sk) { return state.skills[sk.id].mastered; }); }
  function todayXP() { return state.xpDays[today()] || 0; }
  function goalMetToday() { return todayXP() >= DAILY_GOAL; }

  function rankIndex(xp) { var i = 0; while (i + 1 < RANKS.length && xp >= RANKS[i + 1].xp) i++; return i; }
  function rankInfo(xp) {
    var i = rankIndex(xp), cur = RANKS[i], next = RANKS[i + 1] || null;
    var pct = next ? Math.round(100 * (xp - cur.xp) / (next.xp - cur.xp)) : 100;
    return { i: i, cur: cur, next: next, pct: pct };
  }

  // Streak: consecutive days with any learning activity; today never counts against you until it's over.
  // One missed day per 7 is forgiven automatically, and a broken streak is never announced.
  function streakInfo() {
    var set = {};
    state.days.forEach(function (d) { set[d] = true; });
    var t = today();
    var cursor = set[t] ? t : addDays(t, -1);
    var count = 0, forgiven = 0, lastForgiven = -100, step = 0;
    while (step < 800) {
      if (set[cursor]) count++;
      else if (set[addDays(cursor, -1)] && step - lastForgiven >= 7) { forgiven++; lastForgiven = step; }
      else break;
      cursor = addDays(cursor, -1);
      step++;
    }
    return { streak: count, forgiven: forgiven };
  }

  function markActivity() {
    var t = today();
    if (state.days.indexOf(t) >= 0) return;
    state.days.push(t);
    save();
    var s = streakInfo().streak;
    toast(s + "-day streak" + (s > 1 ? ". Keep it going!" : " started!"), "fire");
    renderTop();
  }

  // ---------- sound: the layered kit in sfx.js (D42), played only while sound is switched on ----------
  // Two jingles never play on top of each other: while a bigger sound plays, the XP coin is skipped and the daily-goal
  // jingle waits for a combo to finish (behind mastery, a promotion or the chest it is skipped; its message still shows).
  var HERO_MS = { fanfare: 1400, promotion: 1600, chest: 1100, combo: 650 }, MINOR_SOUNDS = { goal: 1, xp: 1 };
  var heroUntil = 0, heroName = null;
  var Sound = {
    play: function (name, arg) {
      if (!state.soundOn || !window.P0Sfx) return;
      var now = Date.now();
      if (MINOR_SOUNDS[name] && now < heroUntil) {
        if (name === "goal" && heroName === "combo") Sound.later("goal", heroUntil - now + 60);
        return;
      }
      if (HERO_MS[name]) { heroUntil = now + HERO_MS[name]; heroName = name; }
      window.P0Sfx.play(name, arg);
    },
    later: function (name, ms, arg) { setTimeout(function () { Sound.play(name, arg); }, ms); }
  };

  // ---------- top bar, toasts ----------
  function renderTop() {
    var s = streakInfo(), r = rankInfo(state.xp);
    statsEl.innerHTML =
      '<span class="chip' + (s.streak ? "" : " off") + '" title="Day streak">' + art("fire", 22) + '<span class="num">' + s.streak + '</span><span class="sr-only">-day streak</span></span>' +
      '<span class="chip" title="XP">' + art("bolt", 22) + '<span class="num">' + state.xp + '</span><span class="sr-only">XP</span></span>' +
      '<span class="chip rank-chip" title="Rank: ' + esc(r.cur.name) + '">' + art(r.cur.art, 22) + '<span class="rank-text">' + esc(r.cur.name) + "</span></span>" +
      '<button type="button" class="chip" data-action="sound" aria-pressed="' + state.soundOn + '" aria-label="Sound ' +
      (state.soundOn ? "on" : "off") + '">' + icon(state.soundOn ? "sound" : "mute", 20) + "</button>" +
      '<button type="button" class="chip" data-action="about" id="about-btn" aria-label="About, terms and reset">' + icon("info", 20) + "</button>";
  }

  // ---------- sheets: About menu (ⓘ, D34), Add to Home Screen steps and Move my progress (D36) ----------
  var sheetOpen = false, sheetReturn = null;
  function openSheet(html, focusSel, returnId) {
    overlay.innerHTML = '<div class="about" role="dialog" aria-modal="true" aria-labelledby="sheet-title">' +
      '<button type="button" class="x" data-action="closesheet" aria-label="Close">' + icon("close", 22) + "</button>" + html + "</div>";
    overlay.hidden = false; sheetOpen = true;
    sheetReturn = returnId || sheetReturn || "about-btn"; // a sheet opened from the About menu returns focus to ⓘ
    var f = overlay.querySelector(focusSel || ".about-links a, .about-links button, .about .btn");
    if (f) f.focus();
  }
  function closeSheet() {
    overlay.hidden = true; overlay.innerHTML = ""; sheetOpen = false;
    var b = document.getElementById(sheetReturn || "about-btn") || document.getElementById("about-btn");
    sheetReturn = null;
    if (b) b.focus();
  }
  overlay.addEventListener("click", function (e) { if (sheetOpen && e.target === overlay) closeSheet(); });

  function sheetItem(action, text) {
    return '<li><button type="button" data-action="' + action + '">' + text + icon("arrow", 18) + "</button></li>";
  }
  function openAbout() {
    var k = P0Install.kind();
    openSheet('<p class="label">P0 · market literacy prototype</p><h2 id="sheet-title">About</h2><ul class="about-links">' +
      (k === "ios" ? sheetItem("installhow", "Add to Home Screen") : "") +
      (k === "prompt" ? sheetItem("install", "Install the app") : "") +
      sheetItem("transfer", "Move my progress") +
      '<li><a href="terms.html" target="_blank" rel="noopener">Terms of Service' + icon("arrow", 18) + "</a></li>" +
      '<li><a href="terms.html#credits" target="_blank" rel="noopener">Credits &amp; licences' + icon("arrow", 18) + "</a></li>" +
      '<li><button type="button" class="danger" data-action="reset">Reset progress</button></li></ul>', null, "about-btn");
  }
  function openInstallSteps(returnId) {
    var has = state.xp > 0;
    openSheet('<p class="label">Keep your progress</p><h2 id="sheet-title">Add to Home Screen</h2>' +
      (has ? '<div class="callout"><p class="small"><b>First, copy your progress.</b> The Home Screen app may open without it, and you can paste it in there.</p>' +
        '<button type="button" class="btn btn-secondary small" data-action="copycode">Copy my progress</button><div class="small copy-status" role="status"></div></div>' : "") +
      '<ol class="steps">' +
      "<li>" + icon("share", 22) + "<span>In Safari, tap <b>Share</b>. On some iPhones it's inside the <b>•••</b> menu.</span></li>" +
      "<li>" + icon("addhome", 22) + "<span>Tap <b>Add to Home Screen</b> (scroll down if you don't see it), then <b>Add</b>.</span></li>" +
      '<li><img class="mini-icon" src="assets/icons/icon-192.png" width="22" height="22" alt=""><span>From now on, open <b>Market P0</b> from your Home Screen' +
      (has ? " and tap <b>Paste my progress</b>." : ".") + "</span></li></ol>" +
      '<button type="button" class="btn btn-primary wide" data-action="closesheet">Got it</button>', has ? "[data-action=copycode]" : ".about .btn-primary", returnId);
  }
  function openTransfer(returnId, focusPaste) {
    openSheet('<p class="label">Between browsers and devices</p><h2 id="sheet-title">Move my progress</h2>' +
      '<p class="small">Your progress is saved on this device only. Copy it here, then paste it in the other browser, device or Home Screen app.</p>' +
      '<div class="transfer-block"><p class="t">Copy from this device</p>' +
      '<button type="button" class="btn btn-secondary small" data-action="copycode">Copy my progress</button>' +
      '<div class="small copy-status" role="status"></div></div>' +
      '<div class="transfer-block"><p class="t"><label for="code-in">Paste on this device</label></p>' +
      '<textarea id="code-in" class="textbox code" rows="3" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="Paste your progress code here"></textarea>' +
      '<button type="button" class="btn btn-primary small" data-action="restorecode">Restore progress</button>' +
      '<div class="small restore-status" role="status"></div></div>', focusPaste ? "#code-in" : "[data-action=copycode]", returnId);
  }

  // A progress code is the saved progress as text, so it can be pasted into another browser, device or the Home Screen app.
  // It is checked like saved progress before it is used, and it never leaves the device unless the learner pastes it somewhere.
  function progressCode() { // the seen-question history stays on this device, which keeps the code short
    return "P0:" + btoa(unescape(encodeURIComponent(JSON.stringify(state, function (k, v) { return k === "seen" ? undefined : v; }))));
  }
  function readCode(raw) {
    var code = String(raw || "").replace(/\s+/g, "");
    if (code.indexOf("P0:") !== 0) return null;
    try { return normalize(JSON.parse(decodeURIComponent(escape(atob(code.slice(3)))))); } catch (e) { return null; }
  }
  function copyCode() {
    var code = progressCode(), out = overlay.querySelector(".copy-status");
    if (!out) return;
    function byHand() {
      out.innerHTML = '<p class="small">Select all of it and copy:</p><textarea class="textbox code" rows="3" readonly aria-label="Your progress code">' + esc(code) + "</textarea>";
      var t = out.querySelector("textarea"); t.focus(); t.select();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(function () {
        out.innerHTML = '<p class="small ok-line">' + icon("check", 16) + " Copied. Now paste it where you want your progress.</p>";
        Sound.play("tap");
      }, byHand);
    } else byHand();
  }
  function restoreCode() {
    var box = document.getElementById("code-in"), out = overlay.querySelector(".restore-status");
    var s = readCode(box && box.value);
    if (!s) {
      out.innerHTML = '<p class="small error">That code didn\'t work. Copy it again and paste the whole thing.</p>';
      Sound.play("wrong");
      return;
    }
    delete s.installHidden; delete s.persistAsked; // device-specific choices start fresh on the new device
    function apply() {
      state = s; save();
      closeSheet(); renderHome();
      toast("Progress restored: " + s.xp + " XP", "sparkles"); Sound.play("correct");
      maybeProtect();
    }
    if (state.xp > 0) {
      askConfirm("Replace this device's progress?", "This device has " + state.xp + " XP. The copied progress has " + s.xp +
        " XP. The progress on this device will be replaced.", "Replace", "Keep this device's", apply);
    } else apply();
  }

  // In-app "are you sure?" box (D41: the browser's own confirm box is white and can't be styled)
  var confirmYes = null;
  function askConfirm(title, text, yesLabel, noLabel, onYes, returnId, yesClass) { // yesClass: red by default, for undoable actions
    confirmYes = onYes;
    openSheet('<p class="label">Please confirm</p><h2 id="sheet-title">' + esc(title) + '</h2><p class="small confirm-text">' + esc(text) + "</p>" +
      '<button type="button" class="btn ' + (yesClass || "btn-danger") + ' wide" data-action="confirm-yes">' + esc(yesLabel) + "</button>" +
      '<button type="button" class="btn btn-secondary wide" data-action="closesheet" id="confirm-no">' + esc(noLabel) + "</button>", "#confirm-no", returnId);
  }

  // Ask the browser to keep this site's storage, once there's progress worth keeping (first mastery), or at every start in the
  // installed app (where browsers grant it without asking). Firefox may show a one-time question.
  function maybeProtect() {
    if (state.persistAsked) return;
    state.persistAsked = true; save();
    P0Install.protect();
  }

  // Home card offering the right kind of install help; hidden for good with "Not now" (still in the About menu).
  function installCardHTML() {
    if (state.installHidden) return "";
    var k = P0Install.kind();
    if (k === "ios" && state.xp > 0) {
      return installCard("shield", "Keep your progress safe", "On iPhone and iPad, Safari can clear saved progress after a week away. Add the app to your Home Screen to keep it.", "installhow", "Show me how");
    }
    if (k === "prompt" && state.xp > 0 && P0Install.onPhone()) {
      return installCard("shield", "Install the app", "Open it from your home screen like any app, even offline. Your progress stays on this device.", "install", "Install");
    }
    if (k === "installed" && state.xp === 0) {
      return installCard("package", "Moving from Safari?", "Bring your progress with you: paste the progress code you copied.", "transferpaste", "Paste my progress");
    }
    return "";
  }
  function installCard(a, title, text, action, label) {
    return '<section class="install-card" aria-label="' + esc(title) + '">' + art(a, 40) + '<div><p class="t">' + esc(title) + '</p><p class="small">' + esc(text) + "</p>" +
      '<div class="install-actions"><button type="button" class="btn btn-primary small" id="install-go" data-action="' + action + '">' + esc(label) + "</button>" +
      '<button type="button" class="linkbtn" data-action="installhide">Not now</button></div></div></section>';
  }
  function refreshInstallCard() {
    var slot = document.getElementById("install-slot");
    if (slot) slot.innerHTML = installCardHTML();
  }
  P0Install.onChange(refreshInstallCard);
  if (P0Install.kind() === "installed") P0Install.protect();
  var toastQ = [], toastBusy = false;
  function toast(msg, artName) { toastQ.push({ m: msg, a: artName }); if (!toastBusy) nextToast(); }
  function nextToast() {
    var t = toastQ.shift();
    if (!t) { toastBusy = false; return; }
    toastBusy = true;
    toastEl.innerHTML = (t.a ? art(t.a, 22) : "") + "<span>" + esc(t.m) + "</span>";
    toastEl.classList.add("show");
    setTimeout(function () { toastEl.classList.remove("show"); setTimeout(nextToast, 200); }, 1600);
  }

  var pendingRankUp = null;
  function addXP(n, label) {
    var beforeRank = rankIndex(state.xp), t = today(), beforeDay = state.xpDays[t] || 0;
    state.xp += n;
    state.xpDays[t] = beforeDay + n;
    if (beforeDay < DAILY_GOAL && state.xpDays[t] >= DAILY_GOAL) {
      if (state.goalDays.indexOf(t) < 0) state.goalDays.push(t);
      setTimeout(function () { Sound.play("goal"); }, 350);
      toast("Daily goal reached!", "target");
    }
    var afterRank = rankIndex(state.xp);
    if (afterRank > beforeRank) pendingRankUp = afterRank;
    save();
    renderTop();
    if (label) toast("+" + n + " XP · " + label, "bolt");
  }

  function focusIn(selector) {
    var el = selector ? app.querySelector(selector) : null;
    if (!el) el = app.querySelector("h1, h2");
    if (el) {
      if (!el.hasAttribute("tabindex") && !/^(BUTTON|A|TEXTAREA|INPUT)$/.test(el.tagName)) el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: el.tagName !== "BUTTON" });
    }
  }

  // ---------- home ----------
  var lesson = null, review = null;

  function currentId() {
    for (var i = 0; i < C.pathOrder.length; i++) {
      var id = C.pathOrder[i];
      if (id === "stall") { if (stallUnlocked() && !state.stall.plays) return "stall"; continue; }
      if (!state.skills[id].mastered && isAvailable(skillById(id))) return id;
    }
    return null;
  }

  function renderHome() {
    lesson = null; review = null;
    app.classList.remove("sheet"); // home sits directly on the dark background
    var s = streakInfo(), r = rankInfo(state.xp), due = dueSkills(), tx = todayXP();
    var goalPct = Math.min(100, Math.round(100 * tx / DAILY_GOAL));
    var html = '<h1 class="sr-only">Your path</h1>';
    html += '<section class="status" aria-label="Your progress">' +
      '<div class="rank">' + art(r.cur.art, 56) + '<div style="flex:1;min-width:0"><p class="label">Your rank</p><p class="rank-name">' + esc(r.cur.name) + "</p>" +
      '<div class="xpbar" role="progressbar" aria-label="XP toward the next rank" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + r.pct + '"><span style="width:' + r.pct + '%"></span></div>' +
      '<p class="small num">' + (r.next ? (state.xp - r.cur.xp) + " / " + (r.next.xp - r.cur.xp) + " XP to " + esc(r.next.name) : "Top rank reached") + "</p></div></div>" +
      '<div class="goal"><div class="ring" style="--p:' + goalPct + '" role="img" aria-label="Daily goal: ' + tx + " of " + DAILY_GOAL + ' XP">' +
      '<span><b class="num">' + Math.min(tx, 999) + '</b><small class="num">/ ' + DAILY_GOAL + " XP</small></span></div>" +
      '<p class="small">' + (tx >= DAILY_GOAL ? "Goal done" : "Daily goal") + "</p></div>" +
      '<div class="status-line">' + art("fire", 24, s.streak ? "" : "off") + "<span><b>" + (s.streak ? s.streak + "-day streak" : "Start your streak today") + "</b>" +
      (s.forgiven ? " · a missed day was forgiven" : "") + '</span><span class="small" style="margin-left:auto">Days learned: <span class="num">' + state.days.length + "</span></span></div>" +
      "</section>";
    html += '<div id="install-slot">' + installCardHTML() + "</div>";
    if (due.length) {
      html += '<section class="review-row">' + art("bolt", 40) + '<div><p class="t">Review ready: ' + due.length + " lesson" + (due.length > 1 ? "s" : "") +
        ' due</p><p class="small">Mixed with questions from your other lessons, so they all stay fresh.</p></div><button type="button" class="btn btn-primary small" data-action="review">Review</button></section>';
    } else if (anyMastered()) {
      html += '<section class="review-row">' + art("brain", 40) + '<div><p class="t">No reviews due</p>' +
        '<p class="small">Mastered skills come back after 1, 3, 7 and 16 days.</p></div><button type="button" class="btn btn-secondary small" data-action="practice">Practice</button></section>';
    }
    if (toughCount() >= TOUGH_SHOW) {
      html += '<section class="review-row">' + art("target", 40) + '<div><p class="t">Toughest questions</p><p class="small">' + toughCount() +
        " you missed, asked a new way. Right twice in a row clears one.</p></div>" +
        '<button type="button" class="btn btn-secondary small" data-action="tough">Revisit</button></section>';
    }
    var cur = currentId();
    UNITS.forEach(function (u) { html += unitHTML(u, cur); });
    app.innerHTML = html;
    renderTop();
    focusIn();
    window.scrollTo(0, 0);
    maybeRankUp();
  }

  function unitHTML(u, cur) {
    var html = '<section class="unit ' + u.cls + '"><div class="unit-banner">' + art(u.art, 52) + '<div><p class="label">Unit ' + u.n + "</p><h2>" + esc(u.title) + "</h2><p>" + esc(u.sub) + '</p></div></div><ol class="trail">';
    u.ids.forEach(function (id, i) {
      var x = ZIG[i % ZIG.length];
      if (id === "stall") {
        var open = stallUnlocked();
        html += '<li class="stop game ' + (open ? "open" : "locked") + (cur === "stall" ? " current" : "") + '" style="--x:' + x + 'px">' +
          (cur === "stall" ? '<span class="bubble">PLAY</span>' : "") +
          '<button type="button" class="stop-btn" data-action="' + (open ? "stall" : "locked") + '" data-id="stall" aria-label="Simulation: The apple stall, ' +
          (open ? "play" : "locked") + '">' + art(open ? SKILL_ART.stall : "lock", 60) + "</button>" +
          '<span class="stop-label">The apple stall</span><span class="stop-sub">' +
          (open ? (state.stall.plays ? "Best desk score " + state.stall.best + "/100" : "Simulation unlocked") : "Simulation") + "</span></li>";
        return;
      }
      var sk = skillById(id), st = state.skills[id], avail = isAvailable(sk);
      var status = st.mastered ? "mastered" : avail ? "open" : "locked";
      var label = "Skill " + id + ": " + sk.title + ", " + (st.mastered ? "mastered, play again" : avail ? "start" : "locked");
      html += '<li class="stop ' + status + (id === cur ? " current" : "") + '" style="--x:' + x + 'px">' +
        (id === cur ? '<span class="bubble">START</span>' : "") +
        '<button type="button" class="stop-btn" data-action="' + (status === "locked" ? "locked" : "lesson") + '" data-id="' + id + '" aria-label="' + esc(label) + '">' +
        art(status === "locked" ? "lock" : SKILL_ART[id], status === "locked" ? 40 : 48) +
        (st.mastered ? '<span class="stop-check">' + icon("check", 16) + "</span>" : "") + "</button>" +
        '<span class="stop-label">' + esc(sk.title) + "</span></li>";
    });
    return html + "</ol></section>";
  }

  function lockedMessage(id) {
    if (id === "stall") return "Master “" + skillById("1.4").title + "” to unlock the stall";
    var sk = skillById(id);
    var need = sk.needs.filter(function (n) { return !state.skills[n].mastered; }).map(function (n) { return "“" + skillById(n).title + "”"; });
    return "Master " + need.join(" and ") + " first";
  }

  // ---------- question bank (D44): families of look-alike questions at three levels, drawn so they rarely repeat ----------
  var BANK = window.P0Bank;
  C.skills.forEach(function (sk) { // the original lesson questions join the bank: practice = Foundation, mastery = Applied
    BANK.add(sk.id, sk.practice.map(function (q, i) { return BANK.raw(sk.id + "-p" + i, 1, q); })
      .concat(sk.mastery.map(function (q, i) { return BANK.raw(sk.id + "-m" + i, 2, q); })));
  });
  var SEEN_KEEP = 60; // families remembered per skill, so new draws prefer what the learner hasn't seen lately
  function recentFor(id) { return (state.seen && state.seen[id]) || []; }
  function markSeen(items) {
    items.forEach(function (it) {
      var list = state.seen[it.skill] = (state.seen[it.skill] || []).filter(function (f) { return f !== it.fam; });
      list.push(it.fam);
      if (list.length > SEEN_KEEP) list.splice(0, list.length - SEEN_KEEP);
    });
    save();
  }
  function drawFamilies(id, fams) { var out = []; fams.forEach(function (f) { out = out.concat(BANK.draw(id, f)); }); return out; }
  // Lesson practice: 3 Foundation questions plus one short desk scenario when the lesson has one.
  function practiceItems(id) {
    var recent = recentFor(id);
    var items = drawFamilies(id, BANK.select(id, { levels: [1], n: 3, recent: recent }))
      .concat(drawFamilies(id, BANK.select(id, { levels: [1, 2], n: 1, scenarios: true, recent: recent })));
    markSeen(items);
    return items.map(function (it) { it.retry = false; return it; });
  }
  // Mastery check: Applied questions this lesson hasn't shown, preferring ones not seen recently.
  function checkItems(id, used) {
    var items = drawFamilies(id, BANK.select(id, { levels: [2], n: CHECK_SIZE, exclude: used, recent: recentFor(id) }));
    markSeen(items);
    return items;
  }
  function usedFams(L) { return L.queue.concat(L.checks || []).map(function (it) { return it.fam; }); }
  // After a miss: the same idea asked another way, else another question at the same level.
  function retryItem(item, used) {
    var sib = BANK.sibling(item), kind = "sibling";
    if (!sib) {
      kind = "fresh";
      var other = BANK.select(item.skill, { levels: [item.lv], n: 1, exclude: used, recent: recentFor(item.skill) });
      sib = other.length ? BANK.draw(item.skill, other[0])[0] : { q: item.q, order: shuffle(range(item.q.o.length)), skill: item.skill, fam: item.fam, lv: item.lv };
    }
    sib.retry = kind;
    return sib;
  }

  // ---------- questions ----------
  function questionHTML(item, picked, action, xpFloat) {
    var q = item.q, html = "";
    if (item.setup) {
      html += '<div class="scenario"><p class="label">' + art("briefcase", 20) + "Desk scenario · part " + item.part + " of " + item.parts + "</p><p>" + esc(item.setup) + "</p></div>";
    }
    if (q.kind === "tf") html += '<p class="qtag">True or false?</p>';
    html += '<p class="q" id="qtext">' + esc(q.q) + "</p>";
    html += '<div class="opts" role="group" aria-labelledby="qtext">';
    item.order.forEach(function (oi, k) {
      var o = q.o[oi], cls = "opt", tag = "";
      if (picked !== null) {
        if (o.ok) { cls += " correct"; tag = '<span class="tag">' + icon("check", 14) + "Correct</span>"; }
        else if (oi === picked) { cls += " wrong"; tag = '<span class="tag">' + icon("cross", 14) + "Your pick</span>"; }
        else cls += " dim";
      }
      html += '<button type="button" class="' + cls + '" data-action="' + action + '" data-i="' + oi + '"' + (picked !== null ? " disabled" : "") +
        '><span class="key" aria-hidden="true">' + (k + 1) + '</span><span class="opt-text">' + esc(o.t) + "</span>" + tag +
        (picked !== null && o.ok && oi === picked && xpFloat ? '<span class="xpfloat" aria-hidden="true">' + esc(xpFloat) + "</span>" : "") + "</button>";
    });
    return html + "</div>";
  }

  // The answer panel. Continue is always the primary button in the same place (design fix 4).
  function feedbackDock(q, picked, nextAction, nextLabel) {
    var po = q.o[picked], ok = !!po.ok, right = correctOption(q);
    var rightWhy = right.why.replace(/^Right\.?\s*/, "");
    var inner = '<p class="dock-title">' + icon(ok ? "check" : "cross", 22) + (ok ? pickOne(PRAISE) : "Not quite") + "</p>" +
      (q.kind === "tf"
        ? "<p>" + (ok ? "" : "<b>It's " + right.t.toLowerCase() + ".</b> ") + esc(q.why) + "</p>"
        : "<p>" + esc(ok ? po.why.replace(/^Right\.?\s*/, "") || "That's the one." : po.why) + "</p>" +
          (!ok ? "<p><b>Answer:</b> " + esc(right.t) + (rightWhy ? ". " + esc(rightWhy) : "") + "</p>" : ""));
    return '<div class="dock ' + (ok ? "good" : "bad") + '" role="status">' + inner +
      '<button type="button" class="btn btn-primary" data-action="' + nextAction + '" id="continue">' + nextLabel + "</button></div>";
  }
  function plainDock(action, label, extraHTML) {
    return '<div class="dock"><button type="button" class="btn btn-primary" data-action="' + action + '" id="continue">' + label + "</button>" + (extraHTML || "") + "</div>";
  }

  // ---------- lessons ----------
  function startLesson(id) {
    var sk = skillById(id);
    lesson = {
      sk: sk, phase: "hook", hookPick: null, card: 0,
      queue: practiceItems(id),
      qi: 0, picked: null, xpFloat: null, explainText: "", explainError: null, explainTries: 0, explainResult: null, explainDone: null,
      checks: [], ci: 0, correct: 0, firstTime: !state.skills[id].mastered, unlocked: [],
      xpEarned: 0, answered: 0, right: 0, combo: 0, bestCombo: 0, chest: null, recards: false
    };
    markActivity();
    renderLesson();
  }

  function give(n, label) { addXP(n, label); if (lesson) lesson.xpEarned += n; }

  function lessonProgress() {
    var L = lesson, cards = L.sk.cards.length, qs = L.queue.length;
    var total = 1 + cards + qs + 1 + 1 + CHECK_SIZE, done;
    switch (L.phase) {
      case "hook": done = 0; break;
      case "card": done = 1 + L.card; break;
      case "practice": done = 1 + cards + L.qi; break;
      case "explain": done = 1 + cards + qs; break;
      case "checkintro": done = 2 + cards + qs; break;
      case "check": done = 3 + cards + qs + L.ci; break;
      default: done = total;
    }
    return Math.min(100, Math.round(100 * done / total));
  }

  function lessonTop() {
    var pct = lessonProgress();
    return '<div class="lesson-top"><button type="button" class="x" data-action="home" aria-label="Leave lesson">' + icon("close", 22) + "</button>" +
      '<div class="progress" role="progressbar" aria-label="Lesson progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
      (lesson.combo >= 2 ? '<span class="combo" aria-label="' + lesson.combo + ' right in a row">' + art("fire", 20) + "×" + lesson.combo + "</span>" : "") + "</div>" +
      '<p class="lesson-name">' + art(SKILL_ART[lesson.sk.id], 20) + "Skill " + esc(lesson.sk.id) + " · " + esc(lesson.sk.title) + "</p>";
  }

  function renderLesson(focusSel) {
    app.classList.add("sheet"); // lessons read on a light sheet
    var L = lesson, sk = L.sk, html = lessonTop();
    if (L.phase === "hook") {
      html += '<p class="eyebrow">Quick guess · no score</p><p class="q" id="qtext">' + esc(sk.hook.q) + "</p>";
      html += '<div class="opts" role="group" aria-labelledby="qtext">';
      sk.hook.o.forEach(function (t, i) {
        var cls = "opt";
        if (L.hookPick !== null) cls += i === sk.hook.ans ? " correct" : (i === L.hookPick ? " picked" : " dim");
        html += '<button type="button" class="' + cls + '" data-action="hook" data-i="' + i + '"' + (L.hookPick !== null ? " disabled" : "") +
          '><span class="key" aria-hidden="true">' + (i + 1) + '</span><span class="opt-text">' + esc(t) + "</span></button>";
      });
      html += "</div>";
      if (L.hookPick !== null) {
        html += '<div class="dock neutral" role="status"><p class="dock-title">' + art("bulb", 24) + (L.hookPick === sk.hook.ans ? "Good instinct!" : "Here's the twist") + "</p><p>" + esc(sk.hook.reveal) +
          '</p><button type="button" class="btn btn-primary" data-action="next" id="continue">Continue</button></div>';
      }
    } else if (L.phase === "card") {
      var c = sk.cards[L.card], dg = DIAGRAMS[sk.id + ":" + L.card];
      html += '<div class="card-art">' + art(CARD_ART[sk.id] ? CARD_ART[sk.id][L.card] : "bulb", 64) + "</div>" +
        '<p class="eyebrow">Card ' + (L.card + 1) + " of " + sk.cards.length + "</p><h2>" + esc(c.title) + '</h2><div class="lesson-text"><p>' + esc(c.body) + "</p></div>" +
        (dg ? dg() : "") +
        (c.scenario ? '<div class="callout lesson-text"><p class="label">Picture it</p><p style="margin:0">' + esc(c.scenario) + "</p></div>" : "") +
        (c.source ? '<p class="source">Source: ' + esc(c.source) + "</p>" : "") + plainDock("next", "Continue");
    } else if (L.phase === "practice") {
      var item = L.queue[L.qi];
      html += '<p class="eyebrow">' + (item.retry === "sibling" ? "Second try · same idea, asked a new way" : item.retry ? "Second try · a fresh question" : "Practice · " + BANK.levelName(item.lv || 1)) + "</p>";
      html += questionHTML(item, L.picked, "answer", L.xpFloat);
      if (L.picked !== null) html += feedbackDock(item.q, L.picked, "next", "Continue");
    } else if (L.phase === "explain") {
      // Auto-checked short answer (D23, D43). Two tries: a first answer that misses gets coaching (partly right, not yet,
      // or a common mix-up) and keeps the text for adding to; a second miss, or asking for the answer, shows the model
      // answer and counts as a missed question (accuracy, combo, no XP). A pass on either try counts as right.
      var rub = window.P0_RUBRICS[sk.id], R = L.explainResult, total = rub.concepts.length;
      var foundN = R ? R.found.filter(Boolean).length : 0;
      var chips = function (res) {
        return '<div class="concepts" aria-label="Key ideas the checker found">' + rub.concepts.map(function (cc, i) {
          return '<span class="concept ' + (res.found[i] ? "got" : "miss") + '">' + icon(res.found[i] ? "check" : "ring", 16) + esc(cc.label) + "</span>";
        }).join("") + "</div>";
      };
      var lastTry = '<p class="small last-try">' + icon("ring", 14) + "One more try. If it still misses the key ideas, you'll see the full answer and this one counts as missed.</p>";
      html += '<p class="eyebrow">Explain it · ' + (R && !L.explainDone ? "last try" : "auto-checked") + '</p><p class="q" id="explain-label">' + esc(sk.explain.prompt) + "</p>";
      if (!L.explainDone) {
        var missing = R ? rub.concepts.map(function (cc, i) { return R.found[i] ? null : cc.hint; }).filter(Boolean) : [];
        var hintList = "<ul>" + missing.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>";
        if (R && L.explainKind === "mixup") {
          html += '<div class="notice warn" role="status"><p class="notice-title">' + art("noentry", 22) + "Careful: that's a common mix-up</p><p>" + esc(R.wrong) + "</p>" + lastTry + "</div>";
        } else if (R && L.explainKind === "partial") {
          html += '<div class="notice partial" role="status"><p class="notice-title">' + art("target", 22) + "You're partly right!</p>" +
            "<p>You've got <b>" + foundN + " of " + total + "</b> key ideas:</p>" + chips(R) + "<p>Add a sentence or two about:</p>" + hintList + lastTry + "</div>";
        } else if (R) {
          html += '<div class="notice hint" role="status"><p class="notice-title">' + art("bulb", 22) + "Not quite yet</p>" +
            "<p>Your answer doesn't cover the key ideas yet. Think about:</p>" + hintList + lastTry + "</div>";
        }
        html += '<textarea id="explain" class="textbox" rows="4" aria-labelledby="explain-label" placeholder="Say it the way you would to a friend.">' + esc(L.explainText) + "</textarea>" +
          (L.explainError ? '<p class="error" role="alert">' + esc(L.explainError) + "</p>" : "") +
          '<div class="dock"><div class="row"><button type="button" class="btn btn-primary" data-action="explaincheck" id="continue">' +
          (R ? (L.explainKind === "partial" ? "Check my addition" : "Check again") : "Check my answer") + "</button>" +
          (R ? '<button type="button" class="btn btn-secondary" data-action="explainmodel">Show me the answer</button>' : "") + "</div></div>";
      } else {
        html += chips(R || { found: rub.concepts.map(function () { return false; }) });
        html += '<div class="compare"><div class="pane"><p class="label">You</p><p>' + esc(L.explainText || "(no answer)") + '</p></div><div class="pane model"><p class="label">Model answer</p><p>' +
          esc(sk.explain.model) + "</p></div></div>";
        if (L.explainDone === "pass") {
          var revised = L.explainTries > 1;
          html += '<div class="dock good" role="status"><p class="dock-title">' + icon("check", 22) + (revised ? "You got there!" : "Great explanation!") + "</p><p>" +
            (revised ? "Your revised answer covers the key ideas" : "You covered the key ideas") + (L.firstTime ? " · +" + XP.explain + " XP" : "") +
            '.</p><button type="button" class="btn btn-primary" data-action="next" id="continue">Continue</button></div>';
        } else if (L.explainDone === "self") {
          html += '<div class="dock good" role="status"><p class="dock-title">' + icon("check", 22) + "Marked right by you</p><p>" +
            "Counted as right, without XP. The checker looks for key ideas and can miss unusual wording.</p>" +
            '<button type="button" class="btn btn-primary" data-action="next" id="continue">Continue</button></div>';
        } else {
          // D46: after a real attempt (not a mix-up), the learner can say the checker missed their wording
          var canSelfMark = !L.explainAsked && R && !R.wrong;
          html += '<div class="dock bad" role="status"><p class="dock-title">' + icon("cross", 22) + "Not yet</p><p>" +
            (L.explainAsked ? "Here's the full answer, so this one counts as missed. " : "You covered " + foundN + " of " + total + " key ideas, so this one counts as missed. ") +
            "Compare with the model answer: the ideas with an empty circle are the ones to add next time.</p>" +
            (canSelfMark ? '<p class="selfmark"><button type="button" class="linkbtn" data-action="explainself">I think I covered this</button></p>' : "") +
            '<button type="button" class="btn btn-primary" data-action="next" id="continue">Continue</button></div>';
        }
      }
    } else if (L.phase === "checkintro") {
      html += '<div class="card-art">' + art("trophy", 64) + '</div><p class="eyebrow">Mastery check</p><h2>Prove it: 3 new questions</h2><div class="lesson-text"><p>Get all ' + CHECK_SIZE +
        " right to master <b>" + esc(sk.title) + "</b>. Mastering it unlocks what's next" + (L.firstTime ? " and earns +" + XP.mastery + " XP." : ".") + "</p></div>" +
        plainDock("startcheck", "Start the check");
    } else if (L.phase === "check") {
      html += '<p class="eyebrow">Mastery check · ' + (L.ci + 1) + " of " + CHECK_SIZE + " · " + BANK.levelName(L.checks[L.ci].lv || 2) + "</p>";
      html += questionHTML(L.checks[L.ci], L.picked, "check", null);
      if (L.picked !== null) html += feedbackDock(L.checks[L.ci].q, L.picked, "next", L.ci + 1 < CHECK_SIZE ? "Next question" : "See result");
    } else if (L.phase === "passed") {
      var acc = L.answered ? Math.round(100 * L.right / L.answered) : 100;
      html += '<div class="results"><div class="medal">' + art(SKILL_ART[sk.id], 72) + '</div><p class="kicker label">Skill mastered</p><h2>' + esc(sk.title) + "</h2>" +
        '<div class="tiles"><div class="tile xp"><p class="label">XP earned</p><b class="num">+' + L.xpEarned + '</b></div><div class="tile acc"><p class="label">Accuracy</p><b class="num">' + acc +
        '%</b></div><div class="tile combo-t"><p class="label">Best combo</p><b class="num">' + art("fire", 24) + L.bestCombo + "</b></div></div>";
      if (L.chest === "closed") html += '<button type="button" class="chest" data-action="chest">' + art("gift", 64) + "Surprise bonus! Tap to open</button>";
      else if (L.chest === "open") html += '<p class="chest-open">' + art("sparkles", 24) + "+" + XP.chest + " bonus XP</p>";
      if (L.unlocked.length) html += '<p class="label">Unlocked</p><div class="unlocks">' + L.unlocked.map(function (u) { return '<span class="unlock-chip">' + art(SKILL_ART[u], 24) + esc(unlockName(u)) + "</span>"; }).join("") + "</div>";
      if (!L.firstTime) html += '<p class="small">Nice refresher. Redos don\'t earn XP, so XP always means something new learned.</p>';
      html += "</div>" + plainDock("home", "Continue");
    } else if (L.phase === "failed") {
      html += '<h2>So close!</h2><div class="lesson-text"><p>' + L.correct + " of " + CHECK_SIZE + " right. Mastery needs " + CHECK_SIZE + " of " + CHECK_SIZE +
        ". Reread the cards if you need to, then try again. Each check draws again from this skill's question pool.</p></div>" +
        '<div class="dock"><div class="row"><button type="button" class="btn btn-primary" data-action="startcheck" id="continue">Try again</button>' +
        '<button type="button" class="btn btn-secondary" data-action="recards">Reread the cards</button></div></div>';
    }
    app.innerHTML = html;
    renderTop();
    focusIn(focusSel || (app.querySelector("#continue") ? "#continue" : null));
  }

  function unlockName(id) { return id === "stall" ? "The apple stall" : skillById(id).title; }

  function lessonNext() {
    var L = lesson;
    L.xpFloat = null;
    if (L.phase === "hook") { L.phase = "card"; L.card = 0; }
    else if (L.phase === "card") {
      if (L.card + 1 < L.sk.cards.length) L.card++;
      else if (L.recards) { L.recards = false; L.phase = "checkintro"; }
      else { L.phase = "practice"; L.qi = 0; L.picked = null; }
    } else if (L.phase === "practice") {
      L.qi++; L.picked = null;
      if (L.qi >= L.queue.length) L.phase = "explain";
    } else if (L.phase === "explain") { L.phase = "checkintro"; }
    else if (L.phase === "check") {
      L.ci++; L.picked = null;
      if (L.ci >= CHECK_SIZE) { finishChecks(); return; }
    }
    renderLesson();
  }

  // Accuracy combos: only correct answers count (no speed), and a miss just resets the counter.
  function scoreAnswer(ok) {
    var L = lesson;
    L.answered++;
    if (ok) {
      L.right++; L.combo++; L.bestCombo = Math.max(L.bestCombo, L.combo);
      state.bestCombo = Math.max(state.bestCombo, L.combo);
      Sound.play("correct"); buzz(15);
      if (L.combo === 3 || L.combo === 5 || L.combo === 8) {
        var n = L.combo;
        setTimeout(function () { Sound.play("combo", n); }, 260);
        if (L.firstTime) give(XP.combo, "Combo: " + n + " right in a row");
        else toast(n + " right in a row!", "fire");
        return true; // the combo sound replaces the XP coin for this answer
      }
    } else {
      L.combo = 0; Sound.play("wrong"); buzz([30, 40, 30]);
    }
    return false;
  }

  function answerPractice(i) {
    var L = lesson;
    if (L.picked !== null) return;
    L.picked = i;
    var item = L.queue[L.qi], ok = !!item.q.o[i].ok;
    var xpNow = ok && !item.retry && L.firstTime;
    if (xpNow) { L.xpFloat = "+" + XP.practice + " XP"; give(XP.practice, null); }
    var comboHit = scoreAnswer(ok);
    recordResult(item, ok);
    if (xpNow && !comboHit) Sound.later("xp", 230); // the coin follows the "correct" chime
    if (!ok && !item.retry) L.queue.push(retryItem(item, usedFams(L))); // the same idea comes back, asked another way
    renderLesson("#continue");
  }

  // Grade the "Explain it" answer with the rubric for this skill (grader.js + rubrics.js).
  function checkExplanation() {
    var L = lesson, box = document.getElementById("explain");
    L.explainText = box ? box.value.trim() : "";
    var r = window.P0Grader.grade(window.P0_RUBRICS[L.sk.id], L.explainText);
    if (r.tooShort || r.notSentence) {
      L.explainError = r.tooShort
        ? "Write a full sentence or two (at least 5 words). Putting it in your own words is what makes it stick."
        : "Write it as a sentence, not a list of keywords. Explaining in your own words is what makes it stick.";
      renderLesson("#explain");
      return;
    }
    L.explainError = null;
    L.explainTries++;
    L.explainResult = r;
    var found = r.found.filter(Boolean).length;
    // pass: covers most key ideas (the rubric's rule); partial: some ideas; none: no key idea yet; mixup: a known misconception
    L.explainKind = r.pass ? "pass" : r.wrong ? "mixup" : found > 0 ? "partial" : "none";
    if (r.pass) {
      L.explainDone = "pass";
      if (L.firstTime) give(XP.explain, null);
      var comboHit = scoreAnswer(true);
      if (L.firstTime && !comboHit) Sound.later("xp", 230);
    } else if (L.explainTries >= 2) {
      explainMissed(false); // D43: two tries without the key ideas: show the answer and count it as missed
    } else {
      Sound.play(L.explainKind === "partial" ? "almost" : "wrong");
    }
    renderLesson(L.explainDone ? "#continue" : "#explain");
    var ta = document.getElementById("explain");
    if (ta) ta.selectionStart = ta.selectionEnd = ta.value.length; // keep writing where the answer ends
  }
  // The explanation counts like a question (D43): missed after two tries, or when the learner asks for the answer.
  function explainMissed(askedForAnswer) {
    var L = lesson;
    L.explainDone = "missed";
    L.explainAsked = askedForAnswer;
    if (askedForAnswer) { L.answered++; L.combo = 0; Sound.play("tap"); }
    else scoreAnswer(false);
  }

  // D46: the checker can miss unusual but correct wording, so after a miss the learner may count it as right, after one more
  // look at the key ideas. It counts toward accuracy but earns no XP, and the combo stays reset.
  function selfMark() {
    var L = lesson, rub = window.P0_RUBRICS[L.sk.id];
    askConfirm("Count it as right?", "Only if your answer covers each key idea: " + rub.concepts.map(function (c) { return c.label; }).join("; ") +
      ". Self-marked answers count toward accuracy but earn no XP.", "Yes, I covered them", "Not really", function () {
      closeSheet();
      L.explainDone = "self"; L.right++;
      state.selfMarks = (state.selfMarks || 0) + 1; save();
      Sound.play("correct");
      renderLesson("#continue");
    }, "continue", "btn-primary");
  }

  function startChecks() {
    var L = lesson;
    L.checks = checkItems(L.sk.id, usedFams(L)); // fresh Applied questions on every attempt
    L.ci = 0; L.correct = 0; L.picked = null; L.phase = "check";
    renderLesson();
  }

  function answerCheck(i) {
    var L = lesson;
    if (L.picked !== null) return;
    L.picked = i;
    var ok = !!L.checks[L.ci].q.o[i].ok;
    if (ok) L.correct++;
    scoreAnswer(ok);
    recordResult(L.checks[L.ci], ok);
    renderLesson("#continue");
  }

  function finishChecks() {
    var L = lesson, id = L.sk.id, st = state.skills[id];
    st.checks++;
    if (L.correct === CHECK_SIZE) {
      var before = availableIds(), first = !st.mastered;
      st.mastered = true;
      if (first) { st.stage = 0; st.next = addDays(today(), INTERVALS[0]); }
      L.unlocked = availableIds().filter(function (x) { return before.indexOf(x) < 0; });
      if (first) { give(XP.mastery, null); if (Math.random() < CHEST_CHANCE) L.chest = "closed"; }
      save();
      if (first) maybeProtect();
      L.phase = "passed";
      renderLesson();
      Sound.play("fanfare"); buzz([40, 60, 40]);
      celebrate({ kicker: "Skill mastered", art: SKILL_ART[id], title: L.sk.title, xp: first ? "+" + XP.mastery + " XP" : "",
        unlocked: L.unlocked.map(unlockName) });
    } else {
      save();
      L.phase = "failed";
      Sound.play("almost");
      renderLesson();
    }
  }

  function openChest() {
    if (!lesson || lesson.chest !== "closed") return;
    lesson.chest = "open";
    give(XP.chest, "Surprise bonus");
    Sound.play("chest"); buzz(30);
    renderLesson("#continue");
  }

  // ---------- celebrations (hero moments: the only place for rays, confetti and gradients) ----------
  function celebrate(o) {
    var confetti = "";
    if (!reduceMotion) {
      var colors = ["#4f46e5", "#f2b100", "#0f9488", "#e8590c", "#d6336c", "#7c3aed"];
      for (var i = 0; i < 40; i++) {
        confetti += '<span class="confetti" style="left:' + Math.round(Math.random() * 100) + "%;background:" + colors[i % colors.length] +
          ";animation-delay:" + (Math.random() * 0.4).toFixed(2) + "s;animation-duration:" + (1.3 + Math.random() * 0.8).toFixed(2) + 's"></span>';
      }
    }
    overlay.innerHTML = '<div class="celebrate' + (o.promo ? " promo" : "") + '" role="dialog" aria-modal="true" aria-labelledby="cel-title">' +
      (reduceMotion ? "" : '<div class="rays" aria-hidden="true"></div>') + confetti +
      '<div class="cel-badge">' + art(o.art, 76) + '</div><p class="cel-kicker label">' + esc(o.kicker) + '</p><h2 id="cel-title">' + esc(o.title) + "</h2>" +
      (o.text ? "<p>" + esc(o.text) + "</p>" : "") +
      (o.xp ? '<p><span class="cel-xp">' + art("bolt", 20) + esc(o.xp) + "</span></p>" : "") +
      (o.unlocked && o.unlocked.length ? '<p class="cel-unlock">Unlocked: ' + esc(o.unlocked.join(" · ")) + "</p>" : "") +
      '<button type="button" class="btn btn-primary" data-action="closecel" id="cel-close">Continue</button></div>';
    overlay.hidden = false;
    document.getElementById("cel-close").focus();
  }
  function closeCelebration() {
    overlay.hidden = true; overlay.innerHTML = "";
    if (!maybeRankUp()) focusIn("#continue");
  }
  function maybeRankUp() {
    if (pendingRankUp === null || !overlay.hidden) return false;
    var r = RANKS[pendingRankUp];
    pendingRankUp = null;
    Sound.play("promotion");
    celebrate({ kicker: "Promoted!", art: r.art, title: "You're now: " + r.name, text: "Your career-ladder rank rises as your XP grows.", promo: true });
    return true;
  }

  // ---------- review (D47-D48) ----------
  // Spaced reviews interleave lessons: due skills first, then "mixed-in" questions from other mastered lessons up to
  // REVIEW_MIN, ordered so the same lesson doesn't come twice in a row. Mixed-in questions don't change the schedule or give XP.
  // "Toughest questions" revisits the families a learner has missed, asked a new way; right twice in a row clears one.
  var REVIEW_MIN = 5, EXTRA_SIZE = 6, TOUGH_MAX = 6, TOUGH_SHOW = 2;
  function reviewItem(sk, levels, extraFields) {
    var fam = BANK.select(sk.id, { levels: levels, n: 1, recent: recentFor(sk.id) })[0];
    var it = BANK.draw(sk.id, fam)[0];
    it.sk = sk;
    if (extraFields) for (var k in extraFields) it[k] = extraFields[k];
    return it;
  }
  function interleave(items) {
    var a = shuffle(items);
    for (var i = 1; i < a.length; i++) {
      if (a[i].sk.id !== a[i - 1].sk.id) continue;
      for (var j = i + 1; j < a.length; j++) if (a[j].sk.id !== a[i - 1].sk.id) { var t = a[i]; a[i] = a[j]; a[j] = t; break; }
    }
    return a;
  }
  function masteredSkills() { return C.skills.filter(function (sk) { return state.skills[sk.id].mastered; }); }
  function toughCount() { return Object.keys(state.tough).length; }
  // Record every answer to a bank question: misses join the "toughest" list; two right in a row clear it. Returns "cleared".
  function recordResult(it, ok) {
    if (!it || !it.fam || it.setup) return null; // scenario parts are revisited through their lesson, not one by one
    var t = state.tough, e = t[it.fam], out = null;
    if (!ok) { e = e || { s: it.skill, m: 0, r: 0 }; e.m++; e.r = 0; e.vi = it.vi; e.t = today(); t[it.fam] = e; }
    else if (e) { e.r++; if (e.r >= 2) { delete t[it.fam]; out = "cleared"; } }
    else return null;
    save();
    return out;
  }
  function toughItems() {
    var list = Object.keys(state.tough).map(function (f) { var e = state.tough[f]; return { f: f, s: e.s, m: e.m, t: e.t || "", vi: e.vi }; })
      .sort(function (a, b) { return b.m - a.m || (a.t < b.t ? -1 : a.t > b.t ? 1 : 0); }).slice(0, TOUGH_MAX);
    var out = [];
    list.forEach(function (e) {
      var fam = BANK.family(e.s, e.f), sk = skillById(e.s);
      if (!fam || !sk) { delete state.tough[e.f]; return; }
      var it = BANK.draw(e.s, fam, e.vi)[0]; // a different variant from the one that was missed, when there is one
      it.sk = sk;
      out.push(it);
    });
    return out;
  }
  function startReview(mode) { // "due" (spaced review), "extra" (practice) or "tough" (toughest questions)
    var items = [];
    if (mode === "tough") items = toughItems();
    else if (mode === "extra") items = shuffle(masteredSkills()).slice(0, EXTRA_SIZE).map(function (sk) { return reviewItem(sk, [2, 3]); });
    else {
      var due = dueSkills(), dueIds = due.map(function (sk) { return sk.id; });
      // Spaced reviews climb: Applied at first, Desk-level once a review has been passed; a miss resets the stage,
      // so the next review steps back down to Applied.
      items = due.map(function (sk) { return reviewItem(sk, state.skills[sk.id].stage >= 1 ? [3] : [2]); });
      shuffle(masteredSkills().filter(function (sk) { return dueIds.indexOf(sk.id) < 0; }))
        .slice(0, Math.max(0, REVIEW_MIN - items.length))
        .forEach(function (sk) { items.push(reviewItem(sk, [2, 3], { mix: true })); });
    }
    if (!items.length) { renderHome(); return; }
    markSeen(items);
    review = { mode: mode, extra: mode !== "due", tough: mode === "tough", i: 0, picked: null, correct: 0, cleared: 0, done: false, combo: 0,
      items: mode === "tough" ? items : interleave(items) };
    renderReview();
  }

  function renderReview(focusSel) {
    app.classList.add("sheet");
    var R = review;
    var pct = Math.round(100 * (R.done ? R.items.length : R.i) / R.items.length);
    var html = '<div class="lesson-top"><button type="button" class="x" data-action="home" aria-label="Leave review">' + icon("close", 22) + "</button>" +
      '<div class="progress" role="progressbar" aria-label="Review progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
      (R.combo >= 2 ? '<span class="combo">' + art("fire", 20) + "×" + R.combo + "</span>" : "") + "</div>";
    if (!R.done) {
      var it = R.items[R.i];
      var kind = R.tough ? "Toughest questions" : R.extra ? "Extra practice" : it.mix ? "Mixed in" : "Spaced review";
      html += '<p class="lesson-name">' + art(SKILL_ART[it.sk.id], 20) + kind + " · " + (R.i + 1) + " of " + R.items.length + " · " + esc(it.sk.title) + "</p>";
      html += questionHTML(it, R.picked, "ranswer", R.picked !== null && it.q.o[R.picked].ok && !R.extra && !it.mix ? "+" + XP.review + " XP" : null);
      if (R.picked !== null) html += feedbackDock(it.q, R.picked, "rnext", R.i + 1 < R.items.length ? "Next" : "Finish");
    } else {
      var mixed = R.items.filter(function (x) { return x.mix; }).length;
      html += '<div class="results"><div class="medal calm">' + art(R.tough ? "target" : R.extra ? "brain" : "bolt", 64) + '</div><p class="kicker label">' +
        (R.tough ? "Toughest questions done" : R.extra ? "Practice done" : "Review done") + "</p><h2 class=\"num\">" + R.correct + " of " + R.items.length + " right</h2><p>" +
        (R.tough ? (R.cleared ? R.cleared + " cleared from your list. " : "") + (toughCount() ? toughCount() + " still on it: get one right twice in a row to clear it." : "Your list is empty. Nice work.")
          : R.extra ? "Extra practice doesn't change your review schedule."
          : "Skills you got right come back later; ones you missed come back tomorrow." + (mixed ? " The " + mixed + " mixed-in question" + (mixed > 1 ? "s" : "") + " from other lessons kept things fresh and didn't change your schedule." : "")) +
        "</p></div>" + plainDock("home", "Continue");
    }
    app.innerHTML = html;
    renderTop();
    focusIn(focusSel || (app.querySelector("#continue") ? "#continue" : null));
  }

  function answerReview(i) {
    var R = review;
    if (R.picked !== null) return;
    R.picked = i;
    var it = R.items[R.i], ok = !!it.q.o[i].ok, scheduled = !R.extra && !it.mix;
    if (recordResult(it, ok) === "cleared" && R.tough) R.cleared++;
    if (scheduled) {
      var st = state.skills[it.sk.id];
      if (ok) { st.stage = Math.min(st.stage + 1, INTERVALS.length - 1); st.next = addDays(today(), INTERVALS[st.stage]); }
      else { st.stage = 0; st.next = addDays(today(), INTERVALS[0]); }
      save();
    }
    if (ok) {
      R.correct++; R.combo++;
      Sound.play("correct"); buzz(15);
      if (scheduled) { addXP(XP.review, null); Sound.later("xp", 230); }
    } else { R.combo = 0; Sound.play("wrong"); buzz([30, 40, 30]); }
    renderReview("#continue");
  }

  function reviewNext() {
    var R = review;
    R.i++; R.picked = null;
    if (R.i >= R.items.length) { R.done = true; markActivity(); if (R.correct) Sound.play("goal"); }
    renderReview(R.done ? "#continue" : null);
    if (R.done) maybeRankUp();
  }

  // ---------- stall game hooks ----------
  function startStall() {
    app.classList.add("sheet");
    STALL.start(app, {
      exit: renderHome,
      focus: focusIn,
      sound: function (name, arg) { Sound.play(name, arg); },
      best: function () { return state.stall.best; },
      finish: function (res) {
        var improved = state.stall.best === null || res.score > state.stall.best;
        state.stall.plays++;
        state.stall.best = state.stall.best === null ? res.score : Math.max(state.stall.best, res.score);
        state.stall.debriefs.push({ date: today(), score: res.score, text: res.debrief });
        markActivity();
        var xp = improved ? res.badges * 20 : 0;
        if (xp) addXP(xp, "Desk process badges");
        save();
        renderTop();
        setTimeout(maybeRankUp, 50);
        return { xp: xp, improved: improved };
      }
    });
  }

  // ---------- events ----------
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-action]");
    if (!el || el.disabled) return;
    var a = el.getAttribute("data-action");
    if (a.indexOf("stall-") === 0) { STALL.handle(a, el); return; }
    switch (a) {
      case "home": renderHome(); break;
      case "lesson": startLesson(el.getAttribute("data-id")); break;
      case "locked": toast(lockedMessage(el.getAttribute("data-id")), "lock"); Sound.play("locked"); break;
      case "hook": lesson.hookPick = +el.getAttribute("data-i"); Sound.play("tap"); renderLesson("#continue"); break;
      case "next": lessonNext(); break;
      case "answer": answerPractice(+el.getAttribute("data-i")); break;
      case "explaincheck": checkExplanation(); break;
      case "explainmodel": explainMissed(true); renderLesson("#continue"); break;
      case "explainself": selfMark(); break;
      case "startcheck": startChecks(); break;
      case "check": answerCheck(+el.getAttribute("data-i")); break;
      case "recards": lesson.phase = "card"; lesson.card = 0; lesson.recards = true; renderLesson(); break;
      case "chest": openChest(); break;
      case "closecel": closeCelebration(); break;
      case "review": startReview("due"); break;
      case "practice": startReview("extra"); break;
      case "tough": startReview("tough"); break;
      case "ranswer": answerReview(+el.getAttribute("data-i")); break;
      case "rnext": reviewNext(); break;
      case "stall": startStall(); break;
      case "sound":
        state.soundOn = !state.soundOn; save(); renderTop();
        if (state.soundOn) Sound.play("correct");
        break;
      case "about": Sound.play("tap"); openAbout(); break;
      case "closesheet": closeSheet(); break;
      case "installhow": openInstallSteps(el.id === "install-go" ? "install-go" : null); break;
      case "install":
        if (sheetOpen) closeSheet();
        P0Install.prompt().then(function (outcome) {
          if (outcome === "accepted") { state.installHidden = true; save(); toast("Installed", "sparkles"); }
          refreshInstallCard();
        });
        break;
      case "transfer": openTransfer(null, false); break;
      case "transferpaste": openTransfer("install-go", true); break;
      case "copycode": copyCode(); break;
      case "restorecode": restoreCode(); break;
      case "installhide": state.installHidden = true; save(); refreshInstallCard(); focusIn(); break;
      case "consent-agree": acceptTerms(); break;
      case "consent-decline": Sound.play("tap"); openConsent(true); break;
      case "consent-back": Sound.play("tap"); openConsent(false); break;
      case "reset":
        askConfirm("Reset your progress?", "This deletes all progress saved in this browser: XP, streak, ranks and mastered lessons. It can't be undone.",
          "Reset progress", "Keep my progress", function () {
            try { localStorage.removeItem(STORE_KEY); } catch (err) { /* ignore */ }
            state = defaultState();
            closeSheet();
            renderHome();
          });
        break;
      case "confirm-yes": { var f = confirmYes; confirmYes = null; if (f) f(); break; }
    }
  });

  // ---------- one-time Terms agreement (D38) ----------
  // Shown the first time someone opens the app in a browser, before anything else, and never again there: the answer is
  // kept under its own key, so Reset progress doesn't bring it back. Declining works like most apps: the app can't be used,
  // nothing is saved, and the learner can read the Terms and come back to agree. TERMS_VERSION changes only if the Terms
  // change in a way people must agree to again (a founder decision); then it appears once more.
  var TERMS_KEY = "p0_terms_v1";
  var TERMS_VERSION = "2026-11-26";
  var consentOpen = false;
  var topbar = document.querySelector(".topbar");
  function termsAccepted() {
    try {
      var t = JSON.parse(localStorage.getItem(TERMS_KEY));
      return !!(t && t.version === TERMS_VERSION);
    } catch (e) { return false; }
  }
  var TERMS_LINK = '<a href="terms.html" target="_blank" rel="noopener">Terms of Service</a>';
  function openConsent(declined) {
    consentOpen = true;
    app.inert = true; if (topbar) topbar.inert = true;
    overlay.className = "overlay welcome";
    overlay.innerHTML = declined
      ? '<div class="consent" role="dialog" aria-modal="true" aria-labelledby="consent-title">' +
        art("lock", 64) + '<h2 id="consent-title">You\'ll need to agree to use Market P0</h2>' +
        "<p>Market P0 can only be used under its " + TERMS_LINK + ". Nothing has been saved. Read them, then come back and " +
        "agree whenever you're ready.</p>" +
        '<a class="btn btn-secondary wide" href="terms.html" target="_blank" rel="noopener">Read the Terms</a>' +
        '<button type="button" class="btn btn-primary wide" data-action="consent-back" id="consent-main">Back</button></div>'
      : '<div class="consent" role="dialog" aria-modal="true" aria-labelledby="consent-title">' +
        '<img class="consent-icon" src="assets/icons/icon-192.png" width="88" height="88" alt="">' +
        '<p class="label">Welcome to</p><h2 id="consent-title">Market <span class="accent">P0</span></h2>' +
        "<p>Learn how markets work, one short lesson at a time.</p>" +
        '<p class="consent-terms">By tapping <b>Agree and start</b>, you confirm you\'re 18 or older and agree to the ' + TERMS_LINK + ".</p>" +
        '<button type="button" class="btn btn-primary wide" data-action="consent-agree" id="consent-main">Agree and start</button>' +
        '<button type="button" class="linkbtn" data-action="consent-decline">I don\'t agree</button></div>';
    overlay.hidden = false;
    document.getElementById("consent-main").focus();
  }
  function acceptTerms() {
    try { localStorage.setItem(TERMS_KEY, JSON.stringify({ version: TERMS_VERSION, acceptedAt: new Date().toISOString() })); } catch (e) { /* storage unavailable: agreed for this visit */ }
    consentOpen = false;
    app.inert = false; if (topbar) topbar.inert = false;
    overlay.hidden = true; overlay.innerHTML = ""; overlay.className = "overlay";
    Sound.play("start");
    focusIn();
  }

  // Number keys pick an answer; Escape closes a sheet or a celebration (never the Terms agreement).
  document.addEventListener("keydown", function (e) {
    if (consentOpen) return;
    if (!overlay.hidden) { if (e.key === "Escape") { if (sheetOpen) closeSheet(); else closeCelebration(); } return; }
    if (e.target && /^(TEXTAREA|INPUT)$/.test(e.target.tagName)) return;
    if (/^[1-9]$/.test(e.key)) {
      var opts = app.querySelectorAll(".opts .opt:not([disabled])");
      var k = +e.key - 1;
      if (opts[k]) { e.preventDefault(); opts[k].click(); }
    }
  });

  renderHome();
  if (!termsAccepted()) openConsent(false);
})();
