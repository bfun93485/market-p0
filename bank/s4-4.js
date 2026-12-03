/* Question bank, skill 4.4: Porter's five forces (D44, D58). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Michael E. Porter, "The Five Competitive Forces That Shape Strategy", Harvard Business Review, January 2008 (updating
   his 1979 article): rivalry among existing competitors, threat of new entrants, threat of substitutes, bargaining power of
   buyers, bargaining power of suppliers; industry structure, not growth, drives long-run profitability. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  var F = { riv: "Rivalry among existing competitors", ent: "The threat of new entrants", sub: "The threat of substitutes", buy: "The bargaining power of buyers", sup: "The bargaining power of suppliers" };
  var SCEN = [
    ["Only one company makes a chip every phone maker needs", "sup"], ["Big supermarket chains demand ever-lower prices from a snack maker", "buy"],
    ["Video calls let firms skip business trips", "sub"], ["Anyone can open a food truck with a small loan", "ent"],
    ["Four similar pizza shops on one street keep cutting prices", "riv"], ["Streaming services draw viewers away from cinemas", "sub"],
    ["Pilots' unions win big pay rises from airlines", "sup"], ["Customers compare insurance prices online and switch each year", "buy"],
    ["A new app can copy a ride-hailing service city by city", "ent"], ["Two cola makers fight with discounts and ads", "riv"],
    ["The government buys almost all of a defence contractor's output", "buy"], ["Tap water and filters compete with bottled water", "sub"],
    ["A drug maker's patent blocks copies for years", "ent"], ["One port operator handles all the ships in a region", "sup"]];
  var SUM = { riv: "existing competitors fighting", ent: "newcomers joining", sub: "other ways to meet the need", buy: "customers' power", sup: "suppliers' power" };
  B.add("4.4", [
    // ---------- Level 1: Foundation ----------
    gen("4.4-01", 1, function (R) {
      var s = R.pick(SCEN), others = R.shuffle(Object.keys(F).filter(function (x) { return x !== s[1]; })).slice(0, 2);
      return { q: s[0] + ". Which of Porter's five forces is that?", a: [F[s[1]], "It's about " + SUM[s[1]] + "."],
        d: others.map(function (o) { return [F[o], "That's about " + SUM[o] + "."]; }) };
    }),
    tf("4.4-02", 1, [
      ["The threat of substitutes is one of Porter's five forces.", true, "Other ways to meet the same need."],
      ["A company's share price is one of Porter's five forces.", false, "The forces are about industry competition."]]),
    mc("4.4-03", 1, [
      { q: "Who developed the five forces framework?", a: ["Michael Porter of Harvard Business School", "First published in 1979, updated in 2008."],
        d: [["Warren Buffett", "He popularized the word \"moat\"."], ["The SEC", "It's a strategy framework, not a rule."]] }]),
    tf("4.4-04", 1, [
      ["The stronger the five forces, the more profit an industry tends to lose.", true, "Profit leaks to rivals, newcomers, customers and suppliers."],
      ["Strong forces make an industry more profitable.", false, "They drain profit."]]),
    mc("4.4-05", 1, [
      { q: "Supermarket chains buy most of a small dairy's milk and can easily switch to another dairy. Which force is strong against the dairy?", a: ["The bargaining power of buyers", "Big customers that can switch can push prices down."],
        d: [["The bargaining power of suppliers", "The supermarkets are the dairy's customers, not its suppliers."], ["The threat of substitutes", "This is about powerful customers, not other products."]] }]),
    tf("4.4-06", 1, [
      ["Barriers to entry, like patents or high start-up costs, lower the threat of new entrants.", true, "They keep newcomers out."],
      ["Barriers to entry raise the threat of new entrants.", false, "They lower it."]]),
    mc("4.4-07", 1, [
      { q: "A friend expects big profits from a fast-growing new snack category that any food company can enter cheaply. What's the problem?", a: ["Growth doesn't make an industry profitable; easy entry invites rivals that compete profits away", "Industry structure decides profits."],
        d: [["None: fast growth guarantees profits", "Growth with easy entry attracts competition."], ["Snack makers have no suppliers", "Suppliers aren't the issue here; easy entry is."]] }]),
    tf("4.4-08", 1, [
      ["A fast-growing industry can still be unprofitable if its forces are strong.", true, "Ride-hailing for years."],
      ["Every fast-growing industry is profitable.", false, "Structure matters more."]]),
    mc("4.4-09", 1, [
      { q: "Phone makers all depend on a single company for a special chip. During a shortage it raises prices sharply, and they pay. Which force is strong here?", a: ["The bargaining power of suppliers", "A sole supplier can name its price."],
        d: [["The bargaining power of buyers", "The phone makers are the buyers here, and they're weak."], ["The threat of new entrants", "This is about an existing supplier's power."]] }]),
    tf("4.4-10", 1, [
      ["Customers with many alternatives have strong bargaining power.", true, "They can walk away."],
      ["Customers with many alternatives have weak bargaining power.", false, "Alternatives give them power."]]),
    mc("4.4-11", 1, [
      { q: "Which force does \"other ways to meet the same need\" describe?", a: ["The threat of substitutes", "Like video calls for business trips."],
        d: [["Rivalry", "Rivals sell the same thing."], ["New entrants", "Entrants join the same industry."]] }]),
    tf("4.4-12", 1, [
      ["Porter argued that industry structure, not short-term factors, sets long-run profitability.", true, "The forces describe that structure."],
      ["Porter argued that the weather sets long-run profitability.", false, "He pointed to industry structure."]]),
    mc("4.4-13", 1, [
      { q: "Which industry probably faces the weakest rivalry?", a: ["One with a few firms selling clearly different products to growing demand", "Little reason to fight on price."],
        d: [["One with many firms selling identical products", "That breeds price wars."], ["One with shrinking demand and high fixed costs", "That breeds fierce rivalry."]] }]),
    tf("4.4-14", 1, [
      ["Strong brands can weaken buyers' bargaining power.", true, "Customers want that brand."],
      ["Brands always strengthen buyers' bargaining power.", false, "They usually weaken it."]]),
    gen("4.4-15", 1, function (R) {
      var s = R.pick(SCEN), right = s[1] === "ent" && /patent/.test(s[0]) ? "Weakens it: a barrier keeps newcomers out" : "Strengthens it, squeezing the industry's profits";
      var other = right.indexOf("Weakens") === 0 ? "Strengthens it, squeezing the industry's profits" : "Weakens it: a barrier keeps newcomers out";
      return { q: s[0] + ". Does that strengthen or weaken the force (" + F[s[1]].toLowerCase() + ") on the industry's profits?",
        a: [right, right.indexOf("Weakens") === 0 ? "A patent blocks copies." : "It gives " + SUM[s[1]] + " more power over profits."],
        d: [[other, "Ask who gains power here."], ["It has no effect on profits", "Every force affects profits."]] };
    }),
    mc("4.4-16", 1, [
      { q: "A campus pizza shop: new shops open easily, one cheese supplier, price-comparing students, cheap noodles, and three rivals on the block. What margins would you expect?", a: ["Thin: most forces are strong", "Profit leaks everywhere."],
        d: [["Fat: pizza is popular", "Popularity doesn't fix the structure."], ["Guaranteed high, because students eat a lot", "Demand isn't the issue."]] }]),

    // ---------- Level 2: Applied ----------
    sc("4.4-20", 2, [
      { s: "Ride-hailing: riders compare apps on each trip, drivers work for several apps at once, new rivals can launch city by city, and public transport and car ownership are alternatives.",
        p: [{ q: "Riders comparing apps on each trip is…", a: ["Strong bargaining power of buyers", "They switch easily."], d: [["Strong supplier power", "Riders are the customers."], ["A threat of substitutes", "Rival apps are the same service: that's buyer power and rivalry."]] },
            { q: "Drivers working for several apps is…", a: ["Strong bargaining power of suppliers: drivers can go where pay is best", "Drivers supply the rides."], d: [["Weak supplier power", "They can switch apps."], ["Buyer power", "Drivers are suppliers here."]] },
            { q: "What does that structure mean for profits, even with fast growth?", a: ["They're hard to keep: many forces are strong", "Structure beats growth."], d: [["Guaranteed high profits", "Growth doesn't fix the structure."], ["No effect", "The forces drain profit."]] }] }]),
    gen("4.4-21", 2, function (R) {
      var weak = Math.random() < 0.5, good = "Loyal customers, few substitutes, high barriers to entry and weak suppliers", bad = "Easy entry, many substitutes, price-shopping customers and powerful suppliers";
      var A = weak ? good : bad, Bt = weak ? bad : good, right = weak ? "Industry A" : "Industry B";
      return { q: "Industry A: " + A + ". Industry B: " + Bt + ". Which is likely to keep more profit?",
        a: [right, "Its five forces are weak."], d: [[weak ? "Industry B" : "Industry A", "Its forces are strong: profit leaks away."], ["The one that's growing faster", "Growth wasn't the question; structure decides."]] };
    }),
    tf("4.4-22", 2, [
      ["Switching costs for customers weaken buyers' bargaining power.", true, "Leaving is costly."],
      ["Switching costs make it easier for customers to leave.", false, "They make leaving harder."]]),
    mc("4.4-23", 2, [
      { q: "A snack maker sells mostly to three giant supermarket chains. Which force squeezes its margins?", a: ["The bargaining power of buyers", "A few big customers can demand low prices."],
        d: [["The threat of substitutes", "This is about who buys."], ["Supplier power", "The supermarkets are buyers."]] }]),
    tf("4.4-24", 2, [
      ["An industry needing billions of dollars to enter faces a low threat of new entrants.", true, "Capital is a barrier."],
      ["Huge start-up costs invite many new entrants.", false, "They keep entrants out."]]),
    mc("4.4-25", 2, [
      { q: "Why might a slow-growing industry still be very profitable?", a: ["Its five forces are weak: loyal customers, few substitutes, high barriers", "Structure beats growth."],
        d: [["Slow growth always means high profit", "Not always."], ["It can't be", "Some slow-growing industries are very profitable."]] }]),
    gen("4.4-26", 2, function (R) {
      var pick = R.shuffle(SCEN).slice(0, 2), s1 = pick[0], s2 = pick[1], n = 0;
      while (s1[1] === s2[1] && n++ < 20) { s2 = R.pick(SCEN); }
      var right = F[s1[1]] + " and " + F[s2[1]].charAt(0).toLowerCase() + F[s2[1]].slice(1);
      var wrongA = F[s2[1]] + " and " + F[s1[1]].charAt(0).toLowerCase() + F[s1[1]].slice(1);
      var other = R.pick(Object.keys(F).filter(function (x) { return x !== s1[1] && x !== s2[1]; }));
      return { q: "First: " + s1[0].charAt(0).toLowerCase() + s1[0].slice(1) + ". Second: " + s2[0].charAt(0).toLowerCase() + s2[0].slice(1) + ". Which forces are these, in order?",
        a: [right, "First is about " + SUM[s1[1]] + "; second about " + SUM[s2[1]] + "."],
        d: [[wrongA, "Right forces, wrong order."], [F[other] + " and " + F[s2[1]].charAt(0).toLowerCase() + F[s2[1]].slice(1), "Check the first one again."]] };
    }),
    tf("4.4-27", 2, [
      ["Pilots' and other workers' unions can act as powerful suppliers to an industry.", true, "They supply labour."],
      ["Workers can never act as suppliers in the five forces.", false, "Labour is a key input."]]),
    mc("4.4-28", 2, [
      { q: "Which change would most improve an industry's profit outlook?", a: ["A new rule that makes it much harder for newcomers to enter", "A lower threat of entry."],
        d: [["A new cheap substitute appearing", "That hurts."], ["Customers banding together to negotiate prices", "That strengthens buyers."]] }]),
    tf("4.4-29", 2, [
      ["Exit barriers, like specialized plants that can't be sold, can keep weak firms competing and intensify rivalry.", true, "They stay and cut prices."],
      ["Exit barriers make rivalry gentler.", false, "They keep capacity in the industry."]]),
    mc("4.4-30", 2, [
      { q: "What do research analysts often include when they start covering a new industry?", a: ["A five-forces style look at what drives the industry's profits", "Industry primers commonly do."],
        d: [["Only the share price chart", "They analyse the business."], ["The CEO's hobbies", "Irrelevant."]] }]),
    tf("4.4-31", 2, [
      ["A product that's a small part of a customer's costs often faces less price pressure from buyers.", true, "Buyers don't fight hard over small items."],
      ["Buyers always fight hardest over their smallest costs.", false, "They focus on big ones."]]),
    mc("4.4-32", 2, [
      { q: "Electric cars and car-sharing apps are, for traditional carmakers, mainly…", a: ["Substitutes and new entrants that threaten profits", "New ways to meet the need for transport."],
        d: [["Suppliers", "They don't supply carmakers."], ["Irrelevant", "They compete for the same customers."]] }]),
    tf("4.4-33", 2, [
      ["The five forces help explain why some industries earn high returns for decades while others don't.", true, "Structure persists."],
      ["Every industry earns the same long-run returns.", false, "Returns differ widely."]]),
    sc("4.4-34", 2, [
      { s: "A small chain sells specialty tea. Customers love its blends, few shops offer anything similar, opening a new tea shop takes years to build a following, and growers compete to sell it leaves.",
        p: [{ q: "How strong is buyers' bargaining power?", a: ["Weak: customers love its unique blends", "Few alternatives."], d: [["Strong", "Customers have few similar options."], ["It doesn't exist", "Buyers always have some power."]] },
            { q: "How strong is suppliers' bargaining power?", a: ["Weak: many growers compete to sell to it", "Many suppliers."], d: [["Strong", "Growers compete for its business."], ["It can't be judged", "Here it's weak."]] },
            { q: "What profit outlook does that suggest?", a: ["Good, as long as the forces stay weak", "Weak forces protect profit."], d: [["Poor, because tea is a slow-growing market", "Growth isn't what matters."], ["Impossible to say from the forces", "The forces point to good profits."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    mc("4.4-40", 3, [
      { q: "An analyst pitches an industry because it's \"growing 25% a year\". What's the best challenge?", a: ["What do the five forces say: can the industry keep the profits from that growth?", "Growth isn't profitability."],
        d: [["None: 25% growth guarantees returns", "Structure decides."], ["Growth is irrelevant to investors", "It matters, but isn't enough."]] }]),
    tf("4.4-41", 3, [
      ["Airlines grew for decades while earning thin margins, a classic case of strong forces.", true, "Rivalry, buyer power and powerful suppliers."],
      ["Airlines' long growth guaranteed them high margins.", false, "Their margins stayed thin."]]),
    sc("4.4-42", 3, [
      { s: "A chipmaker makes the only machines able to print the most advanced chips. Every leading chip factory needs them, and copying them would take a rival many years.",
        p: [{ q: "For chip factories, this chipmaker is…", a: ["A very powerful supplier", "No alternative."], d: [["A weak supplier", "Nobody else makes the machines."], ["A substitute", "It supplies a key input."]] },
            { q: "For the machine maker, the threat of new entrants is…", a: ["Low: it would take rivals years", "A high barrier."], d: [["High", "Copying takes years."], ["Irrelevant", "Entry threat shapes its profits."]] }] }]),
    tf("4.4-43", 3, [
      ["Investors pay more for companies in industries where the five forces are weak, because their profits are likelier to last.", true, "Durability supports valuation."],
      ["The five forces have nothing to do with how investors value companies.", false, "Durable profits are worth more."]]),
    mc("4.4-44", 3, [
      { q: "A food-delivery app's restaurants and riders both work for rival apps at the same time. What does that do to its pricing power?", a: ["Weakens it: both sides can switch, so it can't push its fees up much", "Multi-homing on both sides."],
        d: [["Strengthens it", "Easy switching weakens it."], ["Nothing", "It matters a lot."]] }]),
    tf("4.4-45", 3, [
      ["Regulation can raise barriers to entry, for example through licences, which can protect incumbents' profits.", true, "Licences limit newcomers."],
      ["Regulation can never affect barriers to entry.", false, "Licences are a classic barrier."]]),
    mc("4.4-46", 3, [
      { q: "Which pairing of force and evidence is most convincing?", a: ["Strong buyer power: the top three customers make up 70% of sales", "Concentrated customers can push prices down."],
        d: [["Strong supplier power: the company has many suppliers", "Many suppliers means weak supplier power."], ["Low threat of entry: start-up costs are tiny", "Tiny costs mean a high threat."]] }]),
    tf("4.4-47", 3, [
      ["A company can be strong inside a weak industry if it has its own advantage, like the lowest costs.", true, "Firm advantage matters too (moats, next lessons)."],
      ["Every company in an industry earns the same profits.", false, "Firms differ."]]),
    mc("4.4-48", 3, [
      { q: "The forces in an industry suddenly weaken: two rivals merge and a new rule blocks newcomers. What might happen to its shares?", a: ["They may rise, as investors expect profits to hold up better", "Weaker forces, more durable profit."],
        d: [["They must fall", "The outlook improved."], ["Nothing: the forces don't matter", "They shape profits."]] }]),
    tf("4.4-49", 3, [
      ["The five forces describe an industry; within it, each company's position still needs its own look.", true, "Industry and firm both matter."],
      ["Knowing the industry's forces tells you everything about each company in it.", false, "Firms differ."]]),
    mc("4.4-50", 3, [
      { q: "Which industry is most exposed to the threat of substitutes?", a: ["Cable TV, as streaming spreads", "Another way to meet the same need."],
        d: [["Electricity grids", "There are few substitutes for grid power for most homes."], ["Water utilities", "There's little substitute for tap water at home."]] }]),
    tf("4.4-51", 3, [
      ["Weak forces today can strengthen tomorrow, for example when technology lowers barriers to entry.", true, "Keep checking."],
      ["The five forces never change.", false, "Technology and rules change them."]])
  ]);
})(window.P0Bank);
