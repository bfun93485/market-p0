/* Question bank, skill 5.8: When a great company is a good stock (D44, D61). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Core idea: a stock is attractive when the business beats its cost of capital for longer, or by more, than its price assumes.
   Standard economic-profit valuation (no growth): value = capital + present value of (return on capital − cost of capital) ×
   capital for each year the advantage lasts. Lesson: $100 capital, 20% vs 10%: $10 a year extra; 10 years ≈ $161, 20 ≈ $185,
   forever $200. Morningstar: wide moat = advantage expected to last 20+ years; narrow = at least 10. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(Math.round(x), 0); }
  function ann(r, n) { return (1 - Math.pow(1 + r, -n)) / r; }
  B.add("5.8", [
    // ---------- Level 1: Foundation ----------
    gen("5.8-01", 1, function (R) {
      var cap = R.pick([100, 200, 500, 1000]), roic = R.pick([12, 15, 18, 20, 25]), r = R.pick([8, 9, 10]), ep = cap * (roic - r) / 100, right = m(R, ep) + " a year";
      return { q: "A business has " + m(R, cap) + " of capital and earns " + roic + "% on it. Investors require " + r + "%. How much extra profit does it make each year, above what investors require?",
        a: [right, "(" + roic + "% − " + r + "%) × " + m(R, cap) + " = " + right + "."],
        d: R.uniq(right, [[m(R, cap * roic / 100) + " a year", "That's all its profit; subtract the " + r + "% investors require."], [m(R, cap * r / 100) + " a year", "That's the required profit."], [m(R, cap * (roic + r) / 100) + " a year", "Subtract the required return; don't add it."]]).slice(0, 3) };
    }),
    tf("5.8-02", 1, [
      ["A great company isn't automatically a great stock, because its price may already reflect how great it is.", true, "Expectations are in the price."],
      ["A great company is always a great stock.", false, "It depends on the price."]]),
    gen("5.8-03", 1, function (R) {
      var cap = R.pick([100, 200, 500]), ep = R.pick([5, 10, 20, 30]), r = R.pick([8, 10]), v = cap + ep / (r / 100), right = m(R, v);
      return { q: "A business has " + m(R, cap) + " of capital and makes " + m(R, ep) + " a year of extra profit above its cost of capital of " + r + "%, forever. What's it worth?",
        a: [right, m(R, cap) + " + " + m(R, ep) + " ÷ " + r + "% = " + right + "."],
        d: R.uniq(right, [[m(R, cap), "Add the value of the extra profit."], [m(R, cap + ep), "The extra profit comes every year, not once."], [m(R, ep / (r / 100)), "Add the capital too."]]).slice(0, 3) };
    }),
    tf("5.8-04", 1, [
      ["A stock is attractive when the business beats its cost of capital for longer, or by more, than its price assumes.", true, "The core idea."],
      ["A stock is attractive whenever the company is profitable.", false, "It must beat what the price assumes."]]),
    mc("5.8-05", 1, [
      { q: "A famous restaurant is packed every night. Why might its stock still be a poor buy?", a: ["The price may already assume decades of packed tables", "Expectations are in the price."],
        d: [["Restaurants can't be listed", "Some are."], ["Packed restaurants lose money", "Not necessarily."]] }]),
    tf("5.8-06", 1, [
      ["An ordinary company can be a good stock if its price assumes too little.", true, "It only has to beat a gloomy price."],
      ["Only excellent companies can be good stocks.", false, "Price matters as much as quality."]]),
    gen("5.8-07", 1, function (R) {
      var n = R.pick([5, 10, 20]), v = 100 + 10 * ann(0.1, n), right = "About " + m(R, v);
      return { q: "$100 of capital earns $10 a year of extra profit above a 10% cost of capital, for " + n + " years, then the edge is gone. What's the business worth?",
        a: [right, "$100 plus today's value of " + n + " years of $10 ≈ " + m(R, v) + "."],
        d: R.uniq(right, [["$200", "That assumes the edge lasts forever."], ["$" + (100 + 10 * n), "Discount each year's $10."], ["$100", "Add the value of the extra profit."]]).slice(0, 3) };
    }),
    mc("5.8-08", 1, [
      { q: "A friend buys shares of the best-run company they know without looking at the price. What's the risk?", a: ["If the price already assumes years of excellence, even a great company can be a poor investment", "A good company is a good stock only at the right price."],
        d: [["None: great companies are always great stocks", "It depends on what the price assumes."], ["Great companies can't fall in price", "They can, when expectations are too high."]] }]),
    tf("5.8-09", 1, [
      ["Moats matter for valuation because they decide how long a company can keep beating its cost of capital.", true, "Lesson 4.5."],
      ["Moats have nothing to do with a stock's value.", false, "They set how long good years last."]]),
    mc("5.8-10", 1, [
      { q: "Morningstar's wide moat means an advantage expected to last…", a: ["20 years or more", "Narrow: at least 10."],
        d: [["At least 1 year", "Much longer."], ["Exactly 5 years", "Much longer."]] }]),
    tf("5.8-11", 1, [
      ["The longer a company keeps beating its cost of capital, the more it's worth.", true, "More years of extra profit."],
      ["How long the advantage lasts doesn't affect value.", false, "It's central."]]),
    gen("5.8-12", 1, function (R) {
      var opts = [[5, 100 + 10 * ann(0.1, 5)], [10, 100 + 10 * ann(0.1, 10)], [20, 100 + 10 * ann(0.1, 20)]], pick = R.pick(opts), p = Math.round(pick[1]), right = "About " + pick[0] + " years";
      return { q: "$100 of capital, $10 a year of extra profit above a 10% cost of capital. It's worth about $138 if the edge lasts 5 years, $161 if 10, $185 if 20 and $200 forever. The stock trades at $" + p + ". How long is the market assuming the edge lasts?",
        a: [right, "$" + p + " matches about " + pick[0] + " years."],
        d: R.uniq(right, [["Forever", "That would be $200."], ["No edge at all", "That would be $100."], ["About " + (pick[0] === 20 ? 5 : 20) + " years", "Match the price to the table."]]).slice(0, 3) };
    }),
    tf("5.8-13", 1, [
      ["If a price already assumes 30 good years and the advantage fades after 15, the stock is likely to disappoint.", true, "Fewer good years than priced in."],
      ["If a company stays profitable, its stock can't disappoint.", false, "It can, against high expectations."]]),
    mc("5.8-14", 1, [
      { q: "Company X is average and priced as if its profits will shrink for good. If it simply stays average, what's likely for its stock?", a: ["It can do well, because it beats the gloomy expectations in its price", "Returns come from beating what the price assumes."],
        d: [["It must do badly, because it's only average", "Average can beat a gloomy price."], ["It can't be judged at all", "Compare its likely results with what the price assumes."]] }]),
    tf("5.8-15", 1, [
      ["Two investors can agree a company is great and still disagree about the stock.", true, "They disagree about what the price assumes."],
      ["If everyone agrees a company is great, everyone must agree its stock is a buy.", false, "Price is the other half."]]),
    mc("5.8-16", 1, [
      { q: "A business earns exactly its 10% cost of capital on $100 of capital, forever. What's it worth?", a: ["$100: it creates no extra value", "Lesson 4.8."],
        d: [["$200", "There's no extra profit to add."], ["$0", "Its capital still earns the required return."]] }]),

    // ---------- Level 2: Applied ----------
    gen("5.8-20", 2, function (R) {
      var cap = R.pick([100, 200]), roic = R.pick([15, 20, 25]), r = 10, ep = cap * (roic - r) / 100, n = R.pick([10, 20]), v = cap + ep * ann(0.1, n), right = m(R, v);
      return { q: "A business has " + m(R, cap) + " of capital earning " + roic + "% against a 10% cost of capital. The edge lasts " + n + " years. What's it worth? (" + n + " years of $1 a year at 10% is worth about $" + (Math.round(ann(0.1, n) * 100) / 100) + " today.)",
        a: [right, "Extra profit " + m(R, ep) + " a year × " + (Math.round(ann(0.1, n) * 100) / 100) + " = " + m(R, ep * ann(0.1, n)) + ", plus " + m(R, cap) + " of capital."],
        d: R.uniq(right, [[m(R, cap + ep / 0.1), "That assumes forever."], [m(R, cap + ep * n), "Discount each year's extra profit."], [m(R, ep * ann(0.1, n)), "Add the capital too."]]).slice(0, 3) };
    }),
    sc("5.8-21", 2, [
      { s: "$100 of capital earns 20% against a 10% cost of capital: $10 a year of extra profit. It's worth about $161 if the edge lasts 10 years, $185 if 20, $200 forever. The stock trades at $185.",
        p: [{ q: "What is the price assuming?", a: ["About 20 good years", "$185 matches 20 years."], d: [["Forever", "That's $200."], ["10 years", "That's $161."]] },
            { q: "You believe the moat lasts about 10 years. Your view of the stock?", a: ["Expensive: worth about $161 to you", "Fewer years than priced."], d: [["Cheap", "You expect fewer good years than the price."], ["Fair", "$161 isn't $185."]] },
            { q: "A colleague thinks the edge is permanent. Their view?", a: ["Some upside: worth $200 to them", "More years than priced."], d: [["Expensive", "They see more years than priced."], ["No view possible", "Compare with $185."]] }] }]),
    tf("5.8-22", 2, [
      ["The stock market's question isn't \"Is this a good company?\" but \"Is it better than the price assumes?\"", true, "Expectations are the bar."],
      ["The stock market only rewards the best companies, whatever their price.", false, "Price sets the bar."]]),
    gen("5.8-23", 2, function (R) {
      var cap = 100, roic = R.pick([4, 6, 8]), r = 10, ep = cap * (roic - r) / 100, v = cap + ep / 0.1, right = m(R, v);
      return { q: "A business has $100 of capital earning only " + roic + "% forever, against a 10% cost of capital. What's it worth?",
        a: [right, "Extra profit is " + m(R, ep) + " a year: $100 + (" + m(R, ep) + " ÷ 10%) = " + right + ". It destroys value."],
        d: R.uniq(right, [["$100", "It earns less than its cost of capital, so it's worth less than its capital."], [m(R, cap - ep / 0.1), "The extra profit is negative: subtract."], [m(R, cap + ep), "The shortfall comes every year, not once."]]).slice(0, 3) };
    }),
    mc("5.8-24", 2, [
      { q: "A company beats its cost of capital by a wide margin, and its stock trades as if the edge will last forever. What's the main risk?", a: ["Competition erodes the edge sooner than the price assumes", "Moats fade."],
        d: [["The company grows too slowly to matter", "The issue is how long the edge lasts."], ["None: a forever edge is guaranteed", "Few edges last forever."]] }]),
    tf("5.8-25", 2, [
      ["Stocks can fall even when the business keeps doing well, if the price had assumed it would do even better.", true, "Expectations matter."],
      ["If the business keeps improving, the stock must rise.", false, "Not if it improves less than expected."]]),
    gen("5.8-26", 2, function (R) {
      var va = R.pick([150, 180, 200]), pa = va + R.pick([20, 30, 40]), vb = R.pick([90, 100, 110]), pb = vb - R.pick([15, 20, 25]);
      var right = "B: it trades below its value; A trades above";
      return { q: "On your assumptions, excellent Company A is worth " + m(R, va) + " and trades at " + m(R, pa) + ". Ordinary Company B is worth " + m(R, vb) + " and trades at " + m(R, pb) + ". Which is the better stock?",
        a: [right, "A is " + Math.round((pa / va - 1) * 100) + "% above your value; B is " + Math.round((1 - pb / vb) * 100) + "% below."],
        d: [["A: it's the better company", "Better company, worse price."], ["They're equally good stocks", "One is above its value, one below."]] };
    }),
    mc("5.8-27", 2, [
      { q: "What does \"priced for perfection\" mean?", a: ["The price assumes everything goes right for years, leaving no room for disappointment", "High expectations."],
        d: [["The stock has a perfect track record", "It's about expectations."], ["The price can't fall", "It can, sharply."]] }]),
    tf("5.8-28", 2, [
      ["Turning a price into \"how many good years it assumes\" helps judge whether a great company is a good stock.", true, "Price as an assumption."],
      ["A share price says nothing about what investors expect.", false, "It implies expectations."]]),
    mc("5.8-29", 2, [
      { q: "Which business can justify a price that assumes 25 years of high returns?", a: ["One with a wide moat, such as strong network effects", "Lesson 4.5."],
        d: [["One with a popular product but no barrier to copying", "Rivals will copy it."], ["One in a commodity industry", "Returns tend to be competed away."]] }]),
    tf("5.8-30", 2, [
      ["A company earning less than its cost of capital is worth less than the capital invested in it.", true, "It destroys value."],
      ["Every company is worth at least the capital invested in it.", false, "Not if it destroys value."]]),
    gen("5.8-31", 2, function (R) {
      var cap = 100, ep = R.pick([5, 10, 15]), r = 10, n = R.pick([10, 20]), vn = cap + ep * ann(0.1, n), vf = cap + ep / 0.1, p = Math.round(vf), right = "Expensive: worth about " + m(R, vn) + " to you";
      return { q: "A business ($100 of capital) makes " + m(R, ep) + " a year above a 10% cost of capital. The stock trades at " + m(R, p) + ", as if the edge lasts forever. You think it lasts " + n + " years. Your view?",
        a: [right, n + " years of " + m(R, ep) + " is worth about " + m(R, ep * ann(0.1, n)) + " today, plus $100."],
        d: [["Cheap: worth more than " + m(R, p), "Fewer years means less value."], ["Exactly fair", "You expect fewer good years than priced."]] };
    }),
    mc("5.8-32", 2, [
      { q: "Why do great companies' stocks sometimes lag dull ones for years?", a: ["Their prices started out assuming more than they then delivered", "Expectations were too high."],
        d: [["Great companies always shrink", "They don't."], ["Dull companies are always better run", "Not the reason."]] }]),
    tf("5.8-33", 2, [
      ["Being right about a company isn't enough; you must be right about it in a way the price doesn't already reflect.", true, "That's the edge investors look for."],
      ["If you're right that a company is good, you'll always profit from its stock.", false, "Others may already know."]]),
    mc("5.8-34", 2, [
      { q: "A business earns 20% on capital when investors require 10%. What decides whether its stock is a good buy?", a: ["How long that edge lasts compared with what the price assumes", "Duration of the edge versus the price."],
        d: [["Only the 20% return", "The price may already reflect it."], ["Only the 10% cost of capital", "Compare the edge with the price."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("5.8-40", 3, function (R) {
      var cap = R.pick([100, 200]), k = R.pick([0, 1, 2]), roic = [15, 20, 30][k], ep = cap * (roic - 10) / 100, vf = cap + ep / 0.1;
      var p = cap * R.pick([[1.2, 1.3, 1.4], [1.5, 1.7, 1.8], [1.8, 2.2, 2.6]][k]), yrs = 1;
      while (cap + ep * ann(0.1, yrs) < p && yrs < 200) yrs++;
      var right = "About " + yrs + " years";
      return { q: "A business has " + m(R, cap) + " of capital earning " + roic + "% against a 10% cost of capital, with no growth. Its stock trades at " + m(R, p) + ". Roughly how many years of that edge is the price assuming?",
        a: [right, "Capital plus " + yrs + " years of " + m(R, ep) + " extra profit, discounted at 10%, ≈ " + m(R, cap + ep * ann(0.1, yrs)) + "."],
        d: R.uniq(right, [["Forever", "Forever is worth " + m(R, vf) + "."], ["About " + Math.round((p - cap) / ep) + " years", "Discount each year's extra profit; undiscounted, you undercount the years."], ["No edge at all", "That would be " + m(R, cap) + "."]]).slice(0, 3) };
    }),
    tf("5.8-41", 3, [
      ["Desks often ask \"what's priced in?\" because returns come from the gap between what happens and what the price assumed.", true, "Expectations are the benchmark."],
      ["Returns depend only on how good the company is, not on what was expected.", false, "Expectations are the benchmark."]]),
    sc("5.8-42", 3, [
      { s: "A pitch: \"XYZ has the best brand in its industry, 30% returns on capital and a wide moat. Buy.\" The stock trades at 45 times earnings; peers with narrow moats trade at 15.",
        p: [{ q: "What's missing from the pitch?", a: ["Whether the price already assumes even more than the moat can deliver", "Quality versus price."], d: [["Nothing: quality settles it", "Price matters."], ["The company's founding date", "Not relevant."]] },
            { q: "What would make the buy case stronger?", a: ["Evidence the edge will last longer or grow more than 45 times earnings implies", "Beat expectations."], d: [["A nicer logo", "Not relevant."], ["Proof the company is profitable", "That's already priced."]] }] }]),
    mc("5.8-43", 3, [
      { q: "Why might a value investor buy a dull company trading below its capital?", a: ["The price assumes it destroys value; if it merely earns its cost of capital, the stock should rise", "Beat low expectations."],
        d: [["Dull companies always grow fastest", "Not the logic."], ["Low prices can't fall further", "They can."]] }]),
    tf("5.8-44", 3, [
      ["The same core idea links moats (4.5), value creation (4.8), fair P/E (5.4) and this lesson: returns above the cost of capital, and how long they last.", true, "One thread through branch 4 and 5."],
      ["Moats, value creation and valuation are unrelated ideas.", false, "They're one thread."]]),
    gen("5.8-45", 3, function (R) {
      var cap = 100, ep1 = R.pick([10, 15]), n1 = R.pick([10, 15]), ep2 = R.pick([5, 8]), v1 = cap + ep1 * ann(0.1, n1), v2 = cap + ep2 / 0.1, a = v1 > v2;
      var right = a ? "A: about " + m(R, v1) + " versus " + m(R, v2) : "B: about " + m(R, v2) + " versus " + m(R, v1);
      return { q: "Both have $100 of capital and a 10% cost of capital. A makes " + m(R, ep1) + " a year of extra profit for " + n1 + " years. B makes " + m(R, ep2) + " a year of extra profit forever. Which is worth more?",
        a: [right, "A: $100 + " + n1 + " years of " + m(R, ep1) + " discounted. B: $100 + " + m(R, ep2) + " ÷ 10%."],
        d: [[a ? "B: forever always wins" : "A: a bigger edge always wins", "Compute both: size and length both matter."], ["They're worth the same", "Compute both."]] };
    }),
    tf("5.8-46", 3, [
      ["A higher-quality company deserves a higher price, but not an unlimited one.", true, "Quality is worth a premium up to a point."],
      ["For the best companies, no price is too high.", false, "Any price can assume too much."]]),
    mc("5.8-47", 3, [
      { q: "A stock trades exactly where it would if its edge lasted 20 years. You also expect 20 years. What return should you expect?", a: ["About the cost of capital: you've paid a fair price", "No surprise, no extra return."],
        d: [["Far above the cost of capital", "Only if it beats expectations."], ["Zero", "A fair price still earns the required return."]] }]),
    tf("5.8-48", 3, [
      ["If you pay a fair price for a great company and it performs exactly as expected, you should earn roughly the cost of capital, not a windfall.", true, "Extra returns need a surprise."],
      ["Buying great companies at fair prices guarantees market-beating returns.", false, "It earns about the required return."]]),
    mc("5.8-49", 3, [
      { q: "Which line belongs in a careful pitch?", a: ["\"The market prices in 10 good years; the moat should last 20+, which is our edge.\"", "Variant view versus the price."],
        d: [["\"It's a great company, so it's a buy.\"", "Ignores the price."], ["\"It's cheap because the share price is low in dollars.\"", "Dollar price means nothing."]] }]),
    tf("5.8-50", 3, [
      ["Since everyone can see a famous company's strengths, beating expectations usually requires a view that differs from the consensus.", true, "Variant view."],
      ["Agreeing with everyone else is the surest way to beat the market.", false, "Consensus is already priced."]]),
    mc("5.8-51", 3, [
      { q: "A wide-moat company's stock fell 20% when it cut its long-term targets, though it stayed very profitable. Best explanation?", a: ["The price had assumed more good years or higher returns than the new targets imply", "Expectations reset."],
        d: [["The market ignores profits", "It reacts to profits versus expectations."], ["Wide-moat companies can't fall", "They can."]] }])
  ]);
})(window.P0Bank);
