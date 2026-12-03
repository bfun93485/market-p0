/* Question bank, skill 4.2: Elasticity and pricing power (D44, D58). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Price elasticity of demand = % change in quantity ÷ % change in price. |E| < 1: inelastic, a price rise raises revenue;
   |E| > 1: elastic, a price rise lowers revenue. Revenue change = (1 + price change) × (1 + quantity change) − 1.
   Lerner index for a profit-maximizing firm: (P − MC) ÷ P = 1 ÷ |E|. Coffee shop: +10% price, −4% cups → +5.6% revenue.
   January 2026 pre-tax operating margins (Damodaran): tobacco about 44%, grocery about 2%. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function k(x) { return String(Math.round(x * 10) / 10); }
  function sp(x) { return (x > 0 ? "+" : x < 0 ? "−" : "") + k(Math.abs(x)) + "%"; }
  B.add("4.2", [
    // ---------- Level 1: Foundation ----------
    gen("4.2-01", 1, function (R) {
      var p = R.pick([5, 10, 20]), q = R.pick([2, 4, 5, 10, 15, 20, 30, 40]), n = 0;
      while (q === p && n++ < 10) q = R.pick([2, 4, 5, 15, 20, 30, 40]);
      var inel = q < p, right = inel ? "Inelastic: revenue rises" : "Elastic: revenue falls";
      return { q: "A company raises its price " + p + "% and sells " + q + "% fewer units. Is demand elastic or inelastic?",
        a: [right, "Buyers cut back " + q + "%, " + (inel ? "less" : "more") + " than the " + p + "% price rise."],
        d: [[inel ? "Elastic: revenue falls" : "Inelastic: revenue rises", "Compare the " + q + "% drop with the " + p + "% rise."], ["You can't tell from this", "Compare the two percentages."]] };
    }),
    tf("4.2-02", 1, [
      ["If demand is inelastic, raising the price raises revenue.", true, "Buyers cut back less than the price rises."],
      ["If demand is inelastic, raising the price always lowers revenue.", false, "It raises revenue."]]),
    mc("4.2-03", 1, [
      { q: "What does price elasticity of demand measure?", a: ["How strongly buyers react to a price change", "% change in amount bought ÷ % change in price."],
        d: [["How fast a company grows", "That's growth."], ["How much a product costs to make", "That's cost."]] }]),
    tf("4.2-04", 1, [
      ["Products with many close substitutes tend to have elastic demand.", true, "Buyers can switch easily."],
      ["Products with many close substitutes tend to have inelastic demand.", false, "Easy switching makes demand elastic."]]),
    mc("4.2-05", 1, [
      { q: "Which product probably has the most inelastic demand?", a: ["Insulin for people with diabetes", "A necessity with no substitute."],
        d: [["One brand of potato chips", "Many substitutes."], ["A movie ticket", "Many other ways to spend an evening."]] }]),
    tf("4.2-06", 1, [
      ["Pricing power is the ability to raise prices without losing many customers.", true, "It protects margins."],
      ["Pricing power means a company sells at the lowest price in its market.", false, "It's about raising prices without losing buyers."]]),
    gen("4.2-07", 1, function (R) {
      var p = R.pick([5, 10, 20]), q = -R.pick([2, 4, 5, 10, 15, 25, 30]), rc = ((1 + p / 100) * (1 + q / 100) - 1) * 100, right = sp(rc);
      return { q: "A shop raises prices " + p + "% and sells " + Math.abs(q) + "% fewer items. About how does its revenue change?",
        a: [right, "(1 + " + p + "%) × (1 − " + Math.abs(q) + "%) − 1 ≈ " + right + "."],
        d: R.uniq(right, [[sp(p), "That ignores the lost sales."], [sp(q), "That ignores the higher price."], [sp(p + q), "Close, but multiply rather than add: " + right + "."], [sp(-rc), "Check the direction."]]).slice(0, 3) };
    }),
    mc("4.2-08", 1, [
      { q: "A toll bridge is the only crossing for 30 miles. A friend says raising the toll will lose it revenue. Why might the friend be wrong?", a: ["With no good substitute, demand is inelastic: traffic barely falls, so revenue rises", "Raising prices loses revenue only when demand is elastic."],
        d: [["They aren't: raising prices always loses revenue", "Not when buyers have few alternatives."], ["Tolls don't count as revenue", "They're exactly its revenue."]] }]),
    tf("4.2-09", 1, [
      ["A strong brand can give a company pricing power.", true, "Customers stay even when prices rise."],
      ["Brands never affect how customers react to prices.", false, "Brands can make demand less elastic."]]),
    mc("4.2-10", 1, [
      { q: "A gym raises its membership fee 20% and loses 5% of its members. What happens to its revenue?", a: ["Rises about 14%", "1.20 × 0.95 = 1.14."],
        d: [["Falls 5%", "The higher fee more than makes up for it."], ["Rises 20%", "It lost some members."]] }]),
    tf("4.2-11", 1, [
      ["Gas demand is fairly inelastic in the short run, because people still need to get to work.", true, "They can't cut back quickly."],
      ["People stop driving entirely when gas prices rise slightly.", false, "Demand barely moves in the short run."]]),
    mc("4.2-12", 1, [
      { q: "Where does pricing power show up most clearly in a company's numbers?", a: ["In steady or rising margins even when its costs rise", "It passes costs on to customers."],
        d: [["In its share count", "That's about dilution."], ["In how many offices it has", "That's not a sign of pricing power."]] }]),
    tf("4.2-13", 1, [
      ["Switching costs, like the hassle of moving all your data, can make demand less elastic.", true, "Customers stay put."],
      ["Switching costs make customers leave faster.", false, "They make customers stay."]]),
    gen("4.2-14", 1, function (R) {
      var p = R.pick([5, 10, 20]), q = R.pick([2, 4, 5, 8, 10, 15, 20, 30, 40]), e = q / p, right = "−" + k2(e);
      return { q: "A price rises " + p + "% and the amount sold falls " + q + "%. What's the price elasticity of demand (% change in quantity ÷ % change in price)?",
        a: [right, "−" + q + "% ÷ " + p + "% = " + right + (e < 1 ? ": inelastic." : e > 1 ? ": elastic." : ".")],
        d: R.uniq(right, [["−" + k2(p / q), "That's upside down."], [k2(e), "Quantity fell, so it's negative."], ["−" + k2(e * 2), "Recompute: −" + q + " ÷ " + p + "."]]).slice(0, 3) };
      function k2(x) { return String(Math.round(x * 100) / 100); }
    }),
    tf("4.2-15", 1, [
      ["Necessities tend to have less elastic demand than luxuries.", true, "People keep buying what they need."],
      ["Necessities tend to have more elastic demand than luxuries.", false, "People keep buying necessities."]]),
    mc("4.2-16", 1, [
      { q: "In January 2026 data, which U.S. industry had the higher average operating margin?", a: ["Tobacco, about 44%", "Strong pricing power."],
        d: [["Grocery, about 2%", "Grocers face many substitutes and price-shopping customers."], ["They were the same", "They were very different."]] }]),

    // ---------- Level 2: Applied ----------
    sc("4.2-20", 2, [
      { s: "A campus coffee shop sells 1,000 cups a week at $4.00. It raises the price to $4.40 and sells 960 cups.",
        p: [{ q: "What was weekly revenue before?", a: ["$4,000", "1,000 × $4.00."], d: [["$4,224", "That's after."], ["$4,400", "That uses the new price with the old cups."]] },
            { q: "What's weekly revenue after?", a: ["$4,224", "960 × $4.40."], d: [["$4,000", "That's before."], ["$3,840", "That uses the old price."]] },
            { q: "Is demand elastic or inelastic here?", a: ["Inelastic: cups fell 4% while the price rose 10%", "Revenue rose 5.6%."], d: [["Elastic", "Buyers barely cut back."], ["Neither", "It's inelastic."]] }] }]),
    gen("4.2-21", 2, function (R) {
      var aWins = Math.random() < 0.5, pr = R.pick([10, 20]), qa = aWins ? R.pick([2, 4, 5]) : R.pick([15, 25, 30]), qb = aWins ? R.pick([15, 25, 30]) : R.pick([2, 4, 5]);
      var ra = ((1 + pr / 100) * (1 - qa / 100) - 1) * 100, rb = ((1 + pr / 100) * (1 - qb / 100) - 1) * 100, right = aWins ? "Company A" : "Company B";
      return { q: "Both raise prices " + pr + "%. Company A then sells " + qa + "% less; Company B sells " + qb + "% less. Which has more pricing power?",
        a: [right, "Revenue: A " + sp(ra) + ", B " + sp(rb) + ". Its customers barely cut back."],
        d: [[aWins ? "Company B" : "Company A", "Its customers cut back more: revenue A " + sp(ra) + ", B " + sp(rb) + "."], ["They're the same: same price rise", "Customers reacted differently."]] };
    }),
    tf("4.2-22", 2, [
      ["Companies with pricing power can protect their margins during inflation.", true, "They pass rising costs on."],
      ["Inflation squeezes every company's margins equally.", false, "Pricing power protects some."]]),
    gen("4.2-23", 2, function (R) {
      var pg = R.pick([2, 3, 4, 5, 6, 8]), vg = R.pick([-4, -2, -1, 1, 2, 3, 5]), right = sp(pg + vg);
      return { q: "A company's sales rose because of price increases of " + pg + "% and a volume change of " + sp(vg) + ". Roughly what was its total sales growth?",
        a: [right, "Price + volume ≈ " + pg + "% " + (vg < 0 ? "− " + Math.abs(vg) : "+ " + vg) + "% = " + right + "."],
        d: R.uniq(right, [[sp(pg), "Include the volume change."], [sp(vg), "Include the price increase."], [sp(pg - vg), "Add the volume change, with its sign."], [sp(pg + vg + 3), "Recompute: price change + volume change."]]).slice(0, 3) };
    }),
    mc("4.2-24", 2, [
      { q: "A company raised prices 6% and volumes fell only 1%. What does that suggest?", a: ["It has pricing power: customers mostly accepted the increase", "Sales grew about 5%."],
        d: [["Customers are leaving in droves", "Volume fell only 1%."], ["Its prices were cut", "They were raised."]] }]),
    tf("4.2-25", 2, [
      ["Demand often becomes more elastic over time, as buyers find substitutes.", true, "Short-run stickiness fades."],
      ["Demand never changes how it reacts to price.", false, "Over time buyers adjust."]]),
    gen("4.2-26", 2, function (R) {
      var cut = R.pick([10, 20]), q = R.pick([5, 10, 30, 40, 50]), rc = ((1 - cut / 100) * (1 + q / 100) - 1) * 100, right = sp(rc);
      return { q: "A store cuts prices " + cut + "% and sells " + q + "% more. About how does its revenue change?",
        a: [right, "(1 − " + cut + "%) × (1 + " + q + "%) − 1 ≈ " + right + (rc > 0 ? ": demand is elastic, so the cut paid off." : ": demand is inelastic, so the cut lost revenue.")],
        d: R.uniq(right, [[sp(q), "That ignores the lower price."], [sp(-cut), "That ignores the extra sales."], [sp(-rc), "Check the direction."]]).slice(0, 3) };
    }),
    mc("4.2-27", 2, [
      { q: "Why do many software companies raise prices each year with few customers leaving?", a: ["Switching to another system is costly and disruptive", "High switching costs make demand inelastic."],
        d: [["Their software has many identical rivals", "That would make demand elastic."], ["Customers don't notice prices", "They notice; switching is just hard."]] }]),
    tf("4.2-28", 2, [
      ["If demand is elastic, cutting the price can raise revenue.", true, "Sales rise by a bigger percentage than the price falls."],
      ["Cutting the price always lowers revenue.", false, "Not when demand is elastic."]]),
    mc("4.2-29", 2, [
      { q: "A grocery chain tries to raise prices 5% while rivals don't. What's likely?", a: ["Many shoppers switch to rivals: demand for one chain is elastic", "Lots of close substitutes."],
        d: [["Shoppers stay put and pay more", "They have easy alternatives."], ["Rival chains must raise prices by law", "They choose their own prices."]] }]),
    gen("4.2-30", 2, function (R) {
      var p = R.pick([10, 20, 50]), q0 = R.int(2, 10) * 100, up = R.pick([10, 20]), down = R.pick([2, 5, 10, 25, 30]), q1 = Math.round(q0 * (1 - down / 100)), p1 = p * (1 + up / 100);
      var r0 = p * q0, r1 = p1 * q1, right = r1 > r0 ? "Higher" : "Lower";
      if (r1 === r0) { q1 -= 1; r1 = p1 * q1; right = "Lower"; }
      return { q: "A product sells " + R.count(q0) + " units at $" + p + ". At $" + k(p1) + " it would sell " + R.count(q1) + ". Is revenue at the higher price higher or lower?",
        a: [right, "Before: " + R.money(r0, 0) + "; after: " + R.money(r1, 0) + "."],
        d: [[right === "Higher" ? "Lower" : "Higher", "Before: " + R.money(r0, 0) + "; after: " + R.money(r1, 0) + "."], ["The same", "Work out price × quantity for each."]] };
    }),
    tf("4.2-31", 2, [
      ["A company's pricing power can fade if new rivals or substitutes appear.", true, "More choices make demand more elastic."],
      ["Pricing power, once gained, is permanent.", false, "New substitutes can erode it."]]),
    mc("4.2-32", 2, [
      { q: "An airline raises fares 15% on a route where two rivals fly the same times at the old fare. What's likely?", a: ["It loses many passengers: demand for one airline's seat is elastic", "Close substitutes."],
        d: [["Passengers pay the higher fare happily", "They have identical alternatives."], ["Revenue certainly rises", "It's likely to fall."]] }]),
    tf("4.2-33", 2, [
      ["Pricing power is one reason some industries keep fat margins while others stay thin.", true, "Tobacco vs grocery."],
      ["Every industry has the same pricing power.", false, "It varies a lot."]]),
    sc("4.2-34", 2, [
      { s: "A streaming service has 10 million subscribers at $10 a month. It raises the price to $12, and 500,000 subscribers cancel.",
        p: [{ q: "What's monthly revenue before?", a: ["$100 million", "10m × $10."], d: [["$114 million", "That's after."], ["$120 million", "That uses the new price with the old subscribers."]] },
            { q: "What's monthly revenue after?", a: ["$114 million", "9.5m × $12."], d: [["$100 million", "That's before."], ["$95 million", "That uses the old price."]] },
            { q: "What does that suggest?", a: ["Demand is inelastic: the price rise paid off", "20% higher price, 5% fewer subscribers."], d: [["Demand is elastic", "Subscribers barely cut back."], ["The price rise failed", "Revenue rose 14%."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("4.2-40", 3, function (R) {
      var e = R.pick([1.25, 1.5, 2, 2.5, 4, 5]), right = k(100 / e) + "%";
      return { q: "For a profit-maximizing company, (price − marginal cost) ÷ price = 1 ÷ |elasticity|. If its demand elasticity is −" + e + ", what's its markup as a share of price?",
        a: [right, "1 ÷ " + e + " = " + right + ". Less elastic demand allows a bigger markup."],
        d: R.uniq(right, [[k(e * 10) + "%", "Divide 1 by the elasticity."], [k(100 - 100 / e) + "%", "That's marginal cost's share of the price."], [k(100 / (e + 1)) + "%", "Recompute: 1 ÷ |elasticity|."]]).slice(0, 3) };
    }),
    mc("4.2-41", 3, [
      { q: "Why do analysts split a company's sales growth into price and volume?", a: ["To see whether growth comes from pricing power or from selling more", "Price-led growth with falling volume can be fragile."],
        d: [["Because regulators require it", "It's an analyst's tool."], ["Because volume never matters", "Both matter."]] }]),
    tf("4.2-42", 3, [
      ["Growth driven only by price increases while volumes keep falling can signal customers are being pushed away.", true, "It may not last."],
      ["Price-led growth is always healthier than volume-led growth.", false, "It can mean losing customers."]]),
    gen("4.2-43", 3, function (R) {
      var c = R.pick([60, 70, 75, 80]), p = 100, inf = R.pick([5, 10, 20]), nc = c * (1 + inf / 100), m0 = (p - c) / p * 100, m1 = (p - nc) / p * 100, right = k(m1) + "%";
      return { q: "A product sells for $100 and costs $" + c + " to make: a " + k(m0) + "% margin. Costs rise " + inf + "% and the company can't raise its price. What's its new margin?",
        a: [right, "Cost becomes $" + k(nc) + ": ($100 − $" + k(nc) + ") ÷ $100 = " + right + ". Without pricing power, inflation squeezes margins."],
        d: R.uniq(right, [[k(m0) + "%", "Costs rose, so the margin shrinks."], [k(m0 - inf) + "%", "The cost rise is " + inf + "% of the cost, not of the price."], [k(m0 * (1 - inf / 100)) + "%", "Recompute: (price − new cost) ÷ price."]]).slice(0, 3) };
    }),
    sc("4.2-44", 3, [
      { s: "A consumer brand reports: sales +7%, made up of price +9% and volume −2%. Its gross margin held steady while ingredient costs rose 8%.",
        p: [{ q: "What does price +9% with volume −2% suggest?", a: ["Strong pricing power: customers mostly accepted the increase", "Volume barely fell."], d: [["Weak pricing power", "Most customers stayed."], ["Nothing about pricing", "That's exactly what it shows."]] },
            { q: "Why did the gross margin hold despite higher costs?", a: ["Price rises passed the cost increase on to customers", "That's pricing power at work."], d: [["Costs actually fell", "They rose 8%."], ["Volume grew", "Volume fell."]] },
            { q: "What's the risk to watch?", a: ["If volumes keep falling, customers may be trading down to cheaper brands", "Pricing power has limits."], d: [["None: price rises can go on forever", "Customers eventually switch."], ["Margins rising too fast", "Volume loss is the risk here."]] }] }]),
    tf("4.2-45", 3, [
      ["Companies with high switching costs often show net revenue retention above 100%: existing customers pay more each year.", true, "Pricing power plus upselling."],
      ["High switching costs make customers spend less each year.", false, "They usually make spending sticky."]]),
    mc("4.2-46", 3, [
      { q: "Which pair best shows a company has lasting pricing power?", a: ["Margins held through several cost spikes, with stable volumes", "Repeated, not one-off."],
        d: [["One quarter of high prices", "One quarter isn't lasting."], ["The highest prices in its industry", "High prices alone don't show customers will stay."]] }]),
    gen("4.2-47", 3, function (R) {
      var e = R.pick([0.2, 0.4, 0.5, 0.8]), pr = R.pick([5, 10, 15]), q = e * pr, rc = ((1 + pr / 100) * (1 - q / 100) - 1) * 100, right = sp(rc);
      return { q: "Demand for a product has an elasticity of −" + e + ". The company raises its price " + pr + "%. About how does revenue change?",
        a: [right, "Quantity falls " + k(q) + "% (" + e + " × " + pr + "%); revenue ≈ (1 + " + pr + "%) × (1 − " + k(q) + "%) − 1 = " + right + "."],
        d: R.uniq(right, [[sp(pr), "Quantity falls too."], [sp(-q), "The price rose too."], [sp(-rc), "Check the direction: demand is inelastic."]]).slice(0, 3) };
    }),
    tf("4.2-48", 3, [
      ["A single company usually faces more elastic demand than its industry as a whole.", true, "Customers can switch to a rival, not just stop buying."],
      ["A single company always faces less elastic demand than its whole industry.", false, "Rivals make each company's demand more elastic."]]),
    mc("4.2-49", 3, [
      { q: "On an earnings call, management says: \"We took pricing and saw minimal elasticity.\" What does that mean?", a: ["They raised prices and volumes barely fell", "Desk shorthand for pricing power."],
        d: [["They cut prices", "\"Took pricing\" means raised prices."], ["Customers left in large numbers", "\"Minimal elasticity\" means they didn't."]] }]),
    tf("4.2-50", 3, [
      ["Discount retailers often have thin margins because their customers are very price-sensitive.", true, "Elastic demand limits markups."],
      ["Price-sensitive customers allow fat margins.", false, "They limit markups."]]),
    mc("4.2-51", 3, [
      { q: "A drug company's patent expires and cheap copies (generics) launch. What happens to the original drug's pricing power?", a: ["It collapses: close substitutes now exist", "Demand becomes very elastic."],
        d: [["It rises", "Substitutes reduce it."], ["Nothing changes", "Substitutes change everything."]] }])
  ]);
})(window.P0Bank);
