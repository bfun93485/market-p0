/* Question bank, skill 3.7: Dividend yield and payout (D44, D57). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Dividend yield = yearly dividend per share ÷ price; payout ratio = dividends ÷ net income (= DPS ÷ EPS); retention
   ratio = 1 − payout (Damodaran's variable definitions). A very high yield often reflects a price fall ahead of an
   expected cut (the "dividend trap"). U.S. REITs must distribute at least 90% of taxable income. Many companies cut or
   suspended dividends in 2020. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(x, 2); }
  function m(R, x) { return R.money(x, 0); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  B.add("3.7", [
    // ---------- Level 1: Foundation ----------
    gen("3.7-01", 1, function (R) {
      var y = R.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8]), dps = R.pick([0.6, 1, 1.2, 1.5, 2, 3]), price = R.cents(dps / (y / 100)), right = k(y) + "%";
      return { q: "A stock pays " + c2(R, dps) + " a share in dividends each year and trades at " + c2(R, price) + ". What's its dividend yield?",
        a: [right, c2(R, dps) + " ÷ " + c2(R, price) + " = " + right + "."],
        d: R.uniq(right, [[k(price / dps) + "%", "That's upside down."], [k(dps) + "%", "Divide the dividend by the price."], [k(y * 10) + "%", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.7-02", 1, [
      ["Dividend yield = yearly dividend per share ÷ share price.", true, "The cash return from dividends at today's price."],
      ["Dividend yield = share price ÷ yearly dividend.", false, "That's upside down."]]),
    gen("3.7-03", 1, function (R) {
      var p = R.pick([20, 25, 30, 40, 50, 60, 75, 80]), ni = R.int(2, 50) * 1e6, right = p + "%";
      return { q: "Net income is " + R.big(ni) + " and the company pays " + R.big(ni * p / 100) + " in dividends. What's its payout ratio?",
        a: [right, R.big(ni * p / 100) + " ÷ " + R.big(ni) + " = " + right + "."],
        d: R.uniq(right, [[(100 - p) + "%", "That's the share kept (the retention ratio)."], [k(100 / p * 100) + "%", "That's upside down."], [k(p / 10) + "%", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.7-04", 1, [
      ["A payout ratio above 100% means a company is paying out more than it earns.", true, "That can't last unless profits recover."],
      ["A payout ratio above 100% is a sign of a very safe dividend.", false, "It's a warning sign."]]),
    mc("3.7-05", 1, [
      { q: "A stock pays $2 a year. Its price falls from $50 to $25 and the dividend hasn't changed yet. What happens to its yield?", a: ["It rises from 4% to 8%", "$2 ÷ $25."],
        d: [["It falls from 4% to 2%", "A lower price raises the yield."], ["It stays at 4%", "The yield moves with the price."]] }]),
    tf("3.7-06", 1, [
      ["Dividends aren't guaranteed: a company's board can cut or cancel them.", true, "They're decided, not promised."],
      ["Once a company pays a dividend, it must pay it forever.", false, "Boards can cut or stop dividends."]]),
    mc("3.7-07", 1, [
      { q: "What is a dividend trap?", a: ["A stock with a high yield because its price fell, often before a dividend cut", "The yield looks juicy but the dividend is at risk."],
        d: [["A rule that stops dividend payments", "It's not a rule."], ["A stock whose dividend keeps rising", "That's the opposite."]] }]),
    tf("3.7-08", 1, [
      ["The retention ratio is 1 minus the payout ratio.", true, "What isn't paid out is kept."],
      ["The retention ratio equals the payout ratio.", false, "They add up to 100%."]]),
    mc("3.7-09", 1, [
      { q: "If Sunny Cup paid out $30,000 of its $60,000 profit, what would its payout ratio be?", a: ["50%", "$30,000 ÷ $60,000."],
        d: [["200%", "That's upside down."], ["30%", "Divide the dividend by the profit."]] }]),
    tf("3.7-10", 1, [
      ["A very high dividend yield can be a warning sign.", true, "It often means investors expect a cut."],
      ["A high dividend yield is always a sign of a healthy company.", false, "It can come from a collapsing price."]]),
    mc("3.7-11", 1, [
      { q: "A friend buys a stock for its 9% yield, calling it \"safe income.\" The company pays out 140% of its earnings as dividends. What's the risk?", a: ["Paying out more than it earns usually can't last, so the dividend may be cut", "A high yield with a payout ratio over 100% is a warning sign."],
        d: [["None: a high yield means safe income", "High yields often come before cuts."], ["The payout ratio doesn't matter when the yield is high", "The payout ratio shows whether earnings cover the dividend."]] }]),
    tf("3.7-12", 1, [
      ["Many fast-growing companies pay little or no dividend because they reinvest their profits.", true, "Kept profit funds growth."],
      ["Every profitable company must pay a dividend.", false, "Paying one is a choice."]]),
    mc("3.7-13", 1, [
      { q: "Which measure compares the dividend with the price you'd pay today?", a: ["Dividend yield", "Dividend ÷ price."],
        d: [["Payout ratio", "That compares dividends with profit."], ["Earnings per share", "That's profit per share."]] }]),
    gen("3.7-14", 1, function (R) {
      var eps = R.pick([1, 2, 2.5, 4, 5]), p = R.pick([20, 30, 40, 50, 60]), dps = R.cents(eps * p / 100), right = c2(R, dps);
      return { q: "EPS is " + c2(R, eps) + " and the company pays out " + p + "% of its profit. What's the dividend per share?",
        a: [right, c2(R, eps) + " × " + p + "% = " + right + "."],
        d: R.uniq(right, [[c2(R, R.cents(eps * (100 - p) / 100)), "That's the share kept."], [c2(R, R.cents(eps / (p / 100))), "Multiply by the payout, don't divide."], [c2(R, eps), "That's all of EPS."]]).slice(0, 3) };
    }),
    tf("3.7-15", 1, [
      ["Comparing dividends with free cash flow shows whether cash really covers the payout.", true, "Profit isn't cash."],
      ["Free cash flow has nothing to do with dividends.", false, "Dividends are paid in cash."]]),
    mc("3.7-16", 1, [
      { q: "A stock yields 12% while similar companies yield about 3%. What's most likely?", a: ["The market expects its dividend to be cut", "The price has fallen for a reason."],
        d: [["It's a guaranteed bargain", "Dividends aren't guaranteed."], ["It's the fastest-growing", "Fast growers usually yield little."]] }]),

    // ---------- Level 2: Applied ----------
    sc("3.7-20", 2, [
      { s: "A stock pays $2 a share each year. Its price slides from $50 to $20. Months later the dividend is cut to $0.50.",
        p: [{ q: "What was the yield at $50?", a: ["4%", "$2 ÷ $50."], d: [["10%", "That's at $20."], ["25%", "That's upside down."]] },
            { q: "What's the yield after the price falls to $20?", a: ["10%", "$2 ÷ $20."], d: [["4%", "That's at $50."], ["2.5%", "That's after the cut."]] },
            { q: "What's the yield at $20 after the cut?", a: ["2.5%", "$0.50 ÷ $20."], d: [["10%", "That's before the cut."], ["1%", "Recompute: 0.50 ÷ 20."]] }] }]),
    gen("3.7-21", 2, function (R) {
      var dps = R.pick([0.5, 0.8, 1, 1.2, 2]), y = R.pick([2, 2.5, 4, 5]), p = R.pick([40, 50, 80, 125]), price = R.cents(dps / (y / 100)), eps = R.cents(dps / (p / 100));
      var right = k(y) + "% yield, " + p + "% payout";
      return { q: "A stock pays " + c2(R, dps) + " a year, trades at " + c2(R, price) + " and has EPS of " + c2(R, eps) + ". What are its dividend yield and payout ratio?",
        a: [right, "Yield " + c2(R, dps) + " ÷ " + c2(R, price) + "; payout " + c2(R, dps) + " ÷ " + c2(R, eps) + "."],
        d: R.uniq(right, [[p + "% yield, " + k(y) + "% payout", "They're swapped."], [k(y) + "% yield, " + (100 - p > 0 ? 100 - p : k(100 / p * 100)) + "% payout", "Payout = dividend ÷ EPS."], [k(y * 2) + "% yield, " + p + "% payout", "Yield = dividend ÷ price."]]).slice(0, 3) };
    }),
    tf("3.7-22", 2, [
      ["If a company's EPS falls but it keeps its dividend the same, its payout ratio rises.", true, "Same dividend, smaller profit."],
      ["If EPS falls and the dividend stays the same, the payout ratio falls.", false, "It rises."]]),
    gen("3.7-23", 2, function (R) {
      var aSafe = Math.random() < 0.5, pS = R.pick([35, 40, 45, 50]), pR = R.pick([110, 120, 135, 150]);
      var A = aSafe ? [pS, "steady"] : [pR, "falling"], Bc = aSafe ? [pR, "falling"] : [pS, "steady"], right = aSafe ? "Company A" : "Company B";
      var yA = aSafe ? R.pick([2.5, 3]) : R.pick([7, 8, 9]), yB = aSafe ? R.pick([7, 8, 9]) : R.pick([2.5, 3]);
      return { q: "Company A: yield " + yA + "%, payout " + A[0] + "%, profits " + A[1] + ". Company B: yield " + yB + "%, payout " + Bc[0] + "%, profits " + Bc[1] + ". Whose dividend looks safer?",
        a: [right, "Payout well under 100% with steady profits leaves room to keep paying."],
        d: [[aSafe ? "Company B" : "Company A", "A payout over 100% with falling profits is a warning, despite the higher yield."], ["The one with the higher yield", "A high yield can signal an expected cut."]] };
    }),
    mc("3.7-24", 2, [
      { q: "A company borrows money to keep paying its dividend while its profits fall. What does that suggest?", a: ["The dividend may not be sustainable", "It can't borrow to pay forever."],
        d: [["The dividend is safer than ever", "Borrowing to pay is a warning."], ["Nothing", "It's a clear warning sign."]] }]),
    tf("3.7-25", 2, [
      ["Total return counts both dividends and price change.", true, "A big dividend doesn't help if the price collapses."],
      ["A high dividend means a high total return, whatever the price does.", false, "Price falls can outweigh dividends."]]),
    gen("3.7-26", 2, function (R) {
      var dps = R.pick([1, 1.5, 2, 3]), y1 = R.pick([3, 4, 5]), p1 = R.cents(dps / (y1 / 100)), f = R.pick([25, 40, 50, 60]), p2 = R.cents(p1 * (1 - f / 100)), y2 = Math.round(dps / p2 * 1000) / 10, right = y2 + "%";
      return { q: "A stock pays " + c2(R, dps) + " a year. Its price falls " + f + "%, from " + c2(R, p1) + " to " + c2(R, p2) + ", and the dividend hasn't changed. What's its yield now?",
        a: [right, c2(R, dps) + " ÷ " + c2(R, p2) + " = " + right + ". Ask why the price fell."],
        d: R.uniq(right, [[y1 + "%", "That's at the old price."], [Math.round(y1 * (1 - f / 100) * 10) / 10 + "%", "A lower price raises the yield."], [Math.round((y1 + f / 10) * 10) / 10 + "%", "Recompute: dividend ÷ new price."]]).slice(0, 3) };
    }),
    mc("3.7-27", 2, [
      { q: "Why do U.S. REITs often pay high dividends?", a: ["The rules require them to pay out at least 90% of their taxable income", "In return, they mostly avoid company-level tax."],
        d: [["The stock exchange forces them to", "It's a tax rule, not an exchange rule."], ["Their buildings never need maintenance", "They do."]] }]),
    tf("3.7-28", 2, [
      ["A dividend cut often makes the share price fall, at least at first.", true, "Income investors sell."],
      ["Share prices always rise after a dividend cut.", false, "They usually fall at first."]]),
    mc("3.7-29", 2, [
      { q: "A company's dividends equal 140% of its free cash flow. What does that mean?", a: ["Dividends exceed the free cash the business produces", "The gap must come from savings or borrowing."],
        d: [["Dividends are well covered", "They aren't covered."], ["The company is buying back shares", "That's a different payout."]] }]),
    gen("3.7-30", 2, function (R) {
      var cover = R.pick([1.25, 1.5, 2, 2.5, 3, 4]), dps = R.pick([0.4, 0.8, 1, 1.2, 2]), eps = R.cents(dps * cover), right = cover + "×";
      return { q: "EPS is " + c2(R, eps) + " and the dividend is " + c2(R, dps) + " a share. What's the dividend cover (EPS ÷ dividend)?",
        a: [right, c2(R, eps) + " ÷ " + c2(R, dps) + " = " + cover + ". Cover is the payout ratio turned upside down."],
        d: R.uniq(right, [[k(1 / cover * 100) + "%", "That's the payout ratio, not the cover."], [k(cover * 2) + "×", "Check the division."], [k(eps - dps) + "×", "Divide, don't subtract."]]).slice(0, 3) };
    }),
    tf("3.7-31", 2, [
      ["Dividend yield uses the latest dividend, so it can look high just before an expected cut.", true, "The cut hasn't happened yet."],
      ["Dividend yield always uses next year's guaranteed dividend.", false, "Dividends aren't guaranteed."]]),
    mc("3.7-32", 2, [
      { q: "Which dividend looks most sustainable?", a: ["Payout 45%, steady profits, little debt", "Room to spare."],
        d: [["Payout 120%, falling profits", "Paying more than it earns."], ["Payout 95%, rising debt", "Little room and more borrowing."]] }]),
    tf("3.7-33", 2, [
      ["Buybacks are another way to return cash to shareholders, besides dividends.", true, "Lesson 3.8 covers them."],
      ["Dividends are the only way to return cash to shareholders.", false, "Buybacks do it too."]]),
    sc("3.7-34", 2, [
      { s: "Harbor Health pays $3 a share each year. Its EPS fell from $5 to $2.50, and its share price from $60 to $40.",
        p: [{ q: "What was the payout ratio before?", a: ["60%", "$3 ÷ $5."], d: [["120%", "That's now."], ["167%", "That's upside down."]] },
            { q: "What's the payout ratio now?", a: ["120%", "$3 ÷ $2.50."], d: [["60%", "That's before."], ["83%", "That's upside down."]] },
            { q: "What's the yield now?", a: ["7.5%", "$3 ÷ $40."], d: [["5%", "That's at $60."], ["13.3%", "That's upside down, ÷ 100."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("3.7-40", 3, function (R) {
      var dy = R.pick([1, 1.5, 2, 2.5, 3]), by = R.pick([0.5, 1, 1.5, 2, 3]), right = k(dy + by) + "%";
      return { q: "A stock's dividend yield is " + dy + "% and its net buyback yield (buybacks minus new shares issued, ÷ market cap) is " + by + "%. What's its shareholder yield?",
        a: [right, dy + "% + " + by + "% = " + right + ": all the cash returned, as a share of the price."],
        d: R.uniq(right, [[dy + "%", "Add the net buybacks."], [by + "%", "Add the dividends."], [k(dy * by) + "%", "Add, don't multiply."], [k(Math.abs(dy - by)) + "%", "Add, don't subtract."], [k(dy + by + 1) + "%", "Recompute: dividend yield + net buyback yield."]]).slice(0, 3) };
    }),
    mc("3.7-41", 3, [
      { q: "What does a dividend discount model value a share on?", a: ["The dividends it's expected to pay, discounted back to today", "More in branch 5."],
        d: [["Its book value", "That's price-to-book."], ["Its revenue", "That's a sales multiple."]] }]),
    tf("3.7-42", 3, [
      ["A company paying out all its profit as dividends can't grow much from reinvestment.", true, "Nothing is kept to reinvest."],
      ["Paying out all profit has no effect on growth from reinvestment.", false, "Retention funds that growth."]]),
    gen("3.7-43", 3, function (R) {
      var p = R.pick([30, 40, 50, 60, 70]), roe = R.pick([10, 12, 15, 20]), g = (100 - p) * roe / 100, right = k(g) + "%";
      return { q: "A company pays out " + p + "% of its profit and earns an ROE of " + roe + "%. Roughly how fast can its earnings grow from what it keeps?",
        a: [right, "(1 − " + p + "%) × " + roe + "% = " + right + "."],
        d: R.uniq(right, [[k(p * roe / 100) + "%", "Use the share kept, not paid out."], [roe + "%", "Only the kept profit is reinvested."], [k(g * 2) + "%", "Recompute: retention × ROE."], [k(g / 2) + "%", "Recompute: retention × ROE."], [k(g + 5) + "%", "Recompute: retention × ROE."]]).slice(0, 3) };
    }),
    sc("3.7-44", 3, [
      { s: "A utility pays a dividend of $2.40 a share. Its share price is $48, its EPS $3.00 and its free cash flow $1.80 a share.",
        p: [{ q: "What's its dividend yield?", a: ["5%", "$2.40 ÷ $48."], d: [["6.25%", "That's EPS ÷ price."], ["20%", "That's upside down."]] },
            { q: "What's its payout ratio on earnings?", a: ["80%", "$2.40 ÷ $3.00."], d: [["125%", "That's upside down."], ["133%", "That's on free cash flow."]] },
            { q: "What does the free cash flow show?", a: ["The dividend is about 133% of free cash flow: cash doesn't cover it", "$2.40 ÷ $1.80."], d: [["The dividend is fully covered", "Free cash flow is less than the dividend."], ["Nothing: only earnings matter", "Dividends are paid in cash."]] }] }]),
    tf("3.7-45", 3, [
      ["In 2020, many companies cut or suspended their dividends as profits fell.", true, "Dividends aren't promised."],
      ["No major company cut its dividend in 2020.", false, "Many did."]]),
    mc("3.7-46", 3, [
      { q: "Why do investors often compare a REIT's dividend yield with the 10-year Treasury yield?", a: ["Both are income: when Treasury yields rise, REIT yields often need to rise too, which pushes REIT prices down", "Income investors compare the two."],
        d: [["They're always equal", "They differ."], ["Treasuries pay no interest", "They do."]] }]),
    gen("3.7-47", 3, function (R) {
      var reg = R.pick([1, 1.5, 2, 2.4]), sp = R.pick([1, 2, 3, 5]), y = R.pick([2, 2.5, 3, 4]), price = R.cents(reg / (y / 100)), right = k(y) + "%";
      return { q: "A company pays a regular dividend of " + c2(R, reg) + " a year, and this year also paid a one-off special dividend of " + c2(R, sp) + ". The price is " + c2(R, price) + ". What's its ongoing dividend yield?",
        a: [right, "Regular dividend only: " + c2(R, reg) + " ÷ " + c2(R, price) + " = " + right + "."],
        d: R.uniq(right, [[k((reg + sp) / price * 100) + "%", "That includes the one-off special."], [k(sp / price * 100) + "%", "That's the special alone."], [k(y * 2) + "%", "Recompute: regular dividend ÷ price."], [k(y / 2) + "%", "Recompute: regular dividend ÷ price."], [k(y + 1) + "%", "Recompute: regular dividend ÷ price."]]).slice(0, 3) };
    }),
    tf("3.7-48", 3, [
      ["Buybacks can let dividends per share rise while the total paid in dividends stays flat.", true, "Fewer shares share the same total."],
      ["Buybacks can't affect dividends per share.", false, "Fewer shares means more per share."]]),
    mc("3.7-49", 3, [
      { q: "A stock yields 9% while similar companies yield 3%. Its payout is 60% and its profits are steady. What should you check next?", a: ["Why the price is so low: debt, a coming risk, or a shrinking industry", "The yield is high because the price is low."],
        d: [["Nothing: it's safe", "A 9% yield needs an explanation."], ["Its ticker symbol", "That tells you nothing."]] }]),
    gen("3.7-50", 3, function (R) {
      var dps = R.pick([1, 2]), g = R.pick([5, 10]), n = R.pick([2, 3, 5]), v = R.cents(dps * Math.pow(1 + g / 100, n)), right = c2(R, v);
      return { q: "A dividend of " + c2(R, dps) + " a share grows " + g + "% a year. About what will it be after " + n + " years?",
        a: [right, c2(R, dps) + " × " + (1 + g / 100) + "^" + n + " ≈ " + right + "."],
        d: R.uniq(right, [[c2(R, R.cents(dps * (1 + g * n / 100))), "Growth compounds, so it's a little more than that."], [c2(R, R.cents(dps * (1 + g / 100))), "That's after one year."], [c2(R, R.cents(dps + g / 100)), "Recompute: grow by " + g + "% each year."], [c2(R, R.cents(dps * Math.pow(1 + g / 100, n + 1))), "That's one year too many."], [c2(R, R.cents(dps * Math.pow(1 + g / 100, n + 2))), "That's two years too many."]]).slice(0, 3) };
    }),
    tf("3.7-51", 3, [
      ["For many U.S. investors, dividends are taxed when paid, while buybacks let them choose when to sell and pay tax.", true, "One reason some companies favour buybacks."],
      ["Dividends are never taxed for investors.", false, "They usually are."]])
  ]);
})(window.P0Bank);
