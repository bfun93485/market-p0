/* Question bank, skill 5.5: Why rising rates hit fast growers hardest (D44, D61). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   No-growth value = payment ÷ r; growing value = next payment ÷ (r − g). Lesson numbers: Cash Cow $5 ÷ 8% = $62.50 → $55.56 at 9%
   (−11%); Rocket $1 ÷ (8% − 6%) = $50 → $33.33 at 9% (−33%). Duration = when, on average, the cash arrives. Qualitative only for
   2022 (rates rose quickly; fast-growing tech fell hardest). */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(Math.round(x * 100) / 100, 2); }
  function m(R, x) { return R.money(Math.round(x), 0); }
  function drop(a, b) { return Math.round((1 - b / a) * 100); }
  B.add("5.5", [
    // ---------- Level 1: Foundation ----------
    gen("5.5-01", 1, function (R) {
      var d = R.pick([2, 3, 4, 5, 6, 8]), r1 = R.pick([5, 6, 8, 10]), r2 = r1 + 1, v1 = d / (r1 / 100), v2 = d / (r2 / 100), right = "About " + drop(v1, v2) + "%";
      return { q: "A no-growth stock pays " + m(R, d) + " a year forever. Its required return rises from " + r1 + "% to " + r2 + "%. Roughly how much does its value fall?",
        a: [right, "From " + c2(R, v1) + " to " + c2(R, v2) + "."],
        d: R.uniq(right, [["About 1%", "Value falls far more than the 1-point rate change."], ["About " + (drop(v1, v2) * 3) + "%", "Recompute: " + m(R, d) + " ÷ " + r1 + "%, then ÷ " + r2 + "%."], ["It rises", "A higher rate lowers value."]]).slice(0, 3) };
    }),
    tf("5.5-02", 1, [
      ["A long-duration stock is one whose value comes mostly from cash expected far in the future.", true, "Like a fast grower."],
      ["A long-duration stock is one that has been listed for many years.", false, "It's about when the cash arrives."]]),
    gen("5.5-03", 1, function (R) {
      var d = R.pick([1, 2, 3]), g = R.pick([4, 5, 6]), r1 = g + R.pick([2, 3]), r2 = r1 + 1, v1 = d / ((r1 - g) / 100), v2 = d / ((r2 - g) / 100), right = "About " + drop(v1, v2) + "%";
      return { q: "A growth stock will pay " + m(R, d) + " next year, growing " + g + "% a year. Its required return rises from " + r1 + "% to " + r2 + "%. Roughly how much does its value fall?",
        a: [right, "From " + m(R, d) + " ÷ " + (r1 - g) + "% = " + c2(R, v1) + " to " + m(R, d) + " ÷ " + (r2 - g) + "% = " + c2(R, v2) + "."],
        d: R.uniq(right, [["About 1%", "The gap (r − g) changes by far more than 1%."], ["About " + drop(d / (r1 / 100), d / (r2 / 100)) + "%", "That ignores growth: a no-growth stock's drop."], ["It rises", "A higher rate lowers value."]]).slice(0, 3) };
    }),
    tf("5.5-04", 1, [
      ["When interest rates rise, fast-growing stocks usually fall more than mature dividend payers.", true, "Their cash is further away."],
      ["When interest rates rise, mature dividend payers always fall more than fast growers.", false, "Growers usually fall more."]]),
    mc("5.5-05", 1, [
      { q: "Which stock is the most long-duration?", a: ["A biotech expected to profit only after its drugs launch in 8 years", "Its cash is far away."],
        d: [["A supermarket chain with steady profits", "Cash comes sooner."], ["A utility paying big dividends today", "Cash comes sooner."]] }]),
    tf("5.5-06", 1, [
      ["Distant cash reacts more to a rate change because it's discounted over more years.", true, "The effect compounds."],
      ["All future cash reacts equally to a rate change, however far away it is.", false, "Distant cash reacts more."]]),
    mc("5.5-07", 1, [
      { q: "Cash Cow Co. pays $5 a year, no growth. Rocket Co. pays $1 next year, growing 6%. Rates rise from 8% to 9%. What happens?", a: ["Cash Cow falls about 11%; Rocket about 33%", "Rocket's cash is further away."],
        d: [["Both fall about 11%", "Rocket falls far more."], ["Rocket falls about 11%; Cash Cow about 33%", "It's the other way round."]] }]),
    tf("5.5-08", 1, [
      ["Rising rates can shrink the P/E investors will pay for fast growers.", true, "A higher discount rate lowers fair P/E."],
      ["Rising rates always raise P/E ratios.", false, "They tend to lower them."]]),
    mc("5.5-09", 1, [
      { q: "A friend owns a young growth company that expects most of its profits 15 years from now. They say rate rises won't touch it because it has no debt. What's wrong?", a: ["Its value rests on distant cash, which higher rates discount hardest", "Long-duration stocks are often the most rate-sensitive, debt or not."],
        d: [["Nothing: rates matter only to companies with debt", "Rates also change the value of future cash."], ["Higher rates raise the value of distant cash", "They lower it."]] }]),
    tf("5.5-10", 1, [
      ["Utilities are rate-sensitive partly because they compete with bonds for buyers who want steady income.", true, "They're called bond proxies."],
      ["Utilities never react to interest rates.", false, "They're often called bond proxies."]]),
    mc("5.5-11", 1, [
      { q: "A desk note says \"long-duration names sold off as yields jumped\". Which stocks fell?", a: ["Those with most of their value far in the future, like fast growers", "Long duration."],
        d: [["Those that pay all their cash out today", "Short duration."], ["Only bank stocks", "Not what it means."]] }]),
    tf("5.5-12", 1, [
      ["In 2022, when interest rates rose quickly, many fast-growing tech stocks fell much further than the overall market.", true, "A classic long-duration sell-off."],
      ["In 2022, rising rates lifted fast-growing tech stocks most.", false, "They were among the hardest hit."]]),
    mc("5.5-13", 1, [
      { q: "Why is a no-growth dividend payer called short-duration?", a: ["Its cash arrives steadily from the near future", "Less of its value is far away."],
        d: [["It will stop trading soon", "It's about when its cash arrives."], ["It has a short name", "Not that."]] }]),
    tf("5.5-14", 1, [
      ["Rates up doesn't always mean stocks down: rising growth forecasts or a smaller risk premium can offset it.", true, "Other inputs move too."],
      ["Whenever rates rise, every stock must fall.", false, "Other inputs can offset."]]),
    mc("5.5-15", 1, [
      { q: "The same rate rise hits two stocks. Which effect matters most for how far each falls?", a: ["How far in the future each one's cash arrives", "Duration."],
        d: [["How famous each company is", "Not the driver."], ["Which exchange each trades on", "Not the driver."]] }]),
    tf("5.5-16", 1, [
      ["A long-dated bond and a fast-growing stock share a weakness: both react strongly to rising rates.", true, "Both have distant cash."],
      ["Long-dated bonds are immune to interest rates.", false, "They're very rate-sensitive."]]),

    // ---------- Level 2: Applied ----------
    gen("5.5-20", 2, function (R) {
      var d = R.pick([1, 2]), g = R.pick([5, 6, 7]), r1 = g + 2, r2 = r1 + 1, cow = R.pick([4, 5, 6]);
      var gd = drop(d / ((r1 - g) / 100), d / ((r2 - g) / 100)), cd = drop(cow / (r1 / 100), cow / (r2 / 100)), right = "The grower: about " + gd + "% versus " + cd + "%";
      return { q: "Rates rise from " + r1 + "% to " + r2 + "%. Stock A pays " + m(R, cow) + " a year with no growth. Stock B pays " + m(R, d) + " next year, growing " + g + "% a year. Which falls more, and by roughly how much?",
        a: [right, "B's gap (r − g) goes from 2% to 3%, so its value falls by a third; A's falls by about " + cd + "%."],
        d: R.uniq(right, [["The no-growth payer: about " + gd + "% versus " + cd + "%", "It's the other way round."], ["Both fall about " + cd + "%", "The grower falls much more."], ["Neither falls", "A higher rate lowers both."]]).slice(0, 3) };
    }),
    gen("5.5-21", 2, function (R) {
      var d = R.pick([3, 4, 5, 6]), r = R.pick([5, 6, 8, 10]), dn = R.pick([1, -1]), r2 = r + dn, v1 = d / (r / 100), v2 = d / (r2 / 100), right = c2(R, v2);
      return { q: "A stock pays " + m(R, d) + " a year with no growth. Its required return " + (dn > 0 ? "rises" : "falls") + " from " + r + "% to " + r2 + "%. New value?",
        a: [right, m(R, d) + " ÷ " + r2 + "% = " + right + " (was " + c2(R, v1) + ")."],
        d: R.uniq(right, [[c2(R, v1), "The rate changed."], [c2(R, v1 * (1 - dn / 100)), "Recompute with the new rate; it moves more than 1%."], [c2(R, d * r2), "Divide by the rate as a decimal."]]).slice(0, 3) };
    }),
    tf("5.5-22", 2, [
      ["For a growing stock, a one-point rate rise shrinks the gap (r − g) proportionally more when growth is close to the required return.", true, "So fast growers are most sensitive."],
      ["Growth has no effect on how much a rate rise hurts.", false, "Higher growth makes it hurt more."]]),
    sc("5.5-23", 2, [
      { s: "Rocket Co. pays $1 next year, growing 6% a year. Investors require 8%.",
        p: [{ q: "Value today?", a: ["$50", "$1 ÷ (8% − 6%)."], d: [["$12.50", "That's $1 ÷ 8%."], ["$16.67", "That's $1 ÷ 6%."]] },
            { q: "Rates rise and investors require 9%. New value?", a: ["About $33.33", "$1 ÷ 3%."], d: [["About $49.50", "It falls far more than 1%."], ["$50", "The rate changed."]] },
            { q: "How does that compare with a no-growth stock at the same rates?", a: ["Rocket falls about 33%; the no-growth stock about 11%", "Long duration hurts."], d: [["Both fall the same", "Rocket falls three times as much."], ["The no-growth stock falls more", "Its cash comes sooner."]] }] }]),
    mc("5.5-24", 2, [
      { q: "The 10-year Treasury yield jumps on a hot inflation report. Which part of the market would a desk expect to fall most?", a: ["Fast-growing, long-duration stocks", "Distant cash, most rate-sensitive."],
        d: [["Mature, high-dividend payers", "Rate-sensitive, but usually less so."], ["Cash in the bank", "Not a stock."]] }]),
    tf("5.5-25", 2, [
      ["When rates fall, long-duration stocks tend to gain the most.", true, "The same effect in reverse."],
      ["Falling rates help mature payers far more than fast growers.", false, "Growers usually gain more."]]),
    gen("5.5-26", 2, function (R) {
      var n = R.pick([2, 10, 20, 30]), r1 = R.pick([4, 5]), r2 = r1 + 1, v1 = 100 / Math.pow(1 + r1 / 100, n), v2 = 100 / Math.pow(1 + r2 / 100, n), right = "About " + drop(v1, v2) + "%";
      return { q: "$100 arrives in " + n + " years. The discount rate rises from " + r1 + "% to " + r2 + "%. Roughly how much does its value today fall?",
        a: [right, "From " + c2(R, v1) + " to " + c2(R, v2) + ". The further away, the bigger the fall."],
        d: R.uniq(right, [["About 1%", n > 2 ? "Distant cash falls much more than 1%." : "Recompute: $100 ÷ " + (1 + r2 / 100) + "^" + n + "."], ["About " + Math.max(2, drop(v1, v2) * 2) + "%", "Recompute both values."], ["It rises", "A higher rate lowers value."]]).slice(0, 3) };
    }),
    mc("5.5-27", 2, [
      { q: "Why might a growth stock fall on a day its company reported nothing at all?", a: ["Bond yields jumped, raising the discount rate on its distant cash", "Rates moved, not the company."],
        d: [["It must have hidden bad news", "Not necessarily."], ["Prices only move on company news", "Rates move them too."]] }]),
    tf("5.5-28", 2, [
      ["A stock's sensitivity to rates depends on when its cash arrives, not just how much cash it makes.", true, "Timing is duration."],
      ["Only a stock's total profit matters for its rate sensitivity.", false, "Timing matters."]]),
    gen("5.5-29", 2, function (R) {
      var d = R.pick([1, 2]), g = R.pick([3, 5, 7]), r = g + R.pick([2, 3, 4]), v1 = d / ((r - g) / 100), r2 = r - 1, v2 = d / ((r2 - g) / 100), right = "About +" + Math.round((v2 / v1 - 1) * 100) + "%";
      return { q: "A stock will pay " + m(R, d) + " next year, growing " + g + "%. Its required return falls from " + r + "% to " + r2 + "%. Roughly how does its value change?",
        a: [right, "From " + c2(R, v1) + " to " + c2(R, v2) + "."],
        d: R.uniq(right, [["About +1%", "It rises far more than 1%."], ["About −" + Math.round((v2 / v1 - 1) * 100) + "%", "A lower rate raises value."], ["No change", "The rate changed."]]).slice(0, 3) };
    }),
    tf("5.5-30", 2, [
      ["The same 1-point rate rise can cut a no-growth payer about 11% and a fast grower about 33%.", true, "Lesson numbers: Cash Cow versus Rocket."],
      ["A 1-point rate rise cuts every stock's value by exactly 1%.", false, "Far more, and unevenly."]]),
    mc("5.5-31", 2, [
      { q: "A fund manager wants less exposure to rising rates. Which shift fits?", a: ["From long-duration growth stocks toward companies with nearer-term cash", "Shorten duration."],
        d: [["Into more fast-growing tech", "That adds duration."], ["Into longer-dated bonds", "That adds rate exposure."]] }]),
    tf("5.5-32", 2, [
      ["Growth stocks can rise even as rates rise, if their growth forecasts rise faster.", true, "Cash and rate both move."],
      ["Growth stocks can never rise while rates rise.", false, "Better forecasts can outweigh it."]]),
    mc("5.5-33", 2, [
      { q: "Why do higher interest rates raise the discount rate on stocks?", a: ["Safe bonds pay more, so stocks must offer more to compete", "Lesson 5.2."],
        d: [["Companies pay more tax", "Not the link."], ["Shares get more expensive to trade", "Not the link."]] }]),
    tf("5.5-34", 2, [
      ["A stock whose value comes from a dividend paid next year is less sensitive to rates than one whose value comes from profits in 15 years.", true, "Shorter duration."],
      ["Both are equally sensitive because both are stocks.", false, "Timing matters."]]),

    // ---------- Level 3: Desk-level ----------
    gen("5.5-40", 3, function (R) {
      var g = R.pick([2, 4, 6]), r1 = R.pick([8, 9]), r2 = r1 + 1, pe1 = 0.5 / ((r1 - g) / 100), pe2 = 0.5 / ((r2 - g) / 100), right = (Math.round(pe1 * 10) / 10) + " to " + (Math.round(pe2 * 10) / 10);
      return { q: "A company pays out half its profit and grows " + g + "% a year, so its fair P/E = 0.5 ÷ (r − " + g + "%). The required return rises from " + r1 + "% to " + r2 + "%. Fair P/E moves from…",
        a: [right, "0.5 ÷ " + (r1 - g) + "% to 0.5 ÷ " + (r2 - g) + "%."],
        d: R.uniq(right, [[(Math.round(pe2 * 10) / 10) + " to " + (Math.round(pe1 * 10) / 10), "A higher rate lowers the P/E."], [(Math.round(pe1 * 10) / 10) + " to " + (Math.round(pe1 * 10) / 10), "The rate changed."], [(Math.round(50 / r1 * 10) / 10) + " to " + (Math.round(50 / r2 * 10) / 10), "Subtract growth: 0.5 ÷ (r − g)."]]).slice(0, 3) };
    }),
    tf("5.5-41", 3, [
      ["The closer expected growth is to the required return, the more a small rate rise hurts a stock's value.", true, "(r − g) is small, so each point is a big share of it."],
      ["Stocks with growth close to their required return are the least rate-sensitive.", false, "They're the most."]]),
    sc("5.5-42", 3, [
      { s: "Before a Fed meeting, a sales trader writes: \"If the statement is hawkish and yields jump, expect the high-multiple growth names to underperform; utilities may also wobble as bond proxies.\"",
        p: [{ q: "Why would high-multiple growth names underperform?", a: ["Their value is mostly distant cash, so a higher discount rate cuts it most", "Long duration."], d: [["They pay the most dividends", "They usually pay little."], ["Hawkish means lower rates", "Hawkish means higher rates."]] },
            { q: "Why might utilities wobble?", a: ["Buyers compare their steady payouts with now-higher bond yields", "Bond proxies."], d: [["Utilities are long-duration growth stocks", "They're bought for income."], ["Utilities borrow nothing", "Not the reason given."]] }] }]),
    mc("5.5-43", 3, [
      { q: "A portfolio is full of unprofitable, fast-growing companies. What's its biggest macro risk?", a: ["A sharp rise in interest rates", "Very long duration."],
        d: [["A fall in interest rates", "That would help."], ["A strong dollar only", "Rates matter most here."]] }]),
    tf("5.5-44", 3, [
      ["Part of the reason fast-growing tech fell hard in 2022 is that its value sat far in the future just as discount rates jumped.", true, "Duration in action."],
      ["Tech's 2022 fall had nothing to do with rates.", false, "Rising rates were a big part of it."]]),
    gen("5.5-45", 3, function (R) {
      var n1 = R.pick([1, 2, 3]), n2 = R.pick([15, 20, 25]), r1 = R.pick([5, 6]), r2 = r1 + 2;
      var a1 = drop(100 / Math.pow(1 + r1 / 100, n1), 100 / Math.pow(1 + r2 / 100, n1)), a2 = drop(100 / Math.pow(1 + r1 / 100, n2), 100 / Math.pow(1 + r2 / 100, n2)), right = "About " + a1 + "% versus about " + a2 + "%";
      return { q: "Rates rise from " + r1 + "% to " + r2 + "%. How much does $100 due in " + n1 + " year" + (n1 > 1 ? "s" : "") + " lose in value today, versus $100 due in " + n2 + " years?",
        a: [right, "Distant cash loses far more: the 2-point rise compounds over " + n2 + " years."],
        d: R.uniq(right, [["About " + a2 + "% versus about " + a1 + "%", "The distant payment loses more."], ["About 2% for both", "Distant cash reacts far more."], ["About " + a1 + "% for both", "Distant cash reacts far more."]]).slice(0, 3) };
    }),
    tf("5.5-46", 3, [
      ["Investors sometimes call fast growers \"long-duration equities\" because, like long bonds, most of their value is far away.", true, "Borrowed from bond language."],
      ["\"Long-duration equity\" means a stock held for a long time.", false, "It's about when the cash arrives."]]),
    mc("5.5-47", 3, [
      { q: "Rates rise one point, but a growth stock barely moves. Which explanation is most consistent with the model?", a: ["Its growth forecasts rose at the same time, offsetting the higher rate", "Other inputs moved."],
        d: [["Growth stocks aren't affected by rates", "They usually are."], ["The model must be wrong", "Check the other inputs first."]] }]),
    tf("5.5-48", 3, [
      ["A no-growth stock's value falls about 11% when its required return rises from 8% to 9%.", true, "$5 ÷ 8% = $62.50 to $5 ÷ 9% ≈ $55.56."],
      ["A no-growth stock's value falls exactly 1% when its required return rises from 8% to 9%.", false, "About 11%."]]),
    mc("5.5-49", 3, [
      { q: "Two stocks, same required return of 9%. A grows 2% forever; B grows 7%. Rates rise one point. Which falls more?", a: ["B: its gap (r − g) goes from 2% to 3%, so it loses about a third", "A loses about 1/8."],
        d: [["A: it grows more slowly", "Slower growth means less rate sensitivity."], ["They fall equally", "B falls far more."]] }]),
    tf("5.5-50", 3, [
      ["Bond proxies and growth stocks can both fall when yields rise, but for different reasons.", true, "Income competition versus distant cash."],
      ["Utilities fall on rising yields for the same reason as fast growers: their cash is far away.", false, "Utilities' cash comes sooner; they compete with bonds for income."]]),
    mc("5.5-51", 3, [
      { q: "Which sentence would a careful sales trader say?", a: ["\"Higher yields usually hit long-duration names hardest, but growth surprises can offset it.\"", "Balanced and accurate."],
        d: [["\"Higher yields always crush every stock equally.\"", "Unequal, and not always."], ["\"Rates don't matter for equities.\"", "They matter a lot."]] }])
  ]);
})(window.P0Bank);
