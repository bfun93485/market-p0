/* Question bank, skill 3.1: The four questions ratios answer (D44, D56). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Frame from the skill map: valuation (how expensive), profitability (how good), solvency/leverage (how risky) and
   per-share figures (what's happening to my slice); CFA Level I equity and financial statement analysis group ratios the
   same way. Formulas used: debt-to-equity = debt ÷ equity; interest coverage = operating profit ÷ interest expense;
   return on equity = net income ÷ equity. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function k(x) { return String(Math.round(x * 100) / 100); }
  var Q = { exp: "How expensive is it?", good: "How good is the business?", risk: "How risky is it?", slice: "What's happening to my slice?" };
  var EG = { exp: "valuation ratios like P/E", good: "profitability ratios like margins", risk: "debt ratios like debt-to-equity", slice: "per-share figures like EPS" };
  B.add("3.1", [
    // ---------- Level 1: Foundation ----------
    mc("3.1-01", 1, [
      { q: "Which question does a valuation ratio like P/E answer?", a: ["How expensive is the stock?", "It compares the price with the profit you get."],
        d: [["How risky is the company's debt?", "That's a debt ratio's question."], ["How many shares does it have?", "That's a share count, not a valuation."]] },
      { q: "Which question does a profit margin answer?", a: ["How good is the business at turning sales into profit?", "Margins measure profitability."],
        d: [["How expensive is the stock?", "That's a valuation ratio's question."], ["How much does the company owe?", "That's a debt ratio's question."]] }]),
    tf("3.1-02", 1, [
      ["Debt-to-equity is a risk ratio.", true, "It shows how much the company relies on borrowing."],
      ["Debt-to-equity measures how expensive a stock is.", false, "It measures risk; P/E measures how expensive."]]),
    mc("3.1-03", 1, [
      { q: "Earnings per share and dividends per share answer which question?", a: ["What's happening to my slice?", "They're per-share figures."],
        d: [["How risky is it?", "That's for debt ratios."], ["How expensive is it?", "That's for valuation ratios."]] }]),
    tf("3.1-04", 1, [
      ["A ratio compares two numbers, such as price with profit.", true, "That's what makes it a ratio."],
      ["A ratio is a single number copied straight from the balance sheet.", false, "It compares two numbers."]]),
    mc("3.1-05", 1, [
      { q: "Return on equity mainly tells you…", a: ["How good the business is at earning on the owners' money", "It's a profitability ratio."],
        d: [["How expensive the shares are", "That's valuation."], ["How many shares exist", "That's the share count."]] }]),
    tf("3.1-06", 1, [
      ["The same P/E can be cheap for one company and expensive for another.", true, "It depends on growth, risk and quality."],
      ["A P/E of 10 is always cheap.", false, "Whether 10 is cheap depends on the company."]]),
    mc("3.1-07", 1, [
      { q: "What's the best yardstick for a company's ratio?", a: ["Its own past and similar companies", "Context turns a number into information."],
        d: [["Any company in any industry", "Different industries have very different ratios."], ["A fixed number, like 10", "There's no single right number."]] }]),
    tf("3.1-08", 1, [
      ["Interest coverage (operating profit ÷ interest) is a risk measure.", true, "It shows how easily a company can pay its interest."],
      ["Interest coverage measures how expensive a stock is.", false, "It's about risk: can the company pay its interest?"]]),
    mc("3.1-09", 1, [
      { q: "Which is the misconception?", a: ["\"One ratio tells you whether to buy a stock.\"", "Each ratio answers only one question."],
        d: [["\"Ratios need context.\"", "That's true."], ["\"P/E is a valuation ratio.\"", "That's true."]] }]),
    tf("3.1-10", 1, [
      ["A company can have great margins and still be risky.", true, "Heavy debt can sink a profitable company."],
      ["A company with high margins can't be risky.", false, "Profitability and risk are separate questions."]]),
    mc("3.1-11", 1, [
      { q: "Buying a used car, you ask: \"Is a loan still owed on it?\" Which ratio question does that match?", a: ["How risky is it?", "Debt owed is a risk."],
        d: [["How expensive is it?", "That's the price check."], ["How good is it?", "That's the condition check."]] },
      { q: "Buying a used car, you compare its price with similar cars. Which ratio question does that match?", a: ["How expensive is it?", "Price against what you get."],
        d: [["How risky is it?", "That's the loan check."], ["What's happening to my slice?", "That's about who else has a claim."]] }]),
    tf("3.1-12", 1, [
      ["Rising EPS can come from buybacks rather than a growing business.", true, "Fewer shares means more profit per share."],
      ["Rising EPS always means the business grew.", false, "Buybacks can lift EPS on flat profit."]]),
    mc("3.1-13", 1, [
      { q: "Which pair of ratios answers two different questions?", a: ["P/E and debt-to-equity", "One is valuation, the other risk."],
        d: [["Gross margin and net margin", "Both are profitability."], ["EPS and dividends per share", "Both are per-share figures."]] }]),
    tf("3.1-14", 1, [
      ["Valuation ratios compare a company's price with what it earns or owns.", true, "Such as P/E or price-to-book."],
      ["Valuation ratios ignore the share price.", false, "The price is half of every valuation ratio."]]),
    mc("3.1-15", 1, [
      { q: "An analyst calls a stock \"cheap but risky\". Which two questions have they answered?", a: ["How expensive and how risky", "Cheap = valuation; risky = debt and other risks."],
        d: [["How good and what's happening to my slice", "Those weren't mentioned."], ["Only how expensive", "\"Risky\" answers a second question."]] }]),
    gen("3.1-16", 1, function (R) {
      var r = R.pick([0.25, 0.5, 1.5, 2, 3, 4]), eq = R.int(2, 40) * 1000, debt = eq * r, right = k(r);
      return { q: "A company has debt of " + m(R, debt) + " and equity of " + m(R, eq) + ". What's its debt-to-equity ratio?",
        a: [right, m(R, debt) + " ÷ " + m(R, eq) + " = " + right + "."],
        d: R.uniq(right, [[k(1 / r), "That's upside down: debt ÷ equity."], [k(r * 2), "Check the division."], [m(R, debt + eq), "That's a total, not a ratio."]]).slice(0, 3) };
    }),

    // ---------- Level 2: Applied ----------
    sc("3.1-20", 2, [
      { s: "Northwind Grocers: P/E 12 (similar grocers: 16). Net margin 2% (similar grocers: 2.5%). Debt-to-equity 3 (similar grocers: 1). Share count up 10% this year.",
        p: [{ q: "What does the P/E tell you?", a: ["It's cheaper than similar grocers, per dollar of profit", "12 against 16."], d: [["It's the riskiest grocer", "P/E is about price, not risk."], ["It's growing fastest", "P/E alone doesn't show growth."]] },
            { q: "Which figure is the biggest risk flag?", a: ["Debt-to-equity of 3, against 1 for similar grocers", "It borrows three times as heavily."], d: [["The P/E of 12", "That's valuation."], ["The 2% net margin", "Thin, but close to peers."]] },
            { q: "What's happening to existing owners' slice?", a: ["It's being diluted: there are 10% more shares", "Each share owns less of the company."], d: [["It's growing: more shares means more value", "More shares split the same company."], ["Nothing: share count doesn't matter", "It changes each owner's slice."]] }] }]),
    gen("3.1-21", 2, function (R) {
      var list = [["the price-to-earnings ratio (P/E)", "exp"], ["EV/EBITDA", "exp"], ["price-to-sales", "exp"], ["gross margin", "good"], ["return on equity", "good"],
        ["operating margin", "good"], ["debt-to-equity", "risk"], ["interest coverage", "risk"], ["debt-to-EBITDA", "risk"], ["earnings per share", "slice"],
        ["dividends per share", "slice"], ["the change in share count", "slice"]];
      var it = R.pick(list), key = it[1], others = R.shuffle(["exp", "good", "risk", "slice"].filter(function (x) { return x !== key; })).slice(0, 2);
      return { q: "Which question does " + it[0] + " mainly answer?", a: [Q[key], "It's one of the " + EG[key].replace(/ like .*/, "") + "."],
        d: others.map(function (o) { return [Q[o], "That's answered by " + EG[o] + "."]; }) };
    }),
    tf("3.1-22", 2, [
      ["A company's P/E is best judged against its own history and similar companies.", true, "That's the yardstick."],
      ["A company's P/E is best judged against companies in any industry.", false, "Industries have very different typical ratios."]]),
    mc("3.1-23", 2, [
      { q: "Two companies both have a P/E of 15. Company A's profits are growing 20% a year; Company B's are shrinking. Which is likely the better value?", a: ["Company A: same price per $1 of profit today, but more profit coming", "Same ratio, different futures."],
        d: [["Company B", "Its profits are shrinking."], ["They're equal value: same P/E", "The P/E doesn't show where profits are heading."]] }]),
    tf("3.1-24", 2, [
      ["Ratios built from accounting numbers can be distorted by one-off items.", true, "A one-off gain or loss changes the profit in the ratio."],
      ["Accounting ratios are never affected by one-off items.", false, "One-offs flow into profit and so into ratios."]]),
    mc("3.1-25", 2, [
      { q: "Which pair best shows whether a company's rising EPS reflects real growth?", a: ["EPS growth and net income growth, side by side", "If net income is flat, buybacks did the work."],
        d: [["EPS and the share price", "Price doesn't show where EPS growth came from."], ["EPS and dividends per share", "Dividends don't explain EPS growth."]] }]),
    gen("3.1-26", 2, function (R) {
      var c = R.pick([2, 3, 4, 5, 8, 10]), intr = R.int(2, 30) * 1000, op = intr * c, right = c + "×";
      return { q: "Operating profit is " + m(R, op) + " and interest expense is " + m(R, intr) + ". What's interest coverage (operating profit ÷ interest)?",
        a: [right, m(R, op) + " ÷ " + m(R, intr) + " = " + c + ". The higher it is, the more easily interest is paid."],
        d: R.uniq(right, [[k(1 / c) + "×", "That's upside down."], [(c * 2) + "×", "Check the division."], [m(R, op - intr), "That's profit after interest, not coverage."]]).slice(0, 3) };
    }),
    tf("3.1-27", 2, [
      ["A high dividend can come from a company paying out more than it earns.", true, "That can't last."],
      ["A high dividend always means a healthy company.", false, "It can be paid from shrinking profits or borrowing."]]),
    mc("3.1-28", 2, [
      { q: "A friend picks stocks using only the dividend yield. What's the risk?", a: ["A high yield can hide falling profits, heavy debt or a collapsing price", "One ratio, one question."],
        d: [["None: dividends are guaranteed", "Companies can cut dividends."], ["Dividend yield measures debt", "It's a per-share payout figure."]] }]),
    tf("3.1-29", 2, [
      ["Comparing a bank's ratios with a software company's can mislead.", true, "They're built very differently."],
      ["Ratios compare well across any two industries.", false, "Typical ratios differ a lot between industries."]]),
    mc("3.1-30", 2, [
      { q: "What is \"what's happening to my slice?\" really about?", a: ["How profit and payouts per share change, including when the share count changes", "Dilution or buybacks change each owner's slice."],
        d: [["How big the company's offices are", "That's not a ratio question."], ["How much debt the company owes", "That's the risk question."]] }]),
    gen("3.1-31", 2, function (R) {
      var aRisk = Math.random() < 0.5, ra = R.pick([0.5, 1, 1.5]), rb = R.pick([2, 2.5, 3, 4]);
      if (aRisk) { var t = ra; ra = rb; rb = t; }
      var ea = R.int(5, 50) * 1000, eb = R.int(5, 50) * 1000, right = aRisk ? "Company A" : "Company B";
      return { q: "Company A: debt " + m(R, ea * ra) + ", equity " + m(R, ea) + ". Company B: debt " + m(R, eb * rb) + ", equity " + m(R, eb) + ". Judged by debt-to-equity, which is riskier?",
        a: [right, "Debt-to-equity: A " + k(ra) + ", B " + k(rb) + "."],
        d: [[aRisk ? "Company B" : "Company A", "Debt-to-equity: A " + k(ra) + ", B " + k(rb) + ". The higher ratio is riskier."], ["The one with more debt in dollars", "Compare debt with equity, not dollars alone."], ["You can't tell without their P/Es", "P/E answers a different question."]] };
    }),
    tf("3.1-32", 2, [
      ["Return on equity compares profit with the owners' money in the business.", true, "Net income ÷ equity."],
      ["Return on equity compares profit with the share price.", false, "That's closer to an earnings yield."]]),
    mc("3.1-33", 2, [
      { q: "A company has the best margins in its industry but must repay a loan worth twice its yearly profit next month, and has little cash. Which question matters most right now?", a: ["How risky is it?", "Can it pay the loan?"],
        d: [["How good is the business?", "Its margins are fine; the debt is the danger."], ["How expensive is the stock?", "Price matters less than surviving the repayment."]] }]),
    tf("3.1-34", 2, [
      ["A ratio's trend over several years often tells you more than one year's value.", true, "Trends show direction."],
      ["One year's ratio tells you everything about the trend.", false, "You need several years to see a trend."]]),

    // ---------- Level 3: Desk-level ----------
    sc("3.1-40", 3, [
      { s: "Peer table. Company A: P/E 9, net margin 4%, debt-to-equity 2.5, share count +12% this year. Company B: P/E 18, net margin 11%, debt-to-equity 0.3, share count −2%. Company C: P/E 15, net margin 9%, debt-to-equity 0.8, share count unchanged.",
        p: [{ q: "Which looks cheapest on P/E?", a: ["A, at 9 times earnings", "Lowest P/E."], d: [["B", "B has the highest P/E."], ["C", "C is in the middle."]] },
            { q: "Why might A be cheap for a reason?", a: ["It carries the most debt and keeps issuing shares", "Risk and dilution can justify a low price."], d: [["Its margin is the highest", "Its margin is the lowest."], ["It's buying back shares", "Its share count rose 12%."]] },
            { q: "Which looks highest quality and lowest risk?", a: ["B: best margin, least debt and a shrinking share count", "It's also the most expensive, which may be why."], d: [["A", "A is the most indebted."], ["C", "C is solid, but B leads on each measure."]] }] }]),
    mc("3.1-41", 3, [
      { q: "An analyst's note says only: \"P/E of 8. Buy.\" What's the strongest objection?", a: ["One valuation ratio says nothing about quality, risk or dilution", "Three questions are unanswered."],
        d: [["A P/E of 8 is too high", "8 is low; the problem is that it's alone."], ["Listed companies don't have P/Es", "They do."]] }]),
    tf("3.1-42", 3, [
      ["A company can raise its return on equity just by borrowing to buy back shares.", true, "Less equity makes the same profit a bigger return, with more risk."],
      ["Return on equity can only rise if the business itself improves.", false, "Borrowing and buybacks can lift it too."]]),
    gen("3.1-43", 3, function (R) {
      var p = R.pick([10, 20, 25, 50]), s = R.int(2, 20) * 100000, fall = Math.round((1 - 1 / (1 + p / 100)) * 1000) / 10, right = fall + "%";
      return { q: "Net income stays at " + m(R, R.int(2, 9) * 1000000) + " while the share count rises " + p + "%, from " + R.count(s) + " to " + R.count(Math.round(s * (1 + p / 100))) + ". About how much does EPS fall?",
        a: [right, "EPS falls to 1 ÷ " + (1 + p / 100) + " of what it was: down about " + right + "."],
        d: R.uniq(right, [[p + "%", "Close, but EPS falls by a bit less than the share increase."], ["0%", "The same profit is split over more shares."], [(p * 2) + "%", "Too much: EPS = net income ÷ shares."]]).slice(0, 3) };
    }),
    mc("3.1-44", 3, [
      { q: "Which ratio most directly shows whether a company can keep paying its interest?", a: ["Interest coverage", "Operating profit ÷ interest."],
        d: [["P/E", "That's valuation."], ["Gross margin", "That's profitability before running costs."]] }]),
    tf("3.1-45", 3, [
      ["Ratios are a starting point for questions, not a buy or sell signal on their own.", true, "They tell you where to dig."],
      ["A good-looking ratio is a buy signal by itself.", false, "Each ratio answers only one question."]]),
    mc("3.1-46", 3, [
      { q: "Price-to-book compares the share price with…", a: ["Equity per share on the balance sheet", "Book value = assets − liabilities."],
        d: [["Earnings per share", "That's P/E."], ["Revenue per share", "That's price-to-sales."]] }]),
    gen("3.1-47", 3, function (R) {
      var roe = R.pick([5, 8, 10, 12, 15, 20, 25]), eq = R.int(4, 50) * 10000, ni = eq * roe / 100, right = roe + "%";
      return { q: "Net income is " + m(R, ni) + " and equity is " + m(R, eq) + ". What's return on equity (net income ÷ equity)?",
        a: [right, m(R, ni) + " ÷ " + m(R, eq) + " = " + right + ". A profitability ratio."],
        d: R.uniq(right, [[Math.round(eq / ni * 10) / 10 + "%", "That's upside down."], [(roe * 10) + "%", "Check the division."], [(roe / 10) + "%", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.1-48", 3, [
      ["Two companies with identical ratios can still be very different investments.", true, "Ratios don't show growth prospects, management or competition."],
      ["Identical ratios mean identical investments.", false, "Ratios leave a lot out."]]),
    mc("3.1-49", 3, [
      { q: "A company's net margin jumped from 5% to 15% in one year, but its revenue and costs barely changed. What's the likeliest explanation?", a: ["A one-off gain, such as selling an asset", "Profit jumped without the business changing."],
        d: [["The business became three times better", "Revenue and costs didn't change."], ["It issued more shares", "That changes per-share figures, not margins."]] }]),
    sc("3.1-50", 3, [
      { s: "Two coffee chains. Bean & Co: P/E 30, net margin 15%, no debt. Roast Ltd: P/E 12, net margin 4%, debt four times its equity.",
        p: [{ q: "Which is more expensive per dollar of profit?", a: ["Bean & Co", "30 against 12."], d: [["Roast Ltd", "Its P/E is lower."], ["They cost the same", "Their P/Es differ."]] },
            { q: "Which is riskier?", a: ["Roast Ltd", "Heavy debt."], d: [["Bean & Co", "It has no debt."], ["Neither", "Roast's debt is a clear risk."]] },
            { q: "What would you still need before deciding?", a: ["Each one's growth prospects and how its ratios compare with its own past", "The ratios raise questions; they don't settle them."], d: [["Nothing: the lower P/E wins", "Price is only one question."], ["Only their share prices", "Price is already in the P/E."]] }] }]),
    tf("3.1-51", 3, [
      ["Ratios built on forecasts, like a forward P/E, are only as good as the forecast.", true, "Forecasts can be wrong."],
      ["Forward ratios are as reliable as ratios from reported results.", false, "They depend on forecasts."]])
  ]);
})(window.P0Bank);
