/* Question bank, skill 1.8: Who's who on a trading desk (D44, D50). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: FINRA Rule 2241 (research independence, analyst pay); the 2003 Global Research Analyst
   Settlement (ten firms, about $1.4 billion). Desk practices vary by bank and product; questions say "usually" or "often". */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  var ROLES = {
    "A salesperson": ["calls a pension fund to share a trade idea", "takes a client's order and passes it to the desk", "looks after a list of investment-fund clients",
      "explains to a client what's moving the market today"],
    "A trader": ["quotes a price for 50,000 shares", "decides how much inventory the desk holds", "manages the risk of the desk's positions", "makes a market in a company's bonds"],
    "A sales trader": ["works a client's large stock order through the day", "updates a client every hour on how their order is filling",
      "splits a client's order into smaller pieces through the day"],
    "A research analyst": ["writes a report on a company's earnings", "sets a price target for a stock", "publishes a buy rating on a company", "studies an industry's prospects"]
  };
  var BACK = {
    "Risk management": ["sets limits on how much risk each desk can take", "measures how much the desk could lose on a bad day"],
    "Product control": ["checks the traders' daily profit and loss independently", "makes sure the desk's positions are valued at fair market prices"],
    "Compliance": ["watches trading for signs of insider trading", "checks that the desk follows the rules for research and client dealings"],
    "Operations": ["confirms trade details with the client's back office", "makes sure cash and securities are exchanged at settlement"]
  };
  var DOES = {
    "A salesperson": "Sales looks after clients and takes their orders.", "A trader": "Traders price trades and manage the desk's risk.",
    "A sales trader": "Sales traders work clients' orders through the day.", "A research analyst": "Analysts study companies and publish views.",
    "Risk management": "Risk management sets and watches the desk's limits.", "Product control": "Product control checks P&L and valuations.",
    "Compliance": "Compliance makes sure the rules are followed.", "Operations": "Operations confirms and settles trades."
  };
  function whoDoes(R, pools, extra) {
    var roles = Object.keys(pools), role = R.pick(roles), task = R.pick(pools[role]);
    var others = R.shuffle(roles.filter(function (r) { return r !== role; }).concat(extra || [])).slice(0, 3);
    return { role: role, task: task, d: others.map(function (o) { return [o, DOES[o] || "That isn't their main job."]; }) };
  }
  B.add("1.8", [
    // ---------- Level 1: Foundation ----------
    tf("1.8-01", 1, [
      ["Salespeople look after the bank's clients and take their orders.", true, "Sales covers the clients."],
      ["Salespeople set the prices the desk trades at.", false, "Traders set the prices; sales brings the client's request."]]),
    tf("1.8-02", 1, [
      ["Traders manage the desk's inventory and risk.", true, "They run the desk's book."],
      ["Research analysts manage the desk's inventory and risk.", false, "That's the traders' job; analysts publish research."]]),
    tf("1.8-03", 1, [
      ["Research analysts study companies and publish views on them.", true, "Ratings, price targets and reports."],
      ["Research analysts carry out clients' trades.", false, "Traders and sales traders handle the trades."]]),
    tf("1.8-04", 1, [
      ["Sales traders work clients' orders through the day and keep them updated.", true, "They sit between sales and the traders, mainly on stock desks."],
      ["Sales traders mainly write research reports.", false, "Research analysts write the reports."]]),
    mc("1.8-05", 1, [
      { q: "In the restaurant picture of a desk, who is the trader?", a: ["The chef", "Decides how to make it and what it costs."],
        d: [["The host", "The host is like sales: knows the regulars."], ["The food critic", "The critic is like research."]] },
      { q: "In the restaurant picture of a desk, who is the salesperson?", a: ["The host who knows the regulars", "Looks after the clients and passes on what they want."],
        d: [["The chef", "The chef is like the trader."], ["The server", "The server is like the sales trader."]] },
      { q: "In the restaurant picture of a desk, who is the research analyst?", a: ["The food critic", "Writes reviews everyone can read."],
        d: [["The chef", "The chef is like the trader."], ["The host", "The host is like sales."]] },
      { q: "In the restaurant picture of a desk, who is the sales trader?", a: ["The server carrying orders and updating the table", "Works the order and keeps the client informed."],
        d: [["The food critic", "The critic is like research."], ["The chef", "The chef is like the trader."]] }]),
    mc("1.8-06", 1, [
      { q: "Which job on a trading floor isn't mainly about trading?", a: ["Research analyst", "Analysts study companies and publish views."],
        d: [["Trader", "Trading is the trader's job."], ["Sales trader", "Sales traders work clients' trades."]] }]),
    gen("1.8-07", 1, function (R) {
      var w = whoDoes(R, ROLES);
      return { q: "Who on the desk usually does this: someone who " + w.task + "?", a: [w.role, "That's part of the " + w.role.replace(/^An? /, "").toLowerCase() + "'s job."], d: w.d };
    }),
    mc("1.8-08", 1, [
      { q: "Who are a bank salesperson's clients, usually?", a: ["Investment funds, pension plans and other institutions", "Sales and trading desks mostly serve big investors."],
        d: [["The bank's own traders", "Traders are colleagues, not clients."], ["Companies' CEOs looking for a job", "That isn't a trading desk's business."]] }]),
    tf("1.8-09", 1, [
      ["A salesperson asks the trader for a price, and the trader answers with one.", true, "Sales brings the request; the trader prices it."],
      ["The salesperson sets the price and the trader simply agrees.", false, "Pricing and risk sit with the trader."]]),
    mc("1.8-10", 1, [
      { q: "What does research mainly produce?", a: ["Reports with ratings and price targets", "Views on companies and industries."],
        d: [["Trade confirmations", "Operations handles confirmations."], ["Prices for clients' trades", "Traders make the prices."]] }]),
    tf("1.8-11", 1, [
      ["Behind the desk, other teams check the risk and settle the trades.", true, "Risk, product control, compliance and operations support the desk."],
      ["Once a trader agrees a trade, nobody else at the bank is involved.", false, "Other teams check the risk and make sure the trade settles."]]),
    mc("1.8-12", 1, [
      { q: "Which role sits between sales and traders, mainly on stock desks?", a: ["Sales trader", "Works clients' orders and keeps them updated."],
        d: [["Research analyst", "Analysts publish research."], ["Operations", "Operations settles trades after they're done."]] }]),
    tf("1.8-13", 1, [
      ["A buy, hold or sell rating on a stock comes from research.", true, "Analysts publish ratings."],
      ["Ratings come from whatever the traders happen to own.", false, "Ratings come from research analysts."]]),
    mc("1.8-14", 1, [
      { q: "Why do salespeople talk to their clients about the market every day?", a: ["To share ideas and market news, and win their orders", "Good coverage brings business to the desk."],
        d: [["To set the bank's risk limits", "That's risk management."], ["To settle the trades", "That's operations."]] }]),
    tf("1.8-15", 1, [
      ["One client order can involve a salesperson, a trader and operations staff.", true, "It's a team process."],
      ["Each trade is handled by exactly one person from start to finish.", false, "Several roles touch each trade."]]),
    mc("1.8-16", 1, [
      { q: "A salesperson shouts across: \"Where would you buy 50,000 shares?\" Who answers, and with what?", a: ["The trader, with a price", "Pricing is the trader's job."],
        d: [["The research analyst, with a rating", "A rating isn't a price to trade at."], ["Operations, with a settlement date", "Settlement comes after the trade."]] }]),

    // ---------- Level 2: Applied ----------
    gen("1.8-20", 2, function (R) {
      var pools = {}; Object.keys(ROLES).forEach(function (k) { pools[k] = ROLES[k]; }); pools["Operations"] = BACK["Operations"];
      var w = whoDoes(R, pools);
      return { q: "Which role usually " + w.task + "?", a: [w.role, "That's where this job sits."], d: w.d };
    }),
    sc("1.8-21", 2, [
      { s: "9:05 a.m.: a fund manager calls their salesperson at the bank wanting to buy 300,000 shares of a retailer, carefully, over the day. Overnight, the bank's analyst published a note raising the retailer to \"buy\".",
        p: [{ q: "Who usually works the 300,000-share order through the day?", a: ["A sales trader", "Working clients' orders is their job."], d: [["The research analyst", "Analysts don't work orders."], ["Operations", "Operations steps in after the trades."]] },
            { q: "Who wrote the \"buy\" note?", a: ["The research analyst", "Research publishes ratings."], d: [["The salesperson", "Sales passes research on; it doesn't write it."], ["The trader", "Traders price trades and manage risk."]] },
            { q: "If the client instead wants all 300,000 shares now at one price, who prices that risk?", a: ["A trader", "Taking a big block onto the book is the trader's call."], d: [["The research analyst", "Analysts don't price trades."], ["Compliance", "Compliance checks rules; it doesn't price trades."]] }] }]),
    mc("1.8-22", 2, [
      { q: "What's the difference between the front office and the back office?", a: ["The front office deals with clients and markets; the back office processes and settles trades", "Sales, trading and research are front office; operations is back office."],
        d: [["The front office is the bank's lobby", "It's a name for client-facing jobs, not a room."], ["There's no difference", "They do very different jobs."]] }]),
    tf("1.8-23", 2, [
      ["Product control checks the desk's profit and loss every day, independently of the traders.", true, "An independent check stops mistakes or mismarked positions."],
      ["Traders alone report their own profits, with no independent check.", false, "Product control checks P&L independently."]]),
    mc("1.8-24", 2, [
      { q: "Who makes sure the desk follows the rules, such as no trading on inside information?", a: ["Compliance", "Compliance monitors trading and client dealings."],
        d: [["The research analyst", "Analysts follow the rules too, but monitoring is compliance's job."], ["The client", "Clients don't police the bank's desk."]] }]),
    tf("1.8-25", 2, [
      ["Information barriers keep confidential deal information from the bank's dealmakers away from sales and trading.", true, "They stop traders from trading on inside information."],
      ["Traders are told about confidential deals early so they can trade first.", false, "That would be insider trading; information barriers prevent it."]]),
    mc("1.8-26", 2, [
      { q: "A salesperson gives a client \"market colour\". What is that?", a: ["Their read on what's happening: who's buying, who's selling and why", "Useful context for the client's decisions."],
        d: [["The colours on the trading screens", "It's information, not decoration."], ["A type of limit order", "It isn't an order type."]] }]),
    mc("1.8-27", 2, [
      { q: "A trader says they're \"axed\" to sell a bond. What does that mean?", a: ["The desk wants to sell that bond and may offer a good price", "Salespeople show axes to clients who might want to buy."],
        d: [["The trader was fired", "It's desk slang for an interest in trading."], ["The bond has been cancelled", "It's about the desk's wish to trade it."]] }]),
    tf("1.8-28", 2, [
      ["Sales traders often work orders as agent, while traders often take trades onto the desk's book as principal.", true, "That links back to agency vs principal."],
      ["Sales traders always take the bank's own risk on every order.", false, "They often work orders as agent; risk trades go to the traders."]]),
    mc("1.8-29", 2, [
      { q: "A client sends an order straight into the bank's trading algorithm, with no person handling it. This is often called…", a: ["Low-touch (electronic) trading", "Orders handled by people are called high-touch."],
        d: [["High-touch trading", "High-touch means a person works the order."], ["Underwriting", "Underwriting is selling new securities for a company."]] }]),
    tf("1.8-30", 2, [
      ["Research analysts can't be paid based on specific investment banking deals.", true, "FINRA rules keep analysts' pay separate from deal fees."],
      ["Analysts earn a bonus for each deal their research helps the bank win.", false, "Rules forbid paying analysts for specific banking deals."]]),
    mc("1.8-31", 2, [
      { q: "Which is true about research ratings?", a: ["They're informed opinions, and they can be wrong", "Use them as one input, not a guarantee."],
        d: [["They're guaranteed predictions", "Nobody can guarantee a stock's direction."], ["Traders set them to match their positions", "Ratings come from independent research."]] }]),
    mc("1.8-32", 2, [
      { q: "What do structurers do?", a: ["Design custom products, often using derivatives, to fit a client's needs", "They tailor products for clients."],
        d: [["Settle trades", "That's operations."], ["Write company research", "That's research."]] }]),
    tf("1.8-33", 2, [
      ["Quants, sometimes called strats, build the models and tools used to price and trade.", true, "They're the desk's technical specialists."],
      ["Quants mainly answer clients' phone calls.", false, "That's sales; quants build models and tools."]]),
    mc("1.8-34", 2, [
      { q: "The investment funds and pension plans a bank's desk serves are often called…", a: ["The buy side", "The banks serving them are the sell side."],
        d: [["The back office", "That's the bank's own operations."], ["The regulators", "Regulators oversee markets; they aren't clients."]] }]),

    // ---------- Level 3: Desk-level ----------
    tf("1.8-40", 3, [
      ["In 2003, ten big firms paid about $1.4 billion to settle charges that research had been slanted to win banking business.", true, "The Global Research Analyst Settlement led to today's separation rules."],
      ["There has never been an enforcement case about conflicts in research.", false, "The 2003 Global Research Analyst Settlement was a landmark case."]]),
    mc("1.8-41", 3, [
      { q: "The bank's dealmakers press an analyst to keep a \"buy\" rating on a company that's a banking client. What's the problem?", a: ["Research must be independent; dealmakers mustn't influence ratings", "Investors rely on research being honest."],
        d: [["Nothing: helping the bank win deals is the analyst's job", "Rules bar bankers from influencing research."], ["Only that \"buy\" ratings are illegal", "Ratings are fine; the pressure isn't."]] }]),
    sc("1.8-42", 3, [
      { s: "A bank's bond trader is long $25 million of a company's bonds and would like to sell some. Their salesperson knows a fund that has been looking to buy exactly those bonds.",
        p: [{ q: "In desk slang, the trader is…", a: ["Axed to sell", "The desk has an interest in selling."], d: [["Axed to buy", "They want to sell."], ["Over the wall", "That's about confidential information."]] },
            { q: "What should the salesperson do?", a: ["Show the axe to the fund, offering the bonds", "The fund wants them; the desk wants to sell."], d: [["Tell the fund to wait for research", "The fund already wants the bonds."], ["Ask operations for a price", "Prices come from the trader."]] },
            { q: "Why can this be good for both sides?", a: ["The fund may get a good price, and the desk lowers its inventory and risk", "Matching an axe with a client need helps both."], d: [["The desk guarantees the bonds will rise", "Nobody can guarantee that."], ["The fund avoids paying any spread at all", "There's still a price; it may just be a good one."]] }] }]),
    tf("1.8-43", 3, [
      ["Traders work within risk limits set by the bank's risk managers.", true, "Limits cap how much the desk can lose."],
      ["Traders can take any size of position they like.", false, "Risk managers set limits on positions and potential losses."]]),
    gen("1.8-44", 3, function (R) {
      var w = whoDoes(R, BACK, ["A trader"]);
      return { q: "Which team usually " + w.task + "?", a: [w.role, "That's the job of " + w.role.toLowerCase() + "."], d: w.d };
    }),
    mc("1.8-45", 3, [
      { q: "A salesperson is asked to sound out clients about a confidential upcoming bond deal. What usually happens first?", a: ["Compliance brings them \"over the wall\", and they can't trade on or share what they learn", "Wall-crossing rules control confidential information."],
        d: [["They tell all their clients straight away", "That would leak confidential information."], ["Nothing special happens", "Confidential deal information is tightly controlled."]] }]),
    tf("1.8-46", 3, [
      ["On many desks, a big share of client orders is now carried out by algorithms rather than by hand.", true, "Electronic trading handles much of today's order flow."],
      ["Algorithms play no part in how modern desks trade.", false, "Algorithms carry out a large share of client orders."]]),
    mc("1.8-47", 3, [
      { q: "Why does one client trade often involve both a salesperson and a trader?", a: ["Each specializes: one knows the client, the other prices and manages the risk", "Splitting the jobs serves the client better."],
        d: [["Rules require two signatures on every trade", "There's no such rule."], ["To double the commission", "It isn't about doubling fees."]] }]),
    tf("1.8-48", 3, [
      ["Operations staff confirm trade details with clients and make sure trades settle.", true, "They're the back office."],
      ["Operations decides which stocks the desk should buy.", false, "Operations processes trades; it doesn't choose them."]]),
    mc("1.8-49", 3, [
      { q: "An analyst publishes a downgrade from \"buy\" to \"sell\". Who is likely to discuss it with clients first?", a: ["Salespeople, talking clients through the published report", "Research reaches clients through sales, once it's published."],
        d: [["The settlement team", "Operations doesn't discuss research with clients."], ["The company's CEO", "The company doesn't distribute the bank's research."]] }]),
    sc("1.8-50", 3, [
      { s: "A fund wants to sell 1 million shares right now, at one price, and calls its salesperson. The bank will need to decide whether to take the whole block onto its book.",
        p: [{ q: "Who decides the price at which the bank would buy the block?", a: ["A trader", "Pricing a risk trade is the trader's call."], d: [["The salesperson", "Sales relays the request and the price."], ["The research analyst", "Analysts don't price trades."]] },
            { q: "Who checks that the block fits within the desk's limits?", a: ["Risk management", "Risk managers set and monitor limits."], d: [["Operations", "Operations settles the trade later."], ["The client", "The client doesn't police the bank's limits."]] },
            { q: "Who makes sure the shares and cash change hands a business day later?", a: ["Operations", "Settlement is a back-office job."], d: [["The trader", "The trader has moved on to managing the risk."], ["Research", "Research doesn't handle settlement."]] }] }]),
    tf("1.8-51", 3, [
      ["A trader's profit and loss reflects both client business and moves in the value of the desk's inventory.", true, "Spreads earned plus gains or losses on positions held."],
      ["A trader's profit comes only from commissions.", false, "Traders earn spreads and carry gains or losses on inventory."]])
  ]);
})(window.P0Bank);
