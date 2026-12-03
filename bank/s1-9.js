/* Question bank, skill 1.9: Settlement: T+1 (D44, D50). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: SEC Rule 15c6-1 (T+1 from 28 May 2024; T+2 from 5 September 2017; T+3 from June 1995); NSCC/DTCC
   as the U.S. equity clearinghouse and depository; Reg SHO (fails to deliver); under T+1 the ex-dividend date equals the
   record date. Broker rules for cash accounts vary; questions say "often" or "many brokers". */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  var DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
  // Move n business days from weekday index i (0 = Monday), skipping weekends and the listed holiday {i, wk}.
  function move(i, n, hol) {
    var d = i, wk = 0, step = n > 0 ? 1 : -1, left = Math.abs(n);
    while (left > 0) {
      d += step;
      if (d > 4) { d = 0; wk++; } if (d < 0) { d = 4; wk--; }
      if (hol && hol.i === d && hol.wk === wk) continue;
      left--;
    }
    return { i: d, wk: wk };
  }
  function label(x) { return x.wk === 0 ? DAYS[x.i] : x.wk > 0 ? "The following " + DAYS[x.i] : "The " + DAYS[x.i] + " before"; }
  B.add("1.9", [
    // ---------- Level 1: Foundation ----------
    tf("1.9-01", 1, [
      ["T+1 means a trade settles one business day after the trade date.", true, "Weekends and market holidays don't count."],
      ["T+1 means one calendar day later, even if that's a Saturday.", false, "It's one business day; weekends and holidays are skipped."]]),
    tf("1.9-02", 1, [
      ["Settlement is when the cash and the shares change hands and the trade becomes final.", true, "That's what settles."],
      ["Settlement is the moment you place your order.", false, "Placing and filling the order happen on the trade date; settlement comes after."]]),
    tf("1.9-03", 1, [
      ["The price of a trade is fixed on the trade date.", true, "Settlement just completes the swap at that price."],
      ["The price is set again on the settlement date.", false, "The price is locked in when the trade happens."]]),
    mc("1.9-04", 1, [
      { q: "Buying a used car: you agree the price and pay today, and the title is transferred to you tomorrow. Which part is like settlement?", a: ["The title being transferred to you", "That's when ownership becomes final."],
        d: [["Agreeing the price", "That's like the trade date."], ["Test-driving the car", "That's before any trade."]] }]),
    mc("1.9-05", 1, [
      { q: "What does the \"T\" in T+1 stand for?", a: ["The trade date", "The day the order fills."],
        d: [["Tuesday", "It isn't a day of the week."], ["Tax", "It's about timing, not tax."]] }]),
    tf("1.9-06", 1, [
      ["Weekends don't count when working out a settlement date.", true, "A Friday trade settles on Monday."],
      ["A trade on Friday settles on Saturday under T+1.", false, "Saturday isn't a business day; it settles Monday."]]),
    gen("1.9-07", 1, function (R) {
      var t = R.int(0, 4), s = move(t, 1), s2 = move(t, 2), right = label(s);
      var d = [[DAYS[t] + ", the same day", "The price is locked in that day, but settlement is a business day later."], [label(s2), "That's two business days: the old T+2 rule."]];
      if (t === 4) d.push(["Saturday", "Saturday isn't a business day."]);
      return { q: "You buy shares on a " + DAYS[t] + ", with no holidays that week or the next. When does the trade settle?", a: [right, "T+1: one business day after the trade date."], d: R.uniq(right, d) };
    }),
    mc("1.9-08", 1, [
      { q: "Your uncle remembers his stock sales taking two business days to settle. What changed?", a: ["In May 2024 most U.S. trades moved from T+2 to T+1, so they now settle the next business day", "He's remembering the T+2 rule, used from 2017 to May 2024."],
        d: [["Nothing: trades still take two business days", "Most U.S. stock trades have settled T+1 since 28 May 2024."], ["Trades now settle instantly, the moment they fill", "Same-day settlement (T+0) isn't the U.S. standard; T+1 is."]] }]),
    tf("1.9-09", 1, [
      ["Your app may show new shares right away, even though the trade hasn't settled yet.", true, "The trade is done; settlement follows a business day later."],
      ["If your app shows the new shares, the trade must already have settled.", false, "Apps show the trade at once; settlement comes a business day later."]]),
    mc("1.9-10", 1, [
      { q: "Who guarantees most U.S. stock trades until they settle?", a: ["A clearinghouse", "It stands in the middle and collects collateral from brokers."],
        d: [["The company that issued the shares", "The company isn't part of everyday trades."], ["The stock exchange's website", "Exchanges match orders; clearing is separate."]] }]),
    tf("1.9-11", 1, [
      ["Before May 2024, most U.S. stock trades settled two business days after the trade.", true, "That was T+2, from 2017."],
      ["U.S. stock trades have always settled T+1.", false, "It was T+5, then T+3 from 1995, T+2 from 2017 and T+1 from 2024."]]),
    mc("1.9-12", 1, [
      { q: "Why did the U.S. shorten settlement to T+1?", a: ["Less risk builds up between trade and settlement, and less collateral is tied up", "Less time, less exposure."],
        d: [["To make stocks cheaper", "Settlement speed doesn't change prices."], ["To stop prices moving after a trade", "Prices keep moving; the trade price is already fixed."]] }]),
    tf("1.9-13", 1, [
      ["From the trade date, you gain or lose if the price moves, even before the trade settles.", true, "The price you traded at is locked in."],
      ["Price moves between the trade date and settlement don't affect you.", false, "Your trade price is fixed on the trade date, so later moves are your gain or loss."]]),
    mc("1.9-14", 1, [
      { q: "You sell shares on a Monday (no holidays). When is the cash from the sale settled?", a: ["Tuesday", "One business day later."],
        d: [["Monday", "The sale is agreed then; the cash settles a business day later."], ["Wednesday", "That would be T+2."]] },
      { q: "You sell shares on a Thursday (no holidays). When is the cash from the sale settled?", a: ["Friday", "One business day later."],
        d: [["Thursday", "The sale is agreed then; the cash settles a business day later."], ["Monday", "That would be T+2."]] }]),
    tf("1.9-15", 1, [
      ["T+1 applies to most U.S. stocks, ETFs and company bonds.", true, "The 2024 change covered most broker-dealer trades."],
      ["T+1 applies only to bonds.", false, "It covers most stocks and ETFs too."]]),
    mc("1.9-16", 1, [
      { q: "Which is the misconception?", a: ["\"Ownership changes for good the instant I click buy.\"", "The trade is agreed then; it settles a business day later."],
        d: [["\"The price is fixed when my order fills.\"", "That's true."], ["\"A Friday trade settles on Monday.\"", "That's true when Monday isn't a holiday."]] }]),

    // ---------- Level 2: Applied ----------
    gen("1.9-20", 2, function (R) {
      var t = R.int(0, 4), first = move(t, 1), hol = { i: first.i, wk: first.wk }, s = move(t, 1, hol), right = label(s);
      return { q: "You trade on a " + DAYS[t] + ". " + label(first) + " is a market holiday, and there are no other holidays. When does the trade settle?",
        a: [right, "Skip the weekend and the holiday: the next business day."],
        d: R.uniq(right, [[label(first), "That's the holiday, so it isn't a business day."], [DAYS[t] + ", the same day", "Settlement is a business day after the trade."], [label(move(t, 2, hol)), "That's one business day too many."]]) };
    }),
    gen("1.9-21", 2, function (R) {
      var t = R.int(0, 4), right = label(move(t, 2));
      return { q: "Under the old T+2 rule (2017 to May 2024), when did a trade on a " + DAYS[t] + " settle, with no holidays?",
        a: [right, "Two business days after the trade date."],
        d: R.uniq(right, [[label(move(t, 1)), "That's T+1, today's rule."], [label(move(t, 3)), "That's T+3, the rule before 2017."], [DAYS[t], "Settlement was never the same day."]]) };
    }),
    gen("1.9-22", 2, function (R) {
      var x = R.pick([4, 6, 8, 10, 12]) * 100, y = R.pick([3, 5, 7, 9, 11]) * 100, n = Math.abs(x - y), inn = x > y;
      var right = inn ? "It receives " + R.count(n) + " shares" : "It delivers " + R.count(n) + " shares";
      return { q: "During one day, a broker's clients bought " + R.count(x) + " shares of a stock and sold " + R.count(y) + ". With the clearinghouse netting the trades, what does the broker settle in that stock?",
        a: [right, "Buys and sells cancel out: " + (inn ? R.count(x) + " − " + R.count(y) + " = " + R.count(n) + " shares net bought, to receive." : R.count(y) + " − " + R.count(x) + " = " + R.count(n) + " shares net sold, to deliver.")],
        d: [[(inn ? "It delivers " : "It receives ") + R.count(n) + " shares", "Check the direction: clients bought " + (inn ? "more" : "less") + " than they sold."], ["It receives " + R.count(x + y) + " shares", "Netting subtracts sales from purchases; it doesn't add them."], ["Nothing: buys and sells always cancel", "They only cancel when they're equal."]] };
    }),
    mc("1.9-23", 2, [
      { q: "What is \"delivery versus payment\"?", a: ["Shares are delivered only when the payment is made at the same moment", "Neither side hands over its part without getting the other."],
        d: [["Shares are delivered first and paid for a month later", "That would leave the seller exposed."], ["A fee for faster delivery", "It's a safeguard, not a fee."]] }]),
    tf("1.9-24", 2, [
      ["A clearinghouse becomes the buyer to every seller and the seller to every buyer.", true, "So each side faces the clearinghouse, not each other."],
      ["A clearinghouse just records trades and guarantees nothing.", false, "It guarantees trades until they settle."]]),
    mc("1.9-25", 2, [
      { q: "Why does a clearinghouse collect collateral from brokers?", a: ["To cover losses if a broker fails before its trades settle", "Collateral protects everyone else."],
        d: [["To pay the brokers' employees", "Collateral is a safety buffer, not wages."], ["To buy shares for itself", "A clearinghouse doesn't invest it like that."]] }]),
    tf("1.9-26", 2, [
      ["With shorter settlement, brokers generally need to post less collateral for the same trading.", true, "Less time between trade and settlement means less exposure to cover."],
      ["Shorter settlement means brokers must post more collateral.", false, "Less time means less exposure, so generally less collateral."]]),
    sc("1.9-27", 2, [
      { s: "A fund buys 10,000 shares on a Friday afternoon. The following Monday is a market holiday.",
        p: [{ q: "When does the trade settle?", a: ["Tuesday", "Skip the weekend and the Monday holiday."], d: [["Monday", "Monday is a holiday."], ["Saturday", "Weekends don't count."]] },
            { q: "If the stock falls 5% on Tuesday morning before settlement, whose loss is it?", a: ["The fund's: its price was locked in on Friday", "Price moves after the trade date are the buyer's gain or loss."], d: [["The seller's, because the trade hasn't settled", "The seller already sold at Friday's price."], ["The clearinghouse's", "The clearinghouse guarantees delivery, not the price."]] },
            { q: "What happens at settlement on Tuesday?", a: ["The fund's cash and the seller's shares change hands for good", "That's settlement."], d: [["The price is renegotiated", "The price was fixed on Friday."], ["The order is sent to the exchange", "That happened on Friday."]] }] }]),
    mc("1.9-28", 2, [
      { q: "In January 2021's meme-stock frenzy, why did some brokers limit buying of certain stocks?", a: ["Their clearinghouse collateral requirements jumped as trading and price swings soared", "That episode helped push the U.S. toward T+1."],
        d: [["The companies asked brokers to stop", "It was about collateral, not the companies."], ["Buying those stocks became illegal", "It wasn't illegal; brokers faced collateral calls."]] }]),
    tf("1.9-29", 2, [
      ["In a cash account, cash from a sale usually can't be withdrawn until the sale settles.", true, "Withdrawals wait for settled cash."],
      ["You can always withdraw a sale's cash the instant the sale goes through.", false, "Brokers usually wait for settlement before letting you withdraw."]]),
    mc("1.9-30", 2, [
      { q: "How are most U.S. shares held today?", a: ["Electronically, through a central depository and recorded in brokers' accounts", "Settlement updates electronic records."],
        d: [["As paper certificates kept at home", "Paper certificates are rare now."], ["At the company's head office", "Companies don't hold their investors' shares."]] }]),
    tf("1.9-31", 2, [
      ["For most U.S. trades, settlement updates electronic records rather than moving paper certificates.", true, "Shares sit in a central depository; ownership records change."],
      ["Settlement means a courier carries paper share certificates to the buyer.", false, "That was decades ago; today it's electronic."]]),
    mc("1.9-32", 2, [
      { q: "The buyer's broker fails before a trade settles. What usually happens to the seller?", a: ["The clearinghouse steps in, so the seller still gets paid", "That's the point of the guarantee."],
        d: [["The seller loses the shares and the money", "The clearinghouse guarantee prevents that."], ["The trade is redone at a new price", "The original price stands."]] }]),
    tf("1.9-33", 2, [
      ["U.S. Treasury bonds and listed options also usually settle one business day after the trade.", true, "They already settled T+1 before stocks moved."],
      ["U.S. Treasury trades settle a month after the trade.", false, "They usually settle T+1."]]),
    mc("1.9-34", 2, [
      { q: "Which is the right order of U.S. stock settlement cycles?", a: ["T+5, then T+3 (1995), T+2 (2017), T+1 (2024)", "Settlement has kept getting faster."],
        d: [["T+1, then T+2, then T+3", "It has got shorter, not longer."], ["Always T+1", "T+1 only started in 2024."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("1.9-40", 3, function (R) {
      var r = R.int(0, 4), last = move(r, -1), right = label(last);
      return { q: "A company's dividend goes to shareholders on record at the end of a " + DAYS[r] + ". Under T+1, what's the last day you can buy the shares and still get the dividend (no holidays)?",
        a: [right, "Your trade must settle by the record date, so you buy one business day before. Under T+1 the ex-dividend date is the record date itself."],
        d: R.uniq(right, [[DAYS[r] + ", the record date", "A trade that day settles after the record date; it's the ex-dividend date."], [label(move(r, -2)), "That's two business days before: the old T+2 rule."], [label(move(r, 1)), "That's after the record date."]]) };
    }),
    tf("1.9-41", 3, [
      ["Under T+1, a stock's ex-dividend date is the same day as its record date.", true, "Buy on the ex-date and your trade settles too late for the dividend."],
      ["Under T+1, the ex-dividend date is two business days before the record date.", false, "Under T+1 they're the same day."]]),
    tf("1.9-42", 3, [
      ["If a seller doesn't deliver shares by settlement, it's a \"fail to deliver\", and rules push brokers to close it out quickly.", true, "Reg SHO sets close-out deadlines."],
      ["Failed deliveries are simply ignored and the trade is forgotten.", false, "Fails must be resolved; rules set close-out deadlines."]]),
    mc("1.9-43", 3, [
      { q: "In a cash account, you sell Stock A on Monday (its cash settles Tuesday), use that cash to buy Stock B on Monday, then sell Stock B on Monday afternoon. What's the problem?", a: ["You sold B before paying for it with settled cash: a \"good faith violation\"", "Many brokers restrict an account after repeated violations."],
        d: [["Nothing: you can trade unsettled cash freely", "Selling before the purchase is paid with settled cash breaks the rules."], ["You can't sell any stock on a Monday", "There's no such rule."]] }]),
    tf("1.9-44", 3, [
      ["Canada and Mexico moved to T+1 in May 2024, at about the same time as the U.S.", true, "North American markets moved together."],
      ["The U.S. was the only country to move to T+1.", false, "Canada and Mexico moved at the same time; others have moved or plan to."]]),
    tf("1.9-45", 3, [
      ["The UK and the European Union plan to move to T+1 in October 2027.", true, "Both have set 11 October 2027 as the date."],
      ["The UK and EU already settle all stock trades on the same day.", false, "They settle T+2 today and plan to move to T+1 in October 2027."]]),
    mc("1.9-46", 3, [
      { q: "Why is same-day settlement (T+0) hard to do?", a: ["Confirming trades, arranging cash and delivering shares would all have to happen within hours", "Funding and checks across time zones get squeezed."],
        d: [["It's banned by law", "It isn't banned; it's operationally hard."], ["Prices would stop moving", "Settlement speed doesn't stop prices moving."]] }]),
    mc("1.9-47", 3, [
      { q: "Why does netting at the clearinghouse matter?", a: ["Far fewer shares and dollars need to move, cutting cost and risk", "Netting shrinks what must settle by the vast majority."],
        d: [["It lets brokers skip paying for purchases", "Net amounts still have to be paid."], ["It changes the prices of trades", "Prices stay as traded."]] }]),
    sc("1.9-48", 3, [
      { s: "A fund in Tokyo buys U.S. stocks. It pays in U.S. dollars, which it has to buy with yen. Since May 2024, its U.S. trades settle T+1.",
        p: [{ q: "Why is T+1 harder for this fund than for a U.S. fund?", a: ["It has less time to buy the dollars, across time zones, before settlement", "Its business day overlaps little with New York's."], d: [["Yen can't be exchanged for dollars", "Currencies trade every business day."], ["T+1 doesn't apply to foreign investors", "It applies to trades in U.S. markets."]] },
            { q: "What's a practical fix?", a: ["Arrange the dollars earlier, or keep some dollars ready in advance", "Pre-funding avoids a last-minute rush."], d: [["Wait for T+2 to come back", "The U.S. isn't going back."], ["Stop paying for trades", "Trades must still be paid."]] }] }]),
    gen("1.9-49", 3, function (R) {
      var p = R.int(2000, 8000) / 100, x = R.pick([5, 7, 9]) * 100, y = R.pick([2, 3, 4]) * 100, n = x - y, right = "It receives " + R.count(n) + " shares and pays " + R.money(n * p, 2);
      return { q: "A broker's clients bought " + R.count(x) + " shares and sold " + R.count(y) + " shares of the same stock, all at " + R.money(p, 2) + ". After netting, what does the broker settle?",
        a: [right, "Net " + R.count(n) + " shares bought × " + R.money(p, 2) + " = " + R.money(n * p, 2) + "."],
        d: R.uniq(right, [["It receives " + R.count(x) + " shares and pays " + R.money(x * p, 2), "Netting subtracts the " + R.count(y) + " shares sold."], ["It delivers " + R.count(n) + " shares and receives " + R.money(n * p, 2), "Clients bought more than they sold, so the broker receives shares."], ["It receives " + R.count(x + y) + " shares and pays " + R.money((x + y) * p, 2), "Netting subtracts sales; it doesn't add them."]]) };
    }),
    tf("1.9-50", 3, [
      ["Between the trade date and settlement, the clearinghouse's guarantee protects each side if the other's broker fails.", true, "That's why it collects collateral."],
      ["Until settlement, neither side has any protection if the other's broker fails.", false, "The clearinghouse guarantees the trades."]]),
    mc("1.9-51", 3, [
      { q: "Your broker lets you sell new shares before your purchase has settled. Who's on the hook if your payment never arrives?", a: ["Your broker, which is why brokers set rules on unsettled cash", "The broker must settle with the clearinghouse either way."],
        d: [["The clearinghouse, so brokers don't care", "The broker is responsible to the clearinghouse."], ["The company whose shares you bought", "The company isn't involved."]] }])
  ]);
})(window.P0Bank);
