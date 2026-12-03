/* Question bank, skill 5.4: When growth deserves a higher price (D44, D60). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sustainable growth ≈ share of profit reinvested × ROE. Justified (forward) P/E = payout share ÷ (r − g) = (1 − g ÷ ROE) ÷ (r − g).
   Lesson numbers, r 9%, g 4%: ROE 15% → P/E ≈ 14.7; ROE 9% (= r) → 11.1 (same as no growth, 1 ÷ 9%); ROE 8% → 10.
   Growth adds value only when ROE beats the required return (lesson 4.8's ROIC vs cost of capital, seen by shareholders). */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function p1(x) { return (Math.round(x * 10) / 10) + "%"; }
  function pe(x) { return String(Math.round(x * 10) / 10); }
  B.add("5.4", [
    // ---------- Level 1: Foundation ----------
    gen("5.4-01", 1, function (R) {
      var b = R.pick([20, 25, 40, 50, 60, 75]), roe = R.pick([8, 10, 12, 15, 20]), g = b * roe / 100, right = p1(g);
      return { q: "A company reinvests " + b + "% of its profit and earns a " + roe + "% return on equity. Roughly how fast can it grow?",
        a: [right, b / 100 + " × " + roe + "% = " + right + "."],
        d: R.uniq(right, [[roe + "%", "Only the reinvested share grows the business."], [p1((100 - b) * roe / 100), "Use the reinvested share, not the paid-out share."], [p1(b + roe), "Multiply, don't add."]]).slice(0, 3) };
    }),
    tf("5.4-02", 1, [
      ["A company grows its profit mainly by reinvesting some of its profit at a good return.", true, "Growth ≈ reinvested share × ROE."],
      ["A company can grow forever without reinvesting anything.", false, "Growth needs reinvestment."]]),
    mc("5.4-03", 1, [
      { q: "When does growth add value for shareholders?", a: ["When the company earns more on reinvested money than investors require", "ROE above the required return."],
        d: [["Always: growth is always good", "Not when ROE is below the required return."], ["Never: only dividends matter", "Good growth adds value."]] }]),
    tf("5.4-04", 1, [
      ["Growth that earns less than investors require destroys value, even though profits grow.", true, "Shareholders would rather have the cash."],
      ["Any growth in profit adds value for shareholders.", false, "Not if it earns below the required return."]]),
    mc("5.4-05", 1, [
      { q: "A company earns exactly the required return on everything it reinvests. What does growth do to its value?", a: ["Nothing: it neither adds nor destroys value", "ROE = r."],
        d: [["Adds a lot", "Only above the required return."], ["Destroys it", "Only below."]] }]),
    gen("5.4-06", 1, function (R) {
      var r = R.pick([8, 9, 10]), roe = R.pick([5, 6, 7, 11, 12, 15, 20, 25]), right = roe > r ? "It adds value" : "It destroys value";
      return { q: "Investors require " + r + "%. A company earns " + roe + "% on the profit it reinvests. Does growing add or destroy value?",
        a: [right, roe + "% " + (roe > r ? "beats" : "is below") + " the " + r + "% investors require."],
        d: [[roe > r ? "It destroys value" : "It adds value", "Compare ROE with the required return."], ["It makes no difference", "Only when ROE equals the required return."]] };
    }),
    tf("5.4-07", 1, [
      ["A high-ROE company can justify a higher P/E than a low-ROE company growing at the same rate.", true, "It needs less reinvestment, so it can pay out more."],
      ["Two companies growing at the same rate always deserve the same P/E.", false, "ROE and risk matter too."]]),
    mc("5.4-08", 1, [
      { q: "Which is the misconception?", a: ["\"Faster growth always deserves a higher P/E.\"", "Only growth above the required return does."],
        d: [["\"Growth needs reinvestment.\"", "That's true."], ["\"ROE above the required return adds value.\"", "That's true."]] }]),
    tf("5.4-09", 1, [
      ["The share of profit a company keeps and reinvests is called the retention (or plowback) ratio.", true, "The rest is the payout."],
      ["The retention ratio is the share of profit paid as dividends.", false, "That's the payout ratio."]]),
    gen("5.4-10", 1, function (R) {
      var pay = R.pick([20, 30, 40, 60, 75]), right = (100 - pay) + "%";
      return { q: "A company pays out " + pay + "% of its profit as dividends. What share does it reinvest?",
        a: [right, "100% − " + pay + "% = " + right + "."],
        d: R.uniq(right, [[pay + "%", "That's the payout."], ["100%", "Some is paid out."], ["0%", "It reinvests the rest."]]).slice(0, 3) };
    }),
    tf("5.4-11", 1, [
      ["A higher P/E is justified by faster growth only if that growth earns above the required return.", true, "Quality of growth matters."],
      ["The fastest-growing companies always deserve the highest P/E.", false, "Not if the growth earns too little."]]),
    mc("5.4-12", 1, [
      { q: "Required return 9%, growth 4%. Which company deserves the highest P/E?", a: ["The one earning 15% ROE", "About 14.7×."],
        d: [["The one earning 9% ROE", "About 11.1×: growth adds nothing."], ["The one earning 8% ROE", "About 10×: growth destroys value."]] }]),
    tf("5.4-13", 1, [
      ["A company with ROE below its required return would be worth more if it paid out its profit instead of reinvesting it.", true, "Its reinvestment earns too little."],
      ["A low-ROE company should always reinvest more.", false, "That destroys value."]]),
    mc("5.4-14", 1, [
      { q: "Growth ≈ reinvested share × ROE. A company reinvests 50% at an 8% ROE. Growth?", a: ["About 4%", "0.5 × 8%."],
        d: [["About 8%", "Only half is reinvested."], ["About 58%", "Multiply, don't add."]] }]),
    tf("5.4-15", 1, [
      ["This lesson is lesson 4.8 seen by shareholders: ROE versus the required return mirrors ROIC versus the cost of capital.", true, "Same idea."],
      ["Lesson 4.8 and this lesson have nothing in common.", false, "They're the same idea."]]),
    mc("5.4-16", 1, [
      { q: "A company keeps all its profit but earns only 4% on it, when investors require 9%. What would investors likely prefer?", a: ["That it paid more cash out", "They can earn 9% elsewhere."],
        d: [["That it reinvested even more", "Each dollar reinvested earns too little."], ["Nothing: they don't care", "They do."]] }]),

    // ---------- Level 2: Applied ----------
    gen("5.4-20", 2, function (R) {
      var r = R.pick([8, 9, 10]), g = R.pick([3, 4, 5]), roe = R.pick([10, 12, 15, 20]), pay = 1 - g / roe, v = pay / ((r - g) / 100), right = pe(v);
      return { q: "Fair P/E = (1 − growth ÷ ROE) ÷ (required return − growth). Required return " + r + "%, growth " + g + "%, ROE " + roe + "%. What P/E is justified?",
        a: [right, "(1 − " + g + "/" + roe + ") ÷ " + (r - g) + "% = " + Math.round(pay * 100) + "% ÷ " + (r - g) + "% ≈ " + right + "."],
        d: R.uniq(right, [[pe(1 / ((r - g) / 100)), "That forgets to keep back profit for reinvestment."], [pe(100 / r), "That's the no-growth P/E (1 ÷ r)."], [pe(pay / (r / 100)), "Subtract growth from the required return."]]).slice(0, 3) };
    }),
    gen("5.4-21", 2, function (R) {
      var g = R.pick([3, 4, 5, 6]), roe = R.pick([10, 12, 15, 20, 24, 30]), b = g / roe * 100, right = p1(b);
      return { q: "A company wants to grow " + g + "% a year and earns " + roe + "% ROE. What share of profit must it reinvest?",
        a: [right, g + "% ÷ " + roe + "% = " + right + "."],
        d: R.uniq(right, [[p1(100 - b), "That's the share it can pay out."], [p1(g * roe / 100), "Divide growth by ROE."], [roe + "%", "Divide growth by ROE."]]).slice(0, 3) };
    }),
    tf("5.4-22", 2, [
      ["The higher a company's ROE, the less it must reinvest for a given growth rate, so the more it can pay out.", true, "Reinvest g ÷ ROE."],
      ["A higher ROE means a company must reinvest more to grow.", false, "It needs to reinvest less."]]),
    sc("5.4-23", 2, [
      { s: "Required return 9%, every company grows 4% a year. Company A earns 15% ROE; B earns 9%; C earns 8%.",
        p: [{ q: "Company A's fair P/E?", a: ["About 14.7", "(1 − 4/15) ÷ 5%."], d: [["20", "That ignores reinvestment."], ["About 11.1", "That's B."]] },
            { q: "Company B's fair P/E?", a: ["About 11.1", "(1 − 4/9) ÷ 5% = 1 ÷ 9%."], d: [["About 14.7", "That's A."], ["10", "That's C."]] },
            { q: "Why is C's P/E (10) lower than B's, even though both grow 4%?", a: ["C's reinvestment earns less than investors require, so growth destroys value", "8% ROE below 9%."], d: [["C grows more slowly", "Both grow 4%."], ["C pays more dividends", "It pays out less."]] }] }]),
    mc("5.4-24", 2, [
      { q: "With ROE equal to the required return, the fair P/E comes out as…", a: ["1 ÷ the required return, the same as with no growth", "Growth adds nothing."],
        d: [["Infinite", "Only if growth equals the required return."], ["Zero", "It's 1 ÷ r."]] }]),
    gen("5.4-25", 2, function (R) {
      var r = R.pick([8, 10]), g = R.pick([3, 4]), roeHi = R.pick([16, 20, 25]), roeLo = R.pick([5, 6]);
      var hi = (1 - g / roeHi) / ((r - g) / 100), lo = (1 - g / roeLo) / ((r - g) / 100), right = pe(hi) + " versus " + pe(lo);
      return { q: "Required return " + r + "%, growth " + g + "% for both. Company X earns " + roeHi + "% ROE; Company Y earns " + roeLo + "%. Fair P/Es, X versus Y?",
        a: [right, "Y must reinvest " + Math.round(g / roeLo * 100) + "% of profit for its growth; X only " + Math.round(g / roeHi * 100) + "%."],
        d: R.uniq(right, [[pe(lo) + " versus " + pe(hi), "Higher ROE, higher P/E."], [pe(100 / r) + " for both", "Same growth, different ROE."], [pe(100 / (r - g)) + " for both", "Keep back the reinvestment."]]).slice(0, 3) };
    }),
    tf("5.4-26", 2, [
      ["Investors sometimes overpay for growth by ignoring how much reinvestment it takes.", true, "Growth isn't free."],
      ["Growth never costs a company anything.", false, "It takes reinvested profit."]]),
    mc("5.4-27", 2, [
      { q: "A company announces a plan to double its growth rate by reinvesting all its profit at a 6% ROE. Investors require 9%. What should happen to its fair value?", a: ["It should fall: the new growth earns below the required return", "Value-destroying growth."],
        d: [["It should rise: growth doubled", "Growth below r destroys value."], ["It shouldn't change", "It falls."]] }]),
    gen("5.4-28", 2, function (R) {
      var roe = R.pick([10, 15, 20, 25]), pay = R.pick([25, 40, 50, 60]), b = 100 - pay, g = b * roe / 100, right = p1(g);
      return { q: "A company pays out " + pay + "% of its profit and earns " + roe + "% ROE. Roughly how fast can it grow without new money?",
        a: [right, "Reinvests " + b + "%, so " + b / 100 + " × " + roe + "% = " + right + "."],
        d: R.uniq(right, [[p1(pay * roe / 100), "Use the reinvested share (" + b + "%), not the payout."], [roe + "%", "Only the reinvested share grows it."], [p1(b), "Multiply by ROE."]]).slice(0, 3) };
    }),
    tf("5.4-29", 2, [
      ["Two stocks can have the same growth forecast yet deserve very different P/Es.", true, "ROE and risk differ."],
      ["Equal growth forecasts mean equal fair P/Es.", false, "Not with different ROE or risk."]]),
    mc("5.4-30", 2, [
      { q: "Why does a higher required return lower the fair P/E, all else equal?", a: ["Future profits are discounted more, so each dollar of today's profit is worth less", "Bigger (r − g) below the line."],
        d: [["Profits fall", "Profits are unchanged."], ["It doesn't", "It lowers it."]] }]),
    tf("5.4-31", 2, [
      ["A P/E of 25 isn't automatically expensive: high, well-earned growth at a high ROE can justify it.", true, "Check what it's paying for."],
      ["Any stock above a P/E of 20 is overpriced.", false, "It depends on growth, ROE and risk."]]),
    gen("5.4-32", 2, function (R) {
      var r = R.pick([8, 9, 10]), g = R.pick([3, 4]), roe = R.pick([12, 15, 20]), fair = (1 - g / roe) / ((r - g) / 100), actual = Math.round(fair * R.pick([0.7, 0.75, 1.3, 1.4]));
      var cheap = actual < fair, right = cheap ? "Cheap: fair P/E is about " + pe(fair) : "Expensive: fair P/E is about " + pe(fair);
      return { q: "Required return " + r + "%, growth " + g + "%, ROE " + roe + "%. The stock trades at " + actual + " times earnings. Cheap or expensive by this model?",
        a: [right, "(1 − " + g + "/" + roe + ") ÷ " + (r - g) + "% ≈ " + pe(fair) + "."],
        d: [[cheap ? "Expensive" : "Cheap", "Fair is about " + pe(fair) + "."], ["Exactly fair", "Fair is about " + pe(fair) + "."]] };
    }),
    mc("5.4-33", 2, [
      { q: "Which pair is consistent? (Required return 10%.)", a: ["ROE 20%, reinvest 25%, growth 5%, P/E 15", "(1 − 0.25) ÷ 5%."],
        d: [["ROE 20%, reinvest 25%, growth 10%, P/E 15", "0.25 × 20% = 5%, not 10%."], ["ROE 20%, reinvest 25%, growth 5%, P/E 20", "0.75 ÷ 5% = 15."]] }]),
    tf("5.4-34", 2, [
      ["Growth stocks are often more sensitive to interest rates than mature stocks, because more of their value sits far in the future.", true, "Lesson 5.1 meets 5.4."],
      ["Growth stocks never react to interest rates.", false, "They're often more sensitive."]]),

    // ---------- Level 3: Desk-level ----------
    gen("5.4-40", 3, function (R) {
      var r = R.pick([9, 10]), roe = R.pick([15, 20, 25]), g1 = R.pick([3, 4]), g2 = g1 + 1;
      var p1e = (1 - g1 / roe) / ((r - g1) / 100), p2e = (1 - g2 / roe) / ((r - g2) / 100), right = pe(p1e) + " to " + pe(p2e);
      return { q: "Required return " + r + "%, ROE " + roe + "%. Growth is lifted from " + g1 + "% to " + g2 + "% (by reinvesting more). Fair P/E moves from…",
        a: [right, "Higher growth above a " + roe + "% ROE adds value, so the P/E rises."],
        d: R.uniq(right, [[pe(p2e) + " to " + pe(p1e), "It rises: ROE beats the required return."], [pe(p1e) + " to " + pe(p1e), "Growth changed."], [pe(1 / ((r - g1) / 100)) + " to " + pe(1 / ((r - g2) / 100)), "Keep back the reinvestment."]]).slice(0, 3) };
    }),
    tf("5.4-41", 3, [
      ["If ROE is below the required return, raising growth through more reinvestment lowers the fair P/E.", true, "Each new dollar earns too little."],
      ["Raising growth always raises the fair P/E.", false, "Not when ROE is below r."]]),
    sc("5.4-42", 3, [
      { s: "Required return 9%. A company earns 15% ROE and reinvests 40% of profit.",
        p: [{ q: "Sustainable growth?", a: ["6%", "0.40 × 15%."], d: [["15%", "Only 40% is reinvested."], ["40%", "Multiply by ROE."]] },
            { q: "Fair P/E?", a: ["20", "(1 − 0.40) ÷ (9% − 6%)."], d: [["About 33", "That ignores reinvestment."], ["About 11", "That's no growth."]] },
            { q: "The stock trades at 28 times earnings. What is the price assuming?", a: ["Better growth, ROE or lower risk than these inputs", "Or the stock is overpriced."], d: [["Exactly these inputs", "They give 20."], ["Nothing: P/E has no meaning", "It implies expectations."]] }] }]),
    mc("5.4-43", 3, [
      { q: "A CEO boasts that profits grew 10% a year for five years. What should a sceptical analyst ask first?", a: ["What return did the reinvested money earn, compared with the cost of capital?", "Growth quality."],
        d: [["Was the share price up?", "Doesn't test value creation."], ["How many employees were hired?", "Not the key test."]] }]),
    tf("5.4-44", 3, [
      ["Growth bought with acquisitions at high prices can lift profits while lowering value per share.", true, "If the return is below the cost of capital."],
      ["Acquisitions always create value because profits rise.", false, "Profit growth isn't value creation."]]),
    gen("5.4-45", 3, function (R) {
      var r = R.pick([8, 9, 10]), g = R.pick([3, 4]), roe = r - R.pick([2, 3]), fair = (1 - g / roe) / ((r - g) / 100), noG = 100 / r, right = pe(fair) + ", below the no-growth " + pe(noG);
      return { q: "Required return " + r + "%, growth " + g + "%, ROE " + roe + "%. What's the fair P/E, and how does it compare with no growth at all (1 ÷ r)?",
        a: [right, "(1 − " + g + "/" + roe + ") ÷ " + (r - g) + "% ≈ " + pe(fair) + ". ROE below r: growth destroys value."],
        d: [[pe(fair) + ", above the no-growth " + pe(noG), "Check: it's below."], [pe(100 / (r - g)) + ", above the no-growth " + pe(noG), "Keep back the reinvestment."]] };
    }),
    tf("5.4-46", 3, [
      ["When ROE equals the required return, the fair P/E is the same whatever the growth rate.", true, "(1 − g/r) ÷ (r − g) = 1 ÷ r."],
      ["When ROE equals the required return, more growth always raises the P/E.", false, "It leaves it unchanged."]]),
    mc("5.4-47", 3, [
      { q: "Market P/E is about 22 while the model, with today's inputs, gives about 15. Which reading is most careful?", a: ["The market expects better growth or ROE, or accepts a lower required return, than the inputs", "Or prices are rich."],
        d: [["The model proves the market is wrong", "The model is only as good as its inputs."], ["P/E can't be modelled", "It can, with assumptions."]] }]),
    tf("5.4-48", 3, [
      ["High ROE that can't be sustained (because competitors arrive) shouldn't be plugged into a forever formula.", true, "Moats (4.5) decide how long ROE lasts."],
      ["Today's ROE always lasts forever.", false, "Competition erodes it."]]),
    mc("5.4-49", 3, [
      { q: "Which business can grow fastest while still paying out a large share of its profit?", a: ["A software company earning 30% ROE", "It needs little reinvestment."],
        d: [["A steel mill earning 6% ROE", "It needs heavy reinvestment."], ["They grow equally", "ROE differs."]] }]),
    tf("5.4-50", 3, [
      ["The P/E justified by fundamentals depends on growth, ROE and the required return together; none alone settles it.", true, "Look at all three."],
      ["Growth alone determines a stock's fair P/E.", false, "ROE and r matter too."]]),
    mc("5.4-51", 3, [
      { q: "Required return 10%, growth 5%, ROE 20%. A fair P/E of 15. If the required return rose to 11%, fair P/E would be…", a: ["12.5", "0.75 ÷ 6%."],
        d: [["15", "r changed."], ["13.6", "That scales 15 by 10/11; recompute 0.75 ÷ (11% − 5%)."]] }])
  ]);
})(window.P0Bank);
