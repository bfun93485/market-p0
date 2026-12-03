/* Question bank, skill 1.7: The Volcker Rule (D44, D50). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: Bank Holding Company Act section 13 (added by Dodd-Frank Act section 619, 2010); final rule by
   the Federal Reserve, OCC, FDIC, SEC and CFTC (December 2013; full conformance July 2015); 2019 amendments tailoring
   compliance by trading assets and liabilities (significant at $20 billion or more, limited under $1 billion); 2020 covered-fund
   amendments. Fact-checked 2026-11-30: no adopted 2025-26 change to the proprietary-trading ban found (a March 2026 capital
   proposal, FR 2026-05959, could shift the "trading account" scope via the market-risk prong; not adopted). */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  B.add("1.7", [
    // ---------- Level 1: Foundation ----------
    tf("1.7-01", 1, [
      ["The Volcker Rule generally bans U.S. banks from proprietary trading.", true, "Trading just to profit from price moves for the bank itself is off-limits."],
      ["The Volcker Rule bans U.S. banks from all trading.", false, "Banks still trade to serve clients and to hedge their risks."]]),
    tf("1.7-02", 1, [
      ["Proprietary trading means a firm trading only to profit for itself, with no client involved.", true, "That's \"prop\" trading."],
      ["Proprietary trading means trading on behalf of a client.", false, "That's agency trading. Prop trading is for the firm's own profit."]]),
    tf("1.7-03", 1, [
      ["Under the Volcker Rule, a bank can still make markets for its clients.", true, "Market making serves clients, so it's allowed."],
      ["The Volcker Rule bans banks from market making.", false, "Market making for clients is one of its main exemptions."]]),
    mc("1.7-04", 1, [
      { q: "Which law created the Volcker Rule?", a: ["The Dodd-Frank Act of 2010", "It was passed after the 2008 financial crisis."],
        d: [["The Securities Act of 1933", "That law covers selling new securities to the public."], ["A 2020 pandemic law", "The rule dates from 2010."]] }]),
    mc("1.7-05", 1, [
      { q: "Why shouldn't banks gamble with their own money, according to the rule's logic?", a: ["They hold deposits insured by the government, so taxpayers could end up exposed", "That's the core argument."],
        d: [["Because trading is always unprofitable", "Trading can be very profitable; the issue is risk to insured deposits."], ["Because banks don't have any money", "Banks have plenty of capital; the issue is what they risk it on."]] }]),
    mc("1.7-06", 1, [
      { q: "A grocery store earns by selling food to shoppers. Which would be like proprietary trading?", a: ["Using the store's cash to bet that egg prices will rise", "A bet for the store itself, with no shopper involved."],
        d: [["Keeping its shelves stocked for shoppers", "That's like market making: serving customers."], ["Insuring a delivery against breaking", "That's like hedging: reducing risk."]] }]),
    tf("1.7-07", 1, [
      ["The Volcker Rule is named after Paul Volcker, a former chair of the Federal Reserve.", true, "He argued banks shouldn't make bets with insured deposits."],
      ["The Volcker Rule is named after the bank that broke it first.", false, "It's named after Paul Volcker, a former Fed chair."]]),
    mc("1.7-08", 1, [
      { q: "Which activity does the Volcker Rule still allow banks to do?", a: ["Hedging the bank's own risks", "Reducing risk is allowed."],
        d: [["Betting the bank's money that a stock will rise", "That's proprietary trading."], ["Trading only for the bank's own profit", "That's proprietary trading."]] },
      { q: "Which activity does the Volcker Rule still allow banks to do?", a: ["Underwriting new securities for companies", "Helping companies raise money is allowed."],
        d: [["A trading desk built to bet on price moves", "That's a proprietary trading desk."], ["Trading for the bank's own profit with no client", "That's proprietary trading."]] }]),
    tf("1.7-09", 1, [
      ["A hedge fund that isn't part of a bank can still trade for its own profit.", true, "The rule covers banks and the companies connected to them."],
      ["The Volcker Rule bans hedge funds from trading for profit.", false, "It covers banks; independent hedge funds aren't covered."]]),
    mc("1.7-10", 1, [
      { q: "Which is the misconception?", a: ["\"Bank traders try to pick winning stocks for the bank.\"", "At U.S. banks, traders mainly serve clients; betting the bank's money is restricted."],
        d: [["\"Bank traders make markets for clients.\"", "That's true: market making is allowed."], ["\"Banks hedge their own risks.\"", "That's true: hedging is allowed."]] }]),
    tf("1.7-11", 1, [
      ["The Volcker Rule was a response to the 2008 financial crisis.", true, "It was part of the Dodd-Frank reforms passed in 2010."],
      ["The Volcker Rule was written after the 1929 crash.", false, "It came after the 2008 crisis, in the 2010 Dodd-Frank Act."]]),
    mc("1.7-12", 1, [
      { q: "A bank's trader buys bonds only because the trader thinks prices will rise. No client is involved. That's…", a: ["Proprietary trading, which the rule bans", "A bet for the bank itself."],
        d: [["Market making", "Market making serves clients who want to trade."], ["Hedging", "A hedge reduces an existing risk; this adds one."]] },
      { q: "A bank holds bonds because clients ask to buy and sell them every day. That's…", a: ["Market making, which the rule allows", "Inventory to serve clients."],
        d: [["Proprietary trading", "The inventory is there for clients, not as a bet."], ["Underwriting", "Underwriting helps issuers sell new securities."]] }]),
    tf("1.7-13", 1, [
      ["The rule applies to banks with government-insured deposits and the companies connected to them.", true, "Those are called banking entities."],
      ["The Volcker Rule applies to every investor in the U.S.", false, "It covers banking entities, not individual investors or independent funds."]]),
    mc("1.7-14", 1, [
      { q: "What's the simplest way to describe the Volcker Rule?", a: ["Banks can serve clients but can't bet their own money on prices", "Serve, don't speculate."],
        d: [["Banks must buy stocks for every customer", "It doesn't force any trades."], ["Banks can't hold any inventory", "Market making needs inventory, and it's allowed."]] }]),
    tf("1.7-15", 1, [
      ["A bank trading U.S. government bonds is generally allowed under the Volcker Rule.", true, "Trading U.S. government bonds is one of the exemptions."],
      ["The Volcker Rule bans banks from trading U.S. government bonds.", false, "Government bonds are exempt."]]),
    mc("1.7-16", 1, [
      { q: "Which firm is NOT covered by the Volcker Rule?", a: ["An independent hedge fund", "It isn't a bank, so it can trade for its own profit."],
        d: [["A large U.S. bank", "Banks are exactly who the rule covers."], ["A broker-dealer owned by a U.S. bank", "Companies connected to a bank are covered too."]] }]),

    // ---------- Level 2: Applied ----------
    sc("1.7-20", 2, [
      { s: "Three trades at a U.S. bank. Trade A: the bank buys 50,000 shares from a pension fund that needs to sell. Trade B: a trader buys $20 million of oil company stock because they think oil will rise; no client asked. Trade C: the bank buys protection that pays off if bonds it holds fall in value.",
        p: [{ q: "Which trade is proprietary trading?", a: ["Trade B", "A bet for the bank with no client involved."], d: [["Trade A", "That serves a client who needs to sell."], ["Trade C", "That reduces the bank's risk: a hedge."]] },
            { q: "Which trade is a hedge?", a: ["Trade C", "It offsets a risk the bank already has."], d: [["Trade A", "That's serving a client as principal."], ["Trade B", "That adds risk rather than reducing it."]] },
            { q: "Which trade is market making for a client?", a: ["Trade A", "The bank takes the shares into inventory to serve the client."], d: [["Trade B", "No client is involved."], ["Trade C", "That's a hedge."]] }] }]),
    mc("1.7-21", 2, [
      { q: "Under the rule, how much inventory should a market-making desk hold?", a: ["Enough to meet what clients are reasonably expected to want in the near term", "Inventory sized to client demand, not to a bet."],
        d: [["As much as the trader wants, if they expect prices to rise", "That would be a bet."], ["None at all", "Market making needs some inventory."]] }]),
    tf("1.7-22", 2, [
      ["A market-making desk holding far more inventory than its clients ever trade could look like proprietary trading.", true, "Inventory should match reasonably expected client demand."],
      ["A market-making desk can hold any amount of inventory, however large.", false, "It should be sized to clients' reasonably expected near-term demand."]]),
    mc("1.7-23", 2, [
      { q: "A bank's trader holds a large pile of bonds overnight. A regulator asks whether that's allowed under the Volcker Rule. What does the answer mostly depend on?", a: ["Why it's held: to meet expected client demand or hedge, or as a bet", "The same position can be market making or a proprietary bet; the purpose decides."],
        d: [["How big the bank is", "Size alone doesn't decide; the rule is about the purpose of the trade."], ["Whether the bonds rose in value", "Profit or loss doesn't make a trade allowed or banned."]] }]),
    tf("1.7-24", 2, [
      ["To help tell market making from betting, large banks report measurements of each trading desk's activity.", true, "Regulators watch figures such as each desk's inventory, risk and profit sources."],
      ["Regulators simply trust banks' word that they aren't proprietary trading.", false, "Large banks must report measurements of each desk's activity."]]),
    mc("1.7-25", 2, [
      { q: "A bank sells a client a contract and then buys an offsetting contract so that price moves don't hurt it. The second trade is…", a: ["A hedge", "It offsets the risk created by serving the client."],
        d: [["Proprietary trading", "It reduces risk rather than taking a bet."], ["Underwriting", "Underwriting is helping issuers sell new securities."]] }]),
    tf("1.7-26", 2, [
      ["The Volcker Rule also limits banks' investments in hedge funds and private equity funds.", true, "Banks may only keep small stakes in such funds."],
      ["The Volcker Rule encourages banks to own as many hedge funds as they like.", false, "It limits banks' stakes in hedge funds and private equity funds."]]),
    mc("1.7-27", 2, [
      { q: "After the Volcker Rule, what did many big banks do with their proprietary trading desks?", a: ["Closed them or spun them off", "Some prop traders left to start or join hedge funds."],
        d: [["Doubled their size", "The rule bans proprietary trading at banks."], ["Renamed them and kept betting", "Renaming wouldn't change what the desk does, and regulators watch the activity."]] }]),
    tf("1.7-28", 2, [
      ["A principal trade made to serve a client isn't the same as proprietary trading.", true, "Principal means trading from inventory; prop trading means betting for the firm. Market making is principal trading that serves clients."],
      ["Every principal trade is banned proprietary trading.", false, "Market making is principal trading that serves clients, and it's allowed."]]),
    mc("1.7-29", 2, [
      { q: "Which agencies wrote the rules that put the Volcker Rule into effect?", a: ["Five U.S. regulators, including the Federal Reserve and the SEC", "The Fed, OCC, FDIC, SEC and CFTC adopted them together."],
        d: [["The stock exchanges", "Exchanges run markets; they didn't write this rule."], ["Each bank, for itself", "The rules come from regulators."]] }]),
    tf("1.7-30", 2, [
      ["Hedging is allowed under the Volcker Rule only when it reduces specific risks the bank actually has.", true, "A \"hedge\" with no risk behind it would just be a bet."],
      ["Any trade a bank calls a hedge is automatically allowed.", false, "A hedge has to offset real risks the bank has."]]),
    mc("1.7-31", 2, [
      { q: "A desk's profits come mostly from prices rising on stock it has held for months, while its client trading is tiny. What does that suggest?", a: ["It may be acting more like a proprietary trader than a market maker", "Market makers earn mainly from serving clients, not from long holds."],
        d: [["It's a model market maker", "Market makers earn mostly from client flow."], ["Nothing: profits don't tell you anything", "Where profits come from is one of the signals regulators watch."]] }]),
    sc("1.7-32", 2, [
      { s: "A trader at a U.S. bank's stock desk tells a colleague: \"I'm sure this chip stock will double. Let's put $30 million of the bank's money in it and hold it for a year.\" No client has asked for the stock.",
        p: [{ q: "What would that trade be?", a: ["Proprietary trading", "A bet with the bank's money and no client involved."], d: [["Market making", "No client wants to trade."], ["Hedging", "It adds risk rather than reducing it."]] },
            { q: "Is it allowed at a U.S. bank?", a: ["Generally no: the Volcker Rule bans it", "Banks can't bet their own money like this."], d: [["Yes, if the trader is confident", "Confidence doesn't make it allowed."], ["Yes, because it's held for a year", "Holding a bet longer doesn't make it allowed."]] }] },
      { s: "Clients of a U.S. bank buy and sell a company's bonds every day. The bank's desk keeps a small stock of those bonds so it can trade with clients right away, and hedges the interest-rate risk.",
        p: [{ q: "What is the desk doing?", a: ["Market making, with a hedge", "Serving clients from inventory and reducing its risk."], d: [["Proprietary trading", "The inventory is there for clients."], ["Underwriting", "It isn't selling new bonds for the company."]] },
            { q: "Is it allowed?", a: ["Yes: both are exemptions under the Volcker Rule", "Market making and hedging are allowed."], d: [["No: banks can't hold bonds", "Inventory for clients is allowed."], ["Only the hedge is allowed", "Market making is allowed too."]] }] }]),
    mc("1.7-33", 2, [
      { q: "Which is the best one-line difference between market making and proprietary trading?", a: ["Market making serves clients' trading needs; proprietary trading is a bet for the firm itself", "Who it's for is the key."],
        d: [["Market making is legal; proprietary trading is illegal for everyone", "Prop trading is banned only for banking entities."], ["They're the same thing with different names", "The rule treats them very differently."]] }]),
    tf("1.7-34", 2, [
      ["A bank's broker-dealer arm is generally covered by the Volcker Rule, even though it doesn't take deposits itself.", true, "The rule covers companies connected to a bank, not just the bank."],
      ["Only the part of a bank that takes deposits is covered by the Volcker Rule.", false, "Companies connected to the bank, such as its broker-dealer, are covered too."]]),

    // ---------- Level 3: Desk-level ----------
    gen("1.7-40", 3, function (R) {
      var b = R.pick([0.4, 0.7, 3, 8, 15, 25, 60, 120]);
      var tier = b >= 20 ? "Significant: the strictest compliance program" : b >= 1 ? "Moderate: a lighter compliance program" : "Limited: the lightest requirements";
      var all = ["Significant: the strictest compliance program", "Moderate: a lighter compliance program", "Limited: the lightest requirements"];
      return { q: "Since the 2019 changes, Volcker Rule compliance depends on a bank's trading assets and liabilities (significant at $20 billion or more, limited under $1 billion, moderate in between). A bank has about $" + b + " billion. Which group is it in?",
        a: [tier, "$" + b + " billion is " + (b >= 20 ? "$20 billion or more." : b >= 1 ? "between $1 billion and $20 billion." : "under $1 billion.")],
        d: all.filter(function (t) { return t !== tier; }).map(function (t) { return [t, "Compare $" + b + " billion with the $1 billion and $20 billion lines."]; }) };
    }),
    tf("1.7-41", 3, [
      ["In 2012, a JPMorgan unit lost about $6 billion on trades it described as hedging, which fed the debate over where hedging ends and betting begins.", true, "The \"London Whale\" losses became a case study for the rule's hedging exemption."],
      ["The \"London Whale\" was a prop trader at a hedge fund outside the banking system.", false, "It was a unit of JPMorgan, a bank, and the trades were described as hedging."]]),
    mc("1.7-42", 3, [
      { q: "Market-making inventory must be designed not to exceed the \"reasonably expected near-term demand\" of whom?", a: ["Clients, customers and counterparties", "Inventory should track what they're expected to want."],
        d: [["The bank's shareholders", "It's about client trading demand."], ["The trader's own forecasts", "Sizing to a forecast would be a bet."]] }]),
    tf("1.7-43", 3, [
      ["A bank may sponsor a fund for its clients but generally keep only a small stake in it.", true, "Banks' stakes in hedge funds and private equity funds are limited (generally to 3% of a fund)."],
      ["A bank may own 100% of a hedge fund it runs, to trade freely through it.", false, "That would be a way around the ban; stakes are limited."]]),
    mc("1.7-44", 3, [
      { q: "Why might a bank's desk keep a hedge even though the hedge itself loses money one quarter?", a: ["Because it offset a gain or loss on the position it protects; judge them together", "A hedge is judged with the risk it covers."],
        d: [["Because losing money proves it was proprietary trading", "A hedge can lose while the protected position gains."], ["Because hedges never lose money", "Hedges can lose; that's the cost of protection."]] }]),
    tf("1.7-45", 3, [
      ["The Volcker Rule's full compliance deadline for banks was July 2015.", true, "The final rule was adopted in December 2013, with a conformance period to 21 July 2015."],
      ["Banks had to comply with the Volcker Rule the day Dodd-Frank was signed in 2010.", false, "Rules were finalized in 2013, with full conformance by July 2015."]]),
    mc("1.7-46", 3, [
      { q: "A desk underwrites a company's new bonds and briefly holds some unsold bonds. Under the Volcker Rule, that's…", a: ["Allowed under the underwriting exemption, if sized to expected demand", "Underwriting is allowed when it's genuinely helping the issuer sell."],
        d: [["Banned proprietary trading", "Holding unsold bonds briefly is part of underwriting."], ["Only allowed if the bonds rise", "Whether it's allowed doesn't depend on the price."]] }]),
    gen("1.7-47", 3, function (R) {
      // Pick the verdict first so neither answer dominates
      var clientDays = R.pick([2, 3, 4]), daily = R.pick([5, 10, 20]) * 1000, big = Math.random() < 0.5;
      var days = big ? R.pick([15, 20, 30, 40]) : R.pick([1, 2, clientDays]), inv = daily * days;
      var right = big ? "It looks larger than client demand explains, which could signal a bet" : "It looks in line with serving clients";
      var other = big ? "It looks in line with serving clients" : "It looks larger than client demand explains, which could signal a bet";
      return { q: "Clients usually trade about " + R.count(daily) + " shares a day of a stock, and the desk normally clears client trades within " + clientDays + " days. The desk holds " + R.count(inv) + " shares (about " + (Math.round(days * 10) / 10) + " days of client trading). How does that inventory look?",
        a: [right, big ? "Holding many times more than clients trade in a few days is hard to explain as market making." : "A few days of client trading is consistent with market making."],
        d: [[other, big ? "It's about " + (Math.round(days * 10) / 10) + " days of client trading, far more than the desk usually needs." : "About " + (Math.round(days * 10) / 10) + " days of client trading is within the desk's normal range."], ["You can't tell anything from inventory size", "Inventory relative to client demand is a key signal."]] };
    }),
    tf("1.7-48", 3, [
      ["The rule allows some trading by banks' foreign offices that happens entirely outside the U.S.", true, "There's an exemption for trading solely outside the United States by non-U.S. banks."],
      ["The Volcker Rule bans every bank in the world from all trading.", false, "It targets U.S. banking entities' proprietary trading, with exemptions."]]),
    mc("1.7-49", 3, [
      { q: "A critic says the Volcker Rule makes markets less liquid. What's the argument?", a: ["Banks hold less inventory, so there's less capacity to absorb big client trades", "Some studies link the rule to thinner bond-market liquidity in stress; others find small effects."],
        d: [["Banks can no longer make markets at all", "Market making is still allowed."], ["Banks are now forced to buy everything clients sell", "No rule forces that."]] }]),
    sc("1.7-50", 3, [
      { s: "A bank's corporate bond desk has seen client trading fall sharply, yet its inventory has tripled over six months. Most of its profit this year came from bond prices rising, not from client trading.",
        p: [{ q: "What would a regulator likely ask?", a: ["Whether the inventory reflects client demand or a bet on prices", "Inventory up while client trading falls is a warning sign."], d: [["Whether the desk could hold even more", "The concern is that it's already too much for clients' needs."], ["Nothing: profits are always fine", "Where the profits come from matters."]] },
            { q: "Which change would best show the desk is market making?", a: ["Bring inventory back in line with expected client demand", "Size inventory to what clients are expected to trade."], d: [["Rename the desk", "Names don't change what a desk does."], ["Stop hedging", "Dropping hedges adds risk; it doesn't make the activity client-driven."]] }] }]),
    tf("1.7-51", 3, [
      ["A bank's trader can still lose money while market making; losses alone don't prove proprietary trading.", true, "Market makers can lose when prices move against inventory; what matters is the purpose and sizing."],
      ["If a market-making desk ever loses money, it must have been proprietary trading.", false, "Market makers can lose on inventory; losses alone don't decide it."]])
  ]);
})(window.P0Bank);
