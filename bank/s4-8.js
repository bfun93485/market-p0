/* Question bank, skill 4.8: When a business creates value (D44, D59). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Value is created when ROIC exceeds the cost of capital (WACC = cost of equity × E/(D+E) + after-tax cost of debt ×
   D/(D+E)); economic profit = (ROIC − cost of capital) × invested capital. Damodaran, January 2026 (U.S.): software ROIC
   29.32% vs WACC 9.34%; auto & truck 2.25% vs 9.38%; utilities 5.99% vs 4.36%. Excess returns fade as rivals catch up
   unless a moat protects them. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function sb(R, x) { return (x < 0 ? "−" : "+") + R.big(Math.abs(x)); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  B.add("4.8", [
    // ---------- Level 1: Foundation ----------
    gen("4.8-01", 1, function (R) {
      var roic = R.pick([4, 6, 8, 12, 15, 20]), w = R.pick([7, 8, 9, 10]), n = 0;
      while (roic === w && n++ < 10) w = R.pick([7, 8, 9, 10]);
      var ic = R.pick([1, 2, 5, 10]) * 1e6, ep = ic * (roic - w) / 100, right = sb(R, ep);
      return { q: "Invested capital is " + R.big(ic) + ", ROIC is " + roic + "% and the cost of capital is " + w + "%. What's the economic profit?",
        a: [right, "(" + roic + "% − " + w + "%) × " + R.big(ic) + " = " + right + (ep < 0 ? ": value destroyed." : ": value created.")],
        d: R.uniq(right, [[sb(R, ic * roic / 100), "That's the after-tax operating profit, before charging for capital."], [sb(R, -ep), "Check the sign: ROIC minus the cost of capital."], [sb(R, ic * w / 100), "That's the charge for capital."]]).slice(0, 3) };
    }),
    tf("4.8-02", 1, [
      ["A business creates value when its return on invested capital is above its cost of capital.", true, "It earns more than its money costs."],
      ["Any business that reports a profit creates value.", false, "Its returns must beat its cost of capital."]]),
    mc("4.8-03", 1, [
      { q: "What is the cost of capital?", a: ["The return lenders and owners require on the money they provide", "What the money costs the business."],
        d: [["The interest on a savings account", "It's the return the company's own funders require."], ["The company's yearly tax bill", "That's tax."]] }]),
    tf("4.8-04", 1, [
      ["A company can report a profit and still destroy value.", true, "If it earns less than its money costs."],
      ["A profitable company can never destroy value.", false, "It can, if its returns are too low."]]),
    gen("4.8-05", 1, function (R) {
      var roic = R.pick([3, 5, 6, 11, 14, 18, 25]), w = R.pick([7, 8, 9, 10]), right = roic > w ? "Creating value" : "Destroying value";
      return { q: "A company's ROIC is " + roic + "% and its cost of capital is " + w + "%. Is it creating or destroying value?",
        a: [right, roic + "% is " + (roic > w ? "above" : "below") + " " + w + "%."],
        d: [[roic > w ? "Destroying value" : "Creating value", "Compare ROIC with the cost of capital."], ["It can't be judged without its share price", "Compare ROIC with the cost of capital."]] };
    }),
    tf("4.8-06", 1, [
      ["Growth adds value only when the new investment earns more than its cost of capital.", true, "Above the line."],
      ["Growth always adds value.", false, "Below the cost of capital, it destroys value."]]),
    mc("4.8-07", 1, [
      { q: "What is economic profit?", a: ["(ROIC − cost of capital) × invested capital", "The value created after paying for the money used."],
        d: [["Revenue minus costs", "That's accounting profit, without the cost of capital."], ["Net income × P/E", "That's a market value."]] }]),
    tf("4.8-08", 1, [
      ["WACC stands for the weighted average cost of capital: a blend of the costs of debt and equity.", true, "Weighted by how much of each the company uses."],
      ["WACC is a company's yearly revenue.", false, "It's its cost of capital."]]),
    mc("4.8-09", 1, [
      { q: "A store made $50,000 of profit on $1 million of its owners' money, which could earn 10% elsewhere at similar risk. A friend says it must be creating value. What's the verdict?", a: ["It's destroying value: a 5% return against a 10% cost of capital", "Profit must beat what the money could earn elsewhere."],
        d: [["It's creating value because it's profitable", "Profit isn't enough."], ["You can't tell without its share price", "Compare its return with its cost of capital."]] }]),
    tf("4.8-10", 1, [
      ["Moats help a company keep its returns above its cost of capital for longer.", true, "They hold rivals off."],
      ["Moats lower a company's returns.", false, "They protect them."]]),
    mc("4.8-11", 1, [
      { q: "A chain earns 6% on new stores; its cost of capital is 10%. It plans to open 50 more. What does that do to value?", a: ["Destroys value: each new store earns less than the money costs", "Growth creates value only when returns beat the cost of capital."],
        d: [["Creates value, because the chain grows", "Growth below the cost of capital destroys value."], ["Nothing, as long as each store makes a profit", "Profit isn't enough; it must beat the 10%."]] }]),
    tf("4.8-12", 1, [
      ["In January 2026 data, U.S. software companies earned returns far above their cost of capital.", true, "About 29% against about 9%."],
      ["In January 2026 data, U.S. software companies earned far below their cost of capital.", false, "About 29% against about 9%."]]),
    mc("4.8-13", 1, [
      { q: "From a value point of view, which company should grow fastest?", a: ["One with ROIC well above its cost of capital", "Each new dollar creates value."],
        d: [["One with ROIC below its cost of capital", "Its growth destroys value."], ["Any company: growth always helps", "Not below the line."]] }]),
    tf("4.8-14", 1, [
      ["If ROIC equals the cost of capital, growth neither creates nor destroys value.", true, "The spread is zero."],
      ["If ROIC equals the cost of capital, growth always creates lots of value.", false, "The spread is zero."]]),
    gen("4.8-15", 1, function (R) {
      var aWins = Math.random() < 0.5, w = R.pick([8, 9, 10]), hi = w + R.pick([5, 8, 12]), lo = w - R.pick([2, 3, 4]);
      var A = aWins ? hi : lo, Bc = aWins ? lo : hi, right = aWins ? "Company A" : "Company B";
      return { q: "Both companies' cost of capital is " + w + "%. Company A's ROIC is " + A + "%; Company B's is " + Bc + "%. Both plan to double their investment. Which creates value by growing?",
        a: [right, "Its ROIC is above " + w + "%."], d: [[aWins ? "Company B" : "Company A", "Its ROIC is below the cost of capital, so growth destroys value."], ["Both", "Only the one above " + w + "%."]] };
    }),
    mc("4.8-16", 1, [
      { q: "In January 2026 data, U.S. carmakers earned an ROIC of about 2% against a cost of capital of about 9%. What does that suggest about the industry as a whole?", a: ["On those numbers, it was destroying value", "Returns well below the cost of capital."],
        d: [["It was creating lots of value", "Its returns were below its cost of capital."], ["Nothing: the cost of capital doesn't matter", "It's the test."]] }]),

    // ---------- Level 2: Applied ----------
    sc("4.8-20", 2, [
      { s: "You invest $100 in a stand that earns $15 a year after tax. Investors could earn 8% elsewhere at similar risk.",
        p: [{ q: "What's the stand's ROIC?", a: ["15%", "$15 ÷ $100."], d: [["8%", "That's the cost of capital."], ["23%", "Don't add them."]] },
            { q: "What's its yearly economic profit?", a: ["$7", "(15% − 8%) × $100."], d: [["$15", "That's before charging for capital."], ["$8", "That's the charge for capital."]] },
            { q: "If it earned $6 a year instead, what would its economic profit be?", a: ["−$2", "(6% − 8%) × $100."], d: [["$6", "Charge for the capital."], ["+$2", "Check the sign."]] }] }]),
    gen("4.8-21", 2, function (R) {
      var ic = R.pick([10, 20, 40, 50]) * 1e6, roic = R.pick([5, 6, 10, 12, 15, 20]), w = R.pick([8, 9]), n = 0;
      while (roic === w && n++ < 10) w = R.pick([8, 9]);
      var nopat = ic * roic / 100, ep = nopat - ic * w / 100, right = sb(R, ep);
      return { q: "After-tax operating profit is " + R.big(nopat) + " on invested capital of " + R.big(ic) + ". The cost of capital is " + w + "%. What's the economic profit?",
        a: [right, "ROIC = " + roic + "%; (" + roic + "% − " + w + "%) × " + R.big(ic) + " = " + right + "."],
        d: R.uniq(right, [[sb(R, nopat), "Take off the charge for capital."], [sb(R, -ep), "Check the sign."], [sb(R, ic * w / 100), "That's the charge for capital alone."]]).slice(0, 3) };
    }),
    tf("4.8-22", 2, [
      ["Riskier businesses have a higher cost of capital, so they must earn more to create value.", true, "Investors demand more for more risk."],
      ["Riskier businesses can create value with lower returns.", false, "They need higher returns."]]),
    gen("4.8-23", 2, function (R) {
      var add = R.pick([50, 100, 200]) * 1e6, roic = R.pick([6, 7, 12, 15, 20]), w = R.pick([9, 10]), v = add * (roic - w) / 100, right = sb(R, v) + " a year";
      return { q: "A company invests another " + R.big(add) + " at an ROIC of " + roic + "%. Its cost of capital is " + w + "%. How much yearly economic profit does the new investment add?",
        a: [right, "(" + roic + "% − " + w + "%) × " + R.big(add) + " = " + sb(R, v) + (v < 0 ? ": the growth destroys value." : ".")],
        d: R.uniq(right, [[sb(R, add * roic / 100) + " a year", "Charge for the capital used."], [sb(R, -v) + " a year", "Check the sign."], [sb(R, 0) + " a year", "The spread isn't zero."]]).slice(0, 3) };
    }),
    mc("4.8-24", 2, [
      { q: "A company's ROIC has fallen below its cost of capital, but it keeps expanding. What should investors worry about?", a: ["Each new expansion destroys more value", "Growth below the line."],
        d: [["Nothing: bigger is always better", "Not below the cost of capital."], ["That it's growing too slowly", "Its growth is the problem."]] }]),
    tf("4.8-25", 2, [
      ["Handing cash back to owners can be better than investing it below the cost of capital.", true, "Owners can earn more elsewhere."],
      ["Investing is always better than returning cash to owners.", false, "Not when returns are below the cost of capital."]]),
    gen("4.8-26", 2, function (R) {
      var roic = R.pick([3, 6, 12, 18, 25, 29]), w = R.pick([6, 7, 8, 9, 10]), s = roic - w, right = (s > 0 ? "+" : s < 0 ? "−" : "") + Math.abs(s) + " percentage points";
      if (s === 0) { roic += 2; s = 2; right = "+2 percentage points"; }
      return { q: "ROIC is " + roic + "% and the cost of capital is " + w + "%. What's the spread (ROIC − cost of capital)?",
        a: [right, roic + "% − " + w + "%."],
        d: R.uniq(right, [[(s > 0 ? "−" : "+") + Math.abs(s) + " percentage points", "Check the sign."], [(roic + w) + " percentage points", "Subtract, don't add."], [k(roic / w) + " percentage points", "Subtract, don't divide."]]).slice(0, 3) };
    }),
    mc("4.8-27", 2, [
      { q: "In January 2026 data, U.S. utilities earned about 6% on capital against a cost of capital of about 4.4%. That's…", a: ["A thin but positive spread: modest value creation", "Low-risk business, low required return."],
        d: [["Value destruction", "6% is above 4.4%."], ["A huge spread", "It's under 2 points."]] }]),
    tf("4.8-28", 2, [
      ["Economic profit can be negative even when net income is positive.", true, "Net income doesn't charge for the owners' money."],
      ["If net income is positive, economic profit must be positive too.", false, "Economic profit charges for all capital."]]),
    mc("4.8-29", 2, [
      { q: "Why might investors pay well above book value for a company with a very high ROIC?", a: ["Each dollar it invests is worth more than a dollar", "It turns capital into more value than it costs."],
        d: [["Book value is always wrong", "It's about returns."], ["High ROIC means no risk", "Risk remains."]] }]),
    gen("4.8-30", 2, function (R) {
      var ic = R.pick([0.5, 1, 2, 5]) * 1e9, roic = R.pick([4, 5, 7, 11, 14]), w = R.pick([8, 9]), ep = ic * (roic - w) / 100, right = ep < 0 ? "Destroying about " + R.big(-ep) + " a year" : "Creating about " + R.big(ep) + " a year";
      return { q: "A company has " + R.big(ic) + " of invested capital, an ROIC of " + roic + "% and a cost of capital of " + w + "%. What's happening to value?",
        a: [right, "(" + roic + "% − " + w + "%) × " + R.big(ic) + "."],
        d: R.uniq(right, [[ep < 0 ? "Creating about " + R.big(-ep) + " a year" : "Destroying about " + R.big(ep) + " a year", "Check the sign."], ["Creating about " + R.big(ic * roic / 100) + " a year", "Charge for the capital used."], ["Nothing: it's breaking even", "The spread isn't zero."]]).slice(0, 3) };
    }),
    tf("4.8-31", 2, [
      ["Overpaying for acquisitions can push a company's ROIC below its cost of capital.", true, "More capital for the same profit."],
      ["Acquisitions can never affect ROIC.", false, "They add capital and profit."]]),
    mc("4.8-32", 2, [
      { q: "Which pair should you compare to judge whether a business creates value?", a: ["Its ROIC and its cost of capital", "Return vs what the money costs."],
        d: [["Its revenue and share price", "Neither is a return."], ["Its net income and dividends", "That's payout, not value creation."]] }]),
    tf("4.8-33", 2, [
      ["Value created depends on the spread, how much capital earns it, and how long the spread lasts.", true, "Size, spread and duration."],
      ["Only the size of the company matters for value creation.", false, "The spread and its duration matter."]]),
    sc("4.8-34", 2, [
      { s: "Company X earns an ROIC of 20% and Company Y 7%. Both have a 9% cost of capital. Each could invest another $100 million at its current ROIC.",
        p: [{ q: "How much yearly economic profit would X's new investment add?", a: ["+$11 million", "(20% − 9%) × $100m."], d: [["+$20 million", "Charge for the capital."], ["+$9 million", "That's the charge for capital."]] },
            { q: "And Y's?", a: ["−$2 million", "(7% − 9%) × $100m."], d: [["+$7 million", "Charge for the capital."], ["+$2 million", "Check the sign."]] },
            { q: "Which should invest more?", a: ["X: its returns beat its cost of capital", "Y would destroy value by growing."], d: [["Y: it needs to catch up", "Growing below the line destroys value."], ["Both equally", "Only X creates value."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("4.8-40", 3, function (R) {
      var e = R.pick([60, 70, 80]), ke = R.pick([9, 10, 11]), kd = R.pick([5, 6]), t = R.pick([20, 25]), d = 100 - e, wacc = e / 100 * ke + d / 100 * kd * (1 - t / 100), right = k(wacc) + "%";
      return { q: "A company is funded " + e + "% by equity costing " + ke + "% and " + d + "% by debt costing " + kd + "% before tax (tax rate " + t + "%). What's its WACC?",
        a: [right, e + "% × " + ke + "% + " + d + "% × " + kd + "% × (1 − " + t + "%) ≈ " + right + "."],
        d: R.uniq(right, [[k(e / 100 * ke + d / 100 * kd) + "%", "Debt's cost is after tax."], [k((ke + kd) / 2) + "%", "Weight by how much of each is used."], [k(ke) + "%", "That's equity alone."]]).slice(0, 3) };
    }),
    mc("4.8-41", 3, [
      { q: "Why does a moat raise a company's value in a discounted cash flow model?", a: ["It lengthens the period of returns above the cost of capital", "Longer excess returns are worth more."],
        d: [["It lowers the tax rate", "It's about returns."], ["It removes all risk", "Moats can erode."]] }]),
    tf("4.8-42", 3, [
      ["Returns above the cost of capital tend to fade as competitors catch up, unless a moat protects them.", true, "Supply and demand at work."],
      ["High returns never fade.", false, "Competition erodes them without a moat."]]),
    gen("4.8-43", 3, function (R) {
      var ic = R.pick([100, 200, 500]) * 1e6, s = R.pick([2, 3, 5, 8]), yrs = R.pick([5, 10, 20]), v = ic * s / 100 * yrs, right = R.big(v);
      return { q: "A company earns a spread of " + s + " percentage points above its cost of capital on " + R.big(ic) + " of capital. Ignoring discounting and growth, how much economic profit does it make over " + yrs + " years if the spread lasts?",
        a: [right, s + "% × " + R.big(ic) + " × " + yrs + " = " + right + ". A wider or longer moat means more."],
        d: R.uniq(right, [[R.big(ic * s / 100), "That's one year."], [R.big(ic * s / 100 * yrs * 2), "Recompute: spread × capital × years."], [R.big(ic * yrs / 100), "Use the " + s + "-point spread."]]).slice(0, 3) };
    }),
    sc("4.8-44", 3, [
      { s: "Two retailers each earn $50 million a year after tax. Retailer A needed $250 million of capital; Retailer B needed $1 billion. Both have a 9% cost of capital.",
        p: [{ q: "What's A's ROIC?", a: ["20%", "$50m ÷ $250m."], d: [["5%", "That's B."], ["9%", "That's the cost of capital."]] },
            { q: "What's B's ROIC?", a: ["5%", "$50m ÷ $1bn."], d: [["20%", "That's A."], ["50%", "Recompute: 50 ÷ 1,000."]] },
            { q: "What does that say about value?", a: ["A creates value; B destroys it, despite the same profit", "Profit in dollars isn't enough."], d: [["Both create equal value: same profit", "The capital needed differs."], ["Both destroy value", "A's 20% beats 9%."]] }] }]),
    tf("4.8-45", 3, [
      ["The cost of equity is usually higher than the after-tax cost of debt.", true, "Owners take more risk and are paid last."],
      ["Equity is usually the cheapest money a company can raise.", false, "Debt is usually cheaper."]]),
    mc("4.8-46", 3, [
      { q: "A CEO is paid a bonus for revenue growth alone. What's the risk for shareholders?", a: ["The CEO may grow by investing below the cost of capital, destroying value", "Growth isn't value."],
        d: [["None: revenue growth always helps", "Not below the line."], ["Revenue growth lowers taxes", "Irrelevant."]] }]),
    gen("4.8-47", 3, function (R) {
      var add = R.pick([20, 50, 100]) * 1e6, nopat = add * R.pick([4, 6, 12, 15]) / 100, w = R.pick([8, 10]), roic = nopat / add * 100, right = roic > w ? "Yes: it earns " + k(roic) + "%, above the " + w + "% cost of capital" : "No: it earns " + k(roic) + "%, below the " + w + "% cost of capital";
      return { q: "A project needs " + R.big(add) + " and is expected to earn " + R.big(nopat) + " a year after tax. The cost of capital is " + w + "%. Does it create value?",
        a: [right, R.big(nopat) + " ÷ " + R.big(add) + " = " + k(roic) + "%."],
        d: [[roic > w ? "No: it earns " + k(roic) + "%, below the " + w + "% cost of capital" : "Yes: it earns " + k(roic) + "%, above the " + w + "% cost of capital", "Compare " + k(roic) + "% with " + w + "%."], ["Yes: any profitable project creates value", "Profit isn't enough."]] };
    }),
    tf("4.8-48", 3, [
      ["A company with ROIC above its cost of capital can create more value by reinvesting more of its profit.", true, "Each reinvested dollar earns the spread."],
      ["Reinvesting profit never creates value.", false, "It does above the cost of capital."]]),
    mc("4.8-49", 3, [
      { q: "Which signals a company may be destroying value even as profits rise?", a: ["Capital invested rising faster than profit, with ROIC falling below the cost of capital", "Bigger, but less valuable per dollar."],
        d: [["Rising profit with stable, high ROIC", "That's healthy growth."], ["Falling share count", "That's about buybacks."]] }]),
    tf("4.8-50", 3, [
      ["Accounting profit doesn't charge for the owners' money, which is why economic profit can be lower.", true, "Equity has a cost too."],
      ["Accounting profit already charges for the owners' money.", false, "Only interest on debt is charged."]]),
    mc("4.8-51", 3, [
      { q: "Over many years, which kind of company tends to create the most value for shareholders?", a: ["One that can reinvest a lot of capital at returns well above its cost of capital", "Spread × capital × time."],
        d: [["The one with the most revenue", "Size isn't value."], ["The one that pays out everything and never invests", "It gives up value-creating reinvestment."]] }])
  ]);
})(window.P0Bank);
