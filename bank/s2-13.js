/* Question bank, skill 2.13: Accounting red flags (D44, D53). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts (as in the research report): SEC 2004-105 (Bristol-Myers Squibb channel stuffing, about $1.5bn);
   SEC Lit. Rel. 17588 (WorldCom, more than $3.8bn of costs capitalized at first count); Enron's special-purpose entities
   (bankruptcy, December 2001); Wirecard's missing €1.9bn (insolvency, June 2020); Luckin Coffee's April 2020 admission of
   fabricated 2019 sales (about 2.2 billion yuan); SEC 2020-190 (Super Micro Computer, premature revenue); Lehman Brothers'
   "Repo 105" (examiner's report, 2010); Sarbanes-Oxley Act (2002); Sloan (1996) on accruals; Beneish M-score (cutoff about
   −1.78, coefficients vary slightly across sources). */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  var CASES = [["WorldCom", "Capitalized expenses", "recorded billions of everyday line costs as long-term assets"],
    ["Enron", "Hidden debt", "kept debt in special-purpose entities off its balance sheet"],
    ["Wirecard", "Invented assets", "claimed €1.9 billion of cash in trust accounts that didn't exist"],
    ["Bristol-Myers Squibb", "Early or fake revenue", "pushed extra stock onto wholesalers to book sales early"],
    ["Luckin Coffee", "Early or fake revenue", "admitted that 2019 sales had been fabricated"]];
  var LEVERS = ["Early or fake revenue", "Capitalized expenses", "Hidden debt", "Invented assets"];
  var PRINTS = { "Early or fake revenue": "Receivables growing much faster than sales", "Capitalized expenses": "Capex jumping while operating costs fall",
    "Hidden debt": "Large obligations in the notes or off-balance-sheet entities", "Invented assets": "Cash or assets that can't be confirmed with banks or third parties" };
  B.add("2.13", [
    // ---------- Level 1: Foundation ----------
    gen("2.13-01", 1, function (R) {
      // Pick the lever first so each answer comes up about equally often
      var lv = R.pick(LEVERS), c = R.pick(CASES.filter(function (x) { return x[1] === lv; }));
      return { q: c[0] + " " + c[2] + ". Which red-flag pattern is that?", a: [c[1], "That's the lever used."],
        d: LEVERS.filter(function (l) { return l !== c[1]; }).map(function (l) { return [l, "Not this case's main lever."]; }) };
    }),
    tf("2.13-02", 1, [
      ["Audited financial statements can still be wrong.", true, "Audits give reasonable assurance, not a guarantee."],
      ["Audited numbers can't be wrong.", false, "That's the misconception this lesson fixes."]]),
    tf("2.13-03", 1, [
      ["Recording everyday costs as long-term assets inflates profit.", true, "The costs leave the income statement for the balance sheet."],
      ["Capitalizing expenses lowers reported profit.", false, "It raises profit in the short run."]]),
    tf("2.13-04", 1, [
      ["Channel stuffing means pushing extra goods onto customers to book sales early.", true, "Bristol-Myers Squibb did this with wholesalers."],
      ["Channel stuffing means storing extra inventory in your own warehouse.", false, "It's shipping excess goods to customers to pull sales forward."]]),
    mc("2.13-05", 1, [
      { q: "Enron's collapse in 2001 is the classic example of which red flag?", a: ["Hidden debt", "Kept in special-purpose entities off its balance sheet."],
        d: [["Capitalized expenses", "That's WorldCom."], ["Invented assets", "That's Wirecard."]] }]),
    mc("2.13-06", 1, [
      { q: "Which red flag would have pointed toward a problem like Wirecard's?", a: ["Large cash balances held through third parties that couldn't be independently confirmed", "Wirecard's missing €1.9 billion was supposedly held in trustee accounts."],
        d: [["A steady dividend", "Paying a dividend isn't a red flag by itself."], ["Sales growing in line with receivables", "That's healthy; the warning is receivables outrunning sales."]] }]),
    tf("2.13-07", 1, [
      ["Receivables growing much faster than sales can be a warning sign.", true, "Sales booked but not paid for, or booked too early."],
      ["Receivables growing faster than sales always means the business is healthy.", false, "It's a classic warning sign."]]),
    mc("2.13-08", 1, [
      { q: "A friend says: \"Its accounts were audited by a Big Four firm, so I don't need to check for red flags.\" What's wrong with that?", a: ["Audits lower the risk but don't guarantee the numbers: Wirecard passed audits for years", "Keep checking the warning signs yourself."],
        d: [["Nothing: audited numbers can't be wrong", "Audited companies have still committed fraud."], ["Audits are optional for listed companies", "U.S. listed companies must be audited; the point is that audits can miss fraud."]] }]),
    tf("2.13-09", 1, [
      ["Net income rising while operating cash flow falls deserves a closer look.", true, "Profit may not be turning into cash."],
      ["If net income rises, operating cash flow doesn't matter.", false, "The gap is a warning sign."]]),
    mc("2.13-10", 1, [
      { q: "What did the Sarbanes-Oxley Act of 2002 do?", a: ["Tightened rules on company reporting and audits after Enron and WorldCom", "It created the PCAOB and made CEOs and CFOs certify reports."],
        d: [["Banned all auditors", "It regulated them more tightly."], ["Ended quarterly reporting", "Quarterly reporting continued."]] }]),
    tf("2.13-11", 1, [
      ["Luckin Coffee admitted in 2020 that some of its 2019 sales had been fabricated.", true, "Fake revenue."],
      ["Luckin Coffee's problem was hidden debt in special-purpose entities.", false, "It was fabricated sales."]]),
    mc("2.13-12", 1, [
      { q: "What's an \"off-balance-sheet\" arrangement?", a: ["An obligation or entity that doesn't appear on the main balance sheet", "It can hide debt; check the notes."],
        d: [["A balance sheet that doesn't balance", "It's about items kept off it."], ["Cash held in a safe", "Cash is on the balance sheet."]] }]),
    tf("2.13-13", 1, [
      ["Restating past results is a warning sign that earlier numbers were wrong.", true, "Investors watch restatements closely."],
      ["Restatements are routine and never matter.", false, "They mean previous numbers were wrong."]]),
    mc("2.13-14", 1, [
      { q: "Which pattern would show up as cash in the bank that can't be confirmed?", a: ["Invented assets", "Like Wirecard's missing cash."],
        d: [["Capitalized expenses", "That shows up as capex jumping."], ["Early revenue", "That shows up in receivables."]] }]),
    tf("2.13-15", 1, [
      ["WorldCom's fraud was uncovered by its own internal audit team.", true, "Led by Cynthia Cooper."],
      ["WorldCom's fraud was never discovered.", false, "Its internal auditors uncovered it in 2002."]]),
    mc("2.13-16", 1, [
      { q: "Why do most accounting frauds eventually come out?", a: ["Fake profit doesn't produce real cash, so the gap keeps growing", "Cash is hard to fake for long."],
        d: [["Because companies confess every quarter", "They usually don't."], ["Because profits always double", "Fraud doesn't guarantee that."]] }]),

    // ---------- Level 2: Applied ----------
    gen("2.13-20", 2, function (R) {
      var lv = R.pick(LEVERS), right = PRINTS[lv];
      return { q: "Which fingerprint would you expect from \"" + lv.toLowerCase() + "\"?", a: [right, "That's how this lever usually shows up."],
        d: LEVERS.filter(function (l) { return l !== lv; }).map(function (l) { return [PRINTS[l], "That fits a different lever: " + l.toLowerCase() + "."]; }) };
    }),
    gen("2.13-21", 2, function (R) {
      var s0 = R.int(50, 200) * 1000000, g = R.pick([5, 10, 15]), flag = Math.random() < 0.5, rg = flag ? g + R.pick([25, 40, 60]) : g + R.pick([-3, 0, 2]);
      var right = flag ? "A warning sign: receivables are outrunning sales" : "Nothing unusual: receivables are growing roughly with sales";
      return { q: "Sales grew " + g + "% this year, to " + R.big(s0) + ". Receivables grew " + rg + "%. What does that suggest?",
        a: [right, flag ? "Sales may be booked too early, or customers aren't paying." : "Receivables usually grow in line with sales."],
        d: [[flag ? "Nothing unusual: receivables are growing roughly with sales" : "A warning sign: receivables are outrunning sales", "Compare the two growth rates: " + g + "% vs " + rg + "%."], ["Cash is rising faster than profit", "Rising receivables mean cash is lagging."], ["The company has too little debt", "This isn't about debt."]] };
    }),
    gen("2.13-22", 2, function (R) {
      var yrs = 3, bad = Math.random() < 0.5, ni = [], ocf = [];
      for (var i = 0; i < yrs; i++) { var n = 50 + i * R.int(8, 15); ni.push(n); ocf.push(bad ? Math.max(5, 45 - i * R.int(8, 15)) : n + R.int(5, 20)); }
      var right = bad ? "Profit is rising while cash flow falls: a warning sign" : "Cash flow is keeping pace with profit";
      return { q: "Net income ($m) over three years: " + ni.join(", ") + ". Operating cash flow: " + ocf.join(", ") + ". What stands out?",
        a: [right, bad ? "Profit that doesn't turn into cash may come from aggressive accruals." : "Profit is backed by cash."],
        d: [[bad ? "Cash flow is keeping pace with profit" : "Profit is rising while cash flow falls: a warning sign", "Compare the two series year by year."], ["Nothing can be told from these numbers", "The trends tell you a lot."], ["Revenue must be falling", "Revenue isn't shown here."]] };
    }),
    sc("2.13-23", 2, [
      { s: "A phone company's results: operating costs fell sharply this year, while capital expenditure jumped by almost the same amount. Revenue was flat, yet profit soared.",
        p: [{ q: "Which red flag does this fit?", a: ["Capitalized expenses", "Costs moved from the income statement to the balance sheet."], d: [["Hidden debt", "Debt isn't mentioned."], ["Channel stuffing", "Revenue was flat."]] },
            { q: "Which real case is it most like?", a: ["WorldCom", "It capitalized everyday line costs."], d: [["Wirecard", "That was missing cash."], ["Enron", "That was hidden debt."]] },
            { q: "Would operating cash flow reveal it?", a: ["Partly: the costs move into investing outflows, so free cash flow stays weak", "Check free cash flow, not just profit."], d: [["No: cash flow can't help", "Free cash flow would show the cash going out."], ["Yes: operating cash flow would fall", "Capitalizing moves the outflow to investing, so operating cash can look better."]] }] }]),
    tf("2.13-24", 2, [
      ["Capitalizing expenses makes operating cash flow look better, because the outflow moves to investing.", true, "So check free cash flow too."],
      ["Capitalizing expenses always lowers operating cash flow.", false, "It moves the outflow into investing."]]),
    mc("2.13-25", 2, [
      { q: "A company keeps switching auditors and files its annual report late. What should you think?", a: ["These are warning signs that deserve investigation", "Auditor changes and late filings often precede bad news."],
        d: [["It's a sign of strong growth", "There's no such link."], ["Nothing: auditors change all the time", "Frequent changes are a warning sign."]] }]),
    tf("2.13-26", 2, [
      ["Related-party deals, such as big contracts with companies the CEO owns, deserve extra scrutiny.", true, "They can move money or flatter results."],
      ["Related-party deals are always harmless.", false, "They're a common area for abuse."]]),
    mc("2.13-27", 2, [
      { q: "A company sells goods to a distributor on unusually generous terms just before year-end, and many are returned next quarter. What's this?", a: ["Pulling revenue forward, like channel stuffing", "Early revenue."],
        d: [["Hidden debt", "No borrowing is described."], ["Invented assets", "The goods are real."]] }]),
    tf("2.13-28", 2, [
      ["Journalists and short sellers have often raised doubts about frauds before auditors caught them.", true, "Wirecard was questioned by the Financial Times for years."],
      ["Frauds are always first found by auditors.", false, "Journalists, short sellers and whistleblowers often come first."]]),
    gen("2.13-29", 2, function (R) {
      var c = R.pick(CASES.filter(function (x) { return x[0] !== "Luckin Coffee"; })), others = CASES.filter(function (x) { return x[1] !== c[1]; });
      return { q: "Which company " + c[2] + "?", a: [c[0], "That's the " + c[1].toLowerCase() + " case."],
        d: R.shuffle(others).slice(0, 3).map(function (o) { return [o[0], o[0] + " " + o[2] + "."]; }) };
    }),
    mc("2.13-30", 2, [
      { q: "Inventory is growing much faster than sales. Besides slow-moving stock, what could it mean?", a: ["Costs being parked in inventory instead of expensed", "Overstated inventory inflates profit."],
        d: [["That sales are booming", "Sales aren't keeping up."], ["That debt is hidden", "That's a different lever."]] }]),
    tf("2.13-31", 2, [
      ["Ever-growing \"adjustments\" to earnings can be a red flag.", true, "Especially when GAAP results lag far behind."],
      ["Adjustments are always a sign of honest reporting.", false, "Growing adjustments deserve scrutiny."]]),
    mc("2.13-32", 2, [
      { q: "Why is unverifiable cash so dangerous to investors?", a: ["Cash is the asset everyone assumes is real; if it's fake, the whole balance sheet may be", "Wirecard's missing cash brought the company down."],
        d: [["Because cash earns no interest", "That isn't the danger."], ["Because cash is always a liability", "Cash is an asset."]] }]),
    tf("2.13-33", 2, [
      ["CEOs and CFOs of U.S. public companies must personally certify their financial reports.", true, "A Sarbanes-Oxley requirement."],
      ["Only auditors sign off on a company's reports; executives don't.", false, "CEOs and CFOs certify too."]]),
    mc("2.13-34", 2, [
      { q: "Super Micro Computer settled SEC charges in 2020 about what?", a: ["Recognizing revenue too early", "Premature revenue: the early-revenue lever."],
        d: [["Hiding debt in partnerships", "That's Enron's lever."], ["Missing cash in trust accounts", "That's Wirecard."]] }]),

    // ---------- Level 3: Desk-level ----------
    tf("2.13-40", 3, [
      ["Lehman Brothers used \"Repo 105\" deals to shrink its reported debt temporarily at quarter-ends.", true, "A hidden-leverage case from the 2008 crisis."],
      ["Lehman Brothers' problem was fabricated coffee sales.", false, "That was Luckin; Lehman used Repo 105 to hide leverage."]]),
    gen("2.13-41", 3, function (R) {
      var rev0 = R.int(80, 200) * 1000000, rec0 = rev0 * R.pick([0.1, 0.12, 0.15]), g = R.pick([10, 20]), rev1 = rev0 * (1 + g / 100), up = Math.random() < 0.5;
      var rec1 = up ? rec0 * (1 + g / 100) * R.pick([1.5, 1.8, 2]) : rec0 * (1 + g / 100);
      var d0 = Math.round(rec0 / rev0 * 365), d1 = Math.round(rec1 / rev1 * 365);
      var right = up ? "Days sales outstanding rose from " + d0 + " to " + d1 + ": collections are slowing or sales are booked early" : "Days sales outstanding held at about " + d0 + ": no sign of trouble here";
      return { q: "Revenue grew " + g + "% to " + R.big(rev1) + ". Receivables went from " + R.big(rec0) + " to " + R.big(rec1) + ". What do days sales outstanding (receivables ÷ revenue × 365) show?",
        a: [right, "DSO: " + d0 + " → " + d1 + " days."],
        d: [[up ? "Days sales outstanding held steady: no sign of trouble" : "Days sales outstanding doubled: a clear warning sign", "DSO: " + d0 + " → " + d1 + " days."], ["Receivables don't matter if revenue grew", "Receivables show whether sales turn into cash."], ["Revenue must have fallen", "Revenue grew " + g + "%."]] };
    }),
    tf("2.13-42", 3, [
      ["The Beneish M-score uses ratios from the statements to flag companies that may be manipulating earnings.", true, "Scores above about −1.78 are often treated as warnings."],
      ["The Beneish M-score measures a company's credit rating.", false, "It's an earnings-manipulation screen."]]),
    mc("2.13-43", 3, [
      { q: "Research by Richard Sloan (1996) found what about accruals?", a: ["Profits made up of large accruals persist less than profits backed by cash", "Investors historically underweighted the difference."],
        d: [["Accruals predict higher future profits", "The opposite: they persist less."], ["Accruals are always fraudulent", "Most accruals are normal; large ones deserve scrutiny."]] }]),
    sc("2.13-44", 3, [
      { s: "A fast-growing payments company reports booming profits. Most of its cash is said to sit in trust accounts run by third parties in another country. Journalists report that some of its partners' offices look empty. The auditor has signed off for years.",
        p: [{ q: "What's the main red flag?", a: ["Cash that can't be independently confirmed", "Like Wirecard."], d: [["Receivables growing slowly", "Not described."], ["Too little revenue", "Profits are said to be booming."]] },
            { q: "What would a careful investor ask for?", a: ["Direct confirmation of the cash from the banks holding it", "Verify the biggest asset."], d: [["A bigger dividend", "That doesn't verify anything."], ["Nothing: the auditor signed off", "Audits aren't a guarantee."]] },
            { q: "What does the auditor's long sign-off prove?", a: ["Less than it seems: audits give reasonable assurance, not a guarantee", "Wirecard's auditor signed off for years."], d: [["That the cash definitely exists", "Not necessarily."], ["That journalists must be wrong", "They were right about Wirecard."]] }] }]),
    tf("2.13-45", 3, [
      ["After Enron, its auditor Arthur Andersen collapsed, and the Sarbanes-Oxley Act created the PCAOB to oversee auditors.", true, "Auditors of public companies are now inspected."],
      ["Auditors of public companies are not overseen by anyone.", false, "The PCAOB oversees them."]]),
    mc("2.13-46", 3, [
      { q: "A company records revenue on long contracts using its own estimate of how complete each project is. What's the red-flag risk?", a: ["Optimistic estimates can pull revenue forward", "Judgment-heavy revenue needs scrutiny."],
        d: [["None: estimates are never used", "Long contracts rely on estimates."], ["It always hides debt", "That's a different lever."]] }]),
    tf("2.13-47", 3, [
      ["A \"going concern\" warning in an auditor's report means there's doubt the company can keep operating for the next year.", true, "A serious warning."],
      ["A going concern warning means the company is growing fast.", false, "It signals doubt about survival."]]),
    mc("2.13-48", 3, [
      { q: "An analyst sees: profit up 30%, operating cash flow down 20%, receivables up 60%, a new auditor and adjusted EPS far above GAAP. What's the best summary?", a: ["Several red flags at once: dig into revenue recognition and the auditor change before trusting the profit", "Multiple signals reinforce each other."],
        d: [["A strong buy: profit is up 30%", "The cash and receivables say otherwise."], ["Nothing to see: new auditors are routine", "Combined with the rest, it's a warning."]] }]),
    tf("2.13-49", 3, [
      ["Most companies with one warning sign aren't frauds; red flags are reasons to dig deeper, not proof.", true, "Look for several signals together and for explanations."],
      ["A single red flag proves a company is committing fraud.", false, "Red flags call for investigation, not conclusions."]]),
    mc("2.13-50", 3, [
      { q: "Which tool helps most in catching capitalized expenses?", a: ["Comparing capex with depreciation and with past years, alongside free cash flow", "Sudden capex jumps with falling costs stand out."],
        d: [["Looking only at revenue growth", "Revenue doesn't show capitalization."], ["The share price chart", "Prices don't reveal accounting choices."]] }]),
    tf("2.13-51", 3, [
      ["Whistleblowers who report securities fraud to the SEC can receive awards and legal protection.", true, "The Dodd-Frank Act set up the SEC whistleblower program."],
      ["The SEC never rewards whistleblowers.", false, "Dodd-Frank created a whistleblower award program."]])
  ]);
})(window.P0Bank);
