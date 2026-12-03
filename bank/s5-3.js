/* Question bank, skill 5.3: A stock is worth its future cash (D44, D60). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Gordon growth model (constant growth, r > g): value = next year's dividend ÷ (required return − growth); D1 = D0 × (1 + g).
   Rearranged: expected return ≈ dividend yield + growth. Lesson numbers: $10 ÷ (7% − 2%) = $200; at 8%, $10 ÷ 6% ≈ $167. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(Math.round(x), 0); }
  function c2(R, x) { return R.money(Math.round(x * 100) / 100, 2); }
  function p1(x) { return (Math.round(x * 10) / 10) + "%"; }
  B.add("5.3", [
    // ---------- Level 1: Foundation ----------
    gen("5.3-01", 1, function (R) {
      var d = R.pick([1, 2, 3, 4, 5, 6]), r = R.pick([7, 8, 9, 10]), g = R.pick([2, 3, 4]), v = d / ((r - g) / 100), right = c2(R, v);
      return { q: "Next year's dividend is " + m(R, d) + ", growing " + g + "% a year forever. Investors require " + r + "%. What's the stock worth (dividend ÷ (required return − growth))?",
        a: [right, m(R, d) + " ÷ (" + r + "% − " + g + "%) = " + m(R, d) + " ÷ " + ((r - g) / 100).toFixed(2) + " = " + right + "."],
        d: R.uniq(right, [[c2(R, d / (r / 100)), "Subtract growth from the required return first."], [c2(R, d / ((r + g) / 100)), "Subtract growth; don't add it."], [c2(R, d / (g / 100)), "Divide by (" + r + "% − " + g + "%)."]]).slice(0, 3) };
    }),
    tf("5.3-02", 1, [
      ["A stock is worth the cash it's expected to pay its owners in the future, discounted to today.", true, "Same idea as a bond, but less certain."],
      ["A stock is worth whatever its last trade was, with no link to future cash.", false, "Price can drift from value, but value rests on future cash."]]),
    mc("5.3-03", 1, [
      { q: "In the dividend growth model (value = D ÷ (r − g)), what is g?", a: ["The dividend's expected growth rate, forever", "A long-run rate."],
        d: [["The stock's price change last year", "It's a long-run forecast."], ["The required return", "That's r."]] }]),
    tf("5.3-04", 1, [
      ["In the growth model, a higher required return gives a lower stock value.", true, "Bigger number below the line."],
      ["In the growth model, a higher required return gives a higher stock value.", false, "It gives a lower one."]]),
    tf("5.3-05", 1, [
      ["In the growth model, faster expected growth gives a higher stock value.", true, "Smaller (r − g) below the line."],
      ["Growth doesn't affect the model's value.", false, "It raises it."]]),
    mc("5.3-06", 1, [
      { q: "$10 dividend next year, 7% required return, 2% growth. Value?", a: ["$200", "$10 ÷ 5%."],
        d: [["$143", "That's $10 ÷ 7%: subtract growth."], ["$111", "That's $10 ÷ 9%: subtract, don't add."]] }]),
    gen("5.3-07", 1, function (R) {
      var d0 = R.pick([1, 2, 4, 5, 10]), g = R.pick([2, 3, 4, 5]), d1 = d0 * (1 + g / 100), right = c2(R, d1);
      return { q: "A company just paid a " + c2(R, d0) + " dividend. It grows " + g + "% a year. What's next year's dividend?",
        a: [right, c2(R, d0) + " × " + (1 + g / 100) + " = " + right + "."],
        d: R.uniq(right, [[c2(R, d0), "It grows by " + g + "%."], [c2(R, d0 * g / 100), "That's only the increase."], [c2(R, d0 + g), "Grow by a percentage."]]).slice(0, 3) };
    }),
    mc("5.3-08", 1, [
      { q: "Which is the misconception?", a: ["\"A stock that pays no dividend today is worth nothing.\"", "Value comes from cash it can pay later."],
        d: [["\"Higher required returns lower value.\"", "That's true."], ["\"Faster growth raises value.\"", "That's true."]] }]),
    tf("5.3-09", 1, [
      ["The growth model only works if the required return is higher than the growth rate.", true, "Otherwise the formula breaks."],
      ["The growth model works fine when growth is higher than the required return.", false, "It breaks."]]),
    mc("5.3-10", 1, [
      { q: "Why can't a company grow faster than the whole economy forever?", a: ["It would eventually become bigger than the economy", "So long-run g is modest."],
        d: [["Laws limit company growth", "Not the reason."], ["It can, easily", "Not forever."]] }]),
    tf("5.3-11", 1, [
      ["The growth model's expected return is roughly the dividend yield plus the growth rate.", true, "Rearranged formula."],
      ["The expected return from a stock is just its dividend yield.", false, "Add growth too."]]),
    gen("5.3-12", 1, function (R) {
      var y = R.pick([2, 3, 4, 5]), g = R.pick([3, 4, 5, 6]), right = (y + g) + "%";
      return { q: "A stock's dividend yield is " + y + "% and its dividend is expected to grow " + g + "% a year. What's its expected return, by the growth model?",
        a: [right, y + "% + " + g + "% = " + right + "."],
        d: R.uniq(right, [[y + "%", "Add the growth."], [g + "%", "Add the yield."], [(y * g) + "%", "Add, don't multiply."]]).slice(0, 3) };
    }),
    tf("5.3-13", 1, [
      ["The growth model is a simplification: real companies don't grow at one steady rate forever.", true, "It's a useful lens, not an exact answer."],
      ["The growth model gives the one true value of every stock.", false, "It's a simplification."]]),
    mc("5.3-14", 1, [
      { q: "The required return rises from 7% to 8%, with $10 dividends growing 2%. The value falls from $200 to about…", a: ["$167", "$10 ÷ 6%."],
        d: [["$198", "It falls much more than 1%."], ["$250", "It falls."]] }]),
    tf("5.3-15", 1, [
      ["For a company that pays no dividends, analysts often value the free cash flow it could pay out instead.", true, "Same logic, broader cash measure."],
      ["Non-dividend stocks can't be valued at all.", false, "Use free cash flow."]]),
    mc("5.3-16", 1, [
      { q: "In value = D ÷ (r − g), what does r stand for?", a: ["The return investors require", "Lesson 5.2."],
        d: [["Revenue", "Not revenue."], ["The dividend yield", "That's D ÷ price."]] }]),

    // ---------- Level 2: Applied ----------
    gen("5.3-20", 2, function (R) {
      var d = R.pick([2, 3, 4, 5]), g = R.pick([2, 3]), r1 = R.pick([7, 8]), r2 = r1 + 1, v1 = d / ((r1 - g) / 100), v2 = d / ((r2 - g) / 100), ch = Math.round((v2 / v1 - 1) * 100), right = "About −" + Math.abs(ch) + "%";
      return { q: "Next year's dividend " + m(R, d) + ", growth " + g + "%. The required return rises from " + r1 + "% to " + r2 + "%. By roughly how much does the stock's value change?",
        a: [right, "From " + c2(R, v1) + " to " + c2(R, v2) + "."],
        d: R.uniq(right, [["About −1%", "The gap (r − g) changes by much more than 1%."], ["About +" + Math.abs(ch) + "%", "A higher required return lowers value."], ["No change", "r changed."]]).slice(0, 3) };
    }),
    gen("5.3-21", 2, function (R) {
      var p = R.pick([40, 50, 80, 100]), d = R.pick([1, 2, 3]), g = R.pick([3, 4, 5]), y = d / p * 100, right = p1(y + g);
      return { q: "A stock trades at " + m(R, p) + ". Next year's dividend is " + m(R, d) + ", growing " + g + "% a year. What return does the growth model say buyers should expect?",
        a: [right, "Yield " + m(R, d) + " ÷ " + m(R, p) + " = " + p1(y) + ", plus " + g + "% growth."],
        d: R.uniq(right, [[p1(y), "Add the growth."], [g + "%", "Add the yield."], [p1(y * g), "Add, don't multiply."]]).slice(0, 3) };
    }),
    tf("5.3-22", 2, [
      ["Because r − g is small, small changes in either input can move the model's value a lot.", true, "That's why valuations are sensitive."],
      ["The growth model's value barely reacts to changes in r or g.", false, "It's very sensitive."]]),
    sc("5.3-23", 2, [
      { s: "A pipeline company will pay a $4 dividend next year, growing 3% a year. Investors require 8%.",
        p: [{ q: "Value per share?", a: ["$80", "$4 ÷ 5%."], d: [["About $133", "That divides by growth alone."], ["$50", "That's $4 ÷ 8%."]] },
            { q: "If growth were 4% instead, the value would be…", a: ["$100", "$4 ÷ 4%."], d: [["$80", "Growth changed."], ["$81", "It rises much more."]] },
            { q: "The stock trades at $70. On the original numbers, it looks…", a: ["Cheap versus an $80 value", "Price below value."], d: [["Expensive", "$70 is below $80."], ["Fairly priced", "$70 isn't $80."]] }] }]),
    gen("5.3-24", 2, function (R) {
      var d0 = R.pick([2, 4, 5]), g = R.pick([2, 3, 4]), r = g + R.pick([4, 5, 6]), d1 = d0 * (1 + g / 100), v = d1 / ((r - g) / 100), right = c2(R, v);
      return { q: "A company just paid " + m(R, d0) + " a share. Dividends grow " + g + "% a year; investors require " + r + "%. Value per share? (Grow the dividend one year first.)",
        a: [right, "Next dividend " + c2(R, d1) + " ÷ (" + r + "% − " + g + "%) = " + right + "."],
        d: R.uniq(right, [[c2(R, d0 / ((r - g) / 100)), "Use next year's dividend, " + c2(R, d1) + "."], [c2(R, d1 / (r / 100)), "Subtract growth from the required return."], [c2(R, d1 / ((r + g) / 100)), "Subtract growth; don't add it."]]).slice(0, 3) };
    }),
    mc("5.3-25", 2, [
      { q: "A stock price falls while its dividend forecast is unchanged. Using the growth model, what might the market be signalling?", a: ["A higher required return, such as more risk or higher rates", "Same cash, higher r, lower value."],
        d: [["Faster expected growth", "That would raise value."], ["Nothing: prices never reflect value", "The model links them."]] }]),
    tf("5.3-26", 2, [
      ["A stock's price can be used to back out the growth rate the market is assuming.", true, "Implied growth = required return − yield."],
      ["Prices tell you nothing about the market's growth expectations.", false, "You can back them out."]]),
    gen("5.3-27", 2, function (R) {
      var p = R.pick([50, 80, 100, 120]), d = R.pick([2, 3, 4]), r = R.pick([8, 9, 10]), y = d / p * 100, g = r - y, right = p1(g);
      return { q: "A stock trades at " + m(R, p) + " with a " + m(R, d) + " dividend next year. If investors require " + r + "%, what growth rate is the price assuming?",
        a: [right, r + "% − yield " + p1(y) + " = " + right + "."],
        d: R.uniq(right, [[p1(y), "That's the dividend yield."], [p1(r + y), "Subtract the yield from the required return."], [r + "%", "Subtract the yield."]]).slice(0, 3) };
    }),
    mc("5.3-28", 2, [
      { q: "Why do analysts usually value fast-growing young companies in stages, not with one growth rate?", a: ["Fast growth can't last forever; it slows to a normal rate later", "High growth first, then steady."],
        d: [["Young companies have no cash ever", "They expect cash later."], ["The formula is banned for them", "It just doesn't fit high growth."]] }]),
    tf("5.3-29", 2, [
      ["If a company cuts its dividend growth forecast from 4% to 2% with r at 8%, the model's value falls by about a third.", true, "D ÷ 4% versus D ÷ 6%."],
      ["Cutting growth from 4% to 2% barely changes the value.", false, "It falls by about a third."]]),
    sc("5.3-30", 2, [
      { s: "Two stocks each pay $2 next year. Investors require 9% from both. Stock A grows 2% a year; Stock B grows 5% a year.",
        p: [{ q: "Stock A's value?", a: ["About $28.57", "$2 ÷ 7%."], d: [["$50", "That uses B's growth."], ["$22.22", "That's $2 ÷ 9%."]] },
            { q: "Stock B's value?", a: ["$50", "$2 ÷ 4%."], d: [["$28.57", "That's A."], ["$14.29", "That adds growth."]] }] }]),
    mc("5.3-31", 2, [
      { q: "A stock yields 1% and the market requires 9% from it. What growth is the price implying?", a: ["About 8% a year, forever", "9% − 1%."],
        d: [["About 1%", "That's the yield."], ["About 10%", "Subtract the yield."]] }]),
    tf("5.3-32", 2, [
      ["A high dividend yield alone doesn't make a stock cheap; it may signal low expected growth or high risk.", true, "Yield + growth is the return."],
      ["The stock with the highest dividend yield always has the highest expected return.", false, "Growth matters too."]]),
    gen("5.3-33", 2, function (R) {
      var d = R.pick([2, 3, 4]), r = R.pick([8, 9, 10]), g = r - R.pick([3, 4, 5]), v = d / ((r - g) / 100), p = Math.round(v * R.pick([0.7, 0.8, 1.2, 1.3]));
      var cheap = p < v, right = cheap ? "It looks cheap: value " + c2(R, v) + " is above the price" : "It looks expensive: value " + c2(R, v) + " is below the price";
      return { q: "Next year's dividend " + m(R, d) + ", growth " + g + "%, required return " + r + "%. The stock trades at " + m(R, p) + ". Cheap or expensive by the growth model?",
        a: [right, m(R, d) + " ÷ " + (r - g) + "% = " + c2(R, v) + "."],
        d: [[cheap ? "It looks expensive" : "It looks cheap", "Value is " + c2(R, v) + "."], ["It's exactly fairly priced", "Value is " + c2(R, v) + "."]] };
    }),
    mc("5.3-34", 2, [
      { q: "The model gives a value of $200 and the stock trades at $150. What's the honest conclusion?", a: ["It may be cheap, if the inputs are right; test other assumptions", "Inputs are estimates."],
        d: [["It's guaranteed to rise to $200", "Nothing is guaranteed."], ["The model is wrong", "Maybe; check inputs."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("5.3-40", 3, function (R) {
      var d = R.pick([2, 3, 4, 5]), r = R.pick([8, 9]), g1 = R.pick([2, 3]), g2 = g1 + 1, v1 = d / ((r - g1) / 100), v2 = d / ((r - g2) / 100), ch = Math.round((v2 / v1 - 1) * 100), right = "About +" + ch + "%";
      return { q: "Next year's dividend " + m(R, d) + ", required return " + r + "%. Long-run growth is revised from " + g1 + "% to " + g2 + "%. How much does the model's value change?",
        a: [right, "From " + c2(R, v1) + " to " + c2(R, v2) + ": the gap shrinks from " + (r - g1) + "% to " + (r - g2) + "%."],
        d: R.uniq(right, [["About +1%", "The gap (r − g) shrinks by much more than 1%."], ["About −" + ch + "%", "Higher growth raises value."], ["No change", "g changed."]]).slice(0, 3) };
    }),
    tf("5.3-41", 3, [
      ["In a discounted cash flow model, the value after the forecast years (the terminal value) is often most of the total.", true, "So long-run assumptions dominate."],
      ["Terminal value is usually a tiny part of a DCF value.", false, "It's often the majority."]]),
    sc("5.3-42", 3, [
      { s: "Free cash flow per share next year is $5, growing 3% forever. Required return 9%.",
        p: [{ q: "Value per share?", a: ["About $83", "$5 ÷ 6%."], d: [["About $56", "That's $5 ÷ 9%."], ["About $167", "That's $5 ÷ 3%."]] },
            { q: "A colleague uses 4% growth. Value?", a: ["$100", "$5 ÷ 5%."], d: [["About $83", "Growth changed."], ["About $85", "It rises much more."]] },
            { q: "What does the gap teach?", a: ["Long-run growth assumptions swing the value a lot", "Sensitivity."], d: [["Growth assumptions don't matter", "One point moved value ~20%."], ["One of them made a mistake", "Both are plausible."]] }] }]),
    mc("5.3-43", 3, [
      { q: "An analyst sets long-run growth equal to the required return. What happens?", a: ["The formula breaks: dividing by zero gives an infinite value", "Need r above g."],
        d: [["The value equals the dividend", "It blows up."], ["The value is zero", "It blows up."]] }]),
    tf("5.3-44", 3, [
      ["A sensible long-run growth rate is usually no higher than the economy's long-run nominal growth.", true, "Often a few percent."],
      ["A 15% growth rate forever is a normal terminal assumption.", false, "Far too high for forever."]]),
    gen("5.3-45", 3, function (R) {
      var d = R.pick([2, 3, 4]), r = R.pick([8, 9, 10]), g = r - R.pick([4, 5]), v = d / ((r - g) / 100), up = r + 1, dn = r - 1, vUp = d / ((up - g) / 100), vDn = d / ((dn - g) / 100), right = c2(R, vUp) + " to " + c2(R, vDn);
      return { q: "Dividend " + m(R, d) + " next year, growth " + g + "%. Base case required return " + r + "% gives " + c2(R, v) + ". What's the value range if r could be 1 point higher or lower?",
        a: [right, "At " + up + "%: " + c2(R, vUp) + "; at " + dn + "%: " + c2(R, vDn) + ". Not symmetric: lower rates raise value more."],
        d: R.uniq(right, [[c2(R, v - 1) + " to " + c2(R, v + 1), "A 1-point rate change moves value far more than $1."], [c2(R, v * 0.99) + " to " + c2(R, v * 1.01), "Rates move value much more than 1%."], [c2(R, vUp) + " only", "Show both sides."]]).slice(0, 3) };
    }),
    tf("5.3-46", 3, [
      ["Lowering the required return by 1 point raises the model's value by more than raising it by 1 point lowers it.", true, "Value curves: convexity."],
      ["A 1-point rise and a 1-point fall in r move value by exactly the same amount.", false, "The effect isn't symmetric."]]),
    mc("5.3-47", 3, [
      { q: "A desk note says a stock \"prices in 7% growth forever\". What's the best reading?", a: ["At today's price and required return, the model needs 7% growth to justify it", "Implied growth."],
        d: [["The company promised 7% growth", "It's what the price implies."], ["The stock will rise 7% a year", "Not a forecast of the price."]] }]),
    tf("5.3-48", 3, [
      ["Buybacks are another way to return cash; valuing only dividends can miss value for a company that mostly buys back stock.", true, "Lesson 3.8."],
      ["A company that buys back stock but pays no dividend returns no cash to owners.", false, "Buybacks return cash too."]]),
    mc("5.3-49", 3, [
      { q: "Rates fall and the stock market rallies, with no change in profit forecasts. What does the model say happened?", a: ["Lower required returns raised the value of the same future cash", "Lower r, higher value."],
        d: [["Profits rose", "Forecasts didn't change."], ["Growth forecasts fell", "That would lower value."]] }]),
    tf("5.3-50", 3, [
      ["Price = next dividend ÷ (r − g) can be flipped to: r = dividend yield + g.", true, "Same equation, solved for r."],
      ["There's no link between the value formula and the expected return.", false, "They're one equation."]]),
    mc("5.3-51", 3, [
      { q: "Stock A: 1% yield, 9% expected growth. Stock B: 5% yield, 1% expected growth. Same risk. By the model, which has the higher expected return?", a: ["A: 1% + 9% = 10%, versus B's 6%", "Yield plus growth."],
        d: [["B: it has the higher yield", "Add growth."], ["They're equal", "10% versus 6%."]] }])
  ]);
})(window.P0Bank);
