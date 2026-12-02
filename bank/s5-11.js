/* Question bank, skill 5.11: When famous stock signals stop working (D44, D62). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   McLean & Pontiff (Journal of Finance 2016, 97 predictors): returns 26% lower out-of-sample, 58% lower after publication.
   Hou, Xue & Zhang (NBER w23394): 64% of 447 anomalies insignificant once microcaps are handled. Greenwood & Sammon (JF 2025):
   S&P 500 addition effect 7.4% in the 1990s, under 1% recently (additions predictable). Fama & French (2021): large-cap value
   premium about 0.36% a month in 1963–91, about 0.05% in 1991–2019. Daniel & Moskowitz: momentum crashes in sharp rebounds after
   panics (2009). Martineau (2022): post-earnings drift gone in non-microcaps by about 2006. Novy-Marx (2013): profitability among
   the more durable signals. Ikenberry, Lakonishok & Vermaelen (1995): buyback returns mainly in value stocks. Cohen, Malloy &
   Pomorski (2012): opportunistic insider trades informative, routine ones not. Boehmer, Jones & Zhang (2008): heavily shorted
   stocks underperformed 15.6% a year. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function d1(x) { return Math.round(x * 10) / 10; }
  B.add("5.11", [
    // ---------- Level 1: Foundation ----------
    gen("5.11-01", 1, function (R) {
      var x = R.pick([4, 5, 6, 8, 10]), left = d1(x * 0.42), right = "About " + left + "% a year";
      return { q: "A signal earned " + x + "% a year in the study that made it famous. If its returns fall 58% after publication, the average for 97 signals in one study, what's left?",
        a: [right, x + "% × (1 − 0.58) ≈ " + left + "%."],
        d: R.uniq(right, [["About " + d1(x * 0.58) + "% a year", "58% is what's lost, not what's left."], ["About " + x + "% a year", "Publication shrinks returns."], ["Nothing at all", "58% lower isn't zero."]]).slice(0, 3) };
    }),
    tf("5.11-02", 1, [
      ["Momentum is the tendency of recent winners to keep winning for a while.", true, "Trends persist, then reverse."],
      ["Momentum means cheap stocks beat expensive ones.", false, "That's value."]]),
    gen("5.11-03", 1, function (R) {
      var x = R.pick([4, 5, 6, 8, 10]), left = d1(x * 0.74), right = "About " + left + "% a year";
      return { q: "A signal earned " + x + "% a year in the years first studied. In one large study, returns were 26% lower in years outside the original sample. What would that leave?",
        a: [right, x + "% × (1 − 0.26) ≈ " + left + "%. Part of the original result was luck in the data."],
        d: R.uniq(right, [["About " + d1(x * 0.26) + "% a year", "26% is the drop, not what's left."], ["About " + (x + 26 / 10) + "% a year", "It's lower out of sample, not higher."], ["About " + x + "% a year", "Out of sample, returns were lower."]]).slice(0, 3) };
    }),
    tf("5.11-04", 1, [
      ["The value signal means buying stocks that look cheap against their earnings or book value.", true, "Cheap versus fundamentals."],
      ["The value signal means buying whatever rose most last year.", false, "That's momentum."]]),
    mc("5.11-05", 1, [
      { q: "What is a return \"signal\" (or anomaly)?", a: ["A pattern that has predicted which stocks beat others in the past", "Like value or momentum."],
        d: [["A guaranteed way to beat the market", "No signal is guaranteed."], ["A broker's buy alert", "It's a research pattern."]] }]),
    tf("5.11-06", 1, [
      ["Once a signal is published, its returns usually shrink, as investors trade on it.", true, "About 58% lower in one large study."],
      ["Publishing a signal makes it work better, because more people believe in it.", false, "Crowding shrinks the edge."]]),
    gen("5.11-07", 1, function (R) {
      var p = R.pick([20, 40, 50, 60, 100]), old = R.money(R.cents(p * 0.074), 2), now = R.money(R.cents(p * 0.01), 2), right = "About " + old + " then; under " + now + " now";
      return { q: "In the 1990s, a stock added to the S&P 500 jumped about 7.4% on the news; recently, under 1%. For a $" + p + " stock, roughly how big was the jump then and now?",
        a: [right, "$" + p + " × 7.4% and $" + p + " × 1%."],
        d: R.uniq(right, [["About " + now + " then; under " + old + " now", "Swapped: the jump shrank."], ["About " + R.money(R.cents(p * 0.74), 2) + " then; under " + R.money(R.cents(p * 0.1), 2) + " now", "Take 7.4% of $" + p + ", not 74%."], ["About " + old + " both then and now", "The jump shrank to under 1%."]]).slice(0, 3) };
    }),
    mc("5.11-08", 1, [
      { q: "A backtest shows a strategy beating the market every decade since 1970. What should you still ask?", a: ["Whether it was luck in the data, whether it faded once known, and how bad its worst years were", "A long record isn't a guarantee."],
        d: [["Nothing: 50 years of data settles it", "Signals fade, go through droughts and crash."], ["Only what it costs to subscribe", "Costs matter, but so do fading and crashes."]] }]),
    tf("5.11-09", 1, [
      ["The jump in stocks added to the S&P 500 shrank from about 7.4% in the 1990s to under 1%.", true, "Greenwood & Sammon, 2025."],
      ["Being added to the S&P 500 still reliably lifts a stock about 7%.", false, "The pop shrank to under 1%."]]),
    mc("5.11-10", 1, [
      { q: "Why did the S&P 500 inclusion jump shrink from about 7% to under 1%?", a: ["Traders learned to anticipate additions and bought in advance", "The edge was traded away."],
        d: [["The index stopped adding stocks", "It still adds them."], ["Index funds stopped buying added stocks", "They still buy."]] }]),
    tf("5.11-11", 1, [
      ["A signal is like a game's cheat code: once everyone uses it, it stops giving an edge.", true, "Crowding."],
      ["A cheat code works better the more players use it.", false, "Edges shrink when shared."]]),
    gen("5.11-12", 1, function (R) {
      var askSig = R.pick([true, false]), ins = Math.round(447 * 0.64), sig = 447 - ins, right = "About " + (askSig ? sig : ins);
      return { q: "A study re-tested 447 published return patterns, handling tiny hard-to-trade stocks properly, and found 64% weren't statistically significant. About how many " + (askSig ? "still were significant" : "weren't significant") + "?",
        a: [right, askSig ? "447 × 36% ≈ " + sig + "." : "447 × 64% ≈ " + ins + "."],
        d: R.uniq(right, [["About " + (askSig ? ins : sig), askSig ? "That's how many failed." : "That's how many passed."], ["All 447", "Most failed."], ["About 64", "64% of 447, not 64 patterns."]]).slice(0, 3) };
    }),
    tf("5.11-13", 1, [
      ["The old tendency for large stocks to keep drifting after an earnings surprise had largely vanished by about 2006.", true, "Prices now react on the day."],
      ["Large stocks still drift for months after every earnings surprise.", false, "That drift largely vanished outside the smallest stocks."]]),
    mc("5.11-14", 1, [
      { q: "Which is a momentum strategy?", a: ["Buying the stocks that rose most over the past year", "Recent winners."],
        d: [["Buying the cheapest stocks by P/E", "That's value."], ["Buying stocks just before they join the S&P 500", "That's index inclusion."]] }]),
    tf("5.11-15", 1, [
      ["Some famous patterns were partly luck: they looked strong in one period's data and weaker afterwards.", true, "Returns were about 26% lower out of sample."],
      ["Every pattern found in past data is real and lasting.", false, "Some were luck."]]),
    mc("5.11-16", 1, [
      { q: "Why do signals usually weaken after they're published?", a: ["Investors learn about them and trade on them, pushing prices to adjust", "Crowding."],
        d: [["Researchers change the rules", "Prices adjust, not rules."], ["Published signals become illegal", "They don't."]] }]),

    // ---------- Level 2: Applied ----------
    gen("5.11-20", 2, function (R) {
      var early = R.pick([true, false]), mth = early ? 0.36 : 0.05, yr = d1(mth * 12), right = "About " + yr + "% a year";
      return { q: "Among large U.S. stocks, the value premium was about " + mth + "% a month in " + (early ? "1963–1991" : "1991–2019") + ". Roughly what is that per year?",
        a: [right, mth + "% × 12 ≈ " + yr + "% (simple, ignoring compounding)."],
        d: R.uniq(right, [["About " + mth + "% a year", "That's per month."], ["About " + d1(mth * 100) + "% a year", "Multiply by 12 months."], ["About " + d1((early ? 0.05 : 0.36) * 12) + "% a year", "That's the other period."]]).slice(0, 3) };
    }),
    sc("5.11-21", 2, [
      { s: "A video promises: \"Buy every stock with a low P/E and you'll beat the market. It worked for 50 years.\"",
        p: [{ q: "First question to ask?", a: ["Are some of these stocks cheap for a reason: value traps?", "Lesson 5.7."], d: [["Is the presenter popular?", "Popularity isn't evidence."], ["Is the video long enough?", "Not relevant."]] },
            { q: "Second question?", a: ["Has the signal weakened since it became famous?", "Published signals tend to fade."], d: [["Did it work in the 1970s?", "The question is now."], ["Is the P/E written in bold?", "Not relevant."]] },
            { q: "Third question?", a: ["How badly did it do in its worst years?", "Droughts and crashes."], d: [["What was its best year?", "Best years hide the risk."], ["None: 50 years proves it", "Long records still fade."]] }] }]),
    tf("5.11-22", 2, [
      ["When tiny, hard-to-trade stocks were handled properly, 64% of 447 published patterns weren't statistically significant.", true, "Hou, Xue & Zhang."],
      ["Almost every published pattern survives careful re-testing.", false, "Most didn't."]]),
    gen("5.11-23", 2, function (R) {
      var L = R.pick([20, 25, 40, 50, 60]), need = d1((1 / (1 - L / 100) - 1) * 100), right = "About " + need + "%";
      return { q: "A strategy loses " + L + "% in a crash. What gain does it then need just to get back to even?",
        a: [right, "1 ÷ (1 − " + L / 100 + ") − 1 ≈ " + need + "%. Losses hurt more than equal gains help."],
        d: R.uniq(right, [["About " + L + "%", "The gain is on a smaller base."], ["About " + d1(L / 2) + "%", "It needs more than the loss, not less."], ["About " + (L * 2) + "%", "Recompute: 1 ÷ (1 − " + L / 100 + ") − 1."]]).slice(0, 3) };
    }),
    mc("5.11-24", 2, [
      { q: "Why does handling tiny \"microcap\" stocks properly matter when testing a signal?", a: ["They're costly and hard to trade, and can make a pattern look stronger than anyone could earn", "Paper returns versus real ones."],
        d: [["Microcaps are always the best investments", "Not the point."], ["Microcaps are illegal to trade", "They're legal."]] }]),
    tf("5.11-25", 2, [
      ["Momentum tends to crash when beaten-down stocks rebound sharply after a panic, as in spring 2009.", true, "Daniel & Moskowitz."],
      ["Momentum is safest right after a market panic.", false, "That's when it tends to crash."]]),
    gen("5.11-26", 2, function (R) {
      var u = R.pick([2, 3, 4]), n = R.pick([5, 10]), behind = Math.round((1 - Math.pow(1 - u / 100, n)) * 100), right = "About " + behind + "% behind";
      return { q: "A signal trails the market by " + u + "% a year for " + n + " years in a drought. Roughly how far behind the market is an investor by the end?",
        a: [right, "1 − (1 − " + u / 100 + ")^" + n + " ≈ " + behind + "%. Droughts compound."],
        d: R.uniq(right, [["About " + u + "% behind", "That's one year; it compounds over " + n + "."], ["About " + (u * n + 10) + "% behind", "Recompute: (1 − " + u / 100 + ")^" + n + "."], ["Even: droughts always reverse", "Nothing guarantees a reversal."]]).slice(0, 3) };
    }),
    mc("5.11-27", 2, [
      { q: "What is a \"drought\" for a signal?", a: ["A long stretch when it underperforms, even if it works on average", "Value had a long one."],
        d: [["A day with no trading", "Not the meaning."], ["A signal that never worked", "Droughts hit working signals too."]] }]),
    tf("5.11-28", 2, [
      ["Among large U.S. stocks, the value premium shrank from about 0.36% a month in 1963–1991 to about 0.05% in 1991–2019.", true, "Fama & French, 2021."],
      ["The value premium among large stocks grew steadily after 1991.", false, "It shrank to almost nothing."]]),
    mc("5.11-29", 2, [
      { q: "What is data mining in this context?", a: ["Testing many patterns until some look good by chance", "Why some signals were luck."],
        d: [["Collecting company data legally", "Not the meaning."], ["Using only one test", "It's testing too many."]] }]),
    tf("5.11-30", 2, [
      ["Trading costs can erase a small edge, so a signal must be judged after costs.", true, "Paper returns versus real ones."],
      ["Trading costs never matter for a signal's returns.", false, "They can erase small edges."]]),
    mc("5.11-31", 2, [
      { q: "A friend shows you a backtest that beat the market. Which question matters most?", a: ["Did it work outside the test period, after costs, and how bad were its worst years?", "Out of sample, net, and drawdowns."],
        d: [["What color is the chart?", "Not relevant."], ["How many times did it win in a row?", "Streaks can be luck."]] }]),
    tf("5.11-32", 2, [
      ["When many funds crowd into the same signal, they may all rush for the exit at once, deepening a crash.", true, "Crowding risk."],
      ["Crowded signals are safer because many experts agree.", false, "Crowding can deepen crashes."]]),
    mc("5.11-33", 2, [
      { q: "A friend's \"can't-lose\" strategy has beaten the market for five years. Your best reply?", a: ["Five years can be luck; check how it did outside that period and in bad markets", "Small samples mislead."],
        d: [["It's proven: five years is enough", "Short records can be luck."], ["All strategies lose, so it must be fake", "Too strong."]] }]),
    mc("5.11-34", 2, [
      { q: "Which signal has been among the more durable in research?", a: ["Profitability: more profitable companies have tended to earn higher returns", "Novy-Marx, 2013."],
        d: [["Index inclusion", "That pop shrank to under 1%."], ["Post-earnings drift in large stocks", "That largely vanished."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("5.11-40", 3, function (R) {
      var gross = R.pick([2, 2.5, 3, 4]), cost = R.pick([0.5, 1, 1.5]), net = d1(gross - cost), right = "About " + net + "% a year";
      return { q: "A signal earned " + gross + "% a year above the market on paper. Trading it costs about " + cost + "% a year. What's the real edge?",
        a: [right, gross + "% − " + cost + "% ≈ " + net + "%. Judge signals after costs."],
        d: R.uniq(right, [["About " + gross + "% a year", "Subtract the costs."], ["About " + d1(gross + cost) + "% a year", "Costs reduce the edge."], ["Nothing: any cost kills an edge", "A smaller edge can survive."]]).slice(0, 3) };
    }),
    tf("5.11-41", 3, [
      ["A study of 97 signals found returns 26% lower out of sample and 58% lower after publication.", true, "McLean & Pontiff, 2016."],
      ["A study of 97 signals found they worked better after publication.", false, "They were 58% lower."]]),
    sc("5.11-42", 3, [
      { s: "A desk note: \"Momentum unwind today: last year's biggest winners are down 6%, last year's biggest losers are up 8%, as the market rebounds sharply off its lows.\"",
        p: [{ q: "What's happening?", a: ["A momentum crash: winners and losers are swapping places in a sharp rebound", "Momentum's classic failure."], d: [["Momentum is working normally", "Winners are falling."], ["A value premium payout", "This is about momentum."]] },
            { q: "Why can this hurt crowded funds badly?", a: ["Many hold the same positions and sell at once, deepening the move", "Crowding."], d: [["Crowded funds are hedged against everything", "Not against this."], ["It can't: unwinds last minutes", "They can last weeks."]] }] }]),
    mc("5.11-43", 3, [
      { q: "Why did S&P 500 additions become easier to predict?", a: ["They're often the largest eligible companies or moves up from the MidCap index, so traders can see them coming", "Greenwood & Sammon."],
        d: [["The index now announces additions a year early", "Not the reason."], ["Additions are now random", "They became more predictable."]] }]),
    tf("5.11-44", 3, [
      ["A signal that has weakened isn't necessarily dead: smaller isn't the same as zero.", true, "Faded, not always gone."],
      ["Once a signal weakens, it always reverses and loses money.", false, "Weaker isn't negative."]]),
    gen("5.11-45", 3, function (R) {
      var x = R.pick([6, 8, 10, 12]), oos = d1(x * 0.74), post = d1(x * 0.42), right = "About " + oos + "% out of sample, about " + post + "% after publication";
      return { q: "A signal earned " + x + "% a year in its original study. Using the average from 97 signals (26% lower out of sample, 58% lower after publication), what would you expect?",
        a: [right, x + "% × 0.74 and " + x + "% × 0.42."],
        d: R.uniq(right, [["About " + post + "% out of sample, about " + oos + "% after publication", "Swapped: publication cut more."], ["About " + x + "% in both", "Both were lower."],
          ["About " + d1(x * 0.26) + "% out of sample, about " + d1(x * 0.58) + "% after publication", "Those are the drops, not what's left."]]).slice(0, 3) };
    }),
    tf("5.11-46", 3, [
      ["Buyback announcements were followed by strong returns mainly for cheap (value) stocks, not for expensive glamour stocks.", true, "Ikenberry, Lakonishok & Vermaelen, 1995."],
      ["Every buyback announcement is followed by strong returns, whatever the price.", false, "Mainly when the stock was cheap."]]),
    mc("5.11-47", 3, [
      { q: "Which insider trade has carried more information in research?", a: ["An unusual, opportunistic purchase by an executive", "Routine trades carry little."],
        d: [["A scheduled sale made every year for taxes", "Routine."], ["Every insider sale equally", "Routine sales say little."]] }]),
    tf("5.11-48", 3, [
      ["Heavily shorted stocks have tended to underperform, though a crowded short can be squeezed upward.", true, "Boehmer, Jones & Zhang, 2008: about 15.6% a year."],
      ["Heavily shorted stocks reliably outperform.", false, "They've tended to underperform."]]),
    mc("5.11-49", 3, [
      { q: "How should a careful pitch (lesson 5.12) use a famous signal like low P/E?", a: ["As supporting evidence, alongside a view on the business and what's priced in", "Not the whole case."],
        d: [["As the whole case: \"it's cheap, so buy\"", "Value traps exist."], ["Never mention it", "It can support a case."]] }]),
    tf("5.11-50", 3, [
      ["A truly risk-free signal would be traded away quickly, so lasting signals usually carry risk, such as crashes or droughts.", true, "No free lunch."],
      ["The best signals earn high returns with no risk at all.", false, "Lasting edges usually carry risk."]]),
    mc("5.11-51", 3, [
      { q: "Which test best checks whether a signal is real rather than luck?", a: ["Whether it works in other periods, other markets and after costs", "Out-of-sample evidence."],
        d: [["Whether it worked in the data it was found in", "That's where luck hides."], ["Whether famous investors use it", "Popularity isn't evidence."]] }])
  ]);
})(window.P0Bank);
