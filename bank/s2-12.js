/* Question bank, skill 2.12: Finding real filings on EDGAR (D44, D53). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: SEC EDGAR and form instructions. 10-K due 60/75/90 days after fiscal year-end for large
   accelerated / accelerated / other filers; 10-Q due 40/45 days after quarter-end; 8-K generally within four business
   days (earnings releases under Item 2.02, often as Exhibit 99.1); Form 4 within two business days; 13F within 45 days of
   quarter-end for managers with $100 million or more in 13F securities; proxy statement (DEF 14A); S-1 for IPOs; 20-F for
   foreign private issuers; critical audit matters in auditor's reports for large accelerated filers since 2019. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  var FORMS = [["10-K", "the annual report with audited financial statements"], ["10-Q", "a quarterly report with unaudited financial statements"],
    ["8-K", "a report of a major event, filed within four business days"], ["DEF 14A (proxy statement)", "executive pay and the items shareholders vote on"],
    ["Form 4", "an insider's purchase or sale of the company's shares"], ["S-1", "the registration statement for an IPO"]];
  var PARTS = [["Risk factors", "what management thinks could go wrong"], ["MD&A (management's discussion and analysis)", "management's own explanation of the year's results"],
    ["Notes to the financial statements", "how revenue is recognized and when each debt must be repaid"], ["The auditor's report", "whether the statements are presented fairly"],
    ["Business description", "what the company does and how it makes money"]];
  function match(R, list, askName) {
    var i = R.int(0, list.length - 1), it = list[i], others = R.shuffle(list.filter(function (x, j) { return j !== i; })).slice(0, 3);
    return askName ? { q: it[1], a: it[0], d: others.map(function (o) { return [o[0], "That's " + o[1] + "."]; }) }
      : { q: it[0], a: it[1], d: others.map(function (o) { return [o[1], "That's the " + o[0] + "."]; }) };
  }
  B.add("2.12", [
    // ---------- Level 1: Foundation ----------
    gen("2.12-01", 1, function (R) {
      var x = match(R, FORMS.slice(0, 3), true);
      return { q: "Which filing is " + x.q + "?", a: [x.a, "Right form for the job."], d: x.d };
    }),
    tf("2.12-02", 1, [
      ["EDGAR is the SEC's free online database of company filings.", true, "Anyone can search it."],
      ["EDGAR charges a fee for every filing you read.", false, "It's free."]]),
    tf("2.12-03", 1, [
      ["The 10-K is the annual report and contains audited financial statements.", true, "Plus notes, risk factors and MD&A."],
      ["The 10-K is the quarterly report.", false, "That's the 10-Q."]]),
    tf("2.12-04", 1, [
      ["The financial statements in a 10-Q are unaudited.", true, "They're reviewed, not audited."],
      ["Every 10-Q is fully audited.", false, "Only the annual statements are audited."]]),
    mc("2.12-05", 1, [
      { q: "A classmate says you'd need a paid data terminal to see a listed company's audited financials. What's the fact?", a: ["They're free to anyone on the SEC's EDGAR website", "Public companies must file them, and EDGAR posts them free."],
        d: [["Only the company's shareholders may see them", "Anyone can read filings on EDGAR."], ["They're released only to analysts", "Filings are public to everyone."]] }]),
    mc("2.12-06", 1, [
      { q: "Besides EDGAR, where can you usually find a public company's reports?", a: ["Its investor relations website", "Companies post the same documents."],
        d: [["Only in printed newspapers", "They're online."], ["Nowhere else", "Investor relations sites carry them."]] }]),
    tf("2.12-07", 1, [
      ["Private companies generally don't file financial statements with the SEC.", true, "So their numbers usually aren't public."],
      ["Every company in the U.S., public or private, posts its statements on EDGAR.", false, "Mainly public companies do."]]),
    mc("2.12-08", 1, [
      { q: "What does \"MD&A\" in a 10-K stand for?", a: ["Management's discussion and analysis", "Management explains the results in its own words."],
        d: [["Mergers, debt and acquisitions", "It's management's discussion."], ["Monthly dividend amounts", "It's management's discussion."]] }]),
    tf("2.12-09", 1, [
      ["Companies often release quarterly earnings attached to an 8-K before the 10-Q is filed.", true, "The earnings release comes first; the full 10-Q follows."],
      ["Earnings are only ever published in the 10-K.", false, "Quarterly releases come with 8-Ks."]]),
    mc("2.12-10", 1, [
      { q: "You're reading a 10-K's risk factors section. What will you find there?", a: ["Management's list of the main things that could hurt the business", "Read them to see what the company itself worries about."],
        d: [["The auditor's opinion on the numbers", "That's the auditor's report."], ["A forecast of next year's profit", "Risk factors describe threats; they don't forecast profit."]] }]),
    tf("2.12-11", 1, [
      ["The notes to the financial statements explain the numbers, like how revenue is recognized.", true, "Always read them."],
      ["The notes are optional and rarely contain anything important.", false, "They're part of the statements and often crucial."]]),
    mc("2.12-12", 1, [
      { q: "How often does a company file a 10-Q?", a: ["Three times a year, for the first three quarters", "The fourth quarter is covered by the 10-K."],
        d: [["Once a year", "That's the 10-K."], ["Every month", "Quarterly, not monthly."]] }]),
    tf("2.12-13", 1, [
      ["An 8-K reports major events, such as an acquisition or a CEO leaving, usually within four business days.", true, "Fast disclosure of big news."],
      ["Companies can wait until the next annual report to disclose major events.", false, "Major events go in an 8-K quickly."]]),
    mc("2.12-14", 1, [
      { q: "Who checks whether a 10-K's financial statements are fairly presented?", a: ["An independent auditor", "Its report is in the 10-K."],
        d: [["The company's own sales team", "The auditor must be independent."], ["Nobody", "Annual statements are audited."]] }]),
    tf("2.12-15", 1, [
      ["EDGAR lets you search by company name or ticker symbol.", true, "And by form type and date."],
      ["You need a company's secret code to search EDGAR.", false, "Names and tickers work."]]),
    mc("2.12-16", 1, [
      { q: "A friend says, \"You can't see a big company's profits unless you work there.\" What's the best reply?", a: ["Public companies file audited statements that anyone can read on EDGAR", "They're free."],
        d: [["Right: only employees can see them", "They're public."], ["Only stockbrokers can see them", "Anyone can."]] }]),

    // ---------- Level 2: Applied ----------
    gen("2.12-20", 2, function (R) {
      var x = match(R, FORMS, true);
      return { q: "You're looking for " + x.q + ". Which filing?", a: [x.a, "That's where it's found."], d: x.d };
    }),
    gen("2.12-21", 2, function (R) {
      var x = match(R, PARTS, true);
      return { q: "In a 10-K, where would you find " + x.q + "?", a: [x.a, "That section covers it."], d: x.d };
    }),
    gen("2.12-22", 2, function (R) {
      var t = R.pick([["large accelerated filer (the biggest companies)", 60], ["accelerated filer (mid-sized)", 75], ["smaller (non-accelerated) filer", 90]]), right = t[1] + " days";
      return { q: (/^[aeiou]/.test(t[0]) ? "An " : "A ") + t[0] + " ends its fiscal year. Within how many days must it file its 10-K?",
        a: [right, "Deadlines: 60 days for large accelerated filers, 75 for accelerated, 90 for others."],
        d: [60, 75, 90, 30].filter(function (d) { return d !== t[1]; }).map(function (d) { return [d + " days", d === 30 ? "No 10-K deadline is that short." : "That's the deadline for a different size of filer."]; }) };
    }),
    tf("2.12-23", 2, [
      ["Insiders such as directors and officers must report trades in the company's shares on a Form 4, usually within two business days.", true, "Anyone can see these on EDGAR."],
      ["Insider share trades never have to be reported.", false, "They're reported on Form 4."]]),
    mc("2.12-24", 2, [
      { q: "Where would you find how much the CEO was paid last year?", a: ["The proxy statement (DEF 14A)", "It details executive pay before the shareholder meeting."],
        d: [["The 8-K about a new office", "Pay is in the proxy."], ["The cash flow statement", "It doesn't break out CEO pay."]] }]),
    tf("2.12-25", 2, [
      ["A company going public files an S-1 registration statement with years of financial history.", true, "It's on EDGAR before the IPO."],
      ["Companies going public don't have to disclose their finances.", false, "The S-1 includes financial statements."]]),
    sc("2.12-26", 2, [
      { s: "You're researching a coffee chain. You want its latest full-year audited results, last quarter's numbers, and news that it just agreed to buy a rival.",
        p: [{ q: "Full-year audited results?", a: ["The 10-K", "Annual, audited."], d: [["The 10-Q", "That's quarterly and unaudited."], ["The 8-K", "That's for events."]] },
            { q: "Last quarter's numbers?", a: ["The 10-Q (or the earnings release on an 8-K)", "Quarterly reporting."], d: [["The proxy statement", "That's about pay and votes."], ["The S-1", "That's for IPOs."]] },
            { q: "The agreement to buy a rival?", a: ["An 8-K", "Major events are filed fast."], d: [["Next year's 10-K only", "Major news can't wait that long."], ["A Form 4", "That's insiders' trades."]] }] }]),
    tf("2.12-27", 2, [
      ["A company's fiscal year doesn't have to match the calendar year.", true, "Some end in June or September, for example."],
      ["Every company's financial year ends on 31 December.", false, "Fiscal years vary."]]),
    mc("2.12-28", 2, [
      { q: "A balance sheet shows $2 billion of debt. Where do you find when each piece must be repaid?", a: ["In the notes to the financial statements", "Debt maturities are detailed there."],
        d: [["On the cover page", "That just identifies the filing."], ["In the income statement", "That shows interest cost, not maturities."]] }]),
    tf("2.12-29", 2, [
      ["Big investment managers report their U.S. stock holdings each quarter on Form 13F.", true, "Managers with $100 million or more in such securities."],
      ["Fund managers never disclose what they own.", false, "Large ones file 13Fs."]]),
    mc("2.12-30", 2, [
      { q: "A foreign company listed in the U.S. files its annual report on which form?", a: ["Form 20-F", "For foreign private issuers."],
        d: [["Form 10-Q", "That's U.S. quarterly."], ["Form 4", "That's insiders' trades."]] }]),
    tf("2.12-31", 2, [
      ["EDGAR's full-text search lets you search the words inside filings, for example every mention of a supplier's name.", true, "Useful for research."],
      ["EDGAR only lets you search by company name.", false, "Full-text search works too."]]),
    mc("2.12-32", 2, [
      { q: "Why read the earnings release AND the 10-Q?", a: ["The release headlines chosen numbers; the 10-Q has the full statements and notes", "The detail is in the filing."],
        d: [["They're always identical", "The 10-Q has much more detail."], ["The release is audited and the 10-Q isn't", "Neither quarterly document is audited."]] }]),
    tf("2.12-33", 2, [
      ["If a 10-Q is due 40 days after a quarter ends, a quarter ending 31 March means filing by about 10 May.", true, "31 March + 40 days."],
      ["10-Qs can be filed whenever the company likes.", false, "There are deadlines."]]),
    mc("2.12-34", 2, [
      { q: "Where in a 10-K would you check for a lawsuit that could cost the company a lot?", a: ["Legal proceedings, the risk factors and the notes", "Material lawsuits must be disclosed."],
        d: [["Nowhere: lawsuits are private", "Material ones must be disclosed."], ["Only the CEO's letter", "Required disclosures go in specific sections."]] }]),

    // ---------- Level 3: Desk-level ----------
    tf("2.12-40", 3, [
      ["Auditor's reports for large companies now describe \"critical audit matters\": the hardest judgments in the audit.", true, "Since 2019 for large accelerated filers."],
      ["Auditor's reports never say anything beyond pass or fail.", false, "Critical audit matters add detail."]]),
    mc("2.12-41", 3, [
      { q: "A company files its 10-K late and announces a change of auditor. What should an investor think?", a: ["These are warning signs worth investigating", "Late filings and auditor changes can signal problems."],
        d: [["Nothing: deadlines don't matter", "Late filings are a red flag."], ["It means results were excellent", "There's no such link."]] }]),
    tf("2.12-42", 3, [
      ["The SEC offers structured data (XBRL) from filings through free APIs, so numbers can be pulled automatically.", true, "Useful for building models."],
      ["Financial data in filings can only be copied by hand.", false, "XBRL data is available through APIs."]]),
    mc("2.12-43", 3, [
      { q: "Where would you look for revenue broken down by business line or region?", a: ["The segment note in the financial statements", "Segment reporting is required."],
        d: [["The cover page", "That only identifies the filing."], ["Form 4", "That's insider trades."]] }]),
    sc("2.12-44", 3, [
      { s: "You're preparing for an interview about a retailer. You have one hour and EDGAR.",
        p: [{ q: "Which filing first?", a: ["The latest 10-K", "The full annual picture, audited."], d: [["The oldest 8-K you can find", "Start with the latest annual report."], ["A random Form 4", "Insider trades come later."]] },
            { q: "Which section shows how sales grew and why, in management's words?", a: ["MD&A", "Management's discussion and analysis."], d: [["The auditor's report", "That's the auditor's opinion."], ["The exhibits list", "That's a list of attachments."]] },
            { q: "Where do you check what's happened since the 10-K?", a: ["The latest 10-Q and recent 8-Ks", "Quarterly results and events."], d: [["Next year's 10-K", "That hasn't been filed yet."], ["The S-1", "That's from the IPO."]] }] }]),
    tf("2.12-45", 3, [
      ["A 10-Q is due 40 days after quarter-end for large accelerated and accelerated filers, and 45 days for others.", true, "Bigger companies report sooner."],
      ["Every company has 120 days to file its 10-Q.", false, "It's 40 or 45 days."]]),
    mc("2.12-46", 3, [
      { q: "An activist investor buys more than 5% of a company intending to push for change. Which filing reveals it?", a: ["Schedule 13D", "Required for large stakes with intent to influence."],
        d: [["Form 10-K", "That's the company's own annual report."], ["Form 20-F", "That's for foreign issuers."]] }]),
    tf("2.12-47", 3, [
      ["Comparing a company's 10-K risk factors year to year can reveal new worries management has added.", true, "New risk factors can be telling."],
      ["Risk factors never change from year to year.", false, "Companies update them."]]),
    mc("2.12-48", 3, [
      { q: "Why might the cash flow statement in a 10-K be more revealing than an earnings release headline?", a: ["It shows whether profit turned into cash, which headlines often skip", "Analysts check cash alongside earnings."],
        d: [["Because headlines are illegal", "They're legal; they're just selective."], ["Because it shows the share price", "It shows cash flows."]] }]),
    tf("2.12-49", 3, [
      ["Material events such as entering a big contract, issuing debt or changing auditors generally require an 8-K.", true, "8-K items cover many specific events."],
      ["An 8-K is only used for earnings releases.", false, "It covers many kinds of major event."]]),
    mc("2.12-50", 3, [
      { q: "A company says it's \"profitable\" in a press release. Where do you verify it?", a: ["The audited income statement in its 10-K, and the reconciliation if it uses adjusted numbers", "Go to the filing."],
        d: [["The company's social media posts", "Verify in the filings."], ["You can't verify it", "The filings let you check."]] }]),
    tf("2.12-51", 3, [
      ["Financial statements in a 10-K usually show at least two or three years side by side.", true, "So trends can be compared."],
      ["A 10-K only shows the latest year.", false, "Comparative years are included."]])
  ]);
})(window.P0Bank);
