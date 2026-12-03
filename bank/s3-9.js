/* Question bank, skill 3.9: Different industries, different yardsticks (D44, D57). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Banks: price-to-book, ROE, net interest margin ((interest income − interest expense) ÷ interest-earning assets), capital
   ratios. REITs: Nareit FFO = net income + real-estate depreciation − gains on property sales (± impairments); P/FFO; AFFO is
   company-defined. Software: EV/sales, ARR, net revenue retention, Rule of 40 (growth % + margin % ≥ 40, a heuristic whose
   margin definition varies). Retail: same-store sales, inventory turnover (cost of sales ÷ average inventory, per the SEC
   beginners' guide), gross margin. Airlines: revenue and cost per available seat mile. P/E = P/B ÷ ROE (algebra). */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(x, 2); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  B.add("3.9", [
    // ---------- Level 1: Foundation ----------
    mc("3.9-01", 1, [
      { q: "Why do analysts usually skip EV/EBITDA when valuing a bank?", a: ["Interest is a bank's core business, so a before-interest measure misses what matters", "Banks are judged on price-to-book, return on equity and net interest margin."],
        d: [["Banks don't report earnings", "They do; the issue is that EBITDA strips out interest."], ["EV/EBITDA is only for retailers", "It's used widely, just not for banks."]] }]),
    tf("3.9-02", 1, [
      ["FFO adds real-estate depreciation back to a REIT's net income.", true, "And takes out gains from selling property."],
      ["FFO subtracts extra depreciation from a REIT's net income.", false, "It adds depreciation back."]]),
    gen("3.9-03", 1, function (R) {
      var ni = R.int(2, 12) * 10, dep = R.int(3, 15) * 10, gain = R.int(0, 4) * 5, ffo = ni + dep - gain, right = R.big(ffo * 1e6);
      return { q: "A REIT reports net income of " + R.big(ni * 1e6) + ", real-estate depreciation of " + R.big(dep * 1e6) + (gain ? " and a " + R.big(gain * 1e6) + " gain from selling a building" : " and no property sales") + ". What's its FFO?",
        a: [right, "Net income + depreciation" + (gain ? " − gain" : "") + " = " + right + "."],
        d: R.uniq(right, [[R.big(ni * 1e6), "That's net income; add back the depreciation."], [R.big((ni + dep + gain) * 1e6), "Take the gain out, don't add it."], [R.big(Math.max(ni - dep, 5) * 1e6), "Add depreciation back, don't subtract it."], [R.big((ni + dep) * 1e6), "Take out the gain from the sale."]]).slice(0, 3) };
    }),
    tf("3.9-04", 1, [
      ["Same-store sales leave out sales from newly opened stores.", true, "So you can see whether existing stores sell more."],
      ["Same-store sales include sales from new stores.", false, "New stores are left out."]]),
    mc("3.9-05", 1, [
      { q: "What is the \"Rule of 40\" for software companies?", a: ["Revenue growth (%) plus profit margin (%) should be at least 40", "A rule of thumb balancing growth and profit."],
        d: [["A P/E under 40", "It's about growth and margin."], ["At least 40 customers", "It's a percentage score."]] }]),
    tf("3.9-06", 1, [
      ["EV/EBITDA isn't a useful measure for most banks.", true, "Interest is their core business."],
      ["EV/EBITDA is the main measure for banks.", false, "Price-to-book and ROE are."]]),
    gen("3.9-07", 1, function (R) {
      var g = R.pick([10, 15, 20, 25, 30, 40, 50]), mg = R.pick([-20, -10, 0, 5, 10, 15, 20, 25]), s = g + mg, right = s + (s >= 40 ? ": passes" : ": falls short");
      return { q: "A software company grows revenue " + g + "% a year with a profit margin of " + mg + "%. What's its Rule of 40 score?",
        a: [right, g + " + (" + mg + ") = " + s + "."],
        d: R.uniq(right, [[(g - mg) + (g - mg >= 40 ? ": passes" : ": falls short"), "Add the margin, don't subtract it."], [s + (s >= 40 ? ": falls short" : ": passes"), "40 or more passes."], [(g * 2) + (g * 2 >= 40 ? ": passes" : ": falls short"), "Add the margin to the growth."]]).slice(0, 3) };
    }),
    tf("3.9-08", 1, [
      ["Net interest margin compares what a bank earns in interest, minus what it pays, with the assets that earn it.", true, "A core bank measure."],
      ["Net interest margin is a retailer's gross margin.", false, "It's a bank measure."]]),
    mc("3.9-09", 1, [
      { q: "Price-to-book compares the share price with…", a: ["Book equity per share", "Assets minus liabilities, per share."],
        d: [["Earnings per share", "That's P/E."], ["Sales per share", "That's price-to-sales."]] }]),
    tf("3.9-10", 1, [
      ["Young software companies are often valued on sales because they have little or no profit yet.", true, "Sales exist before profits."],
      ["Software companies with no profit can be valued on P/E.", false, "P/E needs positive earnings."]]),
    mc("3.9-11", 1, [
      { q: "A friend compares a bank's P/E of 9 with a software company's P/E of 40 and calls the bank a bargain. What's the problem?", a: ["Industries have different typical levels and yardsticks, so compare the bank with other banks", "Cross-industry comparisons mislead."],
        d: [["None: a lower P/E always means cheaper", "Not across industries with different growth and risk."], ["Banks can't have a P/E", "They can; the issue is the comparison."]] }]),
    tf("3.9-12", 1, [
      ["Inventory turnover shows how many times a year a retailer sells through its stock.", true, "Cost of sales ÷ average inventory."],
      ["Inventory turnover measures how many stores a retailer has.", false, "It's about stock, not stores."]]),
    gen("3.9-13", 1, function (R) {
      var t = R.pick([4, 5, 6, 8, 10, 12]), inv = R.int(2, 30) * 1e6, right = t + " times";
      return { q: "A retailer's cost of sales is " + R.big(inv * t) + " and its average inventory is " + R.big(inv) + ". What's its inventory turnover?",
        a: [right, R.big(inv * t) + " ÷ " + R.big(inv) + " = " + t + ": it sells through its stock " + t + " times a year."],
        d: R.uniq(right, [[k(1 / t) + " times", "That's upside down."], [(t * 2) + " times", "Check the division."], [(t + 3) + " times", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.9-14", 1, [
      ["A grocer's thin margins and a software firm's fat ones reflect their business models, not which is better.", true, "Compare each with its own peers."],
      ["A software firm's fatter margins prove it's always the better investment.", false, "Different models, different yardsticks."]]),
    mc("3.9-15", 1, [
      { q: "Which yardsticks suit a retailer best?", a: ["Same-store sales and inventory turnover", "Plus gross margin."],
        d: [["FFO", "That's for REITs."], ["Net interest margin", "That's for banks."]] }]),
    mc("3.9-16", 1, [
      { q: "Which yardstick suits a REIT best?", a: ["Price ÷ FFO per share", "FFO adds back building depreciation."],
        d: [["Same-store sales", "That's for retailers."], ["The Rule of 40", "That's for software."]] }]),

    // ---------- Level 2: Applied ----------
    sc("3.9-20", 2, [
      { s: "A REIT reports net income of $50 million, real-estate depreciation of $80 million and a $10 million gain from selling a building. It has 40 million shares at $45.",
        p: [{ q: "What's its FFO?", a: ["$120 million", "50 + 80 − 10."], d: [["$140 million", "Take out the gain."], ["$50 million", "That's net income."]] },
            { q: "What's FFO per share?", a: ["$3.00", "$120m ÷ 40m."], d: [["$1.25", "That's net income per share."], ["$3.50", "That forgets to take out the gain."]] },
            { q: "What's its price ÷ FFO?", a: ["15", "$45 ÷ $3.00."], d: [["36", "That's its P/E ($45 ÷ $1.25)."], ["0.07", "That's upside down."]] }] }]),
    gen("3.9-21", 2, function (R) {
      var bv = R.pick([10, 20, 25, 40, 50]), pb = R.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), px = R.cents(bv * pb), right = k(pb) + "×";
      return { q: "A bank's book equity per share is " + c2(R, bv) + " and its shares trade at " + c2(R, px) + ". What's its price-to-book?",
        a: [right, c2(R, px) + " ÷ " + c2(R, bv) + " = " + right + "."],
        d: R.uniq(right, [[k(1 / pb) + "×", "That's upside down."], [k(pb * 2) + "×", "Check the division."], [k(pb + 1) + "×", "Check the division."], [k(pb / 2) + "×", "Check the division."], [k(pb + 0.5) + "×", "Check the division."]]).slice(0, 3) };
    }),
    tf("3.9-22", 2, [
      ["A bank trading below book value (price-to-book under 1) may signal doubts about its loans.", true, "Investors may expect losses the books don't yet show."],
      ["A price-to-book under 1 always means a bank is a bargain.", false, "It can mean trouble."]]),
    gen("3.9-23", 2, function (R) {
      var a = R.int(5, 50) * 1e9, nim = R.pick([2, 2.5, 3, 3.5, 4]), ie = a * R.pick([1, 1.5, 2]) / 100, ii = ie + a * nim / 100, right = k(nim) + "%";
      return { q: "A bank earns " + R.big(ii) + " of interest and pays " + R.big(ie) + " of interest, on " + R.big(a) + " of interest-earning assets. What's its net interest margin?",
        a: [right, "(" + R.big(ii) + " − " + R.big(ie) + ") ÷ " + R.big(a) + " = " + right + "."],
        d: R.uniq(right, [[k(ii / a * 100) + "%", "Subtract the interest it pays."], [k(ie / a * 100) + "%", "That's only the interest it pays."], [k(nim * 10) + "%", "Check the division."]]).slice(0, 3) };
    }),
    mc("3.9-24", 2, [
      { q: "Why does EBITDA make little sense for a bank?", a: ["Interest is its core business, so leaving interest out removes most of the picture", "Deposits and loans are its raw material."],
        d: [["Banks have no depreciation", "They do, but that's not the reason."], ["Banks don't pay tax", "They do."]] }]),
    tf("3.9-25", 2, [
      ["The Rule of 40 is a rule of thumb, and companies choose which margin to use.", true, "Check the margin definition."],
      ["The Rule of 40 is a law every software company must meet.", false, "It's a rule of thumb."]]),
    gen("3.9-26", 2, function (R) {
      var g = R.pick([-4, -2, 2, 3, 5, 8]), base = R.int(10, 90) * 1e7, now = base * (1 + g / 100), right = (g > 0 ? "+" : "−") + Math.abs(g) + "%";
      return { q: "Stores open for more than a year sold " + R.big(base) + " last year and " + R.big(now) + " this year. What's same-store sales growth?",
        a: [right, "(" + R.big(now) + " − " + R.big(base) + ") ÷ " + R.big(base) + " = " + right + "."],
        d: R.uniq(right, [[(g > 0 ? "−" : "+") + Math.abs(g) + "%", "Check the direction."], [(g > 0 ? "+" : "−") + Math.abs(g * 10) + "%", "Check the division."], ["0%", "Sales changed."]]).slice(0, 3) };
    }),
    mc("3.9-27", 2, [
      { q: "A retailer's total sales grew 10%, but same-store sales fell 3%. What's happening?", a: ["New stores are driving growth while existing stores sell less", "Growth is bought with openings."],
        d: [["Every store is selling more", "Existing stores sold less."], ["It closed stores", "Total sales grew."]] }]),
    tf("3.9-28", 2, [
      ["Airlines are often compared on revenue and cost per available seat mile.", true, "An industry-specific yardstick."],
      ["Airlines are compared on FFO.", false, "That's for REITs."]]),
    mc("3.9-29", 2, [
      { q: "Why do REITs' P/Es often look very high?", a: ["Depreciation on buildings shrinks net income, though the buildings may not be losing value", "FFO adds it back."],
        d: [["REITs have no shares", "They do."], ["REITs earn no rent", "Rent is their revenue."]] }]),
    gen("3.9-30", 2, function (R) {
      var aWins = Math.random() < 0.5, W = [R.pick([25, 30, 35]), R.pick([15, 20, 25])], L = [R.pick([40, 50, 60]), R.pick([-30, -25, -20])];
      var A = aWins ? W : L, Bc = aWins ? L : W, right = aWins ? "Company A" : "Company B", why = "Rule of 40: A " + (A[0] + A[1]) + ", B " + (Bc[0] + Bc[1]) + ".";
      return { q: "Software company A: growth " + A[0] + "%, margin " + A[1] + "%. Company B: growth " + Bc[0] + "%, margin " + Bc[1] + "%. Which scores better on the Rule of 40?",
        a: [right, why], d: [[aWins ? "Company B" : "Company A", why + " Faster growth bought with big losses scores lower."], ["The faster-growing one", "Growth alone isn't the score."]] };
    }),
    tf("3.9-31", 2, [
      ["Insurers, like banks, are often judged on price-to-book and return on equity.", true, "Financial companies share yardsticks."],
      ["Insurers are judged on same-store sales.", false, "That's for retailers."]]),
    mc("3.9-32", 2, [
      { q: "Which pair is most misleading to compare on P/E without care?", a: ["A bank and a software company", "Very different businesses."],
        d: [["Two regional banks", "Similar businesses."], ["Two grocery chains", "Similar businesses."]] }]),
    tf("3.9-33", 2, [
      ["Bank analysts watch capital ratios, which show how much loss a bank could absorb.", true, "A cushion for bad loans."],
      ["Banks don't need any capital.", false, "Regulators require it."]]),
    sc("3.9-34", 2, [
      { s: "Juniper Software: revenue growth 35%, free-cash-flow margin −10%, EV/sales 8×.",
        p: [{ q: "What's its Rule of 40 score?", a: ["25: it falls short", "35 + (−10)."], d: [["45", "The margin is negative: subtract 10."], ["35", "Add the margin."]] },
            { q: "At the same growth, what margin would reach 40?", a: ["+5%", "35 + 5 = 40."], d: [["−5%", "That scores 30."], ["+40%", "Growth already gives 35."]] },
            { q: "Is P/E useful for it today?", a: ["No: it isn't profitable, so sales-based measures fit better", "P/E needs earnings."], d: [["Yes: P/E works for everyone", "Not with losses."], ["Yes, if you use revenue instead of earnings", "Then it's price-to-sales."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("3.9-40", 3, function (R) {
      var pb = R.pick([1, 1.5, 2]), roe = R.pick([10, 12.5, 15, 20]), pe = pb / (roe / 100), right = k(pe);
      return { q: "A bank trades at " + pb + "× book and earns an ROE of " + roe + "%. What's its P/E (P/E = price-to-book ÷ ROE)?",
        a: [right, pb + " ÷ " + (roe / 100) + " = " + right + "."],
        d: R.uniq(right, [[k(pb * roe / 100), "Divide by the ROE, don't multiply."], [k(roe / pb), "That's upside down."], [k(pe * 2), "Recompute: P/B ÷ ROE."]]).slice(0, 3) };
    }),
    mc("3.9-41", 3, [
      { q: "Why might a bank with a 15% ROE trade at a higher price-to-book than one with 8%?", a: ["It earns more on each dollar of book equity, so investors pay more for that equity", "Higher returns justify a higher multiple of book."],
        d: [["Price-to-book ignores profitability", "Profitability drives it."], ["Higher ROE always means more risk", "Not necessarily."]] }]),
    tf("3.9-42", 3, [
      ["AFFO takes recurring maintenance spending off FFO, but each REIT defines it its own way.", true, "There's no single official AFFO."],
      ["AFFO has one official definition used by every REIT.", false, "It isn't standardized."]]),
    gen("3.9-43", 3, function (R) {
      var b = R.pick([10, 20, 50]), ex = R.pick([1, 2, 3, 4]), con = R.pick([0.5, 1]), ch = R.pick([0.5, 1, 1.5]), nrr = Math.round((b + ex - con - ch) / b * 1000) / 10, right = nrr + "%";
      return { q: "A software company starts the year with $" + b + " million of recurring revenue from its customers. Upgrades add $" + ex + " million, downgrades cost $" + con + " million and cancellations $" + ch + " million. What's its net revenue retention?",
        a: [right, "(" + b + " + " + ex + " − " + con + " − " + ch + ") ÷ " + b + " = " + right + "."],
        d: R.uniq(right, [[Math.round((b - con - ch) / b * 1000) / 10 + "%", "That leaves out the upgrades (that's gross retention)."], [Math.round((b + ex) / b * 1000) / 10 + "%", "Take off downgrades and cancellations."], [Math.round((b + ex + con + ch) / b * 1000) / 10 + "%", "Downgrades and cancellations are subtracted."]]).slice(0, 3) };
    }),
    sc("3.9-44", 3, [
      { s: "A bank has book equity of $10 billion and 500 million shares trading at $30. Its net income is $1.2 billion.",
        p: [{ q: "What's book equity per share?", a: ["$20", "$10bn ÷ 500m."], d: [["$30", "That's the price."], ["$2.40", "That's EPS."]] },
            { q: "What's its price-to-book?", a: ["1.5×", "$30 ÷ $20."], d: [["0.67×", "That's upside down."], ["12.5×", "That's the P/E."]] },
            { q: "What's its ROE?", a: ["12%", "$1.2bn ÷ $10bn."], d: [["8%", "Divide by book equity, not market value ($15bn)."], ["4%", "Recompute: 1.2 ÷ 10."]] }] }]),
    tf("3.9-45", 3, [
      ["Oil and gas producers are often compared on enterprise value per barrel of reserves or production.", true, "An industry-specific yardstick."],
      ["Oil producers are compared on same-store sales.", false, "That's for retailers."]]),
    mc("3.9-46", 3, [
      { q: "A retailer's inventory turnover fell from 8× to 5× while sales were flat. What's the risk?", a: ["Unsold stock is piling up and may need discounting", "Slower turnover with flat sales."],
        d: [["It's selling faster", "Turnover fell."], ["Nothing: turnover doesn't matter", "It's a key retail measure."]] }]),
    gen("3.9-47", 3, function (R) {
      var t = R.pick([4, 5, 8, 10, 12]), right = Math.round(365 / t) + " days";
      return { q: "A retailer's inventory turnover is " + t + " times a year. About how many days does stock sit before it's sold?",
        a: [right, "365 ÷ " + t + " ≈ " + right + "."],
        d: R.uniq(right, [[(t * 30) + " days", "Divide the days in a year by the turnover."], [t + " days", "That's the turnover itself."], [Math.round(365 / t / 2) + " days", "Recompute: 365 ÷ turnover."]]).slice(0, 3) };
    }),
    tf("3.9-48", 3, [
      ["Even with a sector's own yardsticks, you still compare with similar companies.", true, "The yardstick and the peers both matter."],
      ["Once you use a sector's own metric, peers don't matter.", false, "Peers are still the comparison."]]),
    mc("3.9-49", 3, [
      { q: "Which mix-up is most misleading?", a: ["Calling a bank cheap because its EV/EBITDA looks low", "That measure doesn't fit banks."],
        d: [["Comparing two REITs on price ÷ FFO", "That's the right yardstick."], ["Comparing two retailers on same-store sales", "That's the right yardstick."]] }]),
    gen("3.9-50", 3, function (R) {
      var aWins = Math.random() < 0.5, pW = R.pick([10, 12, 14]), pL = R.pick([18, 20, 24]), fA = R.pick([2, 2.5, 3]), fB = R.pick([2, 2.5, 3]);
      var A = aWins ? pW : pL, Bc = aWins ? pL : pW, right = aWins ? "REIT A" : "REIT B", why = "Price ÷ FFO: A " + A + ", B " + Bc + ".";
      return { q: "REIT A trades at " + c2(R, A * fA) + " with FFO of " + c2(R, fA) + " a share. REIT B trades at " + c2(R, Bc * fB) + " with FFO of " + c2(R, fB) + ". Which is cheaper per dollar of FFO?",
        a: [right, why], d: [[aWins ? "REIT B" : "REIT A", why + " Lower is cheaper."], ["The one with the lower share price", "Compare price with FFO, not price alone."]] };
    }),
    tf("3.9-51", 3, [
      ["Two software companies' Rule of 40 scores can't be compared fairly unless they use the same margin definition.", true, "EBITDA margin and free-cash-flow margin differ."],
      ["Rule of 40 scores are always directly comparable.", false, "Margin definitions vary."]])
  ]);
})(window.P0Bank);
