/* Question bank, skill 4.5: Moats (D44, D59). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Morningstar's five moat sources: intangible assets (brands, patents, regulatory licences), switching costs (risk, hassle
   and psychology, not only price), network effect, cost advantage, efficient scale; wide moat = advantage expected to last
   20+ years, narrow = at least 10 years; moat ratings feed Morningstar's valuations. A big user base alone isn't a network
   effect (a streaming service is mostly scale). Patents expire ("patent cliffs"). */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  var M = { int: "Intangible assets", sw: "Switching costs", net: "A network effect", cost: "A cost advantage", eff: "Efficient scale" };
  var WHY = { int: "brands, patents or licences", sw: "leaving is costly, risky or a hassle", net: "the product gets more valuable as more people use it",
    cost: "it can make or buy things more cheaply than rivals", eff: "the market is only big enough for one or two firms" };
  var SCEN = [
    ["A drug company's patent blocks copies of its best-selling medicine", "int"], ["A luxury brand charges far more than similar-quality rivals", "int"],
    ["A city grants only a few taxi licences", "int"], ["Moving years of a company's records off its accounting software is risky and slow", "sw"],
    ["Your photos, apps and messages are all tied to your phone's system", "sw"], ["Banks rarely change the core software that runs their accounts", "sw"],
    ["Buyers use a resale marketplace because that's where the sellers are, and sellers because that's where the buyers are", "net"],
    ["Everyone you know uses one messaging app", "net"], ["A payment network is accepted by more shops because more people carry its cards, and the other way round", "net"],
    ["A giant retailer buys in such volume that it pays the lowest prices", "cost"], ["A mine sits on the cheapest-to-dig ore in the world", "cost"],
    ["One pipeline serves a remote region; a second would never pay for itself", "eff"], ["A small regional airport has room for only one operator", "eff"]];
  B.add("4.5", [
    // ---------- Level 1: Foundation ----------
    gen("4.5-01", 1, function (R) {
      var s = R.pick(SCEN), others = R.shuffle(Object.keys(M).filter(function (x) { return x !== s[1]; })).slice(0, 2);
      return { q: s[0] + ". Which moat source is that?", a: [M[s[1]], "Here " + WHY[s[1]] + "."],
        d: others.map(function (o) { return [M[o], "That's when " + WHY[o] + "."]; }) };
    }),
    tf("4.5-02", 1, [
      ["A moat is a lasting advantage that protects a company's profits from competitors.", true, "Like the water around a castle."],
      ["A moat is a company's cash in the bank.", false, "It's a lasting competitive advantage."]]),
    mc("4.5-03", 1, [
      { q: "Which is one of the five moat sources?", a: ["Switching costs", "Leaving is costly or a hassle."],
        d: [["A big advertising budget", "Rivals can advertise too."], ["A popular new product", "Products can be copied."]] },
      { q: "Which is one of the five moat sources?", a: ["Network effects", "Value grows as more people use it."],
        d: [["A new logo", "That isn't a lasting advantage."], ["A celebrity endorsement", "That can fade or be matched."]] }]),
    tf("4.5-04", 1, [
      ["A great product isn't a moat by itself, because rivals can copy or beat it.", true, "A moat stops the copying."],
      ["A great product is always a moat.", false, "Products can be copied."]]),
    mc("4.5-05", 1, [
      { q: "What does \"switching costs\" mean?", a: ["It's costly, risky or a hassle for customers to leave", "So they stay."],
        d: [["The cost of a company's switchboard", "It's about customers leaving."], ["What it costs to switch suppliers' prices", "It's about customers."]] }]),
    tf("4.5-06", 1, [
      ["Patents expire, so the moat they give doesn't last forever.", true, "Generic copies arrive."],
      ["A patent protects a product forever.", false, "Patents expire."]]),
    mc("4.5-07", 1, [
      { q: "What's a network effect?", a: ["A product getting more valuable to each user as more people use it", "Like a messaging app."],
        d: [["Having lots of offices", "That's size, not a network effect."], ["Advertising on social networks", "That's marketing."]] }]),
    tf("4.5-08", 1, [
      ["Morningstar calls an advantage expected to last 20 years or more a \"wide moat\".", true, "And at least 10 years a narrow moat."],
      ["A \"wide moat\" is one expected to last about a year.", false, "20 years or more."]]),
    mc("4.5-09", 1, [
      { q: "A start-up makes the best-reviewed water bottle on the market, with no patents, loyal brand or cost edge. A friend calls that a moat. What's wrong?", a: ["A great product alone can be copied; a moat needs something rivals can't easily match", "Moats come from things like network effects, switching costs, patents or cost advantages."],
        d: [["Nothing: the best product is always a moat", "Good products get copied."], ["Water bottles can't be sold at a profit", "They can; the question is whether the profits can be defended."]] }]),
    tf("4.5-10", 1, [
      ["A cost advantage lets a company undercut rivals or keep fatter margins.", true, "It makes things more cheaply."],
      ["A cost advantage means a company charges the highest prices.", false, "It means its costs are lowest."]]),
    mc("4.5-11", 1, [
      { q: "Why do investors pay more for companies with wide moats?", a: ["Their profits are likelier to last", "Durability is worth paying for."],
        d: [["Moats guarantee fast growth", "They protect profits, not growth."], ["Moats mean no competition ever", "Moats can erode."]] }]),
    tf("4.5-12", 1, [
      ["Efficient scale means a market is only big enough for one or two firms, so newcomers can't earn enough.", true, "Like a single pipeline."],
      ["Efficient scale means a market has room for unlimited firms.", false, "It has room for only a few."]]),
    mc("4.5-13", 1, [
      { q: "Which is an intangible-asset moat?", a: ["A licence that only a few companies can get", "Regulatory licences limit rivals."],
        d: [["A large factory", "That's a physical asset."], ["A big marketing push", "Rivals can match it."]] }]),
    tf("4.5-14", 1, [
      ["Moats can wear out as technology changes or brands fade.", true, "Keep checking them."],
      ["Once a company has a moat, it can never lose it.", false, "Moats erode."]]),
    mc("4.5-15", 1, [
      { q: "Why don't most phone users switch to a rival with a slightly better camera?", a: ["Their photos, apps and accessories are tied to their current system", "Switching costs."],
        d: [["Better cameras don't matter to anyone", "They matter; switching is just costly."], ["They're not allowed to switch", "They can; it's a hassle."]] }]),
    tf("4.5-16", 1, [
      ["Strong brands can let a company charge more than rivals for similar products.", true, "An intangible asset."],
      ["Brands never affect what customers will pay.", false, "Strong brands support higher prices."]]),

    // ---------- Level 2: Applied ----------
    sc("4.5-20", 2, [
      { s: "A resale marketplace: buyers come because the most sellers are there, and sellers come because the most buyers are there. A new rival launches with lower fees.",
        p: [{ q: "Which moat source protects the marketplace?", a: ["A network effect", "Each side attracts the other."], d: [["A patent", "Nothing here is patented."], ["Efficient scale", "This is about users attracting users."]] },
            { q: "Why might lower fees not be enough for the rival?", a: ["Buyers and sellers stay where the other side already is", "The network is the hard part to copy."], d: [["Fees don't matter to anyone", "They matter, but the network matters more."], ["The rival can't legally compete", "It can; it just struggles."]] }] }]),
    gen("4.5-21", 2, function (R) {
      var s = R.pick(SCEN), weak = R.pick(["The company's product is better than rivals' this year", "The company just launched a popular ad campaign", "The company is the market leader today"]);
      var aIsMoat = Math.random() < 0.5, right = aIsMoat ? "Situation A" : "Situation B";
      var A = aIsMoat ? s[0] : weak, Bt = aIsMoat ? weak : s[0];
      return { q: "Situation A: " + A + ". Situation B: " + Bt + ". Which describes a moat?",
        a: [right, "That's " + M[s[1]].toLowerCase() + ": " + WHY[s[1]] + "."],
        d: [[aIsMoat ? "Situation B" : "Situation A", "Rivals can copy or catch up with that."], ["Both", "Only one is a lasting advantage."]] };
    }),
    tf("4.5-22", 2, [
      ["A big user base alone isn't a network effect: the product must get more valuable to each user as others join.", true, "Streaming is mostly scale, not a network effect."],
      ["Any company with many users has a network effect.", false, "Value must rise with each new user."]]),
    mc("4.5-23", 2, [
      { q: "A streaming service has 200 million subscribers. Is that a network effect?", a: ["Mostly no: your enjoyment doesn't rise because strangers subscribe", "It's scale and content spending."],
        d: [["Yes, any big user base is", "Value must rise with each user."], ["Yes, because it streams over the internet", "The internet isn't the point."]] }]),
    tf("4.5-24", 2, [
      ["Low customer churn can come from switching costs, but also from a temporary lack of alternatives.", true, "Check why customers stay."],
      ["Low churn always proves a company has switching costs.", false, "It might just lack rivals for now."]]),
    mc("4.5-25", 2, [
      { q: "A drug company's best-seller loses its patent next year. What should an investor expect?", a: ["Cheap copies to arrive and its sales and margins to fall", "The moat is ending."],
        d: [["Sales to keep rising", "Substitutes take sales away."], ["No change", "Copies arrive quickly."]] }]),
    tf("4.5-26", 2, [
      ["Morningstar's moat ratings feed into its estimates of what companies are worth.", true, "Wide moats support higher valuations."],
      ["Moat ratings have nothing to do with valuation.", false, "They feed into it."]]),
    mc("4.5-27", 2, [
      { q: "Which business most likely has the widest moat?", a: ["A payments network accepted almost everywhere, used by billions of cardholders", "A powerful two-sided network."],
        d: [["A new restaurant with great reviews", "Easily copied."], ["A trendy clothing label", "Fashions fade."]] }]),
    tf("4.5-28", 2, [
      ["Switching costs include risk, hassle and habit, not only the price of switching.", true, "That's Morningstar's view too."],
      ["Switching costs only count if switching costs money.", false, "Hassle and risk count too."]]),
    mc("4.5-29", 2, [
      { q: "A company says its moat is \"our amazing team\". Why might an analyst push back?", a: ["People can leave, and rivals can hire good teams too", "It's hard to make lasting."],
        d: [["Teams never matter", "They matter; they're just not a structural moat."], ["Because moats must be physical", "Brands and networks aren't physical."]] }]),
    tf("4.5-30", 2, [
      ["A company can have more than one moat source at the same time.", true, "Brands plus switching costs, for example."],
      ["A company can only ever have one moat source.", false, "Several can combine."]]),
    mc("4.5-31", 2, [
      { q: "Why is a single pipeline serving a remote region hard to compete with?", a: ["A second pipeline would never earn enough to pay for itself", "Efficient scale."],
        d: [["Pipelines are illegal to build", "They need permits but aren't illegal."], ["Oil is free", "The issue is the market's size."]] }]),
    tf("4.5-32", 2, [
      ["New technology can destroy a moat, as online shopping did to many store chains.", true, "Moats aren't permanent."],
      ["Technology can never affect a moat.", false, "It often does."]]),
    mc("4.5-33", 2, [
      { q: "Which evidence best shows a moat is working?", a: ["Returns and margins well above rivals', held for many years", "Lasting excess returns."],
        d: [["One record quarter", "One quarter isn't lasting."], ["The highest revenue in the industry", "Size isn't a moat."]] }]),
    sc("4.5-34", 2, [
      { s: "A company sells software that runs hospitals' patient records. Replacing it takes two years, retraining every nurse and risking lost data. It raises prices 5% a year and almost no clients leave.",
        p: [{ q: "Which moat source is this?", a: ["Switching costs", "Leaving is long, costly and risky."], d: [["A network effect", "Hospitals don't gain from each other using it."], ["A cost advantage", "This is about clients staying."]] },
            { q: "What does the 5% yearly price rise with few clients leaving show?", a: ["Pricing power from the moat", "Clients accept the increases."], d: [["Weak competition doesn't matter", "It's the moat at work."], ["That clients love paying more", "They stay because leaving is hard."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    mc("4.5-40", 3, [
      { q: "In a pitch, an analyst says a company has a \"wide moat\". What's the key follow-up question?", a: ["What exactly is the source, and what could erode it over the next 10–20 years?", "Name the source and its threats."],
        d: [["What's its share price?", "That's not about the moat."], ["Does it have a nice logo?", "Logos aren't moats."]] }]),
    tf("4.5-41", 3, [
      ["Moats matter for valuation because they lengthen the period a company earns more than its cost of capital.", true, "Longer excess returns, higher value."],
      ["Moats only matter for next quarter's earnings.", false, "They matter over years."]]),
    sc("4.5-42", 3, [
      { s: "A drugmaker earns 70% of its profit from one medicine whose patent expires in 18 months. Its shares trade at a low P/E of 8.",
        p: [{ q: "Why might the P/E be so low?", a: ["Investors expect profits to fall when copies arrive", "A patent cliff."], d: [["The company is a bargain for sure", "The low P/E may be deserved."], ["Drugmakers always trade at 8", "It reflects the coming cliff."]] },
            { q: "What would you most want to know?", a: ["What new drugs it has coming to replace the lost profit", "The pipeline decides the future."], d: [["Its office locations", "Irrelevant."], ["Last year's dividend only", "Look forward, not back."]] }] }]),
    tf("4.5-43", 3, [
      ["A moat that's widening, such as a network growing faster than rivals', can support a rising valuation.", true, "Direction matters too."],
      ["Whether a moat is widening or shrinking doesn't matter.", false, "The trend matters a lot."]]),
    mc("4.5-44", 3, [
      { q: "Which pair is the weakest moat claim?", a: ["\"We have the best product\" and \"we're growing fastest\"", "Both can be copied or overtaken."],
        d: [["\"Our patents run to 2035\" and \"clients can't easily leave\"", "Those are real moat sources."], ["\"We're the lowest-cost producer\" and \"our network grows with each user\"", "Those are real moat sources."]] }]),
    tf("4.5-45", 3, [
      ["Regulatory licences can be a moat, but rules can change and remove it.", true, "Regulation giveth and taketh."],
      ["A licence-based moat can never be affected by new rules.", false, "Rules can change."]]),
    mc("4.5-46", 3, [
      { q: "In SaaS, net revenue retention above 100% is often cited as evidence of which moat?", a: ["Switching costs, plus customers expanding their use", "Customers stay and spend more."],
        d: [["Efficient scale", "That's about market size."], ["A cost advantage", "That's about costs."]] }]),
    tf("4.5-47", 3, [
      ["A company in a weak industry can still earn high returns if it has a strong moat of its own.", true, "The firm's advantage can beat the industry's structure."],
      ["No company in a weak industry can ever earn high returns.", false, "A strong moat can overcome it."]]),
    mc("4.5-48", 3, [
      { q: "Why might a company with a strong brand still see its moat shrink?", a: ["Tastes change, cheaper rivals improve, and new channels reach customers", "Brands need constant upkeep."],
        d: [["Brands can never weaken", "They can."], ["Because brands are physical assets", "They're intangible."]] }]),
    tf("4.5-49", 3, [
      ["A moat is only valuable if the company can turn it into high returns on its capital.", true, "The point is lasting excess returns."],
      ["Any moat is valuable even if the business earns low returns.", false, "The moat must show up in returns."]]),
    mc("4.5-50", 3, [
      { q: "Which data would best test a claimed network-effect moat in a marketplace?", a: ["Whether its share of buyers and sellers keeps growing while rivals' shrinks", "Networks should strengthen with size."],
        d: [["Its office headcount", "Irrelevant."], ["Its logo redesign", "Irrelevant."]] }]),
    tf("4.5-51", 3, [
      ["Investors often look for moats because, in competitive markets, high profits otherwise attract rivals and fade.", true, "Supply and demand (lesson 4.1)."],
      ["High profits never attract rivals.", false, "They do, unless a moat stops them."]])
  ]);
})(window.P0Bank);
