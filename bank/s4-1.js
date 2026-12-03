/* Question bank, skill 4.1: Supply and demand (D44, D58). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Standard microeconomics: the market price settles where quantity demanded equals quantity supplied; a rise in demand
   (or fall in supply) raises the price, a rise in supply (or fall in demand) lowers it; at a price below equilibrium there
   is a shortage, above it a surplus. Profit = (price − average cost) × quantity. High profits attract entry unless barriers
   exist. Dallas Fed Energy Survey Q1 2026: about $66 a barrel needed on average to profitably drill a new U.S. shale well. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function c2(R, x) { return R.money(x, 2); }
  var EVENTS = [
    ["A frost destroys much of the coffee crop", "supply falls", 1], ["A new factory doubles the output of a phone chip", "supply rises", -1],
    ["A celebrity is photographed wearing a little-known sneaker", "demand rises", 1], ["A health scare makes people avoid a snack", "demand falls", -1],
    ["Cheaper machines cut the cost of making bikes", "supply rises", -1], ["A heat wave hits the city", "demand for fans rises", 1],
    ["A big new rival starts selling the same product", "supply rises", -1], ["A close substitute gets much cheaper", "demand falls", -1],
    ["A strike shuts half the steel mills", "supply falls", 1], ["Incomes rise and people eat out more", "demand for restaurant meals rises", 1],
    ["A port closure blocks imports of TVs", "supply falls", 1], ["A school term ends and students leave town", "demand for pizza nearby falls", -1]];
  B.add("4.1", [
    // ---------- Level 1: Foundation ----------
    gen("4.1-01", 1, function (R) {
      var e = R.pick(EVENTS), up = e[2] > 0, right = up ? "It tends to rise (" + e[1] + ")" : "It tends to fall (" + e[1] + ")";
      return { q: e[0] + ". What happens to the price, all else equal?",
        a: [right, up ? "Less supply or more demand pushes the price up." : "More supply or less demand pushes the price down."],
        d: [[up ? "It tends to fall" : "It tends to rise", "Check which way " + e[1].replace(/ (rises|falls)$/, "") + " moved."], ["Nothing: prices are fixed", "Prices move with supply and demand."], ["Only the government can change it", "Markets move prices."]].slice(0, 3) };
    }),
    tf("4.1-02", 1, [
      ["At higher prices, buyers usually want to buy less.", true, "That's demand."],
      ["At higher prices, buyers usually want to buy more.", false, "They usually buy less."]]),
    tf("4.1-03", 1, [
      ["At higher prices, sellers usually offer more.", true, "That's supply."],
      ["At higher prices, sellers usually offer less.", false, "Higher prices draw out more supply."]]),
    mc("4.1-04", 1, [
      { q: "Where does the market price settle?", a: ["Where the amount buyers want equals the amount sellers offer", "Demand meets supply."],
        d: [["Wherever the biggest seller decides", "No single seller sets it in a competitive market."], ["At the cost of making the product", "Cost matters, but demand matters too."]] }]),
    tf("4.1-05", 1, [
      ["High profits in an industry tend to attract new sellers.", true, "Unless something keeps them out."],
      ["High profits keep new sellers away.", false, "They attract them."]]),
    mc("4.1-06", 1, [
      { q: "A sneaker drop sells out and resale prices jump. Then the brand restocks. What happens to resale prices?", a: ["They fall back", "More supply."],
        d: [["They jump higher", "Restocking adds supply."], ["They stay the same", "Supply changed."]] }]),
    tf("4.1-07", 1, [
      ["If buyers want more than sellers offer at today's price, the price tends to rise.", true, "A shortage pushes the price up."],
      ["If buyers want more than sellers offer, the price tends to fall.", false, "A shortage pushes it up."]]),
    mc("4.1-08", 1, [
      { q: "Concert tickets resell for triple face value the day a famous band announces a small tour. A friend blames greedy sellers. What's the better explanation?", a: ["Demand far outstrips the few tickets available, so buyers bid prices up", "Supply and demand set the price, not greed alone."],
        d: [["Sellers became greedier that day", "Sellers always want more; the price rose only because buyers would pay it."], ["The band raised the face value", "The face value stayed the same; resale prices rose."]] }]),
    tf("4.1-09", 1, [
      ["If sellers offer more than buyers want at today's price, the price tends to fall.", true, "A surplus pushes the price down."],
      ["A surplus pushes the price up.", false, "Unsold stock pushes it down."]]),
    mc("4.1-10", 1, [
      { q: "After a frost wipes out much of the orange crop, orange juice prices jump. What's the best explanation?", a: ["Supply fell while demand stayed about the same", "Less supply at the same demand pushes the price up."],
        d: [["Demand for juice suddenly tripled", "The change here is on the supply side."], ["Juice makers all decided to be greedy at once", "The frost cut supply; that's what moved the price."]] }]),
    gen("4.1-11", 1, function (R) {
      var p = R.pick([4, 5, 6, 8, 10]), qd = R.int(6, 15) * 100, qs = R.int(6, 15) * 100, n = 0;
      while (qd === qs && n++ < 10) qs = R.int(6, 15) * 100;
      var short = qd > qs, right = short ? "A shortage: the price tends to rise" : "A surplus: the price tends to fall";
      return { q: "At $" + p + ", buyers want " + R.count(qd) + " units and sellers offer " + R.count(qs) + ". What happens?",
        a: [right, short ? "Buyers want more than is offered." : "More is offered than buyers want."],
        d: [[short ? "A surplus: the price tends to fall" : "A shortage: the price tends to rise", "Compare what buyers want with what sellers offer."], ["Nothing: the market is balanced", "The two amounts differ."]] };
    }),
    tf("4.1-12", 1, [
      ["Nobody has to decide a market price: it comes out of everyone's buying and selling.", true, "That's how markets work."],
      ["A market price is always decided by one company.", false, "Many buyers and sellers set it."]]),
    mc("4.1-13", 1, [
      { q: "A popular game console is sold out everywhere. What does that suggest at its current price?", a: ["Demand is bigger than supply", "A shortage."],
        d: [["Supply is bigger than demand", "That would leave unsold consoles."], ["Nobody wants it", "It's sold out."]] }]),
    tf("4.1-14", 1, [
      ["A cheaper way to make a product tends to increase supply and lower its price.", true, "Sellers can offer more at each price."],
      ["Cheaper production always raises a product's price.", false, "It tends to lower it."]]),
    mc("4.1-15", 1, [
      { q: "Why might the price of a hit toy fall a few months after launch?", a: ["Factories catch up, so supply rises", "More supply pulls prices down."],
        d: [["Demand always rises over time", "Demand rising would push prices up."], ["Stores must cut prices by law", "There's no such law."]] }]),
    gen("4.1-16", 1, function (R) {
      var p = R.pick([8, 10, 12, 15, 20]), c = p - R.pick([2, 3, 4, 5]), q = R.int(2, 20) * 100, right = m(R, (p - c) * q);
      return { q: "A shop sells " + R.count(q) + " items at $" + p + " each, and its average cost is $" + c + " an item. What's its profit?",
        a: [right, "($" + p + " − $" + c + ") × " + R.count(q) + " = " + right + "."],
        d: R.uniq(right, [[m(R, p * q), "That's revenue; take off the costs."], [m(R, c * q), "That's total cost."], [m(R, (p - c) * q * 2), "Recompute: (price − cost) × quantity."], [m(R, (p + c) * q), "Subtract the cost, don't add it."], [m(R, p - c), "That's the profit on one item."]]).slice(0, 3) };
    }),

    // ---------- Level 2: Applied ----------
    sc("4.1-20", 2, [
      { s: "Concert tickets: 10,000 fans want seats at the $80 face price, but the venue holds 5,000.",
        p: [{ q: "At $80, what does the market have?", a: ["A shortage: buyers want twice the seats", "10,000 want, 5,000 exist."], d: [["A surplus", "There are fewer seats than buyers."], ["A balance", "Demand is double supply."]] },
            { q: "What happens to resale prices?", a: ["They climb until enough fans drop out", "Higher prices ration the seats."], d: [["They fall below $80", "Demand is too high for that."], ["They stay at $80", "Resale prices move."]] },
            { q: "The venue adds a second night with 5,000 more seats. What happens to resale prices?", a: ["They fall, because supply doubled", "Now there's a seat for every fan."], d: [["They rise further", "More supply lowers prices."], ["Nothing changes", "Supply changed."]] }] }]),
    gen("4.1-21", 2, function (R) {
      var pe = R.pick([3, 4, 5, 6]), qe = R.pick([400, 500, 600]), step = R.pick([50, 100]), rows = [];
      for (var p = pe - 2; p <= pe + 2; p++) rows.push("$" + p + ": buyers " + (qe - step * (p - pe)) + ", sellers " + (qe + step * (p - pe)));
      var right = "$" + pe;
      return { q: "Price, and the amounts buyers want and sellers offer. " + rows.join("; ") + ". At what price does the market settle?",
        a: [right, "At $" + pe + " buyers want " + qe + " and sellers offer " + qe + ": they match."],
        d: [["$" + (pe - 2), "At that price buyers want far more than is offered."], ["$" + (pe + 2), "At that price sellers offer far more than buyers want."], ["$" + (pe + 1), "At that price there's a surplus."]] };
    }),
    tf("4.1-22", 2, [
      ["If demand rises and supply rises by the same amount, the price may barely move while more is sold.", true, "The two shifts can offset on price."],
      ["When both demand and supply rise, the price must double.", false, "The price effects can offset."]]),
    mc("4.1-23", 2, [
      { q: "Oil prices rise sharply. What tends to happen over the next year or two?", a: ["Producers drill more and some buyers use less, which eases the price", "High prices draw out supply and cut demand."],
        d: [["Prices keep rising forever", "Both sides respond."], ["Nothing: oil supply can never change", "Drilling responds to price, with a lag."]] }]),
    gen("4.1-24", 2, function (R) {
      var e1 = R.pick(EVENTS.filter(function (e) { return /demand/.test(e[1]); })), e2 = R.pick(EVENTS.filter(function (e) { return /supply/.test(e[1]); }));
      var e = R.pick([e1, e2]), isD = /demand/.test(e[1]), right = isD ? "Demand" : "Supply";
      return { q: e[0] + ". Which side of the market moved first?",
        a: [right, "Here " + e[1] + "."],
        d: [[isD ? "Supply" : "Demand", "Ask: did buyers' wants change, or sellers' ability to offer?"], ["Neither: only the price changed", "The price moves because one side moved."]] };
    }),
    tf("4.1-25", 2, [
      ["A business making high profits needs something that keeps competitors out, or the profits tend to shrink.", true, "Otherwise entry competes them away."],
      ["High profits always last, whatever competitors do.", false, "Competition erodes unprotected profits."]]),
    mc("4.1-26", 2, [
      { q: "A city caps rents below the market level. What tends to happen?", a: ["More people want apartments than are offered: a shortage", "A price held below the market level creates a shortage."],
        d: [["A surplus of empty apartments", "That happens with a price held above the market."], ["Nothing: rents don't affect demand", "Lower rents raise the amount people want."]] }]),
    gen("4.1-27", 2, function (R) {
      var p = R.pick([20, 25, 30, 40]), c = p - R.pick([4, 5, 8, 10]), q = R.int(10, 50) * 100, np = p - R.pick([2, 3]), right = m(R, (np - c) * q);
      return { q: "A shop sells " + R.count(q) + " items a month at $" + p + "; its average cost is $" + c + ". A rival opens and the shop must cut its price to $" + np + " to keep the same sales. What's its new monthly profit?",
        a: [right, "($" + np + " − $" + c + ") × " + R.count(q) + " = " + right + ", down from " + m(R, (p - c) * q) + ". New supply squeezed the margin."],
        d: R.uniq(right, [[m(R, (p - c) * q), "That's before the rival arrived."], [m(R, np * q), "That's revenue."], [m(R, (p - np) * q), "That's the profit lost."]]).slice(0, 3) };
    }),
    tf("4.1-28", 2, [
      ["A price held above the market level, like a minimum price, tends to create a surplus.", true, "Sellers offer more than buyers want."],
      ["A price held above the market level creates a shortage.", false, "It creates a surplus."]]),
    mc("4.1-29", 2, [
      { q: "Why do some products have steady prices while others swing a lot?", a: ["Steady ones face stable supply and demand; swinging ones face big shifts, like weather or booms", "Price swings follow shifts."],
        d: [["Steady prices mean the product is a monopoly", "Not necessarily."], ["Swinging prices mean someone cheats", "Shifts in supply and demand cause them."]] }]),
    gen("4.1-30", 2, function (R) {
      var q = R.int(2, 10) * 1000, p = R.pick([10, 12, 15, 20]), drop = R.pick([10, 20, 25]), np = p * (1 - drop / 100), right = R.money(np, 2);
      return { q: "A farmer sells " + R.count(q) + " bushels at $" + p + ". A bumper harvest across the region pushes prices down " + drop + "%. What's the new price per bushel?",
        a: [right, "$" + p + " × (1 − " + drop + "%) = " + right + ". More supply, lower price."],
        d: R.uniq(right, [[R.money(p * (1 + drop / 100), 2), "More supply lowers the price."], [R.money(p, 2), "The price changed."], [R.money(p - drop, 2), "The fall is a percentage."]]).slice(0, 3) };
    }),
    tf("4.1-31", 2, [
      ["Commodity producers, like oil drillers, often earn much more when prices rise because their costs don't rise as fast.", true, "Price swings feed straight into margins."],
      ["Commodity producers' profits don't depend on commodity prices.", false, "They depend on them heavily."]]),
    mc("4.1-32", 2, [
      { q: "Electric cars become popular and demand for lithium jumps, but new mines take years to open. In the short run, lithium prices…", a: ["Rise sharply", "Demand jumps while supply can't respond quickly."],
        d: [["Fall", "Demand rose."], ["Stay the same", "Supply can't keep up."]] }]),
    tf("4.1-33", 2, [
      ["Over the longer run, high prices often bring new supply that pulls prices back down.", true, "New mines, factories and rivals arrive."],
      ["Once prices rise, they never come back down.", false, "New supply often pulls them back."]]),
    sc("4.1-34", 2, [
      { s: "A town has one bakery selling bread at $6 a loaf, well above its $3 cost per loaf. Opening a bakery is easy.",
        p: [{ q: "What's the bakery earning per loaf?", a: ["$3", "$6 − $3."], d: [["$6", "That's the price."], ["$9", "Subtract the cost."]] },
            { q: "What's likely to happen next?", a: ["New bakeries open, attracted by the profit", "Easy entry."], d: [["Nothing: the bakery keeps the town forever", "Nothing stops rivals."], ["The bakery raises its price further", "Rivals are about to arrive."]] },
            { q: "Then what happens to the price of bread?", a: ["It falls toward the cost of making it", "More supply competes the price down."], d: [["It rises", "More bakeries add supply."], ["It stays at $6", "Competition pushes it down."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    mc("4.1-40", 3, [
      { q: "A U.S. energy survey in early 2026 found shale firms needed about $66 a barrel on average to profitably drill a new well. If oil falls to $55, what would you expect?", a: ["Less new drilling, so U.S. supply growth slows", "New wells aren't profitable below breakeven."],
        d: [["More drilling, because oil is cheaper", "Lower prices discourage new wells."], ["No change: breakevens don't matter", "They shape supply."]] }]),
    tf("4.1-41", 3, [
      ["Traders watch inventories, capacity additions and rig counts because they signal shifts in supply.", true, "Supply data moves commodity prices."],
      ["Supply data never moves commodity prices.", false, "It's watched closely for that reason."]]),
    gen("4.1-42", 3, function (R) {
      var p = R.pick([60, 70, 75, 80]), be = p - R.pick([15, 20, 25]), q = R.int(2, 10) * 1e5, np = p - R.pick([5, 8, 10]), right = R.big((np - be) * q);
      return { q: "An oil producer sells " + R.count(q) + " barrels a year with an all-in cost of $" + be + " a barrel. Oil falls from $" + p + " to $" + np + ". What's its yearly profit at the new price?",
        a: [right, "($" + np + " − $" + be + ") × " + R.count(q) + " = " + right + ", down from " + R.big((p - be) * q) + "."],
        d: R.uniq(right, [[R.big((p - be) * q), "That's at the old price."], [R.big(np * q), "That's revenue."], [R.big((p - np) * q), "That's how much profit fell."]]).slice(0, 3) };
    }),
    sc("4.1-43", 3, [
      { s: "A sudden chip shortage hits carmakers. Chips are a small part of a car's cost, but without them cars can't be finished.",
        p: [{ q: "What happens to car production?", a: ["It falls: supply of new cars drops", "A missing part halts output."], d: [["It rises", "Missing chips halt output."], ["It's unaffected: chips are cheap", "Cheap or not, cars need them."]] },
            { q: "What happens to new and used car prices?", a: ["They rise, as fewer new cars meet the same demand", "Lower supply, steady demand."], d: [["They fall", "Supply fell."], ["Only new car prices change", "Buyers shift to used cars, pushing those up too."]] }] }]),
    tf("4.1-44", 3, [
      ["When supply can't respond quickly, a jump in demand moves the price more.", true, "Short-run supply is less flexible."],
      ["Prices move more when supply can respond instantly.", false, "Flexible supply calms price swings."]]),
    mc("4.1-45", 3, [
      { q: "A fertilizer maker's profit triples in a year when crop prices soar. Why might investors not pay three times as much for its shares?", a: ["High prices are likely to draw out new supply and fade", "Cyclical profits often don't last."],
        d: [["Profits always fall the next year by law", "There's no such law."], ["Investors never care about profit", "They care about lasting profit."]] }]),
    gen("4.1-46", 3, function (R) {
      var q = R.pick([1000, 2000, 5000]), p = R.pick([10, 12, 15]), c = p - R.pick([2, 3, 4]), up = R.pick([10, 20, 30]), np = p * (1 + up / 100), ch = Math.round(((np - c) / (p - c) - 1) * 100), right = "+" + ch + "%";
      return { q: "A seller makes " + R.count(q) + " items at a cost of $" + c + " each and sells them at $" + p + ". A demand surge lets it raise the price " + up + "% with the same sales. By how much does its profit rise?",
        a: [right, "Profit per item goes from $" + (p - c) + " to $" + k2(np - c) + ": " + right + ". A small price rise lifts profit a lot when margins are thin."],
        d: R.uniq(right, [["+" + up + "%", "Profit rises faster than the price: the cost per item stayed the same."], ["+" + Math.round(up / 2) + "%", "Recompute: new profit per item ÷ old."], ["+" + (ch * 2) + "%", "Recompute: new profit per item ÷ old."]]).slice(0, 3) };
      function k2(x) { return String(Math.round(x * 100) / 100); }
    }),
    tf("4.1-47", 3, [
      ["A price set below the market level by law tends to create queues or shortages.", true, "Demand outruns supply at that price."],
      ["A legal price cap below the market level creates a surplus.", false, "It creates a shortage."]]),
    mc("4.1-48", 3, [
      { q: "Which business is best protected from the \"high profits attract rivals\" problem?", a: ["One with something rivals can't copy, like a patent or a licence", "A barrier keeps newcomers out."],
        d: [["One with the highest prices", "High prices attract rivals."], ["One in the fastest-growing market", "Growth attracts rivals too."]] }]),
    tf("4.1-49", 3, [
      ["Shares of commodity producers often rise and fall with the commodity's price.", true, "Their profits move with it."],
      ["Commodity producers' shares ignore commodity prices.", false, "They track them closely."]]),
    mc("4.1-50", 3, [
      { q: "A desk note says: \"Inventories fell for six straight weeks.\" For the commodity's price, that's usually…", a: ["A sign demand is outrunning supply, which supports prices", "Falling stocks signal tightness."],
        d: [["A sign of a glut, which lowers prices", "A glut would build inventories."], ["Irrelevant", "Inventories are a key signal."]] }]),
    tf("4.1-51", 3, [
      ["Supply and demand explain why industry profits can be high for a while and then fade as new capacity arrives.", true, "A boom-and-bust pattern in many industries."],
      ["Once an industry is profitable, new capacity never arrives.", false, "Profit attracts capacity."]])
  ]);
})(window.P0Bank);
