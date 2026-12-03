/* Question bank, skill 5.7: Valuing a company off its peers (D44, D61). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Comps: pick peers similar in business, growth, risk and return on capital; apply their median multiple to the company's numbers.
   Cheaper than peers is not the same as cheap (the discount may be deserved: a value trap), and the whole group can be mispriced.
   Damodaran U.S. industry data, January 2026: software forward P/E 34.13, expected growth 22.76%, ROIC 29.32%; utilities forward
   P/E 18.13, growth 6.91%, ROIC 5.99%, cost of equity 5.02%. Lesson: peers 15/18/20/22/25 → median 20 × $3 = $60. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(Math.round(x * 100) / 100, 2); }
  function m(R, x) { return R.money(Math.round(x), 0); }
  function med(a) { var b = a.slice().sort(function (x, y) { return x - y; }); return b[Math.floor(b.length / 2)]; }
  function avg(a) { return a.reduce(function (s, x) { return s + x; }, 0) / a.length; }
  B.add("5.7", [
    // ---------- Level 1: Foundation ----------
    gen("5.7-01", 1, function (R) {
      var base = R.pick([12, 14, 16, 18]), pes = [base, base + 2, base + 4, base + 6, base + 9], md = med(pes), eps = R.pick([2, 3, 4, 5]), right = m(R, md * eps);
      return { q: "Five peers trade at " + R.shuffle(pes).join(", ") + " times earnings. The company earns " + m(R, eps) + " a share. What's it worth on the peers' median P/E?",
        a: [right, "Median " + md + " × " + m(R, eps) + " = " + right + "."],
        d: R.uniq(right, [[R.money(R.cents(avg(pes) * eps)), "That uses the average; the median is " + md + "."], [m(R, (base + 9) * eps), "That's the highest peer, not the middle one."], [R.money(R.cents(md / eps)), "Multiply, don't divide."]]).slice(0, 3) };
    }),
    tf("5.7-02", 1, [
      ["Valuing with comps means applying similar companies' multiples to the company's own numbers.", true, "Pricing off the neighbours."],
      ["Comps means copying a peer's share price.", false, "You apply multiples, not prices."]]),
    gen("5.7-03", 1, function (R) {
      var mult = R.pick([6, 8, 10, 12]), e = R.pick([20, 40, 50, 75]), right = "$" + (mult * e) + " million";
      return { q: "Peers trade at about " + mult + " times EBITDA. A company's EBITDA is $" + e + " million. What's its enterprise value on comps?",
        a: [right, mult + " × $" + e + "m = " + right + "."],
        d: R.uniq(right, [["$" + (Math.round(e / mult * 10) / 10) + " million", "Multiply, don't divide."], ["$" + (mult + e) + " million", "Multiply, don't add."], ["$" + e + " million", "Apply the multiple."]]).slice(0, 3) };
    }),
    tf("5.7-04", 1, [
      ["A stock that's cheaper than its peers may deserve the discount.", true, "Slower growth, more risk or lower returns."],
      ["A stock that's cheaper than its peers is always undervalued.", false, "The discount may be deserved."]]),
    mc("5.7-05", 1, [
      { q: "Which makes a good peer for a fast-growing software company?", a: ["Another software company with similar growth and returns", "Like for like."],
        d: [["A regulated water utility", "Very different growth and risk."], ["A steel mill", "Very different business."]] }]),
    tf("5.7-06", 1, [
      ["A whole group of peers can be overpriced at the same time.", true, "Like a street where every house is overpriced."],
      ["If all the peers trade at a price, that price must be right.", false, "Whole groups can be mispriced."]]),
    gen("5.7-07", 1, function (R) {
      var a = R.pick([10, 12, 14]), pes = [a, a + 2, a + 4, a + 6, a + R.pick([25, 30, 40])], md = med(pes), av = Math.round(avg(pes) * 10) / 10, right = md + ", the median";
      return { q: "Peers' P/Es are " + pes.join(", ") + ". Which multiple is the safer one to apply?",
        a: [right, "The " + pes[4] + " is an outlier; it drags the average up to " + av + "."],
        d: R.uniq(right, [[av + ", the average", "The outlier pulls the average up."], [pes[4] + ", the highest", "One extreme peer isn't typical."], [a + ", the lowest", "Use the middle, not an end."]]).slice(0, 3) };
    }),
    mc("5.7-08", 1, [
      { q: "A chip stock trades at 15 times earnings while its peers average 25. A friend calls it a sure bargain. What should you check first?", a: ["Whether it deserves the discount, and whether the whole group is overpriced", "Cheaper than peers isn't the same as cheap."],
        d: [["Nothing: below its peers means cheap", "The discount may be deserved."], ["Only its share price", "The price alone says nothing about value."]] }]),
    tf("5.7-09", 1, [
      ["Comps show what the market is paying for similar businesses right now.", true, "That's their strength."],
      ["Comps show a company's value independent of the market's mood.", false, "They inherit the market's mood."]]),
    mc("5.7-10", 1, [
      { q: "What's a value trap?", a: ["A stock that looks cheap but deserves to be, so it stays cheap or gets cheaper", "Cheap for a reason."],
        d: [["A stock guaranteed to rise", "Nothing is guaranteed."], ["A fee for trading cheap stocks", "Not a fee."]] }]),
    tf("5.7-11", 1, [
      ["Software and utilities shouldn't be compared directly on P/E, because their growth, risk and returns differ a lot.", true, "Match like with like."],
      ["Any two companies can be compared on P/E without adjustment.", false, "Growth, risk and returns differ."]]),
    gen("5.7-12", 1, function (R) {
      var peer = R.pick([15, 18, 20, 24, 25]), co = peer - R.pick([3, 4, 5, 6]), disc = Math.round((1 - co / peer) * 100), right = "About a " + disc + "% discount";
      return { q: "Peers trade at a median P/E of " + peer + ". The company trades at " + co + ". How does it compare?",
        a: [right, co + " ÷ " + peer + " = " + (Math.round(co / peer * 100)) + "% of the peers' multiple."],
        d: R.uniq(right, [["About a " + disc + "% premium", "It's below its peers: a discount."], ["About a " + (peer - co) + "% discount", "Divide the gap by the peers' " + peer + "."], ["Exactly in line", co + " isn't " + peer + "."]]).slice(0, 3) };
    }),
    mc("5.7-13", 1, [
      { q: "January 2026: software traded near 34 times forward earnings and utilities near 18. What explains much of the gap?", a: ["Software's much faster growth and higher returns on capital", "About 23% growth and 29% returns, versus about 7% and 6%."],
        d: [["Utilities are badly run", "They're a different kind of business."], ["Software stocks are always overpriced", "Growth and returns justify part of it."]] }]),
    tf("5.7-14", 1, [
      ["Comps are quick and widely used on desks, but they only measure value relative to peers.", true, "Relative, not absolute."],
      ["Comps measure a company's absolute, true value.", false, "Only relative value."]]),
    mc("5.7-15", 1, [
      { q: "A house is priced like every other house on its street, but it needs a new roof. What does that say about comps?", a: ["Adjust for differences: a worse asset deserves a lower price", "Like for like."],
        d: [["Ignore the roof: the street sets the price", "Differences matter."], ["Houses can't be compared", "They can, with adjustments."]] }]),
    tf("5.7-16", 1, [
      ["Using the median peer multiple keeps one extreme peer from distorting the value.", true, "Lesson 3.10."],
      ["The average peer multiple is always better than the median.", false, "Outliers distort the average."]]),

    // ---------- Level 2: Applied ----------
    gen("5.7-20", 2, function (R) {
      var mult = R.pick([8, 10, 12]), e = R.pick([50, 100, 150]), nd = R.pick([100, 200, 300]), sh = R.pick([20, 25, 50]), ev = mult * e, right = c2(R, (ev - nd) / sh);
      return { q: "Peers trade at " + mult + " times EBITDA. The company's EBITDA is $" + e + " million, net debt $" + nd + " million, " + sh + " million shares. Value per share on comps?",
        a: [right, "EV " + mult + " × $" + e + "m = $" + R.count(ev) + "m; minus $" + nd + "m net debt; ÷ " + sh + "m shares = " + right + "."],
        d: R.uniq(right, [[c2(R, ev / sh), "Subtract net debt first."], [c2(R, (ev + nd) / sh), "Subtract net debt; don't add it."], [c2(R, mult * e / nd), "Divide by shares, not net debt."]]).slice(0, 3) };
    }),
    sc("5.7-21", 2, [
      { s: "Peers (similar growth and risk) trade at 14, 16, 18, 20 and 22 times next year's earnings. The company expects to earn $4 a share next year and trades at $56.",
        p: [{ q: "Comps value per share?", a: ["$72", "Median 18 × $4."], d: [["$64", "That's 16, not the median 18."], ["$88", "That's the highest peer."]] },
            { q: "Its own forward P/E?", a: ["14", "$56 ÷ $4."], d: [["18", "That's the peers' median."], ["4", "Divide price by earnings."]] },
            { q: "What should you check before calling it cheap?", a: ["Why it trades at the low end: growth, risk, returns", "It may deserve it."], d: [["Nothing: 14 < 18 means cheap", "Check why."], ["Its share count only", "Check the fundamentals."]] }] }]),
    tf("5.7-22", 2, [
      ["Comps are only as good as the peer group: pick the wrong peers and the answer is wrong.", true, "Choose peers carefully."],
      ["Any five companies in the same index make a good peer group.", false, "Match on business, growth, risk and returns."]]),
    gen("5.7-23", 2, function (R) {
      var r = 9, g = R.pick([3, 4]), roeA = R.pick([18, 20, 24]), roeB = R.pick([10, 12]), peA = (1 - g / roeA) / ((r - g) / 100), peB = (1 - g / roeB) / ((r - g) / 100), gap = Math.round((1 - peB / peA) * 100), right = "Yes: about " + gap + "% lower";
      return { q: "Two peers both grow " + g + "% and investors require 9%. A earns " + roeA + "% ROE; B earns " + roeB + "%. Using fair P/E = (1 − g ÷ ROE) ÷ (r − g), does B deserve a lower P/E, and by how much?",
        a: [right, "A: " + (Math.round(peA * 10) / 10) + "; B: " + (Math.round(peB * 10) / 10) + ". B must reinvest more for the same growth."],
        d: R.uniq(right, [["No: same growth, same P/E", "ROE differs, so payout differs."], ["Yes: about " + Math.round(gap / 2) + "% lower", "Compute both fair P/Es."], ["B deserves a higher P/E", "Lower ROE means a lower fair P/E."]]).slice(0, 3) };
    }),
    mc("5.7-24", 2, [
      { q: "A pitch says: \"Trading at a 20% discount to peers despite similar growth.\" What's the strongest follow-up?", a: ["Is its risk or return on capital worse, and is the peer group itself sensibly priced?", "Test both ways comps mislead."],
        d: [["How quickly can we buy?", "Test the claim first."], ["What's the CEO's name?", "Not the key question."]] }]),
    tf("5.7-25", 2, [
      ["EV/EBITDA is often used for comps because it isn't distorted by how much debt each company carries.", true, "Lesson 3.3."],
      ["P/E is unaffected by debt, so it's always better than EV/EBITDA for comps.", false, "Debt affects P/E through interest."]]),
    gen("5.7-26", 2, function (R) {
      var peer = R.pick([16, 18, 20]), eps = R.pick([3, 4, 5]), p = Math.round(peer * eps * R.pick([0.8, 0.85, 1.15, 1.2])), v = peer * eps, up = Math.round((v / p - 1) * 100), right = (up >= 0 ? "Upside of about " : "Downside of about ") + Math.abs(up) + "%";
      return { q: "Peers' median forward P/E is " + peer + ". The company expects " + m(R, eps) + " of earnings a share and trades at " + m(R, p) + ". What does comps imply?",
        a: [right, peer + " × " + m(R, eps) + " = " + m(R, v) + " versus " + m(R, p) + "."],
        d: R.uniq(right, [[(up >= 0 ? "Downside of about " : "Upside of about ") + Math.abs(up) + "%", "Compare " + m(R, v) + " with " + m(R, p) + "."], ["None: it's in line", "It isn't at " + m(R, v) + "."], [(up >= 0 ? "Upside of about " : "Downside of about ") + Math.abs(Math.round((1 - p / v) * 100)) + "%", "Divide by today's price."]]).slice(0, 3) };
    }),
    tf("5.7-27", 2, [
      ["In a bubble, comps can make an overpriced stock look reasonable because its peers are overpriced too.", true, "The whole street is overpriced."],
      ["Comps can't be fooled by a bubble.", false, "They inherit the bubble."]]),
    mc("5.7-28", 2, [
      { q: "A retailer trades at 8 times earnings; its peers trade at 16. Its sales are shrinking while theirs grow. What's the best reading?", a: ["The discount may be deserved: weaker growth calls for a lower multiple", "Check why it's cheap before calling it a bargain."],
        d: [["It's a bargain: buy it", "The low multiple may reflect real problems."], ["The peers must be overpriced", "The growth gap explains the difference first."]] }]),
    tf("5.7-29", 2, [
      ["A comps value and a DCF value can be compared: a big gap is a reason to dig deeper.", true, "Lesson 5.6."],
      ["If comps and a DCF disagree, ignore the DCF.", false, "Investigate the gap."]]),
    gen("5.7-30", 2, function (R) {
      var pe = R.pick([18, 20, 24, 30]), g = R.pick([6, 10, 12, 15]), peg = Math.round(pe / g * 100) / 100, right = String(peg);
      return { q: "A stock trades at " + pe + " times earnings with expected growth of " + g + "% a year. What's its PEG ratio (P/E ÷ growth)?",
        a: [right, pe + " ÷ " + g + " = " + right + ". Comparing PEGs helps compare peers growing at different speeds."],
        d: R.uniq(right, [[String(Math.round(g / pe * 100) / 100), "That's growth ÷ P/E; flip it."], [String(pe * g), "Divide, don't multiply."], [String(pe - g), "Divide, don't subtract."]]).slice(0, 3) };
    }),
    mc("5.7-31", 2, [
      { q: "Why might a utility deserve a decent P/E despite slow growth?", a: ["Its low risk means a low cost of equity, about 5% in January 2026", "Lower r, higher fair P/E."],
        d: [["Utilities grow fastest of all", "They grow slowly."], ["Utilities have no costs", "Not the reason."]] }]),
    tf("5.7-32", 2, [
      ["When a company is losing money, P/E comps don't work, so desks often use EV/Sales instead.", true, "No earnings, no P/E."],
      ["P/E comps work fine for loss-making companies.", false, "P/E can't be computed."]]),
    mc("5.7-33", 2, [
      { q: "Which peer group is best for a mid-sized U.S. regional bank?", a: ["Other regional banks of similar size and loan mix", "Like for like."],
        d: [["The largest global investment banks", "Different business and risk."], ["Tech companies", "Different industry."]] }]),
    tf("5.7-34", 2, [
      ["A premium to peers can be justified by faster growth, lower risk or higher returns on capital.", true, "Lesson 5.4."],
      ["Any premium to peers means the stock is overpriced.", false, "It may be deserved."]]),

    // ---------- Level 3: Desk-level ----------
    gen("5.7-40", 3, function (R) {
      var mult = R.pick([8, 10, 12]), e = R.pick([50, 80, 100]), nd = Math.round(mult * e * R.pick([0.2, 0.3, 0.4]) / 10) * 10, sh = R.pick([10, 20, 40]);
      var v = (mult * e - nd) / sh, p = Math.round(v * R.pick([0.75, 0.85, 1.15, 1.3])), up = Math.round((v / p - 1) * 100), right = c2(R, v) + " a share, " + (up >= 0 ? "about " + up + "% above" : "about " + Math.abs(up) + "% below") + " the price";
      return { q: "Peers trade at " + mult + "× EBITDA. The company has EBITDA of $" + e + "m, net debt of $" + nd + "m and " + sh + "m shares, and trades at " + m(R, p) + ". Comps value per share, versus the price?",
        a: [right, "($" + R.count(mult * e) + "m − $" + nd + "m) ÷ " + sh + "m = " + c2(R, v) + "."],
        d: R.uniq(right, [[c2(R, mult * e / sh) + " a share", "Subtract net debt first."], [c2(R, (mult * e + nd) / sh) + " a share", "Subtract net debt; don't add it."], [c2(R, v) + " a share, exactly the price", "Compare with " + m(R, p) + "."]]).slice(0, 3) };
    }),
    tf("5.7-41", 3, [
      ["A low P/E can reflect high risk or low returns on capital rather than a bargain.", true, "Value trap risk."],
      ["A low P/E always signals a bargain.", false, "It may be deserved."]]),
    sc("5.7-42", 3, [
      { s: "A note: \"XYZ trades at 9× EBITDA vs peers at 12×, despite similar growth. We see 33% upside to peer multiples.\" XYZ carries twice the peers' debt relative to EBITDA, and its biggest customer just left.",
        p: [{ q: "Where does the 33% come from?", a: ["12 ÷ 9 − 1, if XYZ re-rated to the peers' multiple", "Simple re-rating maths."], d: [["12 − 9 = 3, so 3%", "It's a ratio."], ["9 ÷ 12", "That's the discount, inverted."]] },
            { q: "What weakens the case?", a: ["More debt and the lost customer may justify a lower multiple", "Risk differs."], d: [["Nothing: similar growth settles it", "Risk matters too."], ["The peers' multiple is too low", "Not the issue here."]] }] }]),
    mc("5.7-43", 3, [
      { q: "In 2000, many internet stocks looked reasonably priced against each other but not against their cash flows. What's the lesson?", a: ["A whole peer group can be mispriced; relative value isn't absolute value", "The street was overpriced."],
        d: [["Comps always protect you in a bubble", "They don't."], ["Cash flows don't matter for tech", "They matter for all stocks."]] }]),
    tf("5.7-44", 3, [
      ["Peers should be matched on growth, risk and return on capital, not just on industry label.", true, "Damodaran's framework."],
      ["Any two companies with the same industry label are good comps.", false, "Growth, risk and returns differ."]]),
    gen("5.7-45", 3, function (R) {
      var pe = R.pick([20, 24, 30]), g1 = R.pick([10, 12, 15]), peB = R.pick([12, 14, 16]), g2 = R.pick([4, 5, 6]), a = Math.round(pe / g1 * 100) / 100, b = Math.round(peB / g2 * 100) / 100, n = 0;
      while (Math.abs(a - b) < 0.2 && n++ < 20) { peB = R.pick([12, 14, 16]); g2 = R.pick([4, 5, 6]); b = Math.round(peB / g2 * 100) / 100; }
      var cheaperA = a < b, right = cheaperA ? "Stock A: PEG " + a + " versus " + b : "Stock B: PEG " + b + " versus " + a;
      return { q: "Stock A trades at " + pe + "× earnings with " + g1 + "% expected growth; Stock B at " + peB + "× with " + g2 + "%. Which is cheaper on PEG (P/E ÷ growth)?",
        a: [right, "Lower PEG = less paid per point of growth. PEG ignores risk and ROE, so it's only a first screen."],
        d: [[cheaperA ? "Stock B: it has the lower P/E" : "Stock A: it has the lower P/E", "On PEG, compare P/E ÷ growth."], ["They're equal", "PEGs " + a + " and " + b + "."]] };
    }),
    tf("5.7-46", 3, [
      ["Sell-side notes almost always include a comps table, and \"discount to peers\" is a classic pitch line.", true, "So learn to question it."],
      ["Comps are rarely used on sell-side desks.", false, "They're everywhere."]]),
    mc("5.7-47", 3, [
      { q: "Peers trade at 20× forward earnings. The company's earnings are expected to fall next year due to a one-off. What's the comps risk?", a: ["Applying a normal multiple to depressed earnings understates value (or the reverse)", "Normalise the earnings."],
        d: [["None: forward earnings are always right", "One-offs distort them."], ["Comps can't use forward earnings", "They often do."]] }]),
    tf("5.7-48", 3, [
      ["A stock can be cheap versus peers and still expensive versus its own future cash flows.", true, "Relative versus absolute."],
      ["Cheap versus peers always means cheap versus cash flows.", false, "Not if peers are overpriced."]]),
    mc("5.7-49", 3, [
      { q: "A company's ROE is 25% and its peers' is 12%, at similar growth and risk. Its P/E is the same as theirs. What does 5.4 suggest?", a: ["It may deserve a premium: higher ROE means less reinvestment for the same growth", "Fair P/E rises with ROE."],
        d: [["It deserves a discount", "Higher ROE argues for a premium."], ["ROE doesn't matter for P/E", "It does: lesson 5.4."]] }]),
    tf("5.7-50", 3, [
      ["Comps work best for mature, stable businesses with many close peers.", true, "Like for like is easier."],
      ["Comps work best for one-of-a-kind companies with no peers.", false, "Without peers, comps fail."]]),
    mc("5.7-51", 3, [
      { q: "Which is the most careful comps conclusion?", a: ["\"It trades 15% below peers; part looks deserved given higher leverage, part may be opportunity.\"", "Explains the gap."],
        d: [["\"It's 15% below peers, so it's 15% undervalued.\"", "Ignores why."], ["\"Comps prove nothing, so ignore them.\"", "They're useful with care."]] }])
  ]);
})(window.P0Bank);
