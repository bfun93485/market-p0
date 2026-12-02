/* Question bank, skill 5.9: Why a stock can fall on an earnings beat (D44, D62). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Surprise = (reported − consensus) ÷ consensus. The price already reflects the expected result, so it moves on the surprise against
   real expectations (the consensus or a higher "whisper") and on guidance. FactSet (6 and 13 Nov 2026): Q3 2026, 84% of S&P 500
   companies beat EPS estimates with 88% reported (five-year average 78%); over five years beats moved about +0.9% and misses about
   −3.1% around the report; Apple, Microsoft and Tesla beat yet averaged −0.2%. Seven common reasons a stock falls on a beat: weak
   guidance, a low-quality beat (tax, buybacks), a revenue or KPI miss, shrinking margins, a higher whisper, a run-up into the report,
   cash flow diverging from EPS. Martineau (2022): post-earnings drift gone in non-microcaps by about 2006. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function cs(R, x) { return R.money(Math.round(x) / 100, 2); } // x in cents
  function m(R, x) { return R.money(Math.round(x), 0); }
  function d1(x) { return Math.round(x * 10) / 10; }
  B.add("5.9", [
    // ---------- Level 1: Foundation ----------
    gen("5.9-01", 1, function (R) {
      var c = R.pick([50, 80, 100, 125, 200, 250]), d = R.pick([-10, -5, -4, 2, 4, 5, 10]), a = c + d, p = d1(Math.abs(d) / c * 100), beat = d > 0;
      var right = (beat ? "A beat of " : "A miss of ") + p + "%";
      return { q: "The consensus is " + cs(R, c) + " a share and the company reports " + cs(R, a) + ". Beat or miss, and by how much?",
        a: [right, "(" + cs(R, a) + " − " + cs(R, c) + ") ÷ " + cs(R, c) + " = " + (beat ? "+" : "−") + p + "%."],
        d: R.uniq(right, [[(beat ? "A miss of " : "A beat of ") + p + "%", "It came in " + (beat ? "above" : "below") + " the consensus."],
          [(beat ? "A beat of " : "A miss of ") + d1(Math.abs(d) / a * 100) + "%", "Divide by the consensus, not by the result."],
          ["In line", "It's " + Math.abs(d) + " cents " + (beat ? "above" : "below") + " the consensus."]]).slice(0, 3) };
    }),
    tf("5.9-02", 1, [
      ["The consensus is the average of analysts' published forecasts.", true, "It's the market's published benchmark."],
      ["The consensus is the number the company promises to report.", false, "It's analysts' average forecast."]]),
    gen("5.9-03", 1, function (R) {
      var c = R.pick([100, 150, 200]), w = c + R.pick([5, 10, 15]), a = c + R.pick([3, 5, 8, 12, 20]);
      if (a === w) a += 2;
      var diff = a - w, right = diff < 0 ? "Short of the whisper by " + cs(R, -diff) : "Above even the whisper, by " + cs(R, diff);
      return { q: "The published consensus is " + cs(R, c) + " a share, but investors' whisper number is " + cs(R, w) + ". The company reports " + cs(R, a) + ". Against what investors really expected, how did it do?",
        a: [right, "Compare it with the whisper: " + cs(R, a) + " versus " + cs(R, w) + "."],
        d: R.uniq(right, [["A clear win: it beat the consensus by " + cs(R, a - c), "That's only against the published consensus."],
          [diff < 0 ? "Above even the whisper, by " + cs(R, -diff) : "Short of the whisper by " + cs(R, diff), "Compare " + cs(R, a) + " with " + cs(R, w) + "."],
          ["Exactly in line with the whisper", "It's " + cs(R, Math.abs(diff)) + " away."]]).slice(0, 3) };
    }),
    tf("5.9-04", 1, [
      ["Beating the consensus is normal: in the third quarter of 2026, most S&P 500 companies beat.", true, "About 84% with 88% reported."],
      ["Only a few companies beat their earnings estimates each quarter.", false, "Most do: about 84% in Q3 2026."]]),
    mc("5.9-05", 1, [
      { q: "What is a company's earnings \"consensus\"?", a: ["The average of analysts' forecasts for its earnings", "The published benchmark."],
        d: [["The profit it reported last year", "That's history."], ["The share price divided by earnings", "That's the P/E."]] }]),
    tf("5.9-06", 1, [
      ["Before a report, the share price already reflects the result investors expect.", true, "Lesson 5.8: expectations are in the price."],
      ["A share price takes no account of expected results until they're reported.", false, "The price already includes expectations."]]),
    gen("5.9-07", 1, function (R) {
      var p = R.pick([40, 60, 90, 120, 150]), miss = R.pick([true, false]), mv = miss ? -3.1 : 0.9, np = p * (1 + mv / 100), right = R.money(R.cents(np), 2);
      return { q: "A $" + p + " stock " + (miss ? "misses" : "beats") + " its earnings estimate. If it moves like the five-year S&P 500 average around a report (" + (miss ? "−3.1%" : "+0.9%") + "), roughly where does it trade?",
        a: [right, "$" + p + " × (1 " + (miss ? "− 3.1%" : "+ 0.9%") + ") ≈ " + right + "."],
        d: R.uniq(right, [[R.money(R.cents(p * (1 - mv / 100)), 2), "That's the wrong direction."],
          [R.money(R.cents(p * (1 + (miss ? -0.9 : 3.1) / 100)), 2), "Misses averaged −3.1% and beats +0.9%."], ["$" + p + ".00", "It moved."]]).slice(0, 3) };
    }),
    mc("5.9-08", 1, [
      { q: "A friend says: \"It beat estimates, so buying before the report is a sure win.\" What's wrong with that?", a: ["Beating is normal and already expected; the price moves on the surprise and the outlook", "A beat isn't a guaranteed rise."],
        d: [["Nothing: beats always lift the stock", "Beats can still fall, as Sunny Cup's did."], ["Only misses ever matter", "Beats, misses and guidance all matter."]] }]),
    tf("5.9-09", 1, [
      ["A weak outlook for the next quarter can outweigh a beat on the last one.", true, "Value comes from future cash."],
      ["Only the quarter just reported matters to the share price.", false, "Guidance about the future often matters more."]]),
    mc("5.9-10", 1, [
      { q: "What is a company's guidance?", a: ["Its own forecast for coming results, such as next quarter's earnings", "It shapes expectations."],
        d: [["The analysts' consensus", "That's analysts' forecast, not the company's."], ["Advice to shareholders on whether to buy", "Companies don't give that."]] }]),
    tf("5.9-11", 1, [
      ["Over the five years to late 2026, S&P 500 misses were punished more than beats were rewarded.", true, "About −3.1% versus +0.9%."],
      ["Beats and misses move stocks by the same amount.", false, "Misses moved them about three times as much."]]),
    gen("5.9-12", 1, function (R) {
      var cons = R.pick([50, 60, 80, 100]), mid = cons + R.pick([-6, -4, 4, 6]), lo = mid - 2, hi = mid + 2, p = Math.round(Math.abs(mid - cons) / cons * 100), below = mid < cons;
      var right = "About " + p + "% " + (below ? "below" : "above") + " the consensus";
      return { q: "Next quarter's consensus is " + cs(R, cons) + " a share. The company guides to " + cs(R, lo) + "–" + cs(R, hi) + ". How does the midpoint of its guidance compare?",
        a: [right, "Midpoint " + cs(R, mid) + " versus " + cs(R, cons) + "."],
        d: R.uniq(right, [["About " + p + "% " + (below ? "above" : "below") + " the consensus", "The midpoint is " + (below ? "lower" : "higher") + "."],
          ["In line with the consensus", "The midpoint is " + cs(R, Math.abs(mid - cons)) + " away."],
          ["About " + Math.round(Math.abs(mid - cons) / mid * 100) + "% " + (below ? "below" : "above") + " the consensus", "Divide by the consensus."]]).slice(0, 3) };
    }),
    tf("5.9-13", 1, [
      ["A beat that comes from a one-off lower tax rate says little about the business.", true, "It's low quality: it won't repeat."],
      ["Every beat is equally good news, wherever it comes from.", false, "Quality matters."]]),
    mc("5.9-14", 1, [
      { q: "Which beat is highest quality?", a: ["Higher sales and wider margins, with cash flow growing too", "It comes from the business."],
        d: [["A lower tax rate this quarter", "One-off."], ["Fewer shares after buybacks", "Per-share growth without business growth."]] }]),
    tf("5.9-15", 1, [
      ["Bringing home an A− when your parents expected an A is like a company reporting good results below expectations.", true, "Good, but less than expected."],
      ["Any good result pleases everyone, whatever they expected.", false, "Reactions depend on expectations."]]),
    mc("5.9-16", 1, [
      { q: "What is a \"whisper number\"?", a: ["The higher earnings figure investors privately expect, beyond the published consensus", "Real expectations can sit above the consensus."],
        d: [["A secret figure the company must report", "It's an informal expectation."], ["The consensus said quietly", "It usually differs from the consensus."]] }]),

    // ---------- Level 2: Applied ----------
    gen("5.9-20", 2, function (R) {
      var P = R.pick([400, 600, 800]), S = 200, t2 = R.pick([20, 21, 22]), g = R.pick([2, 4, 5]), P2 = P + P * g / 100;
      var cons = Math.round(P * 0.75 / S * 100), atOld = Math.round(P2 * 0.75 / S * 100), act = Math.round(P2 * (1 - t2 / 100) / S * 100), tax = act - atOld, biz = atOld - cons;
      var right = "About " + cs(R, tax);
      return { q: "Analysts expected pre-tax profit of $" + P + "m, a 25% tax rate and 200m shares: EPS " + cs(R, cons) + ". The company reports pre-tax profit of $" + P2 + "m but a " + t2 + "% tax rate: EPS " + cs(R, act) + ". How much of the " + (act - cons) + "-cent beat came from the lower tax rate?",
        a: [right, "At the old 25% rate EPS would be " + cs(R, atOld) + "; the lower rate added " + cs(R, act) + " − " + cs(R, atOld) + " = " + cs(R, tax) + ". Only " + cs(R, biz) + " came from the business."],
        d: R.uniq(right, [["About " + cs(R, biz), "That's the part from the business."], ["All " + (act - cons) + " cents", "Part came from higher pre-tax profit."], ["None of it", "The rate fell from 25% to " + t2 + "%."]]).slice(0, 3) };
    }),
    sc("5.9-21", 2, [
      { s: "Sunny Cup's consensus is $0.50 a share and it reports $0.52. Investors' whisper was $0.55. Next quarter's guidance of $0.48–0.50 is below the $0.53 consensus, and same-store sales grew 2% against 4% expected.",
        p: [{ q: "Against the consensus, the result is…", a: ["A 4% beat", "$0.52 ÷ $0.50 − 1."], d: [["A 4% miss", "It's above the consensus."], ["A 10% beat", "Recompute."]] },
            { q: "Against the whisper, the result is…", a: ["3 cents short", "$0.55 − $0.52."], d: [["2 cents ahead", "That's against the consensus."], ["In line", "It's 3 cents short."]] },
            { q: "The stock falls 9%. The best explanation?", a: ["It missed real expectations, guided low and missed on same-store sales", "Three disappointments outweigh a paper beat."], d: [["The market made a mistake", "The price reacted to expectations."], ["Investors dislike beats", "They dislike disappointments."]] }] }]),
    tf("5.9-22", 2, [
      ["Buybacks can lift earnings per share even when net income doesn't grow.", true, "Fewer shares split the same profit."],
      ["EPS can only rise if net income rises.", false, "Fewer shares also lift it."]]),
    gen("5.9-23", 2, function (R) {
      var ni = R.pick([100, 200, 300]), s1 = R.pick([50, 100]), k = R.pick([0.95, 0.96, 0.98]), s2 = Math.round(s1 * k * 10) / 10, g = d1((s1 / s2 - 1) * 100);
      var right = "About " + g + "%, all from fewer shares";
      return { q: "Net income is $" + ni + "m in both years, but buybacks cut the share count from " + s1 + "m to " + s2 + "m. How much did EPS grow, and where did it come from?",
        a: [right, "EPS rose from " + R.money(ni / s1, 2) + " to " + R.money(R.cents(ni / s2), 2) + " with no profit growth."],
        d: R.uniq(right, [["None: net income didn't grow", "EPS is per share; fewer shares lift it."], ["About " + g + "%, from a stronger business", "Profit was flat."],
          ["About " + d1((1 - k) * 100) + "%, all from fewer shares", "Divide by the new share count."]]).slice(0, 3) };
    }),
    mc("5.9-24", 2, [
      { q: "A stock rose 20% in the month before its report, then fell on a small beat. Most likely why?", a: ["The run-up had already priced in a bigger beat", "Expectations rose with the price."],
        d: [["Small beats are illegal", "They aren't."], ["The run-up proves the company is weak", "It shows expectations were high."]] }]),
    tf("5.9-25", 2, [
      ["Earnings rising while cash flow falls can make investors doubt a beat.", true, "Cash confirms earnings quality."],
      ["Cash flow doesn't matter if earnings per share beat.", false, "Investors check cash flow too."]]),
    gen("5.9-26", 2, function (R) {
      var c = R.pick([800, 1000, 1200, 2000]), p = R.pick([1.5, 2, 3, 4]), a = c - c * p / 100, right = "A revenue miss of about " + p + "%";
      return { q: "A company beats its earnings estimate by 2%, but revenue comes in at " + R.money(a) + "m against a consensus of " + R.money(c) + "m. How did revenue do?",
        a: [right, "(" + R.money(a) + "m − " + R.money(c) + "m) ÷ " + R.money(c) + "m = −" + p + "%. Investors may doubt how the earnings beat was made."],
        d: R.uniq(right, [["A revenue beat of about " + p + "%", "Revenue came in below the consensus."], ["In line", "It's $" + (c - a) + "m short."],
          ["A revenue miss of about " + d1((c - a) / a * 100) + "%", "Divide by the consensus."]]).slice(0, 3) };
    }),
    mc("5.9-27", 2, [
      { q: "Why are most quarters reported as beats?", a: ["Forecasts often drift down before the report, so the bar is easy to clear", "Beating is the default."],
        d: [["Companies are always better than analysts think", "The bar is often set low."], ["Rules require companies to beat", "No such rule."]] }]),
    tf("5.9-28", 2, [
      ["A result exactly in line with the consensus can still move the stock, if investors expected more or guidance changes.", true, "The surprise is against real expectations."],
      ["A result in line with the consensus never moves the stock.", false, "Whispers and guidance still matter."]]),
    mc("5.9-29", 2, [
      { q: "Which is NOT a common reason a stock falls on a beat?", a: ["The company beat by too much", "A big beat usually helps."],
        d: [["Guidance below the consensus", "A common reason."], ["Revenue missed", "A common reason."]] }]),
    tf("5.9-30", 2, [
      ["With 88% of S&P 500 companies reported for Q3 2026, about 84% had beaten their earnings estimates.", true, "FactSet, November 2026."],
      ["In Q3 2026, only about a third of S&P 500 companies beat their estimates.", false, "About 84% did."]]),
    gen("5.9-31", 2, function (R) {
      var r1 = R.pick([100, 200, 500]), m1 = R.pick([20, 25, 30]), g = R.pick([0, 2, 4]), r2 = r1 * 1.1, o2 = r1 * m1 / 100 * (1 + g / 100), m2 = d1(o2 / r2 * 100);
      var right = "It shrank from " + m1 + "% to about " + m2 + "%";
      return { q: "Revenue rose 10% to $" + d1(r2) + "m, but operating profit " + (g ? "rose only " + g + "% to" : "stayed flat at") + " $" + d1(o2) + "m. Last year's operating margin was " + m1 + "%. What happened to the margin?",
        a: [right, "$" + d1(o2) + "m ÷ $" + d1(r2) + "m ≈ " + m2 + "%. Costs grew faster than sales."],
        d: R.uniq(right, [["It rose to about " + d1(m1 * 1.1) + "%", "Profit grew slower than revenue."], ["Unchanged at " + m1 + "%", "Profit and revenue grew at different rates."],
          ["It shrank to about " + (m1 - 10 + g) + "%", "Divide profit by revenue."]]).slice(0, 3) };
    }),
    mc("5.9-32", 2, [
      { q: "Before a report, many investors already own the stock hoping for good news. What can happen on a decent beat?", a: ["The stock falls as holders take profits, because the good news was expected", "Positioning matters."],
        d: [["The stock must rise", "Not if the news was expected."], ["Trading is halted", "Not for a beat."]] }]),
    tf("5.9-33", 2, [
      ["A company can miss earnings and still see its stock rise, if its guidance beats expectations.", true, "The outlook can outweigh the quarter."],
      ["A miss always sends a stock down.", false, "Strong guidance can outweigh it."]]),
    mc("5.9-34", 2, [
      { q: "After the headline EPS number, what do traders usually check next?", a: ["Revenue, margins and guidance against expectations", "The rest of the story."],
        d: [["The CEO's age", "Not relevant."], ["Last year's annual report cover", "Not relevant."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("5.9-40", 3, function (R) {
      var c = R.pick([80, 100, 120, 150]), w = Math.round(c * 1.06), a = Math.round(c * R.pick([1.02, 1.03, 1.04])), bc = d1((a - c) / c * 100), mw = d1((w - a) / w * 100);
      var right = "Beat the consensus by " + bc + "% but missed the whisper by about " + mw + "%";
      return { q: "Consensus EPS is " + cs(R, c) + ", the buy-side whisper " + cs(R, w) + ", and the company reports " + cs(R, a) + ". How should a trader describe it?",
        a: [right, "(" + cs(R, a) + " ÷ " + cs(R, c) + " − 1) and (" + cs(R, a) + " ÷ " + cs(R, w) + " − 1)."],
        d: R.uniq(right, [["Beat both the consensus and the whisper", "It's below the whisper."], ["Missed both the consensus and the whisper", "It's above the consensus."],
          ["Beat the whisper by " + bc + "% but missed the consensus by about " + mw + "%", "Swapped."]]).slice(0, 3) };
    }),
    tf("5.9-41", 3, [
      ["For most large stocks, the reaction to an earnings surprise now happens mostly on the day; the old slow drift had largely gone by about 2006.", true, "Martineau, 2022."],
      ["After a beat, large stocks reliably keep drifting up for months, so you can buy the day after and profit.", false, "That drift largely vanished outside the smallest stocks."]]),
    sc("5.9-42", 3, [
      { s: "Earnings night. Consensus EPS $1.20, whisper $1.26. The company reports $1.25 on revenue 1% above the consensus, and raises next year's guidance 5% above the consensus. The stock had fallen 10% in the past month.",
        p: [{ q: "Against the whisper, EPS was…", a: ["A penny short", "$1.25 versus $1.26."], d: [["5 cents ahead", "That's against the consensus."], ["In line with the consensus", "It beat the consensus."]] },
            { q: "The most likely reaction?", a: ["Up: guidance beat by a lot and expectations had fallen", "The outlook and positioning dominate."], d: [["Down: it missed the whisper by a penny", "The guidance raise matters more."], ["No move", "Big guidance changes move stocks."]] }] }]),
    mc("5.9-43", 3, [
      { q: "Which result is most likely to be rewarded?", a: ["A beat on revenue and margins, with guidance raised above the consensus", "Quality beat plus a better outlook."],
        d: [["A beat from a lower tax rate, with guidance cut", "Low quality and a weak outlook."], ["A beat from buybacks, with revenue missing", "Low quality."]] }]),
    tf("5.9-44", 3, [
      ["Headline beats are often measured on adjusted (non-GAAP) earnings, so check what was left out (lesson 2.11).", true, "Adjusted numbers can flatter."],
      ["Adjusted earnings always match GAAP earnings.", false, "They often exclude costs."]]),
    gen("5.9-45", 3, function (R) {
      var p = R.pick([50, 80, 100]), up = R.pick([10, 12, 15, 20]), dn = R.pick([3, 4, 5]), np = p * (1 + up / 100) * (1 - dn / 100), tot = d1((np / p - 1) * 100);
      var right = "About " + R.money(R.cents(np), 2) + ": still up about " + tot + "% overall";
      return { q: "A stock at $" + p + " rose " + up + "% in the month before its report, then fell " + dn + "% on a small beat. Where does it end up?",
        a: [right, "$" + p + " × " + (1 + up / 100) + " × " + (1 - dn / 100) + ". The run-up had priced in more than the beat delivered."],
        d: R.uniq(right, [["About " + R.money(R.cents(p * (1 - dn / 100)), 2) + ": down " + dn + "% overall", "Include the run-up."],
          ["About " + R.money(R.cents(p * (1 + (up - dn) / 100)), 2) + ": up exactly " + (up - dn) + "%", "Percentages compound; they don't simply subtract."],
          ["About " + R.money(R.cents(p * (1 + up / 100)), 2) + ": the beat kept the gain", "It fell " + dn + "% on the day."]]).slice(0, 3) };
    }),
    tf("5.9-46", 3, [
      ["In Q3 2026, Apple, Microsoft and Tesla all beat their estimates, yet their shares averaged a small fall around the reports.", true, "About −0.2% (FactSet)."],
      ["Every big company that beat in Q3 2026 saw its shares jump.", false, "Several beat and still slipped."]]),
    mc("5.9-47", 3, [
      { q: "A sales trader says a name is \"crowded into the print\". What does that warn?", a: ["Many investors already own it expecting good news, so a merely good result may trigger selling", "Positioning."],
        d: [["The trading floor is busy", "It's about positioning."], ["The stock can't move", "Crowded stocks can move sharply."]] }]),
    tf("5.9-48", 3, [
      ["The published consensus and the buy side's real expectations can differ, and the price reflects the real ones.", true, "Whispers matter."],
      ["The published consensus is always exactly what the market expects.", false, "Real expectations can be higher or lower."]]),
    mc("5.9-49", 3, [
      { q: "A company misses EPS by 2 cents. Which comment would most likely lift the stock?", a: ["\"We're raising full-year guidance above the consensus on strong orders.\"", "The outlook can outweigh a small miss."],
        d: [["\"The miss was due to weather.\"", "An excuse, not a better outlook."], ["\"We remain confident.\"", "Vague; says nothing new."]] }]),
    tf("5.9-50", 3, [
      ["For fast growers, a revenue miss can sink the stock even with an EPS beat, because their value depends on future growth (lesson 5.5).", true, "Growth is the story."],
      ["Revenue never matters if earnings per share beat.", false, "For growers it often matters most."]]),
    mc("5.9-51", 3, [
      { q: "Why do desks compare a result with expectations rather than with last year?", a: ["Because the price already reflects expected results, so only the surprise moves it", "Lesson 5.8."],
        d: [["Last year's results are secret", "They're public."], ["Prices only react to last year's numbers", "They react to surprises."]] }])
  ]);
})(window.P0Bank);
