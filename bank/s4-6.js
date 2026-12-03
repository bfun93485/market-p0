/* Question bank, skill 4.6: Fixed costs and operating leverage (D44, D59). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Contribution per unit = price − variable cost; break-even units = fixed costs ÷ contribution per unit. Degree of operating
   leverage (DOL) = % change in operating profit ÷ % change in sales = total contribution ÷ operating profit. Gym example:
   $80k fixed, $100k revenue, ~no variable cost → profit $20k, DOL 5; sales ±10% → profit ±50%. Sunny Cup: $4 coffee, $1.20
   of beans, milk and cup (its cost of goods is 30% of sales) → $2.80 contribution. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function c2(R, x) { return R.money(x, 2); }
  function k(x) { return String(Math.round(x * 10) / 10); }
  var COSTS = [["Rent on the shop", "Fixed"], ["Coffee beans", "Variable"], ["Paper cups", "Variable"], ["The manager's salary", "Fixed"],
    ["Delivery fees per order", "Variable"], ["Insurance on the building", "Fixed"], ["Packaging for each item", "Variable"], ["Software licence paid yearly", "Fixed"],
    ["Card-payment fees on each sale", "Variable"], ["Interest on equipment loans", "Fixed"]];
  B.add("4.6", [
    // ---------- Level 1: Foundation ----------
    gen("4.6-01", 1, function (R) {
      var c = R.pick(COSTS), right = c[1] === "Fixed" ? "Fixed: it stays the same whatever is sold" : "Variable: it rises and falls with each sale";
      return { q: "For a coffee shop, is this cost fixed or variable? " + c[0] + ".",
        a: [right, c[1] === "Fixed" ? "It doesn't change with the number of cups." : "More cups, more of this cost."],
        d: [[c[1] === "Fixed" ? "Variable: it rises and falls with each sale" : "Fixed: it stays the same whatever is sold", "Ask: does it change with each cup sold?"], ["Neither: it isn't a cost", "It's a cost."]] };
    }),
    tf("4.6-02", 1, [
      ["Fixed costs stay the same whatever a business sells, at least for a while.", true, "Like rent."],
      ["Fixed costs rise with every sale.", false, "That's variable costs."]]),
    gen("4.6-03", 1, function (R) {
      var p = R.pick([5, 8, 10, 12, 20, 25]), v = Math.round(p * R.pick([0.2, 0.3, 0.4, 0.5, 0.6]) * 100) / 100, right = c2(R, p - v);
      return { q: "An item sells for $" + p + " and its variable cost is " + c2(R, v) + ". What's its contribution?",
        a: [right, "$" + p + " − " + c2(R, v) + " = " + right + ", toward fixed costs and profit."],
        d: R.uniq(right, [[c2(R, p + v), "Subtract the variable cost."], [c2(R, v), "That's the variable cost."], [c2(R, p), "That's the price."]]).slice(0, 3) };
    }),
    tf("4.6-04", 1, [
      ["When most costs are fixed, profit swings more than sales.", true, "That's operating leverage."],
      ["When most costs are fixed, profit moves exactly in line with sales.", false, "It swings more."]]),
    gen("4.6-05", 1, function (R) {
      var cont = R.pick([2, 4, 5, 6, 8, 10, 20]), units = R.pick([1000, 2000, 2500, 5000, 10000]), fc = cont * units, right = R.count(units) + " items";
      return { q: "Fixed costs are " + m(R, fc) + " a year and each item contributes $" + cont + ". How many items must be sold to break even?",
        a: [right, m(R, fc) + " ÷ $" + cont + " = " + right + "."],
        d: R.uniq(right, [[R.count(fc * cont) + " items", "Divide, don't multiply."], [R.count(units * 2) + " items", "Recompute: fixed costs ÷ contribution."], [R.count(Math.round(units / 2)) + " items", "Recompute: fixed costs ÷ contribution."]]).slice(0, 3) };
    }),
    mc("4.6-06", 1, [
      { q: "What is the break-even point?", a: ["The sales level where contributions exactly cover fixed costs", "No profit, no loss."],
        d: [["The day a company was founded", "It's about sales."], ["The highest price customers will pay", "That's about pricing."]] }]),
    tf("4.6-07", 1, [
      ["Operating leverage works in both directions: profits rise fast in good times and fall fast in bad ones.", true, "It amplifies both ways."],
      ["Operating leverage only helps profits.", false, "It cuts both ways."]]),
    mc("4.6-08", 1, [
      { q: "A gym's costs are mostly fixed: rent and staff. Sales fall 10%. A friend expects profit to fall 10% too. What's more likely?", a: ["Profit falls by much more than 10%, because the fixed costs don't shrink", "That's operating leverage working in reverse."],
        d: [["Profit falls exactly 10%", "Only if all costs shrank with sales."], ["Profit rises", "Lower sales with the same costs means lower profit."]] }]),
    tf("4.6-09", 1, [
      ["Software companies often have high operating leverage: big costs to build, almost nothing per extra copy.", true, "Mostly fixed costs."],
      ["Each extra copy of software costs a lot to make.", false, "It costs almost nothing."]]),
    mc("4.6-10", 1, [
      { q: "Why are airline profits so volatile?", a: ["Planes, crews and airports are mostly fixed costs", "Small changes in passengers swing profit."],
        d: [["Airlines have no fixed costs", "They have huge ones."], ["Ticket prices never change", "They change a lot."]] }]),
    tf("4.6-11", 1, [
      ["Contribution per item is the price minus the variable cost.", true, "What's left to cover fixed costs."],
      ["Contribution per item is the price plus the fixed cost.", false, "Price minus variable cost."]]),
    mc("4.6-12", 1, [
      { q: "Sunny Cup sells a coffee for $4; beans, milk and cup cost $1.20. What does each cup contribute?", a: ["$2.80", "$4.00 − $1.20."],
        d: [["$5.20", "Subtract the variable cost."], ["$1.20", "That's the variable cost."]] }]),
    tf("4.6-13", 1, [
      ["A business with mostly variable costs tends to have steadier profits.", true, "Costs fall when sales fall."],
      ["Businesses with mostly variable costs have the wildest profit swings.", false, "Fixed costs cause the swings."]]),
    mc("4.6-14", 1, [
      { q: "A gym's revenue falls, but its rent, staff and equipment costs stay the same. What happens to its profit?", a: ["It falls by more than revenue, in percentage terms", "Fixed costs don't shrink."],
        d: [["It falls by exactly the same percentage", "Costs didn't fall with it."], ["It rises", "Revenue fell."]] }]),
    tf("4.6-15", 1, [
      ["Below the break-even point, a business makes a loss.", true, "Contributions don't cover fixed costs."],
      ["Below break-even, a business still makes a profit.", false, "It makes a loss."]]),
    gen("4.6-16", 1, function (R) {
      var fc = R.pick([60, 70, 80, 90]) * 1000, rev = 100000, drop = R.pick([5, 10, 20]), p0 = rev - fc, p1 = rev * (1 - drop / 100) - fc, ch = Math.round((p1 - p0) / p0 * 1000) / 10, right = (ch > 0 ? "+" : "−") + Math.abs(ch) + "%";
      return { q: "A business has " + m(R, fc) + " of fixed costs, almost no variable costs, and " + m(R, rev) + " of revenue. Revenue falls " + drop + "%. By how much does profit change?",
        a: [right, "Profit goes from " + m(R, p0) + " to " + R.money(p1, 0) + ": " + right + "."],
        d: R.uniq(right, [["−" + drop + "%", "Fixed costs don't fall, so profit falls by more."], ["0%", "Revenue fell while costs stayed."], ["−" + Math.round(drop / 2) + "%", "Recompute: new profit vs old."]]).slice(0, 3) };
    }),

    // ---------- Level 2: Applied ----------
    sc("4.6-20", 2, [
      { s: "A gym has $80,000 a month of fixed costs, almost no variable costs, and $100,000 of monthly revenue.",
        p: [{ q: "What's its monthly profit?", a: ["$20,000", "$100,000 − $80,000."], d: [["$100,000", "That's revenue."], ["$80,000", "That's the fixed costs."]] },
            { q: "If revenue rises 10%, what's the profit?", a: ["$30,000: up 50%", "$110,000 − $80,000."], d: [["$22,000: up 10%", "Costs didn't rise."], ["$20,000", "Revenue rose."]] },
            { q: "If revenue falls 10%, what's the profit?", a: ["$10,000: down 50%", "$90,000 − $80,000."], d: [["$18,000: down 10%", "Costs didn't fall."], ["$20,000", "Revenue fell."]] }] }]),
    gen("4.6-21", 2, function (R) {
      var cont = R.pick([100, 120, 150, 200]) * 1000, op = cont * R.pick([0.1, 0.2, 0.25, 0.5]), dol = cont / op, right = k(dol);
      return { q: "A business's total contribution is " + m(R, cont) + " and its operating profit is " + m(R, op) + ". What's its degree of operating leverage (contribution ÷ operating profit)?",
        a: [right, m(R, cont) + " ÷ " + m(R, op) + " = " + right + ": a 1% change in sales moves operating profit about " + right + "%."],
        d: R.uniq(right, [[k(op / cont), "That's upside down."], [k(dol * 2), "Recompute: contribution ÷ profit."], [k(dol + 1), "Recompute: contribution ÷ profit."]]).slice(0, 3) };
    }),
    tf("4.6-22", 2, [
      ["With an operating leverage of 5, a 10% fall in sales cuts operating profit by about 50%.", true, "5 × 10%."],
      ["With an operating leverage of 5, a 10% fall in sales cuts profit by 2%.", false, "Multiply: 5 × 10% = 50%."]]),
    gen("4.6-23", 2, function (R) {
      var dol = R.pick([2, 3, 4, 5, 8]), s = R.pick([5, 10, 20]), up = Math.random() < 0.5, ch = dol * s, right = (up ? "+" : "−") + ch + "%";
      return { q: "A company's degree of operating leverage is " + dol + ". Its sales " + (up ? "rise" : "fall") + " " + s + "%. About how much does its operating profit change?",
        a: [right, dol + " × " + s + "% = " + ch + "%."],
        d: R.uniq(right, [[(up ? "+" : "−") + s + "%", "Profit moves more than sales."], [(up ? "−" : "+") + ch + "%", "Check the direction."], [(up ? "+" : "−") + k(s / dol) + "%", "Multiply, don't divide."]]).slice(0, 3) };
    }),
    mc("4.6-24", 2, [
      { q: "Which business probably has the lowest operating leverage?", a: ["A reseller that buys each item just before selling it", "Its costs are mostly variable."],
        d: [["A chip factory", "Huge fixed costs."], ["A software company", "Mostly fixed costs."]] }]),
    tf("4.6-25", 2, [
      ["In a recovery, high operating leverage can make profits jump much faster than sales.", true, "Why recovery pitches love it."],
      ["Operating leverage makes profits recover more slowly than sales.", false, "It makes them recover faster."]]),
    gen("4.6-26", 2, function (R) {
      var p = R.pick([10, 20, 40, 50]), v = p * R.pick([0.4, 0.5, 0.6]), fc = R.pick([20, 30, 50, 60]) * 1000, n = R.pick([2000, 3000, 4000, 5000]), prof = (p - v) * n - fc;
      if (prof === 0) { n += 1000; prof = (p - v) * n - fc; }
      var right = (prof < 0 ? "A loss of " + m(R, -prof) : "A profit of " + m(R, prof));
      return { q: "Price $" + p + "; variable cost $" + k(v) + " an item; fixed costs " + m(R, fc) + "; " + R.count(n) + " items sold. What's the result?",
        a: [right, "Contribution $" + k(p - v) + " × " + R.count(n) + " = " + m(R, (p - v) * n) + "; minus fixed costs = " + (prof < 0 ? "−" : "") + m(R, Math.abs(prof)) + "."],
        d: R.uniq(right, [["A profit of " + m(R, p * n - fc), "Take off the variable costs too."], [(prof < 0 ? "A profit of " + m(R, -prof) : "A loss of " + m(R, prof)), "Check the sign."], ["A profit of " + m(R, (p - v) * n), "Take off the fixed costs."]]).slice(0, 3) };
    }),
    mc("4.6-27", 2, [
      { q: "An analyst talks about \"incremental margins\". What does that mean?", a: ["The extra operating profit earned on each extra dollar of sales", "Change in profit ÷ change in sales."],
        d: [["The margin on the first sale ever", "It's about the next sales."], ["A tax rate", "It's about profit."]] }]),
    tf("4.6-28", 2, [
      ["A company can lower its break-even point by turning fixed costs into variable ones, for example by renting equipment by the hour.", true, "Less fixed cost to cover."],
      ["Turning fixed costs into variable ones raises the break-even point.", false, "It lowers it."]]),
    gen("4.6-29", 2, function (R) {
      var fc = R.pick([40, 60, 80, 100, 120]) * 1000, cm = R.pick([20, 25, 40, 50, 60]), be = fc / (cm / 100), right = m(R, be);
      return { q: "Fixed costs are " + m(R, fc) + " a year and each dollar of sales contributes " + cm + " cents. What sales does the business need to break even?",
        a: [right, m(R, fc) + " ÷ " + (cm / 100) + " = " + right + "."],
        d: R.uniq(right, [[m(R, fc * cm / 100), "Divide by the contribution margin, don't multiply."], [m(R, fc), "Each dollar only covers " + cm + " cents."], [m(R, fc / (1 - cm / 100)), "Use the contribution, not the variable cost share."]]).slice(0, 3) };
    }),
    tf("4.6-30", 2, [
      ["Two companies with the same sales and profit can react very differently to a downturn if one has more fixed costs.", true, "Operating leverage differs."],
      ["Same sales and profit means the same reaction to any downturn.", false, "Cost structure matters."]]),
    mc("4.6-31", 2, [
      { q: "A hotel is 50% full. Each extra guest costs little to serve. What happens to profit as occupancy rises to 80%?", a: ["It rises sharply, because most costs are fixed", "Extra guests are mostly profit."],
        d: [["It rises in line with guests", "Costs barely rise."], ["It falls", "Revenue rises with little extra cost."]] }]),
    tf("4.6-32", 2, [
      ["High operating leverage plus a lot of debt makes a company especially risky in a downturn.", true, "Both amplify losses."],
      ["Debt and fixed costs cancel each other's risk out.", false, "They add up."]]),
    mc("4.6-33", 2, [
      { q: "Why might a chipmaker's profits fall faster than its sales in a slump?", a: ["Its huge factories cost the same whether they run full or half-empty", "High fixed costs."],
        d: [["Chips get more expensive to make in a slump", "Fixed costs are the issue."], ["It has no fixed costs", "It has huge ones."]] }]),
    sc("4.6-34", 2, [
      { s: "Two bakeries each sell $500,000 a year and earn $50,000. Bakery A owns its ovens and pays fixed salaries: fixed costs $350,000. Bakery B rents ovens by the hour and pays staff per batch: fixed costs $50,000.",
        p: [{ q: "Sales fall 20%. Which bakery's profit falls more?", a: ["Bakery A", "Most of its costs don't fall with sales."], d: [["Bakery B", "Its costs fall with sales."], ["They fall equally", "Their cost structures differ."]] },
            { q: "In a boom, sales rise 20%. Which gains more?", a: ["Bakery A", "Extra sales are mostly profit."], d: [["Bakery B", "Its costs rise with sales."], ["They gain equally", "Operating leverage differs."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("4.6-40", 3, function (R) {
      var rev = 1000, v = R.pick([30, 40, 50]), fc = R.pick([300, 350, 400]), s = R.pick([10, 20]), cont0 = rev * (1 - v / 100), op0 = cont0 - fc;
      if (op0 <= 0) { fc = Math.round(cont0 * 0.7); op0 = cont0 - fc; }
      var op1 = rev * (1 + s / 100) * (1 - v / 100) - fc, ch = Math.round((op1 - op0) / op0 * 1000) / 10, right = "+" + ch + "%";
      return { q: "Revenue $1,000,000; variable costs " + v + "% of revenue; fixed costs " + m(R, fc * 1000) + ". If revenue rises " + s + "%, by about how much does operating profit rise?",
        a: [right, "Operating profit goes from " + m(R, op0 * 1000) + " to " + m(R, op1 * 1000) + "."],
        d: R.uniq(right, [["+" + s + "%", "Fixed costs don't rise, so profit rises faster."], ["+" + k(s * (1 - v / 100)) + "%", "Profit grows faster than sales, not slower."], ["+" + k(ch / 2) + "%", "Recompute the new operating profit."]]).slice(0, 3) };
    }),
    mc("4.6-41", 3, [
      { q: "Why do recovery pitches often lean on \"high incremental margins\"?", a: ["As sales come back, much of each extra dollar falls to profit", "Operating leverage in reverse."],
        d: [["Because costs always vanish in a recovery", "Fixed costs remain."], ["Because margins don't matter", "They're the point."]] }]),
    tf("4.6-42", 3, [
      ["Operating leverage is highest just above break-even, where profit is small compared with contribution.", true, "A small profit base swings a lot."],
      ["Operating leverage is highest when profit is very large compared with contribution.", false, "It's highest near break-even."]]),
    sc("4.6-43", 3, [
      { s: "An airline's revenue is $10 billion. Variable costs (fuel, fees) are 40% of revenue; fixed costs are $5.5 billion.",
        p: [{ q: "What's its operating profit?", a: ["$0.5 billion", "$6bn contribution − $5.5bn fixed."], d: [["$4.5 billion", "Take off the fixed costs."], ["$6 billion", "That's the contribution."]] },
            { q: "What's its degree of operating leverage?", a: ["12", "$6bn ÷ $0.5bn."], d: [["1.2", "Recompute: contribution ÷ profit."], ["0.08", "That's upside down."]] },
            { q: "If revenue falls 5%, about what happens to operating profit?", a: ["It falls about 60%", "12 × 5%."], d: [["It falls 5%", "Leverage multiplies the fall."], ["It rises", "Revenue fell."]] }] }]),
    tf("4.6-44", 3, [
      ["Companies sometimes cut fixed costs in a downturn, such as closing sites, but that often takes time and money.", true, "Fixed costs are sticky."],
      ["Fixed costs can always be cut overnight for free.", false, "They're sticky."]]),
    mc("4.6-45", 3, [
      { q: "Which kind of business usually trades at a lower P/E at the top of a boom?", a: ["A high operating leverage, cyclical one, whose profit is at a peak", "Investors expect profits to fall back."],
        d: [["A steady subscription business", "Its profits don't swing as much."], ["A regulated utility", "Its profits are steady."]] }]),
    gen("4.6-46", 3, function (R) {
      var fc = R.pick([200, 300, 400]) * 1000, p = R.pick([50, 80, 100]), v = p * R.pick([0.4, 0.5, 0.6]), n = Math.ceil(fc / (p - v)), right = R.count(n);
      return { q: "A business sells an item at $" + p + " with a variable cost of $" + k(v) + ". Fixed costs are " + m(R, fc) + ". What's the break-even number of items (round up)?",
        a: [right, m(R, fc) + " ÷ $" + k(p - v) + " ≈ " + right + "."],
        d: R.uniq(right, [[R.count(Math.ceil(fc / p)), "Use the contribution (price − variable cost), not the price."], [R.count(Math.ceil(fc / v)), "Use the contribution, not the variable cost."], [R.count(n * 2), "Recompute: fixed costs ÷ contribution."]]).slice(0, 3) };
    }),
    tf("4.6-47", 3, [
      ["A business near its break-even point is very sensitive to small changes in sales.", true, "Small profit, big swings."],
      ["A business near break-even barely notices changes in sales.", false, "It's very sensitive."]]),
    mc("4.6-48", 3, [
      { q: "Hotels, airlines and gyms share what trait that makes their profits volatile?", a: ["High fixed costs and a perishable product: an empty room, seat or slot can't be sold later", "High operating leverage."],
        d: [["Mostly variable costs", "Their costs are mostly fixed."], ["Fixed prices set by law", "Prices move."]] }]),
    tf("4.6-49", 3, [
      ["Outsourcing production can lower a company's operating leverage by turning fixed costs into variable costs.", true, "Pay per unit instead."],
      ["Outsourcing always raises operating leverage.", false, "It usually lowers it."]]),
    mc("4.6-50", 3, [
      { q: "A company's operating leverage is 6 and analysts expect sales to fall 8%. What should they expect for operating profit?", a: ["A fall of roughly 48%", "6 × 8%."],
        d: [["A fall of 8%", "Leverage multiplies it."], ["A fall of about 1.3%", "Multiply, don't divide."]] }]),
    tf("4.6-51", 3, [
      ["A software company's margins can rise a lot as it grows, because extra customers cost little to serve.", true, "Operating leverage on the way up."],
      ["Software margins can never rise as the company grows.", false, "They often rise with scale."]])
  ]);
})(window.P0Bank);
