/* Question bank, skill 4.3: Market structures (D44, D58). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Standard definitions: perfect competition (many sellers, identical products, free entry, zero long-run economic profit),
   monopolistic competition (many sellers, differentiated products), oligopoly (a few interdependent firms, high barriers),
   monopoly (one seller, no close substitutes, often regulated). Price wars as a prisoner's dilemma; explicit price-fixing
   is illegal. Concentration: the Herfindahl-Hirschman Index (HHI) sums squared market shares (in %); a monopoly scores
   10,000. Airlines (Damodaran, January 2026): about 61% of U.S.-listed air transport firms lost money over the trailing
   year; average pre-tax operating margin 4.88%. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  var CASES = [
    ["Many farmers sell identical wheat, and anyone can start farming", "Perfect competition"], ["Hundreds of restaurants, each with its own menu", "Monopolistic competition"],
    ["Three carriers serve most of the country's mobile phone users", "Oligopoly"], ["One company supplies all the town's water through its pipes", "Monopoly"],
    ["Dozens of hair salons in a city, each with its own style", "Monopolistic competition"], ["Two companies build almost all large passenger jets", "Oligopoly"],
    ["Fishermen sell identical fish at a dockside market open to anyone", "Perfect competition"], ["The only bridge into town, owned by one company", "Monopoly"],
    ["Many clothing brands, each with its own look", "Monopolistic competition"], ["Four big airlines dominate most routes", "Oligopoly"]];
  var ALL = ["Perfect competition", "Monopolistic competition", "Oligopoly", "Monopoly"];
  var WHY = { "Perfect competition": "Many sellers of an identical product, easy entry.", "Monopolistic competition": "Many sellers, each slightly different.",
    "Oligopoly": "A few big firms that react to each other.", "Monopoly": "One seller, no close substitutes." };
  B.add("4.3", [
    // ---------- Level 1: Foundation ----------
    gen("4.3-01", 1, function (R) {
      var c = R.pick(CASES), others = R.shuffle(ALL.filter(function (x) { return x !== c[1]; })).slice(0, 2);
      return { q: c[0] + ". Which market structure is that?", a: [c[1], WHY[c[1]]], d: others.map(function (o) { return [o, "That's: " + WHY[o].toLowerCase()]; }) };
    }),
    tf("4.3-02", 1, [
      ["In perfect competition, no single seller can charge more than the market price.", true, "Buyers would go to an identical rival."],
      ["In perfect competition, each seller sets its own high price.", false, "Identical rivals stop that."]]),
    mc("4.3-03", 1, [
      { q: "What is an oligopoly?", a: ["A market dominated by a few big firms that react to each other", "Like airlines or mobile carriers."],
        d: [["A market with one seller", "That's a monopoly."], ["A market with many identical sellers", "That's perfect competition."]] }]),
    tf("4.3-04", 1, [
      ["Monopolies are often regulated so they can't overcharge.", true, "With no competitor, nothing else holds prices down."],
      ["Monopolies are never regulated.", false, "Utilities, for example, often are."]]),
    mc("4.3-05", 1, [
      { q: "In perfect competition, what happens to profits above the normal return in the long run?", a: ["They're competed away by new sellers", "Easy entry."],
        d: [["They grow forever", "New sellers keep arriving."], ["The government collects them", "Competition erodes them."]] }]),
    tf("4.3-06", 1, [
      ["Having only a few competitors doesn't guarantee big profits.", true, "Airlines show it."],
      ["Few competitors always means big profits.", false, "Price wars and fixed costs can keep profits thin."]]),
    mc("4.3-07", 1, [
      { q: "What is a price war?", a: ["Rivals keep cutting prices to win customers, so all of them earn less", "Usually nobody wins share."],
        d: [["A government price limit", "That's a price cap."], ["When one company raises prices", "That's the opposite."]] }]),
    tf("4.3-08", 1, [
      ["Agreeing with rivals to fix prices is illegal.", true, "It's a cartel."],
      ["Companies may legally agree with rivals to fix prices.", false, "Price-fixing is illegal."]]),
    mc("4.3-09", 1, [
      { q: "A friend says airlines must be very profitable because a few big carriers dominate. What's wrong with that?", a: ["Few competitors don't guarantee profit: price wars, high fixed costs and easy-to-compare fares squeeze margins", "Structure and rivalry matter, not just the number of firms."],
        d: [["Nothing: a few big firms always earn high profits", "Airlines are a classic counterexample."], ["Airlines are monopolies", "Several carriers compete on most routes."]] }]),
    tf("4.3-10", 1, [
      ["In monopolistic competition, each seller has a little pricing power because its product is a bit different.", true, "Like a restaurant with a loyal following."],
      ["In monopolistic competition, all products are identical.", false, "They're slightly different."]]),
    mc("4.3-11", 1, [
      { q: "Why do airlines earn thin profits despite few competitors?", a: ["Nearly identical seats, huge fixed costs and fare wars", "Structure beats the number of rivals."],
        d: [["Airlines aren't allowed to profit", "They are."], ["Nobody flies", "Plenty of people fly."]] }]),
    tf("4.3-12", 1, [
      ["Barriers to entry, like patents or huge start-up costs, help keep a few firms in control of a market.", true, "They keep newcomers out."],
      ["Barriers to entry make it easier for newcomers to join.", false, "They keep newcomers out."]]),
    mc("4.3-13", 1, [
      { q: "Two pizza places on the same block sell nearly identical slices. One cuts its price from $3 to $2.50. What usually follows?", a: ["The other matches, and both earn less per slice", "A price war: neither gains for long."],
        d: [["The one that cut keeps the extra customers for good", "The rival matches quickly."], ["Both raise their prices", "A cut usually draws a matching cut, not a rise."]] }]),
    tf("4.3-14", 1, [
      ["In an oligopoly, each firm watches and reacts to its rivals' prices.", true, "Their choices depend on each other."],
      ["In an oligopoly, firms ignore each other's prices.", false, "They watch each other closely."]]),
    mc("4.3-15", 1, [
      { q: "Which market is closest to a monopoly?", a: ["The only company allowed to supply a town's electricity", "One seller, no close substitutes."],
        d: [["A city's coffee shops", "Many sellers."], ["Farmers selling eggs at a market", "Many sellers."]] }]),
    tf("4.3-16", 1, [
      ["In January 2026 data, about 61% of U.S.-listed air transport companies had lost money over the previous year.", true, "Concentrated, yet unprofitable."],
      ["In January 2026 data, nearly every U.S.-listed airline was highly profitable.", false, "About 61% lost money."]]),

    // ---------- Level 2: Applied ----------
    sc("4.3-20", 2, [
      { s: "Two rival coffee chains share a town. If both keep prices high, each earns $10,000 a month. If one cuts prices and the other doesn't, the cutter earns $14,000 and the other $3,000. If both cut, each earns $6,000.",
        p: [{ q: "If your rival keeps prices high, what's your best move on your own?", a: ["Cut prices: $14,000 beats $10,000", "Cutting pays when the rival holds."], d: [["Keep prices high", "$10,000 is less than $14,000."], ["It makes no difference", "It's $4,000 a month."]] },
            { q: "If your rival cuts, what's your best move?", a: ["Cut too: $6,000 beats $3,000", "Matching limits the damage."], d: [["Keep prices high", "Then you earn only $3,000."], ["Close the shop", "Cutting still earns $6,000."]] },
            { q: "So what tends to happen, and how does it compare with both holding prices?", a: ["Both cut and earn $6,000 each, less than the $10,000 each from holding", "The price-war trap."], d: [["Both hold and earn $10,000", "Each is tempted to cut."], ["One wins $14,000 forever", "The other responds."]] }] }]),
    gen("4.3-21", 2, function (R) {
      var s = R.pick([[50, 50], [40, 30, 30], [25, 25, 25, 25], [60, 20, 20], [70, 30], [40, 40, 20], [34, 33, 33]]), hhi = s.reduce(function (a, x) { return a + x * x; }, 0), right = R.count(hhi);
      return { q: "A market's firms have shares of " + s.map(function (x) { return x + "%"; }).join(", ") + ". What's its Herfindahl-Hirschman Index (the sum of the squared shares)?",
        a: [right, s.map(function (x) { return x + "²"; }).join(" + ") + " = " + right + ". A monopoly would score 10,000."],
        d: R.uniq(right, [["100", "Square each share before adding."], [R.count(hhi * 2), "Recompute: add the squares."], [R.count(Math.round(hhi / 2)), "Recompute: add the squares."]]).slice(0, 3) };
    }),
    tf("4.3-22", 2, [
      ["A merger between two big rivals in an oligopoly often gets close scrutiny from competition regulators.", true, "It could raise prices."],
      ["Competition regulators ignore mergers.", false, "They review big ones."]]),
    mc("4.3-23", 2, [
      { q: "Why do investors often cheer \"consolidation\" in a crowded industry?", a: ["Fewer rivals may compete less fiercely on price", "Better pricing discipline is hoped for."],
        d: [["It always doubles profits", "Not guaranteed."], ["It removes all competition", "Usually a few remain."]] }]),
    tf("4.3-24", 2, [
      ["High fixed costs push firms to fill capacity at almost any price, which can spark price wars.", true, "An empty seat earns nothing."],
      ["High fixed costs make price wars impossible.", false, "They make them more likely."]]),
    gen("4.3-25", 2, function (R) {
      var c = R.pick(CASES), right = /Perfect/.test(c[1]) ? "Close to zero, in the long run" : /Monopolistic/.test(c[1]) ? "Small: new rivals copy any success" : /Oligopoly/.test(c[1]) ? "It depends on how fiercely the few compete" : "Potentially high, which is why it's often regulated";
      var opts = ["Close to zero, in the long run", "Small: new rivals copy any success", "It depends on how fiercely the few compete", "Potentially high, which is why it's often regulated"];
      return { q: c[0] + ". What does that structure usually mean for long-run profits above the normal return?",
        a: [right, c[1] + ": " + WHY[c[1]].toLowerCase()], d: R.shuffle(opts.filter(function (o) { return o !== right; })).slice(0, 2).map(function (o) { return [o, "That fits a different structure; this one is " + c[1].toLowerCase() + "."]; }) };
    }),
    mc("4.3-26", 2, [
      { q: "A city has 50 hair salons. One becomes famous for great cuts and raises its prices. What's most likely over time?", a: ["Rivals copy its style, and its extra pricing power fades", "Monopolistic competition."],
        d: [["It becomes a permanent monopoly", "Rivals can copy it."], ["All the others close at once", "They compete."]] }]),
    tf("4.3-27", 2, [
      ["In an oligopoly, firms can sometimes avoid price wars without talking, by not undercutting each other.", true, "Tacit restraint; explicit agreements are illegal."],
      ["Firms in an oligopoly must meet to agree prices.", false, "That would be illegal price-fixing."]]),
    mc("4.3-28", 2, [
      { q: "Which industry structure usually earns the thinnest profits?", a: ["Many sellers of an identical product with easy entry", "Perfect competition."],
        d: [["A regulated monopoly", "It's allowed a fair return."], ["A few firms with strong brands", "Brands support margins."]] }]),
    gen("4.3-29", 2, function (R) {
      var s = R.pick([[30, 25, 20, 10, 15], [40, 30, 20, 10], [25, 25, 20, 15, 15], [50, 20, 15, 10, 5], [35, 30, 20, 15]]), top = s.slice().sort(function (a, b) { return b - a; }).slice(0, 4).reduce(function (a, x) { return a + x; }, 0), right = top + "%";
      return { q: "Firms' market shares: " + s.map(function (x) { return x + "%"; }).join(", ") + ". What's the four-firm concentration ratio (the top four shares added)?",
        a: [right, "The four biggest add up to " + right + "."],
        d: R.uniq(right, [["100%", "Only the top four count."], [s.slice().sort(function (a, b) { return b - a; })[0] + "%", "That's the biggest firm alone."], [(top - 10) + "%", "Add the four biggest shares."]]).slice(0, 3) };
    }),
    tf("4.3-30", 2, [
      ["Even a monopoly can lose its position if a new technology creates a substitute.", true, "Think of landline phones."],
      ["A monopoly is permanent, whatever technology does.", false, "New substitutes can break it."]]),
    mc("4.3-31", 2, [
      { q: "Why is \"number of competitors\" alone a poor guide to an industry's profits?", a: ["Product differences, fixed costs and how fiercely firms compete matter too", "Airlines vs. tobacco."],
        d: [["Because it's always the best guide", "Airlines show otherwise."], ["Because competitors can't be counted", "They can; it just isn't enough."]] }]),
    tf("4.3-32", 2, [
      ["Commodity products, which buyers see as identical, tend to compete mainly on price.", true, "Nothing else separates them."],
      ["Commodity sellers can charge whatever they like.", false, "Buyers switch on price."]]),
    mc("4.3-33", 2, [
      { q: "A regulated water utility earns a steady, modest return. Why modest rather than huge?", a: ["Regulators cap its prices or its return", "Its monopoly is regulated."],
        d: [["Because it has many competitors", "It has none."], ["Because water is free", "It charges for water."]] }]),
    sc("4.3-34", 2, [
      { s: "Two airlines fly the same route with similar planes and times. Each has $5 million of fixed costs on the route and adds little cost per passenger. One cuts fares 20%.",
        p: [{ q: "What does the other airline most likely do?", a: ["Match the fare cut", "Identical product: passengers would switch."], d: [["Raise its fares", "It would lose passengers."], ["Nothing", "It would lose passengers."]] },
            { q: "Why do both accept low fares rather than fly half-empty?", a: ["With costs mostly fixed, any extra passenger adds to profit", "Filling seats covers fixed costs."], d: [["Fuel is free", "It isn't."], ["Regulators require low fares", "They don't."]] },
            { q: "What does that mean for the route's profits?", a: ["They stay thin despite only two competitors", "Few rivals isn't enough."], d: [["They're guaranteed to be high", "The price war erodes them."], ["They're unaffected", "Fares fell."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    mc("4.3-40", 3, [
      { q: "In a one-off price-war game where cutting is each firm's best move whatever the rival does, what's the likely result?", a: ["Both cut, and both end up worse off than if both had held", "The prisoner's dilemma."],
        d: [["Both hold prices high", "Each is tempted to cut."], ["One cuts and wins forever", "The other cuts too."]] }]),
    tf("4.3-41", 3, [
      ["When firms compete again and again, they're more likely to avoid destructive price cuts than in a one-off game.", true, "Future retaliation disciplines them."],
      ["Repeated competition always makes price wars worse.", false, "It often restrains them."]]),
    gen("4.3-42", 3, function (R) {
      var a = R.pick([30, 40, 50]), b = R.pick([10, 15, 20]), rest = 100 - a - b, others = [Math.round(rest / 2), rest - Math.round(rest / 2)];
      var before = a * a + b * b + others[0] * others[0] + others[1] * others[1], after = (a + b) * (a + b) + others[0] * others[0] + others[1] * others[1], right = "+" + R.count(after - before);
      return { q: "Four firms have shares of " + a + "%, " + b + "%, " + others[0] + "% and " + others[1] + "%. The first two merge. By how much does the HHI (sum of squared shares) rise?",
        a: [right, "From " + R.count(before) + " to " + R.count(after) + ": a rise of 2 × " + a + " × " + b + " = " + R.count(after - before) + "."],
        d: R.uniq(right, [["+" + R.count(a * b), "Recompute: the rise is 2 × " + a + " × " + b + "."], ["+" + (a + b), "Square the combined share."], ["+0", "Concentration rises after a merger."]]).slice(0, 3) };
    }),
    mc("4.3-43", 3, [
      { q: "On earnings calls, airline executives talk about \"capacity discipline\". Why do investors care?", a: ["If airlines add fewer seats, fares can hold up and margins improve", "Supply discipline in an oligopoly."],
        d: [["Because more capacity always raises profits", "More seats can trigger fare wars."], ["It's only about safety", "It's about supply and pricing."]] }]),
    tf("4.3-44", 3, [
      ["An industry with many firms can still be profitable if each firm's product is clearly different and hard to copy.", true, "Differentiation can support margins."],
      ["An industry with many firms can never be profitable.", false, "Differentiation can support profits."]]),
    sc("4.3-45", 3, [
      { s: "Three mobile carriers serve a country. One is bought by another, leaving two. Regulators approve on condition that a new, small carrier gets access to the network.",
        p: [{ q: "Why might investors expect better profits for the two big carriers?", a: ["Fewer rivals may mean less fierce price competition", "Consolidation."], d: [["Their costs double", "That would hurt profits."], ["Regulators guarantee profits", "They don't."]] },
            { q: "Why did regulators add a condition?", a: ["To keep some competition so prices don't rise too much", "Protecting customers."], d: [["To raise the carriers' profits", "That's not their aim."], ["Because mergers are illegal", "They approved it."]] }] }]),
    tf("4.3-46", 3, [
      ["Antitrust regulators can block mergers or break up companies that harm competition.", true, "In the U.S., the Justice Department and the FTC."],
      ["No authority can block a merger.", false, "Regulators can and do."]]),
    mc("4.3-47", 3, [
      { q: "Which is the strongest sign an oligopoly is \"rational\" on pricing?", a: ["Rivals' prices rise together and none tries to grab share with deep cuts", "Restraint, without explicit agreement."],
        d: [["Frequent, deep price cuts", "That's a price war."], ["New entrants every year", "That's not an oligopoly."]] }]),
    tf("4.3-48", 3, [
      ["Perfectly competitive markets are rare; most real markets mix features of several structures.", true, "Theory gives the extremes."],
      ["Every real market fits exactly one textbook structure.", false, "Most are mixtures."]]),
    mc("4.3-49", 3, [
      { q: "A software platform has 90% of its market but faces new AI rivals. Which question matters most for its future profits?", a: ["Can rivals offer a close substitute that customers would switch to?", "Monopoly power lasts only while substitutes don't."],
        d: [["How many offices it has", "Irrelevant to competition."], ["Whether its share count rose", "That's dilution, not competition."]] }]),
    tf("4.3-50", 3, [
      ["A Herfindahl-Hirschman Index of 10,000 means one firm has the whole market.", true, "100² = 10,000."],
      ["An HHI of 10,000 means the market is perfectly competitive.", false, "It means a monopoly."]]),
    mc("4.3-51", 3, [
      { q: "Why might a monopolist keep prices below the highest level it could charge?", a: ["To avoid attracting regulators or new rivals", "Restraint protects the position."],
        d: [["Because monopolists can't change prices", "They can."], ["Because it has no costs", "It has costs."]] }])
  ]);
})(window.P0Bank);
