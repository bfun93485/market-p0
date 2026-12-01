/* Question bank, skill 3.2: The P/E ratio (D44, D56). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   P/E = share price ÷ earnings per share (= market cap ÷ net income). Trailing P/E uses the last 12 months' reported
   earnings; forward P/E uses forecast earnings for the next 12 months. Earnings yield = EPS ÷ price (the inverse of P/E).
   PEG = P/E ÷ expected annual EPS growth in percent. Shiller's CAPE divides price by the average of ten years of
   inflation-adjusted earnings. P/E isn't meaningful when earnings are zero or negative. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(x, 2); }
  function k(x) { return String(Math.round(x * 100) / 100); }
  B.add("3.2", [
    // ---------- Level 1: Foundation ----------
    gen("3.2-01", 1, function (R) {
      var pe = R.pick([5, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40]), eps = R.pick([0.5, 1, 1.25, 1.5, 2, 2.5, 3, 4, 5]), price = R.cents(pe * eps), right = String(pe);
      return { q: "A share trades at " + c2(R, price) + " and earnings per share are " + c2(R, eps) + ". What's the P/E?",
        a: [right, c2(R, price) + " ÷ " + c2(R, eps) + " = " + pe + ": investors pay $" + pe + " for each $1 of a year's profit."],
        d: R.uniq(right, [[k(eps / price), "That's upside down: it's price ÷ EPS."], [k(price * eps), "Divide, don't multiply."], [k(price - eps), "Divide, don't subtract."]]).slice(0, 3) };
    }),
    tf("3.2-02", 1, [
      ["P/E is the share price divided by earnings per share.", true, "Price ÷ EPS."],
      ["P/E is earnings per share divided by the share price.", false, "That's the earnings yield, the P/E turned upside down."]]),
    mc("3.2-03", 1, [
      { q: "A P/E of 20 means investors pay…", a: ["$20 for each $1 of a year's profit", "Price ÷ earnings = 20."],
        d: [["20% a year", "P/E isn't a percentage return."], ["$20 a share", "That would be the price, not the ratio."]] },
      { q: "A P/E of 8 means investors pay…", a: ["$8 for each $1 of a year's profit", "Price ÷ earnings = 8."],
        d: [["8% interest", "P/E isn't an interest rate."], ["$8 a share", "That would be the price."]] }]),
    tf("3.2-04", 1, [
      ["Market cap ÷ net income gives the same P/E as share price ÷ EPS.", true, "Both multiply top and bottom by the share count."],
      ["Market cap ÷ net income gives a different answer from price ÷ EPS.", false, "They're the same ratio."]]),
    mc("3.2-05", 1, [
      { q: "What is a trailing P/E based on?", a: ["The last 12 months' reported earnings", "It looks back."],
        d: [["Analysts' forecasts for next year", "That's a forward P/E."], ["Next year's dividends", "P/E uses earnings."]] },
      { q: "What is a forward P/E based on?", a: ["Forecast earnings for the next 12 months", "It looks ahead, so it's only as good as the forecast."],
        d: [["Last year's reported earnings", "That's a trailing P/E."], ["The company's revenue", "P/E uses earnings."]] }]),
    tf("3.2-06", 1, [
      ["A high P/E usually means investors expect profits to grow.", true, "They pay more today for more profit later."],
      ["A high P/E always means a stock is overpriced.", false, "It can be justified by strong growth."]]),
    mc("3.2-07", 1, [
      { q: "What is a \"value trap\"?", a: ["A stock that looks cheap but is cheap for a good reason, such as falling profits", "The low P/E is a warning, not a bargain."],
        d: [["A stock with a very high P/E", "A trap looks cheap, not expensive."], ["A rule that stops investors selling", "It's about cheap-looking stocks."]] }]),
    tf("3.2-08", 1, [
      ["P/E isn't meaningful when a company makes a loss.", true, "Data sites leave it blank or show n/m."],
      ["A company that makes a loss has a P/E of zero.", false, "It isn't zero; it isn't meaningful."]]),
    gen("3.2-09", 1, function (R) {
      var ni = R.pick([10, 20, 25, 40, 50, 80, 100]) * 1e6, pe = R.pick([8, 10, 12, 15, 20, 25]), right = String(pe);
      return { q: "A company's market cap is " + R.big(ni * pe) + " and its net income is " + R.big(ni) + ". What's its P/E?",
        a: [right, R.big(ni * pe) + " ÷ " + R.big(ni) + " = " + pe + ", the same as price ÷ EPS."],
        d: R.uniq(right, [[R.pct(100 / pe) , "That's net income ÷ market cap, the earnings yield."], [String(pe * 2), "Check the division."], [k(pe / 2), "Check the division."]]).slice(0, 3) };
    }),
    mc("3.2-10", 1, [
      { q: "Which P/E describes the most expensive stock, per dollar of profit?", a: ["40", "You pay $40 for each $1 of profit."],
        d: [["8", "That's the cheapest of the three."], ["15", "40 is higher."]] },
      { q: "Which P/E describes the cheapest stock, per dollar of profit?", a: ["7", "You pay $7 for each $1 of profit."],
        d: [["22", "That's more per $1 of profit."], ["35", "That's the most expensive."]] }]),
    tf("3.2-11", 1, [
      ["Two stocks with the same share price can have very different P/Es.", true, "It depends on their earnings per share."],
      ["Stocks with the same share price always have the same P/E.", false, "Their earnings differ."]]),
    mc("3.2-12", 1, [
      { q: "Which is the misconception?", a: ["\"A low P/E means a bargain.\"", "It can mean profits are expected to fall."],
        d: [["\"P/E compares price with profit.\"", "That's true."], ["\"A forward P/E uses forecasts.\"", "That's true."]] }]),
    tf("3.2-13", 1, [
      ["If profit doubles and the share price doesn't change, the P/E halves.", true, "Same price, twice the earnings."],
      ["If profit doubles and the share price doesn't change, the P/E doubles.", false, "Bigger earnings make the P/E smaller."]]),
    mc("3.2-14", 1, [
      { q: "Why does a one-off gain make a P/E look lower?", a: ["It inflates this year's earnings", "Bigger earnings, smaller P/E."],
        d: [["It raises the share price", "The gain is in earnings, not the price."], ["It isn't counted in earnings", "It is counted in net income."]] }]),
    tf("3.2-15", 1, [
      ["Earnings yield is EPS ÷ price: the P/E turned upside down.", true, "A P/E of 20 is an earnings yield of 5%."],
      ["Earnings yield is the same thing as dividend yield.", false, "Dividends are only the part of earnings paid out."]]),
    mc("3.2-16", 1, [
      { q: "Shop A sells for 5 times its yearly profit; Shop B for 20 times. Which is cheaper per dollar of profit today?", a: ["Shop A", "$5 for each $1 of profit, against $20."],
        d: [["Shop B", "It costs $20 for each $1 of profit."], ["They're equal", "Their P/Es differ."]] }]),

    // ---------- Level 2: Applied ----------
    gen("3.2-20", 2, function (R) {
      var en = R.pick([2, 4, 5, 8]), g = R.pick([0.25, 1]), fpe = R.pick([10, 12, 15, 20]), price = fpe * en, e0 = en / (1 + g), right = String(fpe);
      return { q: "A share trades at " + c2(R, price) + ". Last year's EPS was " + c2(R, e0) + "; analysts forecast " + c2(R, en) + " for next year. What's the forward P/E?",
        a: [right, c2(R, price) + " ÷ " + c2(R, en) + " (forecast EPS) = " + fpe + "."],
        d: R.uniq(right, [[k(price / e0), "That's the trailing P/E, on last year's EPS."], [k(en / price), "That's upside down."], [String(fpe + 5), "Recompute: price ÷ forecast EPS."]]).slice(0, 3) };
    }),
    sc("3.2-21", 2, [
      { s: "A carmaker's shares are $36. Last year's EPS was $6, a record. Analysts forecast EPS of $3 next year as demand cools.",
        p: [{ q: "What's its trailing P/E?", a: ["6", "$36 ÷ $6."], d: [["12", "That's on next year's forecast."], ["216", "Divide, don't multiply."]] },
            { q: "What's its forward P/E?", a: ["12", "$36 ÷ $3."], d: [["6", "That's the trailing P/E."], ["3", "That's the forecast EPS."]] },
            { q: "What does that suggest?", a: ["It looks cheap on last year's peak profit, less so on next year's", "A low P/E at a profit peak can be a value trap."], d: [["It's a bargain either way", "On next year's profit it's twice as expensive."], ["Forward P/E doesn't matter", "It shows where profit is heading."]] }] }]),
    tf("3.2-22", 2, [
      ["Cyclical companies, like carmakers, often look cheapest on P/E near the top of their cycle, when profits peak.", true, "Peak profits make the P/E look low just before they fall."],
      ["Cyclical companies look most expensive on P/E when their profits peak.", false, "Peak profits make the P/E look low."]]),
    gen("3.2-23", 2, function (R) {
      var eps = R.pick([0.8, 1.2, 1.5, 2, 2.5, 3.2, 4]), pe = R.pick([10, 12, 15, 18, 20, 25]), price = R.cents(pe * eps), right = c2(R, price);
      return { q: "A company's EPS is " + c2(R, eps) + ". What share price would give it a P/E of " + pe + "?",
        a: [right, "Price = P/E × EPS = " + pe + " × " + c2(R, eps) + " = " + right + "."],
        d: R.uniq(right, [[c2(R, eps / pe), "That's EPS ÷ P/E."], [c2(R, pe + eps), "Multiply, don't add."], [c2(R, price * 2), "Check: price = P/E × EPS."]]).slice(0, 3) };
    }),
    mc("3.2-24", 2, [
      { q: "A loss-making start-up has a market value of $2 billion. What's its P/E?", a: ["Not meaningful: it has no earnings", "P/E needs positive earnings."],
        d: [["Negative, so it's cheap", "A loss doesn't make a stock cheap."], ["Zero", "It isn't zero; it isn't meaningful."]] }]),
    tf("3.2-25", 2, [
      ["Investors sometimes use price-to-sales for companies with no profits yet.", true, "Sales can be positive when earnings aren't."],
      ["Price-to-sales can't be used when a company makes a loss.", false, "Sales can still be positive."]]),
    gen("3.2-26", 2, function (R) {
      var c = R.pick([[20, 25], [30, 50], [40, 100], [20, 100], [30, 25], [40, 25], [24, 50], [36, 50], [30, 100]]), pe = c[0], g = c[1], np = pe / (1 + g / 100), right = k(np);
      return { q: "A stock's P/E is " + pe + ". Over the year its EPS grows " + g + "% and its share price doesn't change. What's the new P/E?",
        a: [right, "Same price, " + (1 + g / 100) + " times the earnings: " + pe + " ÷ " + (1 + g / 100) + " = " + right + "."],
        d: R.uniq(right, [[k(pe * (1 + g / 100)), "P/E falls when earnings rise and the price stays put."], [String(pe), "Earnings changed, so the P/E changed."], [k(pe / 2), "Check: new P/E = old P/E ÷ (1 + growth)."]]).slice(0, 3) };
    }),
    mc("3.2-27", 2, [
      { q: "Why might two companies in the same industry deserve different P/Es?", a: ["They differ in expected growth, risk or the quality of their earnings", "Investors pay more for faster, safer, steadier profit."],
        d: [["They can't: same industry, same P/E", "Peers often trade at different P/Es."], ["Only because their share prices differ", "Price alone doesn't set the P/E; earnings matter too."]] }]),
    tf("3.2-28", 2, [
      ["A P/E that includes a big one-off gain can make a company look cheaper than it is.", true, "The gain inflates earnings."],
      ["One-off gains make a P/E look higher.", false, "Bigger earnings make the P/E smaller."]]),
    mc("3.2-29", 2, [
      { q: "A company's EPS is $2.00, including a one-off gain of $0.50 a share. Its shares are $30. What's the P/E on ongoing earnings?", a: ["20", "$30 ÷ $1.50."],
        d: [["15", "That uses reported EPS, including the one-off gain."], ["60", "Recompute: $30 ÷ $1.50."]] }]),
    gen("3.2-30", 2, function (R) {
      var aWins = Math.random() < 0.5, peW = R.pick([8, 10, 12]), peL = R.pick([15, 18, 20, 25]), eW, eL, n = 0;
      do { eW = R.pick([2, 2.5, 3, 4, 5]); eL = R.pick([1, 1.5, 2]); n++; } while (peW * eW <= peL * eL && n < 200);
      if (peW * eW <= peL * eL) { peW = 12; eW = 5; peL = 15; eL = 1; }
      var A = aWins ? [peW, eW] : [peL, eL], Bs = aWins ? [peL, eL] : [peW, eW], right = aWins ? "Stock A" : "Stock B";
      var why = "P/E: A " + A[0] + ", B " + Bs[0] + ".";
      return { q: "Stock A: price " + c2(R, A[0] * A[1]) + ", EPS " + c2(R, A[1]) + ". Stock B: price " + c2(R, Bs[0] * Bs[1]) + ", EPS " + c2(R, Bs[1]) + ". Which is cheaper per dollar of profit?",
        a: [right, why + " The lower P/E is cheaper per $1 of profit, even with the higher share price."],
        d: [[aWins ? "Stock B" : "Stock A", why + " Compare P/Es, not prices."], ["The one with the lower share price", "Price alone ignores profit; here it points the wrong way."], ["They're the same", "Their P/Es differ."]] };
    }),
    tf("3.2-31", 2, [
      ["The S&P 500's P/E changes over time as prices and profits change.", true, "It rises and falls with both."],
      ["The S&P 500's P/E is fixed by regulators.", false, "It's set by prices and profits."]]),
    mc("3.2-32", 2, [
      { q: "A stock trades at 50 times earnings. What would need to be true for that price to be fair?", a: ["Its profits would need to grow fast for years", "Investors are paying now for profit later."],
        d: [["Nothing: a P/E of 50 is always fair", "It needs strong growth to justify it."], ["Its profits would need to fall", "That would make it even more expensive."]] }]),
    tf("3.2-33", 2, [
      ["From a P/E alone, you can't tell whether a stock is a bargain.", true, "You need growth, risk and the reason for the P/E."],
      ["A P/E alone tells you whether a stock is a bargain.", false, "That's the misconception this lesson fixes."]]),
    sc("3.2-34", 2, [
      { s: "Two pizza shops are each for sale for $300,000. Shop A makes $60,000 a year, and its profit is flat. Shop B makes $15,000, but its profit has grown 50% a year for three years.",
        p: [{ q: "What's Shop A's P/E?", a: ["5", "$300,000 ÷ $60,000."], d: [["20", "That's Shop B."], ["0.2", "That's upside down."]] },
            { q: "What's Shop B's P/E today?", a: ["20", "$300,000 ÷ $15,000."], d: [["5", "That's Shop A."], ["50", "That's its growth rate."]] },
            { q: "Why might a buyer still choose Shop B?", a: ["Its profit is growing fast, so its price may be fair for what's coming", "A high P/E can be justified by growth, if it lasts."], d: [["A higher P/E is always better", "It means paying more per $1 of profit today."], ["Shop B makes more profit today", "It makes less today."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("3.2-40", 3, function (R) {
      var pe = R.pick([10, 12.5, 20, 25, 40, 50]), right = k(100 / pe) + "%";
      return { q: "A stock's P/E is " + pe + ". What's its earnings yield (EPS ÷ price)?",
        a: [right, "Earnings yield = 1 ÷ P/E = 1 ÷ " + pe + " = " + right + "."],
        d: R.uniq(right, [[pe + "%", "That's the P/E with a % sign."], [k(200 / pe) + "%", "Check: 1 ÷ P/E."], [k(pe / 100) + "%", "Check: 1 ÷ P/E."]]).slice(0, 3) };
    }),
    mc("3.2-41", 3, [
      { q: "The PEG ratio is P/E ÷ expected yearly earnings growth (in %). A stock with a P/E of 30 and 15% expected growth has a PEG of…", a: ["2", "30 ÷ 15."],
        d: [["0.5", "That's upside down."], ["450", "Divide, don't multiply."]] }]),
    tf("3.2-42", 3, [
      ["Share buybacks can lower a P/E without the share price changing, by raising EPS.", true, "Fewer shares, more earnings per share."],
      ["Buybacks can't affect a P/E.", false, "They raise EPS, which lowers the P/E at the same price."]]),
    gen("3.2-43", 3, function (R) {
      var c = R.pick([[10, 5], [15, 10], [20, 10], [30, 15], [40, 20], [24, 12], [18, 12], [30, 20], [20, 20], [45, 15]]), pe = c[0], g = c[1], right = k(pe / g);
      return { q: "A stock's P/E is " + pe + " and its earnings are expected to grow " + g + "% a year. What's its PEG ratio (P/E ÷ growth in %)?",
        a: [right, pe + " ÷ " + g + " = " + right + ". Around 1 is often read as growth fairly priced; it rests on the forecast."],
        d: R.uniq(right, [[k(g / pe), "That's upside down: P/E ÷ growth."], [String(pe * g), "Divide, don't multiply."], [k(pe / g + 1), "Check the division."]]).slice(0, 3) };
    }),
    sc("3.2-44", 3, [
      { s: "Ironbark Games' shares are $48. Its reported EPS is $4.00, which includes a one-off $1.00 a share gain from selling a studio. Analysts forecast EPS of $3.20 next year.",
        p: [{ q: "What's the reported (trailing) P/E?", a: ["12", "$48 ÷ $4.00."], d: [["16", "That's on ongoing earnings."], ["15", "That's the forward P/E."]] },
            { q: "What's the P/E on ongoing earnings ($3.00)?", a: ["16", "$48 ÷ $3.00."], d: [["12", "That includes the one-off gain."], ["48", "Divide by EPS."]] },
            { q: "What's the forward P/E?", a: ["15", "$48 ÷ $3.20."], d: [["12", "That's the reported P/E."], ["16", "That's on this year's ongoing earnings."]] }] }]),
    tf("3.2-45", 3, [
      ["Shiller's CAPE ratio divides price by ten years of average, inflation-adjusted earnings, to smooth out booms and busts.", true, "It's used for whole markets more than single stocks."],
      ["The CAPE ratio uses only next year's forecast earnings.", false, "It uses ten years of past earnings."]]),
    mc("3.2-46", 3, [
      { q: "Why compare a stock's P/E with its own 5- or 10-year average?", a: ["To see whether it's cheap or expensive against its own usual level", "Its own history is a natural yardstick."],
        d: [["Because a P/E never changes", "It changes all the time."], ["Because peers don't have P/Es", "They do; both comparisons help."]] }]),
    gen("3.2-47", 3, function (R) {
      var eps = R.pick([1.2, 1.5, 2, 2.4, 3, 3.5]), pe = R.pick([12, 14, 15, 18, 20, 22]), right = c2(R, R.cents(eps * pe));
      return { q: "Similar companies trade at about " + pe + " times earnings. Your company's EPS is " + c2(R, eps) + ". What share price would the peers' P/E imply?",
        a: [right, pe + " × " + c2(R, eps) + " = " + right + ". A starting point, if the company really is similar."],
        d: R.uniq(right, [[c2(R, R.cents(pe / eps)), "That divides the wrong way."], [c2(R, R.cents(eps + pe)), "Multiply EPS by the P/E."], [c2(R, R.cents(eps * pe * 1.5)), "Check: P/E × EPS."]]).slice(0, 3) };
    }),
    tf("3.2-48", 3, [
      ["A company's P/E can rise even as its share price falls, if its earnings fall faster.", true, "The denominator shrank more."],
      ["If the share price falls, the P/E must fall.", false, "Not if earnings fall faster."]]),
    mc("3.2-49", 3, [
      { q: "Which situation most likely explains a P/E of 200?", a: ["Earnings collapsed for a year while the share price held up", "Tiny earnings make a huge P/E."],
        d: [["The company is extremely cheap", "A P/E of 200 is very expensive on this year's profit."], ["The company has no shares", "Then there would be no share price."]] }]),
    mc("3.2-50", 3, [
      { q: "Why might rising interest rates push P/Es down?", a: ["Safer bonds pay more, so investors pay less for each $1 of company profit", "Higher rates make future profits worth less today."],
        d: [["Rates don't affect stock prices", "They often do."], ["Higher rates raise every company's profit", "They usually raise borrowing costs."]] }]),
    tf("3.2-51", 3, [
      ["Analysts' earnings forecasts have often been too optimistic, which can make forward P/Es look lower than they turn out to be.", true, "Check forecasts against the company's record."],
      ["Analysts' forecasts are always accurate, so a forward P/E is exact.", false, "Forecasts are often wrong."]])
  ]);
})(window.P0Bank);
