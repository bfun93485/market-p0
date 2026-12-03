/* Question bank, skill 2.11: Adjusted (non-GAAP) numbers (D44, D53). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: SEC Regulation G (adopted 2003 under Sarbanes-Oxley section 401(b)) and Regulation S-K Item
   10(e); SEC staff Compliance and Disclosure Interpretations on non-GAAP measures (updated December 2022): reconcile to
   the most comparable GAAP measure; GAAP with equal or greater prominence in filings and earnings releases; excluding
   normal, recurring cash operating expenses can be misleading; individually tailored accounting can be misleading;
   no per-share liquidity measures such as free cash flow per share in filings. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function d2(R, x) { return R.money(Math.round(x * 100) / 100, 2); }
  var ADJ = [["restructuring costs", "Often excluded; check whether they come back every year."], ["stock-based pay", "A real cost paid in shares; it dilutes owners."],
    ["amortization of intangibles from acquisitions", "Commonly excluded; the acquisitions were real spending."], ["a one-off legal settlement", "Excluding a genuinely one-off item can be reasonable if explained."]];
  B.add("2.11", [
    // ---------- Level 1: Foundation ----------
    gen("2.11-01", 1, function (R) {
      var g = R.pick([0.5, 0.8, 1, 1.2, 1.5, 2]), a1 = R.pick([0.1, 0.2, 0.3]), a2 = R.pick([0.05, 0.1, 0.25]), adj = g + a1 + a2, right = d2(R, adj);
      var i1 = R.int(0, 3), i2 = (i1 + R.int(1, 3)) % 4;
      return { q: "GAAP EPS is " + d2(R, g) + ". The company adds back " + d2(R, a1) + " a share of " + ADJ[i1][0] + " and " + d2(R, a2) + " a share of " + ADJ[i2][0] + ". What's its adjusted EPS?",
        a: [right, d2(R, g) + " + " + d2(R, a1) + " + " + d2(R, a2) + " = " + right + ". Each add-back is a cost left out."],
        d: R.uniq(right, [[d2(R, g), "That's GAAP EPS, before add-backs."], [d2(R, g - a1 - a2), "Add-backs raise adjusted EPS."], [d2(R, g + a1), "Both add-backs count."]]) };
    }),
    tf("2.11-02", 1, [
      ["GAAP numbers follow the official accounting rules; non-GAAP numbers are a company's own adjusted measures.", true, "GAAP: generally accepted accounting principles."],
      ["Non-GAAP numbers are the official figures approved by the SEC.", false, "They're the company's own measures."]]),
    tf("2.11-03", 1, [
      ["Adjusted numbers usually leave out some costs.", true, "That's what makes them \"adjusted\"."],
      ["Adjusted numbers always include every cost.", false, "They leave some out."]]),
    tf("2.11-04", 1, [
      ["Every adjustment removes a real cost, even if the company calls it one-off.", true, "Judge whether it really is one-off."],
      ["Adjusted costs aren't real costs.", false, "They were really incurred; they're just left out."]]),
    mc("2.11-05", 1, [
      { q: "A student's \"adjusted GPA\" leaves out their two hardest classes. What's the lesson for company numbers?", a: ["Always look at what was left out and at the official number too", "Adjustments can flatter."],
        d: [["Adjusted numbers are always more accurate", "They can hide real weaknesses."], ["Official numbers don't matter", "They're the starting point."]] }]),
    mc("2.11-06", 1, [
      { q: "An earnings release headlines \"adjusted EPS of $1.40\" and, further down, \"EPS of $0.95.\" Which number is non-GAAP?", a: ["The $1.40 adjusted EPS", "Adjusted numbers aren't defined by the accounting rules; the $0.95 is GAAP EPS."],
        d: [["The $0.95 EPS", "That's the GAAP number the adjusted one must be reconciled to."], ["Both are GAAP", "Adjusted figures are company-defined, so they're non-GAAP."]] }]),
    tf("2.11-07", 1, [
      ["When a company shows a non-GAAP number in an earnings release, it must also show the closest GAAP number.", true, "With equal or greater prominence, and reconciled."],
      ["Companies can show adjusted numbers with no GAAP number anywhere.", false, "The GAAP number and a reconciliation are required."]]),
    mc("2.11-08", 1, [
      { q: "What's a reconciliation?", a: ["A line-by-line bridge from the GAAP number to the adjusted number", "It shows exactly what was left out."],
        d: [["An apology for a mistake", "It's a bridge between two numbers."], ["A type of bank account", "It's a disclosure."]] }]),
    mc("2.11-09", 1, [
      { q: "A company's adjusted profit leaves out $300 million of stock-based pay and a \"one-time\" charge it has taken four years running. A friend says the adjusted number is the true profit. What's the problem?", a: ["Those left-out costs are real and recurring, so adjusted profit flatters the business", "Compare it with GAAP and check what was removed."],
        d: [["None: adjusted numbers remove only noise", "Stock pay and repeated \"one-time\" charges are real costs."], ["Adjusted numbers are audited, so they're the true figure", "Non-GAAP numbers are company-defined; the audit covers the GAAP statements."]] }]),
    tf("2.11-10", 1, [
      ["Stock-based pay is a real cost to owners, even though it isn't paid in cash.", true, "New shares dilute existing owners."],
      ["Stock-based pay costs nothing because no cash leaves.", false, "Owners pay through dilution."]]),
    mc("2.11-11", 1, [
      { q: "Why do companies report adjusted numbers at all?", a: ["To show the ongoing business without items they consider unusual", "Useful if honest; misleading if abused."],
        d: [["Because GAAP numbers are banned", "GAAP numbers are required."], ["Because adjusted numbers are audited and GAAP ones aren't", "It's the reverse: GAAP statements are audited."]] }]),
    tf("2.11-12", 1, [
      ["Analysts' forecasts and headlines often use adjusted EPS.", true, "So \"beats\" can be measured on adjusted numbers."],
      ["Headlines only ever report GAAP EPS.", false, "Adjusted EPS often makes the headline."]]),
    mc("2.11-13", 1, [
      { q: "If a company's \"one-off\" restructuring costs appear every year, what does that suggest?", a: ["They're really a normal cost of running the business", "Recurring costs aren't one-off."],
        d: [["The company is unusually lucky", "Not luck: recurring costs."], ["Nothing: one-off costs can recur forever", "If they recur, they aren't one-off."]] }]),
    tf("2.11-14", 1, [
      ["The SEC polices non-GAAP numbers because they can mislead investors.", true, "Rules and staff guidance set limits."],
      ["The SEC has no rules about non-GAAP numbers.", false, "Regulation G and Item 10(e) apply."]]),
    mc("2.11-15", 1, [
      { q: "A company's GAAP result is a loss, but its adjusted result is a profit. What should you do first?", a: ["Read the reconciliation to see what was left out", "Find out which costs turned the loss into a profit."],
        d: [["Trust the profit", "It may be leaving out real costs."], ["Ignore both numbers", "The reconciliation explains them."]] }]),
    tf("2.11-16", 1, [
      ["Free cash flow and adjusted EBITDA are both non-GAAP measures.", true, "Neither is defined by the accounting rules."],
      ["Free cash flow is an official GAAP line on the cash flow statement.", false, "It's calculated from it, but it's non-GAAP."]]),

    // ---------- Level 2: Applied ----------
    gen("2.11-20", 2, function (R) {
      var gaap = R.int(-30, 40) * 1000000, adds = Math.max(R.int(10, 60) * 1000000, -gaap + 5000000), adj = gaap + adds;
      var right = R.big(adds);
      return { q: "GAAP net income is " + (gaap < 0 ? "a loss of " + R.big(-gaap) : R.big(gaap)) + "; adjusted net income is " + R.big(adj) + ". How much was added back?",
        a: [right, "Adjusted − GAAP = " + right + " of costs left out" + (gaap < 0 ? ", enough to turn a loss into a profit." : ".")],
        d: R.uniq(right, [[R.big(adj), "That's the adjusted figure."], [R.big(Math.abs(gaap)), "That's the GAAP figure."], [R.big(adds * 2), "Subtract GAAP from adjusted."], [R.big(adds / 2), "Subtract GAAP from adjusted."], [R.big(adj + Math.abs(gaap) + 1000000), "Subtract GAAP from adjusted."]]).slice(0, 3) };
    }),
    gen("2.11-21", 2, function (R) {
      var c = R.pick([10, 20, 30, 50]), y = R.pick([3, 4, 5, 6]), right = m(R, c * y) + " million";
      return { q: "A company has excluded \"one-off\" restructuring costs of about $" + c + " million every year for " + y + " years. How much has it left out of adjusted profit in total?",
        a: [right, "$" + c + " million × " + y + " years. Costs that recur yearly are part of the business."],
        d: R.uniq(right, [["$" + c + " million", "That's one year."], [m(R, c * (y - 1)) + " million", "Count all " + y + " years."], ["Nothing: one-off costs don't count", "They were real costs, every year."]]) };
    }),
    tf("2.11-22", 2, [
      ["SEC staff warn that leaving out normal, recurring cash operating expenses from a non-GAAP measure can be misleading.", true, "Like leaving out rent or regular marketing."],
      ["Companies may leave out any recurring cost they like from adjusted numbers.", false, "SEC staff warn against excluding normal, recurring cash operating costs."]]),
    mc("2.11-23", 2, [
      { q: "Which adjustment would SEC staff most likely question?", a: ["Leaving out the company's regular rent and marketing costs", "Normal, recurring cash operating costs."],
        d: [["Leaving out a genuine one-off legal settlement, clearly explained", "That can be reasonable if truly one-off."], ["Showing GAAP net income first", "That's what's required."]] }]),
    tf("2.11-24", 2, [
      ["In SEC filings, companies can't show free cash flow per share.", true, "Per-share liquidity measures aren't allowed."],
      ["Free cash flow per share must appear in every 10-K.", false, "It isn't allowed in filings."]]),
    sc("2.11-25", 2, [
      { s: "Quarterly results: GAAP EPS $0.40. Adjusted EPS $0.95. Reconciliation: stock-based pay $0.30; acquisition amortization $0.15; restructuring $0.10 (the eighth year in a row).",
        p: [{ q: "How much was added back per share in total?", a: ["$0.55", "$0.30 + $0.15 + $0.10."], d: [["$0.95", "That's adjusted EPS."], ["$0.30", "Add all three."]] },
            { q: "Which add-back looks least like a one-off?", a: ["Restructuring, recurring for eight years", "Recurring costs are part of running the business."], d: [["None of them recur", "Restructuring has recurred for eight years."], ["All are clearly one-off", "Stock pay and restructuring recur."]] },
            { q: "Which number should your analysis start from?", a: ["GAAP EPS of $0.40, then judge each adjustment", "Start from the official figure."], d: [["Adjusted EPS of $0.95, ignoring GAAP", "That accepts every adjustment unchecked."], ["Neither", "Both matter; start with GAAP."]] }] }]),
    mc("2.11-26", 2, [
      { q: "A company changes which costs it excludes from adjusted EBITDA every year. Why is that a warning sign?", a: ["It can choose whatever makes results look best, and trends become meaningless", "Consistency matters."],
        d: [["It isn't: changes are always improvements", "Shifting definitions can flatter."], ["Because adjusted EBITDA is illegal", "It's legal with reconciliation."]] }]),
    tf("2.11-27", 2, [
      ["The GAAP number must be shown with equal or greater prominence than the non-GAAP number in filings and earnings releases.", true, "So the adjusted figure can't overshadow it."],
      ["Companies can bury the GAAP number in a footnote and headline only the adjusted number.", false, "GAAP needs equal or greater prominence."]]),
    gen("2.11-28", 2, function (R) {
      var gaap = R.pick([20, 40, 50, 80, 100]), adj = gaap * R.pick([1.25, 1.5, 2, 3]), pct = Math.round((adj - gaap) / gaap * 100), right = pct + "%";
      return { q: "GAAP operating profit is $" + gaap + "m and adjusted operating profit is $" + adj + "m. By what percentage does the adjusted figure exceed GAAP?",
        a: [right, "($" + adj + "m − $" + gaap + "m) ÷ $" + gaap + "m = " + right + ". A big, growing gap deserves scrutiny."],
        d: R.uniq(right, [[Math.round((adj - gaap) / adj * 100) + "%", "Divide by the GAAP figure."], [Math.round(adj / gaap * 100) + "%", "That's adjusted as a % of GAAP; subtract 100%."], [String(adj - gaap) + "%", "That's the dollar gap, not a percentage."]]) };
    }),
    tf("2.11-29", 2, [
      ["Excluding amortization of intangibles from acquisitions is common, but the money spent on those acquisitions was real.", true, "Adjusted numbers can make buying growth look cheap."],
      ["Amortization of acquired intangibles shows money was never spent.", false, "The acquisitions cost real money."]]),
    mc("2.11-30", 2, [
      { q: "Why do lenders and investors still find adjusted numbers useful?", a: ["Applied consistently and explained, they can show the ongoing business more clearly", "The key is transparency and consistency."],
        d: [["Because they're audited and GAAP isn't", "GAAP statements are the audited ones."], ["Because they always include every cost", "They leave some out."]] }]),
    tf("2.11-31", 2, [
      ["\"Organic growth\", which strips out acquisitions and currency effects, is a common non-GAAP measure.", true, "It shows growth from the existing business."],
      ["Organic growth is a GAAP line on the income statement.", false, "It's a non-GAAP measure."]]),
    mc("2.11-32", 2, [
      { q: "WeWork's 2018 \"community-adjusted EBITDA\" became famous for what?", a: ["Leaving out so many everyday costs that a loss-making business looked profitable", "A byword for aggressive adjustments."],
        d: [["Being the first GAAP measure", "It was non-GAAP."], ["Including every cost", "It left out many."]] }]),
    tf("2.11-33", 2, [
      ["A company can show a non-GAAP number in an earnings release without getting it approved by the SEC first.", true, "The rules set conditions; there's no pre-approval."],
      ["Every non-GAAP number must be approved by the SEC before release.", false, "There's no pre-approval; rules and reviews apply."]]),
    mc("2.11-34", 2, [
      { q: "Two companies report the same adjusted EPS. Company A's GAAP EPS is close to it; Company B's is half of it. Which deserves more scrutiny?", a: ["Company B", "Large add-backs need explaining."],
        d: [["Company A", "Its adjustments are small."], ["Neither: adjusted EPS is all that matters", "The gap matters."]] }]),

    // ---------- Level 3: Desk-level ----------
    tf("2.11-40", 3, [
      ["Regulation G came from the Sarbanes-Oxley Act of 2002, after the dot-com era's heavy use of \"pro forma\" earnings.", true, "It took effect in 2003."],
      ["Non-GAAP rules have existed since the 1930s securities acts.", false, "Regulation G dates from 2003, under Sarbanes-Oxley."]]),
    mc("2.11-41", 3, [
      { q: "SEC staff say \"individually tailored\" accounting in a non-GAAP measure can be misleading. What's an example?", a: ["Recognizing revenue on a different schedule from GAAP in the adjusted figure", "Changing the recognition rules, not just removing items."],
        d: [["Leaving out a clearly explained one-off item", "That's an exclusion, not tailored recognition."], ["Showing GAAP first", "That's required."]] }]),
    gen("2.11-42", 3, function (R) {
      // Decide first whether the gap widens or stays steady, so neither answer dominates
      var widen = Math.random() < 0.5, yrs = [], g = R.int(20, 60), a = g + R.int(5, 15), gap = [], k = R.pick([0.3, 0.5, 0.8]);
      for (var i = 0; i < 4; i++) { var gi = g + R.int(-3, 3), ai = gi + (a - g) * (widen ? 1 + i * k : 1) + (widen ? 0 : R.int(-1, 1)); yrs.push([gi, Math.round(ai)]); gap.push(Math.round(ai) - gi); }
      var grow = widen, right = grow ? "The gap is widening: adjustments are growing faster than the business" : "The gap is steady";
      return { q: "GAAP vs adjusted operating profit ($m) over four years: " + yrs.map(function (y, i) { return "Year " + (i + 1) + ": " + y[0] + " vs " + y[1]; }).join("; ") + ". What stands out?",
        a: [right, "Gaps: " + gap.join(", ") + "."],
        d: [[grow ? "The gap is steady" : "The gap is widening", "Gaps: " + gap.join(", ") + "."], ["Nothing: adjusted numbers are always higher", "The trend in the gap matters."], ["GAAP profit is rising fast", "GAAP profit is roughly flat here."]] };
    }),
    tf("2.11-43", 3, [
      ["Analysts often treat stock-based pay as a real expense even when a company excludes it.", true, "It dilutes owners year after year."],
      ["Analysts always ignore stock-based pay.", false, "Many add it back in as a cost."]]),
    mc("2.11-44", 3, [
      { q: "A company headlines \"adjusted EPS up 15%\" while GAAP EPS fell 10%. What's the right first question?", a: ["Which adjustments grew, and are they really non-recurring?", "The difference is in the add-backs."],
        d: [["How fast can I buy the stock?", "Check the adjustments first."], ["Why GAAP numbers are allowed", "GAAP is the required baseline."]] }]),
    sc("2.11-45", 3, [
      { s: "A software company: GAAP operating loss −$40m. Adjusted operating profit +$60m. Reconciliation: stock-based pay $70m; acquisition amortization $20m; \"one-time\" litigation $10m.",
        p: [{ q: "How much was added back?", a: ["$100m", "70 + 20 + 10."], d: [["$60m", "That's the adjusted profit."], ["$40m", "That's the GAAP loss."]] },
            { q: "Which add-back is the biggest and most recurring?", a: ["Stock-based pay of $70m", "It recurs every year and dilutes owners."], d: [["The litigation", "It's the smallest and may be one-off."], ["None recurs", "Stock pay recurs."]] },
            { q: "Counting stock pay as a real cost, roughly what's operating profit?", a: ["About −$10m", "60 − 70."], d: [["+$60m", "That ignores stock pay."], ["−$40m", "That also removes amortization and litigation."]] }] }]),
    tf("2.11-46", 3, [
      ["Non-GAAP measures should be presented consistently from period to period, or changes explained.", true, "Shifting definitions undermine comparisons."],
      ["Companies may redefine non-GAAP measures each quarter without saying so.", false, "Changes should be disclosed and explained."]]),
    mc("2.11-47", 3, [
      { q: "Why does the per-share ban apply to free cash flow but not to adjusted EPS?", a: ["Free cash flow is a liquidity measure; per-share liquidity figures could be confused with cash available to each shareholder", "Adjusted EPS is a performance measure."],
        d: [["Because free cash flow is GAAP", "It's non-GAAP too."], ["Because adjusted EPS is banned as well", "Adjusted EPS is allowed with reconciliation."]] }]),
    tf("2.11-48", 3, [
      ["Under IFRS from 2027, companies must disclose some management-defined performance measures in their audited notes.", true, "IFRS 18 brings these measures into the notes."],
      ["IFRS bans all non-GAAP-style measures from 2027.", false, "IFRS 18 requires disclosure of management-defined measures in the notes."]]),
    mc("2.11-49", 3, [
      { q: "An activist says a CEO's bonus uses adjusted EBITDA that excludes the CEO's own restructuring costs. What's the concern?", a: ["Management can boost its own pay by deciding what to exclude", "A conflict of interest."],
        d: [["None: adjusted EBITDA is audited", "It isn't defined or audited like GAAP."], ["Restructuring costs aren't real", "They're real costs."]] }]),
    tf("2.11-50", 3, [
      ["The SEC has brought enforcement cases over misleading non-GAAP numbers.", true, "Misleading adjustments can break the antifraud rules."],
      ["Non-GAAP numbers can never lead to SEC enforcement.", false, "Misleading ones can."]]),
    mc("2.11-51", 3, [
      { q: "Which approach best handles a company's adjusted numbers?", a: ["Start from GAAP, accept only adjustments that are truly one-off and well explained, and track them over time", "Judge each adjustment on its merits."],
        d: [["Use adjusted numbers as given", "That accepts every exclusion."], ["Ignore all adjusted numbers", "Some adjustments are genuinely useful."]] }])
  ]);
})(window.P0Bank);
