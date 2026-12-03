/* Question bank, skill 3.10: Peers, not the whole market (D44, D57). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Comps: choose peers with similar business, growth, risk and return on capital; apply the median multiple, then adjust.
   Averages: a simple average of ratios is distorted by outliers; the median resists them; the aggregate (total market
   value ÷ total profit) weights by size. Loss-makers have no meaningful P/E. Fact: in Damodaran's January 2026 U.S. data
   (5,994 firms), 57.16% lost money on a trailing basis. The skill map's "72 vs 34" example was dropped: Damodaran's pages
   don't say the 72.19 column is a simple average (his sector ratios use cumulated values). */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(x, 2); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  function sorted(a) { return a.slice().sort(function (x, y) { return x - y; }); }
  function fivePE(R) {
    var base = R.pick([8, 10, 12, 14, 15]), v = [base, base + R.int(1, 2), base + R.int(3, 4), base + R.int(5, 6)], out = R.pick([60, 90, 120, 150, 200]);
    return R.shuffle(v.concat([out]));
  }
  B.add("3.10", [
    // ---------- Level 1: Foundation ----------
    gen("3.10-01", 1, function (R) {
      var v = fivePE(R), s = sorted(v), med = s[2], avg = v.reduce(function (a, b) { return a + b; }, 0) / 5, right = String(med);
      return { q: "Five peers' P/Es: " + v.join(", ") + ". What's the median?",
        a: [right, "In order: " + s.join(", ") + ". The middle value is " + med + "."],
        d: R.uniq(right, [[k(avg), "That's the simple average, dragged up by the outlier."], [String(s[4]), "That's the outlier."], [String(s[1]), "The median is the middle (3rd) value."]]).slice(0, 3) };
    }),
    tf("3.10-02", 1, [
      ["The median is the middle value when the numbers are put in order.", true, "Half are above it, half below."],
      ["The median is the total divided by the count.", false, "That's the simple average (mean)."]]),
    gen("3.10-03", 1, function (R) {
      var v = fivePE(R), s = sorted(v), avg = v.reduce(function (a, b) { return a + b; }, 0) / 5, right = k(avg);
      return { q: "Five peers' P/Es: " + v.join(", ") + ". What's their simple average?",
        a: [right, "Total " + v.reduce(function (a, b) { return a + b; }, 0) + " ÷ 5 = " + right + ". One outlier drags it far above most peers."],
        d: R.uniq(right, [[String(s[2]), "That's the median."], [String(s[4]), "That's the outlier."], [k(avg / 2), "Recompute: total ÷ 5."]]).slice(0, 3) };
    }),
    tf("3.10-04", 1, [
      ["One outlier can drag a simple average far from the typical value.", true, "Use the median or the aggregate."],
      ["Outliers never affect a simple average.", false, "They can affect it a lot."]]),
    mc("3.10-05", 1, [
      { q: "You're checking whether a regional airline's P/E is high. Which comparison makes the most sense?", a: ["Other airlines' P/Es", "Same business model, similar risks."],
        d: [["The whole stock market's P/E", "That mixes in very different businesses."], ["A software company's P/E", "A very different business."]] }]),
    tf("3.10-06", 1, [
      ["Peers are companies in a similar business, with similar size, growth and risk.", true, "A fair yardstick."],
      ["Any company in the stock market is a peer.", false, "Peers are similar businesses."]]),
    mc("3.10-07", 1, [
      { q: "What is a comps table?", a: ["A table of similar companies' ratios, used to compare one company with its peers", "Short for comparables."],
        d: [["A list of a company's office addresses", "It's about ratios."], ["A tax form", "It's an analyst's tool."]] }]),
    tf("3.10-08", 1, [
      ["A company that's cheaper than its peers may deserve it, for example because it's growing more slowly.", true, "Cheap can be cheap for a reason."],
      ["A company cheaper than its peers is always undervalued.", false, "The discount may be deserved."]]),
    mc("3.10-09", 1, [
      { q: "Five P/Es: 12, 14, 15, 16 and 200. What's the median?", a: ["15", "The middle value."],
        d: [["51.4", "That's the simple average."], ["200", "That's the outlier."]] }]),
    tf("3.10-10", 1, [
      ["Loss-making companies have no meaningful P/E, so they drop out of P/E averages.", true, "That can hide how many lose money."],
      ["Loss-makers have P/Es of zero that pull averages down.", false, "Their P/E isn't meaningful at all."]]),
    mc("3.10-11", 1, [
      { q: "Peers' P/Es are 15, 16, 17, 18 and 104. A friend says the typical peer trades at 34 times, the average. What's wrong?", a: ["One outlier drags the average up; the median, 17, describes a typical peer", "Use the median when there are outliers."],
        d: [["Nothing: the average always describes a typical company", "One outlier can wreck it."], ["The typical P/E is 104, the highest", "The highest is the outlier."]] }]),
    tf("3.10-12", 1, [
      ["An aggregate P/E divides the group's total market value by its total profit.", true, "It weights each company by size."],
      ["An aggregate P/E is the P/E of the biggest company only.", false, "It uses the whole group's totals."]]),
    mc("3.10-13", 1, [
      { q: "Comparing a grocer's P/E with the whole market's mixes in…", a: ["Faster-growing businesses that trade at very different multiples, like software", "Not a fair yardstick."],
        d: [["Only other grocers", "The whole market includes everything."], ["Nothing different", "It mixes in every industry."]] }]),
    tf("3.10-14", 1, [
      ["In one January 2026 dataset of about 6,000 U.S. listed companies, more than half had lost money over the previous year.", true, "57%, so most had no meaningful P/E."],
      ["In that January 2026 dataset, nearly every company was profitable.", false, "57% had lost money."]]),
    mc("3.10-15", 1, [
      { q: "A company trades at 12 times earnings; its peers at 15. What's the first question?", a: ["Why is it cheaper?", "Slower growth, more debt or lower returns?"],
        d: [["None: buy it now", "Cheap can be deserved."], ["Why compare with peers at all?", "Peers are the fair yardstick."]] }]),
    gen("3.10-16", 1, function (R) {
      var peer = R.pick([10, 12, 15, 16, 20, 25]), pct = R.pick([-30, -20, -10, 10, 20, 25]), co = Math.round(peer * (1 + pct / 100) * 10) / 10;
      var right = Math.abs(pct) + "% " + (pct < 0 ? "discount" : "premium");
      return { q: "A company trades at " + co + " times earnings; its peers' median is " + peer + ". What's its premium or discount to peers?",
        a: [right, "(" + co + " − " + peer + ") ÷ " + peer + " = " + (pct > 0 ? "+" : "−") + Math.abs(pct) + "%."],
        d: R.uniq(right, [[Math.abs(pct) + "% " + (pct < 0 ? "premium" : "discount"), "Check the direction."], [k(Math.abs(co - peer)) + "% " + (pct < 0 ? "discount" : "premium"), "Divide the gap by the peers' P/E."], ["No difference", "The P/Es differ."]]).slice(0, 3) };
    }),

    // ---------- Level 2: Applied ----------
    sc("3.10-20", 2, [
      { s: "Five peers. A: value $1.2bn, profit $100m (P/E 12). B: $1.4bn, $100m (14). C: $1.5bn, $100m (15). D: $1.6bn, $100m (16). E: $1.0bn, $5m (200).",
        p: [{ q: "What's the simple average P/E?", a: ["51.4", "(12 + 14 + 15 + 16 + 200) ÷ 5."], d: [["15", "That's the median."], ["16.5", "That's the aggregate."]] },
            { q: "What's the median P/E?", a: ["15", "The middle value."], d: [["51.4", "That's the simple average."], ["14", "Put them in order: the middle is 15."]] },
            { q: "About what's the aggregate P/E (total value ÷ total profit)?", a: ["16.5", "$6.7bn ÷ $405m."], d: [["51.4", "That's the simple average."], ["13.4", "Recompute: 6,700 ÷ 405."]] }] }]),
    gen("3.10-21", 2, function (R) {
      var p = [R.pick([10, 12, 15]), R.pick([16, 18, 20]), R.pick([100, 150, 250])], ni = [R.pick([200, 300]), R.pick([100, 150]), R.pick([2, 4])];
      var caps = p.map(function (x, i) { return x * ni[i]; }), tc = caps[0] + caps[1] + caps[2], tn = ni[0] + ni[1] + ni[2], agg = k(tc / tn), avg = k((p[0] + p[1] + p[2]) / 3);
      return { q: "Three peers. Values and profits ($ millions): " + caps[0] + " and " + ni[0] + "; " + caps[1] + " and " + ni[1] + "; " + caps[2] + " and " + ni[2] + ". What's the aggregate P/E (total value ÷ total profit)?",
        a: [agg, tc + " ÷ " + tn + " = " + agg + ". The tiny-profit company barely moves it."],
        d: R.uniq(agg, [[avg, "That's the simple average of the three P/Es (" + p.join(", ") + ")."], [String(p[1]), "That's the median."], [String(p[2]), "That's the outlier's P/E."]]).slice(0, 3) };
    }),
    tf("3.10-22", 2, [
      ["The median isn't affected by how extreme the largest value is.", true, "Only the middle value counts."],
      ["Doubling the largest P/E in a group doubles the median.", false, "The median ignores the extremes."]]),
    gen("3.10-23", 2, function (R) {
      var med = R.pick([12, 14, 15, 16, 18, 20]), eps = R.pick([1.2, 1.5, 2, 2.5, 3]), right = c2(R, R.cents(med * eps));
      return { q: "Peers' median P/E is " + med + ". Your company's EPS is " + c2(R, eps) + ". What share price does the peer median imply?",
        a: [right, med + " × " + c2(R, eps) + " = " + right + ". A starting point; then adjust for differences."],
        d: R.uniq(right, [[c2(R, R.cents(med / eps)), "Multiply, don't divide."], [c2(R, R.cents(med + eps)), "Multiply EPS by the P/E."], [c2(R, R.cents(med * eps * 2)), "Check the multiplication."]]).slice(0, 3) };
    }),
    mc("3.10-24", 2, [
      { q: "Why might analysts prefer EV/EBITDA to P/E in a comps table?", a: ["It's less distorted by differences in debt and tax", "Peers can carry very different debts."],
        d: [["EBITDA is cash", "It isn't."], ["P/E can never be calculated", "It can, for profitable companies."]] }]),
    tf("3.10-25", 2, [
      ["A whole peer group can be mispriced, so \"cheap next to peers\" isn't proof of value.", true, "Peers can be expensive together."],
      ["If a company is cheap next to its peers, it must be undervalued.", false, "Peers can all be mispriced, or the discount deserved."]]),
    gen("3.10-26", 2, function (R) {
      var pBig = R.pick([10, 12, 15]), pSmall = R.pick([40, 50, 60]), capBig = R.pick([9, 18, 27]) * 100, capSmall = 100;
      var niBig = capBig / pBig, niSmall = capSmall / pSmall, agg = k((capBig + capSmall) / (niBig + niSmall)), avg = k((pBig + pSmall) / 2);
      return { q: "Two companies. Big Co: value $" + capBig + " million, P/E " + pBig + ". Small Co: value $" + capSmall + " million, P/E " + pSmall + ". Which number describes the pair better as one combined business: the simple average P/E or the aggregate P/E?",
        a: ["The aggregate, " + agg, "Total value ÷ total profit weights Big Co by its size; the simple average (" + avg + ") gives Small Co equal weight."],
        d: [["The simple average, " + avg, "It gives the small company as much weight as the big one."], ["Neither can be worked out", "Both can; the aggregate fits a combined business."]] };
    }),
    mc("3.10-27", 2, [
      { q: "Which is the best peer for a regional U.S. bank?", a: ["Another regional U.S. bank of similar size", "Same business, similar scale."],
        d: [["A global software firm", "A very different business."], ["A REIT", "Different business, different yardsticks."]] }]),
    tf("3.10-28", 2, [
      ["A company's own history is another useful yardstick, besides its peers.", true, "Is it cheap or expensive next to its usual level?"],
      ["A company's past ratios are never useful.", false, "They're a key yardstick."]]),
    mc("3.10-29", 2, [
      { q: "Peers' EV/EBITDA multiples: 7, 8, 8, 9 and 30. Which number best describes a typical peer?", a: ["8, the median", "The 30 is an outlier."],
        d: [["12.4, the simple average", "The outlier drags it up."], ["30", "That's the outlier."]] }]),
    gen("3.10-30", 2, function (R) {
      var aCheap = Math.random() < 0.5, med = R.pick([14, 15, 16, 18, 20]), lo = Math.round(med * R.pick([0.7, 0.8])), hi = Math.round(med * R.pick([1.2, 1.3]));
      var A = aCheap ? lo : hi, Bc = aCheap ? hi : lo, right = aCheap ? "Company A" : "Company B";
      return { q: "Peers' median P/E is " + med + ". Company A trades at " + A + "; Company B at " + Bc + ". Which trades at a discount to its peers?",
        a: [right, "Below the median of " + med + "."], d: [[aCheap ? "Company B" : "Company A", "That one is above the median: a premium."], ["Both", "Only one is below " + med + "."]] };
    }),
    tf("3.10-31", 2, [
      ["Leaving loss-makers out of an average P/E can make a group look more profitable than it is.", true, "They simply vanish from the average."],
      ["Leaving loss-makers out makes no difference to how a group looks.", false, "It hides them."]]),
    mc("3.10-32", 2, [
      { q: "A drugmaker trades at 18 times earnings. The whole market trades at 22 times; similar drugmakers at 14 times. Next to its peers, it looks…", a: ["More expensive", "18 against 14."],
        d: [["Cheaper", "That's against the whole market, not its peers."], ["Exactly fairly priced", "Ratios alone can't show that."]] }]),
    tf("3.10-33", 2, [
      ["A premium to peers can be justified by faster growth, lower risk or higher returns.", true, "Quality can deserve a higher price."],
      ["A premium to peers is always unjustified.", false, "It can be deserved."]]),
    sc("3.10-34", 2, [
      { s: "A bakery chain trades at 18 times earnings. Its peers: 14, 15, 16, 17 and 60 (the last had a one-off profit collapse).",
        p: [{ q: "What's the peers' median P/E?", a: ["16", "The middle of 14, 15, 16, 17, 60."], d: [["24.4", "That's the simple average."], ["60", "That's the outlier."]] },
            { q: "What's the peers' simple average P/E?", a: ["24.4", "122 ÷ 5."], d: [["16", "That's the median."], ["15.5", "That leaves out the outlier."]] },
            { q: "Next to a typical peer, the chain looks…", a: ["Somewhat more expensive: 18 against 16", "Use the median."], d: [["Much cheaper: 18 against 24.4", "The average is distorted by the outlier."], ["Exactly in line", "18 is above 16."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("3.10-40", 3, function (R) {
      var c = [R.pick([500, 600, 800]), R.pick([300, 400]), R.pick([200, 300])], n = [R.pick([40, 50]), R.pick([20, 25]), -R.pick([10, 20])];
      var tc = c[0] + c[1] + c[2], tn = n[0] + n[1] + n[2], profOnly = k((c[0] + c[1]) / (n[0] + n[1])), right = k(tc / tn);
      return { q: "Three peers ($ millions). A: value " + c[0] + ", profit " + n[0] + ". B: value " + c[1] + ", profit " + n[1] + ". C: value " + c[2] + ", a loss of " + (-n[2]) + ". What's the aggregate P/E including C's loss (total value ÷ total profit)?",
        a: [right, tc + " ÷ " + tn + " = " + right + ". The loss shrinks total profit while C's value still counts."],
        d: R.uniq(right, [[profOnly, "That's for the profitable two only."], [k(tc / (n[0] + n[1] - n[2])), "C's loss is subtracted from total profit."], [k((c[0] / n[0] + c[1] / n[1]) / 2), "That's the simple average of A and B."], [k(tc / (n[0] + n[1])), "That keeps C's value but drops its loss from total profit."], [k(tc / tn * 2), "Recompute: total value ÷ total profit."]]).slice(0, 3) };
    }),
    mc("3.10-41", 3, [
      { q: "Why does including loss-makers raise an aggregate P/E?", a: ["Their losses shrink the group's total profit while their market value still counts", "Same total value, less total profit."],
        d: [["Loss-makers have huge positive P/Es", "Their P/Es aren't meaningful."], ["It doesn't change anything", "It raises the aggregate."]] }]),
    tf("3.10-42", 3, [
      ["Peers should be matched on growth, risk and return on capital, not just industry.", true, "Same industry isn't enough."],
      ["Being in the same industry is all comps need to match.", false, "Growth, risk and returns matter too."]]),
    gen("3.10-43", 3, function (R) {
      var m5 = R.shuffle([R.pick([6, 7]), 8, R.pick([9, 10]), R.pick([10, 11]), R.pick([25, 30, 40])]), s = sorted(m5), med = s[2];
      var e = R.int(5, 20) * 10, nd = R.int(1, 10) * 10, sh = R.pick([10, 20, 25, 50]), ev = med * e, px = Math.round((ev - nd) / sh * 100) / 100, right = c2(R, px);
      var avg = m5.reduce(function (a, b) { return a + b; }, 0) / 5;
      return { q: "Peers' EV/EBITDA: " + m5.join(", ") + ". Your company: EBITDA $" + e + " million, net debt $" + nd + " million, " + sh + " million shares. Using the peers' median, what share price is implied?",
        a: [right, "Median " + med + " × $" + e + "m = $" + ev + "m EV; − $" + nd + "m net debt = $" + (ev - nd) + "m; ÷ " + sh + "m shares = " + right + "."],
        d: R.uniq(right, [[c2(R, Math.round((avg * e - nd) / sh * 100) / 100), "That uses the simple average, distorted by the outlier."], [c2(R, Math.round(ev / sh * 100) / 100), "Take off the net debt first."], [c2(R, Math.round((ev + nd) / sh * 100) / 100), "Net debt is subtracted, not added."]]).slice(0, 3) };
    }),
    sc("3.10-44", 3, [
      { s: "Three software peers. A: P/E 30, expected growth 30% a year. B: P/E 40, growth 20%. C: P/E 25, growth 20%.",
        p: [{ q: "Which is cheapest on P/E alone?", a: ["C, at 25", "Lowest P/E."], d: [["A", "A is at 30."], ["B", "B is the most expensive."]] },
            { q: "What's A's PEG (P/E ÷ growth)?", a: ["1.0", "30 ÷ 30."], d: [["2.0", "That's B."], ["1.25", "That's C."]] },
            { q: "Which looks cheapest for its growth?", a: ["A: PEG 1.0, against 2.0 for B and 1.25 for C", "Cheap on P/E isn't the same as cheap for growth."], d: [["C: lowest P/E", "Its growth is slower than A's."], ["B", "B has the highest PEG."]] }] }]),
    tf("3.10-45", 3, [
      ["One company with temporarily depressed profits can distort a group's average P/E.", true, "Tiny profits make a huge P/E."],
      ["Depressed profits make a company's P/E look lower.", false, "They make it look higher."]]),
    mc("3.10-46", 3, [
      { q: "An analyst picks only the five most expensive peers to make a stock look cheap. What's the problem?", a: ["Cherry-picking peers biases the comparison", "Peers must be chosen on similarity, not to flatter."],
        d: [["None: any peers will do", "The choice changes the answer."], ["Peers can't be expensive", "They can."]] }]),
    gen("3.10-47", 3, function (R) {
      var v = fivePE(R), s = sorted(v), tm = k((s[1] + s[2] + s[3]) / 3), right = tm;
      return { q: "Five peers' P/Es: " + v.join(", ") + ". What's the trimmed mean (drop the highest and lowest, then average the rest)?",
        a: [right, "(" + s[1] + " + " + s[2] + " + " + s[3] + ") ÷ 3 = " + right + "."],
        d: R.uniq(right, [[k(v.reduce(function (a, b) { return a + b; }, 0) / 5), "That's the simple average of all five."], [k((s[0] + s[1] + s[2] + s[3]) / 4), "Drop the lowest too."], [k(s[4] / 3), "Drop the highest, average the middle three."]]).slice(0, 3) };
    }),
    tf("3.10-48", 3, [
      ["A market-cap-weighted index's P/E is dominated by its largest companies.", true, "Big companies carry big weights."],
      ["Every company counts equally in a market-cap-weighted P/E.", false, "Bigger companies count more."]]),
    mc("3.10-49", 3, [
      { q: "Why is the median often preferred in comps tables?", a: ["It isn't pulled around by one or two extreme values", "Robust to outliers."],
        d: [["It's always higher than the average", "Not necessarily."], ["It includes loss-makers' negative P/Es", "Those aren't meaningful."]] }]),
    gen("3.10-50", 3, function (R) {
      var med = R.pick([6, 7, 8, 9, 10, 12]), e = R.int(2, 30) * 10, right = R.big(med * e * 1e6);
      return { q: "Peers' median EV/EBITDA is " + med + "×. Your company's EBITDA is $" + e + " million. What enterprise value does that imply?",
        a: [right, med + " × $" + e + " million = " + right + "."],
        d: R.uniq(right, [[R.big(e / med * 1e6), "Multiply, don't divide."], [R.big((med + e) * 1e6), "Multiply EBITDA by the multiple."], [R.big(med * e * 1e5), "Check the units."]]).slice(0, 3) };
    }),
    tf("3.10-51", 3, [
      ["Comparing a company with its peers and with its own history together gives a fuller picture than either alone.", true, "Two yardsticks."],
      ["One yardstick is always enough.", false, "Each can mislead on its own."]])
  ]);
})(window.P0Bank);
