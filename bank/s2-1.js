/* Question bank, skill 2.1: The accounting equation (D44, D51). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Running example: Lily's lemonade stand (research report, "Financial statements make sense when one lemonade stand moves
   through all three"). Source behind the facts: SEC, Beginners' Guide to Financial Statements. Equation first; debits and
   credits only as notation (Level 3). */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function m(R, x) { return R.money(x, 0); }
  function times(n) { return n + (n === 1 ? " time" : " times"); }
  function signed(R, x) { return (x >= 0 ? "+" : "−") + m(R, Math.abs(x)); }
  // Transactions and their effect on assets (A), liabilities (L) and equity (E)
  var TX = [
    { t: "The owner puts $X of savings into the business", A: 1, L: 0, E: 1 },
    { t: "The business borrows $X from a bank", A: 1, L: 1, E: 0 },
    { t: "It buys $X of supplies on credit", A: 1, L: 1, E: 0 },
    { t: "It pays a supplier $X that it owed", A: -1, L: -1, E: 0 },
    { t: "It repays $X of a loan", A: -1, L: -1, E: 0 },
    { t: "It buys a $X machine with cash", A: 0, L: 0, E: 0 },
    { t: "It makes a $X profit and keeps it in the business as cash", A: 1, L: 0, E: 1 },
    { t: "The owner takes $X out of the business for personal use", A: -1, L: 0, E: -1 }
  ];
  function effect(R, e, x) {
    if (!e.A && !e.L && !e.E) return "Total assets don't change (cash " + signed(R, -x) + ", machine " + signed(R, x) + ")";
    return "Assets " + signed(R, e.A * x) + ", " + (e.L ? "liabilities " + signed(R, e.L * x) : "equity " + signed(R, e.E * x));
  }
  B.add("2.1", [
    // ---------- Level 1: Foundation ----------
    tf("2.1-01", 1, [
      ["Assets = Liabilities + Equity.", true, "What a business has equals what it owes plus the owners' share."],
      ["Assets = Liabilities − Equity.", false, "It's a plus: Assets = Liabilities + Equity."]]),
    tf("2.1-02", 1, [
      ["Assets are what a business owns or controls.", true, "Cash, lemons, a cart."],
      ["Assets are what a business owes to others.", false, "What it owes are liabilities."]]),
    tf("2.1-03", 1, [
      ["Liabilities are what a business owes to others.", true, "Loans and unpaid bills."],
      ["Liabilities are the owners' share of the business.", false, "The owners' share is equity."]]),
    tf("2.1-04", 1, [
      ["Equity is the owners' share: assets minus liabilities.", true, "What would be left for the owners after paying everyone owed."],
      ["Equity means the cash a business has in the bank.", false, "Cash is an asset; equity is the owners' share."]]),
    gen("2.1-05", 1, function (R) {
      var L, E; do { L = R.int(1, 20) * 100; E = R.int(1, 20) * 100; } while (L === E || L === 2 * E || E === 2 * L);
      var A = L + E, ask = R.pick(["A", "L", "E"]);
      var right = m(R, ask === "A" ? A : ask === "L" ? L : E);
      var q = ask === "A" ? "Liabilities are " + m(R, L) + " and equity is " + m(R, E) + ". What are the assets?" :
        ask === "L" ? "Assets are " + m(R, A) + " and equity is " + m(R, E) + ". What are the liabilities?" : "Assets are " + m(R, A) + " and liabilities are " + m(R, L) + ". What is equity?";
      var wrong = ask === "A" ? [[m(R, Math.abs(L - E)), "Add them: assets = liabilities + equity."]] : [[m(R, A + (ask === "L" ? E : L)), "Subtract, don't add."]];
      return { q: q, a: [right, "Assets = Liabilities + Equity: " + m(R, A) + " = " + m(R, L) + " + " + m(R, E) + "."],
        d: R.uniq(right, wrong.concat([[m(R, ask === "A" ? L : A), ask === "A" ? "That's the liabilities alone." : "That's the assets."]])) };
    }),
    mc("2.1-06", 1, [
      { q: "Lily puts $1,000 of her savings into her stand. What happens on the stand's books?", a: ["Cash rises $1,000 and equity rises $1,000", "An asset funded by the owner."],
        d: [["Cash rises $1,000 and liabilities rise $1,000", "Nobody lent it; it's the owner's money."], ["Nothing, since it's Lily's own money", "Once it's in the stand, the stand records it."]] }]),
    mc("2.1-07", 1, [
      { q: "The $200 Lily borrowed from her uncle is…", a: ["A liability", "The stand owes it back."],
        d: [["Equity", "Equity is the owner's share, not borrowed money."], ["Revenue", "Borrowing isn't a sale."]] },
      { q: "The stand's $400 cart is…", a: ["An asset", "The stand owns it and will use it."],
        d: [["A liability", "The stand owns the cart; it doesn't owe it."], ["Equity", "Equity is the owner's share."]] },
      { q: "The $1,000 Lily put in from her savings is…", a: ["Equity", "The owner's money in the business."],
        d: [["A liability", "She didn't lend it; she invested it."], ["An expense", "Investing money isn't a cost."]] }]),
    tf("2.1-08", 1, [
      ["Every transaction changes at least two amounts, so the equation stays balanced.", true, "That's why it always balances."],
      ["A transaction can change just one amount and leave the equation out of balance.", false, "Each transaction keeps both sides equal."]]),
    mc("2.1-09", 1, [
      { q: "Why must everything a business has be matched by liabilities or equity?", a: ["The money to get it came either from lenders or from the owners", "Including profits the owners kept in the business."],
        d: [["Because accountants pick a number to make it match", "The match comes from how the money was raised."], ["Because assets are always borrowed", "Owners fund assets too."]] }]),
    tf("2.1-10", 1, [
      ["A balance sheet shows assets, liabilities and equity at one moment in time.", true, "It's a snapshot, like a photo."],
      ["A balance sheet shows a business's sales over a whole year.", false, "That's the income statement; the balance sheet is a snapshot."]]),
    mc("2.1-11", 1, [
      { q: "What are the two sources of money for a business's assets?", a: ["Lenders (liabilities) and owners (equity)", "That's the right-hand side of the equation."],
        d: [["Customers and suppliers", "Customers buy and suppliers sell; funding comes from lenders and owners."], ["Revenue and expenses", "Those are on the income statement."]] }]),
    tf("2.1-12", 1, [
      ["Borrowing $500 raises the business's cash and its liabilities by $500 each.", true, "An asset in, a debt owed."],
      ["Borrowing $500 raises the owners' equity by $500.", false, "Borrowed money is owed: it's a liability, not equity."]]),
    mc("2.1-13", 1, [
      { q: "You buy a $20,000 car with $5,000 of savings and a $15,000 loan. In equation terms…", a: ["Car $20,000 = loan $15,000 + your equity $5,000", "Assets = Liabilities + Equity."],
        d: [["Car $20,000 = loan $5,000 + equity $15,000", "The loan is $15,000; your own money is $5,000."], ["Car $15,000 = loan $20,000 + equity $5,000", "The car is the asset, worth $20,000."]] }]),
    tf("2.1-14", 1, [
      ["If assets are $10,000 and liabilities are $12,000, equity is negative.", true, "$10,000 − $12,000 = −$2,000: the business owes more than it has."],
      ["Equity can never be negative.", false, "If liabilities exceed assets, equity is negative."]]),
    mc("2.1-15", 1, [
      { q: "Which is the misconception?", a: ["\"The balance sheet balances because accountants force it to.\"", "It balances because every transaction changes both sides equally."],
        d: [["\"Assets = Liabilities + Equity.\"", "That's true."], ["\"Borrowing adds an asset and a liability.\"", "That's true."]] }]),
    mc("2.1-16", 1, [
      { q: "Which side of the equation is cash on?", a: ["Assets", "Cash is something the business has."],
        d: [["Liabilities", "Liabilities are amounts owed."], ["Equity", "Equity is the owners' share."]] }]),

    // ---------- Level 2: Applied ----------
    gen("2.1-20", 2, function (R) {
      var tx = R.pick(TX), x = R.int(1, 30) * 100, right = effect(R, tx, x);
      var pool = TX.map(function (e) { return effect(R, e, x); }).filter(function (s, i, a) { return a.indexOf(s) === i && s !== right; });
      return { q: tx.t.replace("$X", m(R, x)) + ". What happens to the accounting equation?",
        a: [right, "Both sides change by the same amount (or, for an asset swap, the total doesn't change)."],
        d: R.shuffle(pool).slice(0, 3).map(function (s) { return [s, "Ask: what came in or went out, and who funded it?"]; }) };
    }),
    gen("2.1-21", 2, function (R) {
      var L = R.int(5, 40) * 100, E = R.int(5, 40) * 100, b = R.int(1, 10) * 100, right = m(R, E);
      return { q: "A business has assets of " + m(R, L + E) + " and liabilities of " + m(R, L) + ". It then borrows " + m(R, b) + ". What is its equity now?",
        a: [right, "Borrowing adds the same amount to assets and liabilities, so equity stays " + m(R, E) + "."],
        d: R.uniq(right, [[m(R, E + b), "Borrowed money is a liability, not equity."], [m(R, E - b), "Borrowing doesn't reduce the owners' share."], [m(R, L + E + b), "That's the new total assets."]]) };
    }),
    gen("2.1-22", 2, function (R) {
      var cash = R.int(2, 30) * 100, inv = R.int(1, 10) * 100, eq = R.int(2, 20) * 100, loan = R.int(1, 15) * 100, pay = R.int(1, 5) * 100;
      var A = cash + inv + eq, E = A - loan - pay, right = m(R, E);
      return { q: "A shop has cash " + m(R, cash) + ", inventory " + m(R, inv) + " and equipment " + m(R, eq) + ". It owes a bank " + m(R, loan) + " and suppliers " + m(R, pay) + ". What is its equity?",
        a: [right, "Assets " + m(R, A) + " − liabilities " + m(R, loan + pay) + " = " + right + "."],
        d: R.uniq(right, [[m(R, A), "That's total assets."], [m(R, A + loan + pay), "Liabilities are subtracted, not added."], [m(R, A - loan), "Don't forget the " + m(R, pay) + " owed to suppliers."]]) };
    }),
    sc("2.1-23", 2, [
      { s: "Lily starts her stand: (1) she puts in $1,000 of her savings; (2) she buys $300 of lemons on credit from the grocer; (3) she borrows $200 from her uncle.",
        p: [{ q: "What are the stand's total assets after the three steps?", a: ["$1,500", "Cash $1,200 + lemons $300."], d: [["$1,000", "That leaves out the lemons and the loan."], ["$1,800", "Count each asset once: $1,200 cash and $300 of lemons."]] },
            { q: "What are its total liabilities?", a: ["$500", "$300 owed to the grocer + $200 to her uncle."], d: [["$200", "The grocer is owed $300 too."], ["$1,500", "That's total assets."]] },
            { q: "What is Lily's equity?", a: ["$1,000", "$1,500 − $500: only her own money is equity."], d: [["$1,500", "Borrowed money isn't equity."], ["$500", "That's the liabilities."]] }] }]),
    tf("2.1-24", 2, [
      ["Buying equipment with cash changes the mix of assets but not total assets.", true, "Cash goes down and equipment goes up by the same amount."],
      ["Buying equipment with cash raises total assets.", false, "One asset is swapped for another; the total stays the same."]]),
    mc("2.1-25", 2, [
      { q: "A company repays a $1,000 loan. What happens?", a: ["Assets fall $1,000 and liabilities fall $1,000", "Less cash, less debt."],
        d: [["Assets fall $1,000 and equity rises $1,000", "Repaying debt doesn't add to the owners' share."], ["Nothing changes", "Cash and the debt both go down."]] }]),
    tf("2.1-26", 2, [
      ["Profit kept in the business increases equity.", true, "It adds to retained earnings, part of the owners' share."],
      ["Profit kept in the business increases liabilities.", false, "Kept profit belongs to the owners: it's equity."]]),
    mc("2.1-27", 2, [
      { q: "The owner takes $200 out of the business for personal use. What happens?", a: ["Assets fall $200 and equity falls $200", "Cash leaves, and the owners' share shrinks."],
        d: [["Assets fall $200 and liabilities rise $200", "Nobody lent anything."], ["It's an expense on the income statement", "Paying the owner isn't a business cost."]] }]),
    gen("2.1-28", 2, function (R) {
      var A = R.pick([1000, 2000, 4000, 5000, 10000]), pct = R.pick([20, 25, 40, 60, 75, 80]), L = A * pct / 100, right = pct + "%";
      return { q: "A business has assets of " + m(R, A) + " and liabilities of " + m(R, L) + ". What share of its assets is funded by lenders?",
        a: [right, m(R, L) + " ÷ " + m(R, A) + " = " + right + "; the rest, " + (100 - pct) + "%, is funded by the owners."],
        d: R.uniq(right, [[(100 - pct) + "%", "That's the owners' share."], [Math.round(L / (A - L) * 100) + "%", "That divides liabilities by equity, not by assets."], ["100%", "Owners fund part of the assets too."]]) };
    }),
    tf("2.1-29", 2, [
      ["Two companies can have the same total assets but very different equity.", true, "It depends how much of the assets lenders funded."],
      ["Companies with the same total assets always have the same equity.", false, "Their liabilities can differ a lot."]]),
    mc("2.1-30", 2, [
      { q: "A transaction raises a company's assets by $500. Which must also be true?", a: ["Liabilities or equity rose $500, or another asset fell $500", "Something has to keep the equation balanced."],
        d: [["Nothing else changes", "Then the equation wouldn't balance."], ["Equity must fall $500", "More assets don't reduce equity."]] }]),
    tf("2.1-31", 2, [
      ["Spending cash on a long-term asset doesn't reduce equity right away.", true, "It swaps one asset for another; the cost reaches profit gradually."],
      ["Buying a machine for cash immediately reduces equity by its full price.", false, "It's an asset swap; equity doesn't change right away."]]),
    mc("2.1-32", 2, [
      { q: "A business's equity is exactly $0. What does that mean?", a: ["Its assets exactly equal its liabilities, so the owners' share is nothing", "Every asset is matched by debt."],
        d: [["It has no assets", "It can have assets, all funded by debt."], ["It has no debts", "With zero equity, assets equal debts."]] }]),
    gen("2.1-33", 2, function (R) {
      var L = R.int(2, 20) * 100, E = R.int(2, 20) * 100, A = L + E, t1 = R.pick([0, 1, 2, 4]), t2 = R.pick([3, 5, 6, 7]), x = R.int(1, 5) * 100, y = R.int(1, 5) * 100;
      var a1 = TX[t1], a2 = TX[t2], newA = A + a1.A * x + a2.A * y, right = m(R, newA);
      return { q: "A business starts with assets of " + m(R, A) + ". Then: " + a1.t.replace("$X", m(R, x)).replace(/^The /, "the ").replace(/^It /, "it ") + "; and " + a2.t.replace("$X", m(R, y)).replace(/^The /, "the ").replace(/^It /, "it ") + ". What are total assets now?",
        a: [right, "Track each change to assets: " + signed(R, a1.A * x) + " and " + signed(R, a2.A * y) + "."],
        d: R.uniq(right, [[m(R, A + x + y), "Not every transaction adds assets."], [m(R, A), "Some of these transactions change total assets."], [m(R, A - a1.A * x - a2.A * y), "Check the direction of each change."], [m(R, A - x - y), "Not every transaction reduces assets."]]) };
    }),
    mc("2.1-34", 2, [
      { q: "Why is equity sometimes called the \"residual\" claim?", a: ["Owners get what's left after everyone owed has been paid", "Lenders come first; owners get the rest."],
        d: [["Because it's always a small number", "It can be large."], ["Because it's paid before loans", "Loans are paid first."]] }]),

    // ---------- Level 3: Desk-level ----------
    gen("2.1-40", 3, function (R) {
      var A = R.int(10, 60) * 1000, L = A + R.int(1, 20) * 1000, right = "−" + m(R, L - A);
      return { q: "After heavy losses, a company has assets of " + m(R, A) + " and liabilities of " + m(R, L) + ". What is its equity?",
        a: [right, m(R, A) + " − " + m(R, L) + " = " + right + ": it owes more than it has, so equity is negative."],
        d: R.uniq(right, [[m(R, L - A), "Check the sign: liabilities are bigger than assets."], [m(R, A + L), "Equity is assets minus liabilities."], ["$0, because equity can't go below zero", "Book equity can be negative."]]) };
    }),
    tf("2.1-41", 3, [
      ["If a company is wound up, lenders are paid before shareholders.", true, "Equity is the residual claim."],
      ["If a company is wound up, shareholders are paid before lenders.", false, "Lenders come first; owners get what's left."]]),
    mc("2.1-42", 3, [
      { q: "Accountants record each transaction as debits and credits that always total the same. What idea does that notation enforce?", a: ["Every transaction touches at least two accounts, so the equation stays balanced", "Debits and credits are notation for the equation."],
        d: [["Debits are always good news and credits bad news", "They're just the two sides of each entry."], ["Each transaction is recorded only once", "Each is recorded in at least two accounts."]] }]),
    tf("2.1-43", 3, [
      ["Double-entry bookkeeping records every transaction in at least two accounts.", true, "That's what keeps Assets = Liabilities + Equity."],
      ["Double-entry bookkeeping means each transaction is recorded twice by mistake.", false, "It means two sides of one entry, by design."]]),
    gen("2.1-44", 3, function (R) {
      var E = R.pick([5, 8, 10, 20, 25]) * 1000, k = R.pick([2, 4, 5, 8, 10, 12]), A = E * k, right = k + " times";
      return { q: "A company has assets of " + m(R, A) + " and equity of " + m(R, E) + ". Its assets are how many times its equity?",
        a: [right, m(R, A) + " ÷ " + m(R, E) + " = " + k + ". The higher this is, the more the company relies on borrowed money."],
        d: R.uniq(right, [[times(k - 1), "That's liabilities ÷ equity, not assets ÷ equity."], [times(k + 1), "Divide assets by equity."], [times(k * 10), "Check the division: " + m(R, A) + " ÷ " + m(R, E) + "."]]) };
    }),
    mc("2.1-45", 3, [
      { q: "A bank has assets of $100 billion and equity of $8 billion. Its assets lose 10% of their value. What happens to its equity?", a: ["It's wiped out: a $10 billion loss is bigger than $8 billion of equity", "Leverage magnifies losses for owners."],
        d: [["It falls 10%, to $7.2 billion", "The whole $10 billion loss hits equity."], ["Nothing: the lenders take the loss first", "Owners take losses first; equity is the cushion."]] }]),
    sc("2.1-46", 3, [
      { s: "Lily's stand at the end of summer: cash $1,200, lemons $100, cart $400. She owes the grocer $150 and her uncle $200. She started with $1,000 of her own money and took nothing out.",
        p: [{ q: "What are total assets?", a: ["$1,700", "$1,200 + $100 + $400."], d: [["$1,200", "That's only the cash."], ["$1,350", "That's the equity."]] },
            { q: "What is her equity?", a: ["$1,350", "$1,700 − $350 of liabilities."], d: [["$1,700", "Subtract the $350 owed."], ["$1,000", "That's what she put in; profits have been added since."]] },
            { q: "How much profit has the stand kept over the summer?", a: ["$350", "Equity grew from $1,000 to $1,350 with nothing taken out."], d: [["$1,350", "That includes her original $1,000."], ["$700", "Compare equity now with what she put in."]] }] }]),
    tf("2.1-47", 3, [
      ["When a company buys back its own shares, both its cash and its equity go down.", true, "Cash goes to the sellers, and the owners' recorded stake shrinks."],
      ["A share buyback increases the company's equity.", false, "It uses cash and reduces equity."]]),
    mc("2.1-48", 3, [
      { q: "A company sells $1 million of new shares to investors for cash. What happens?", a: ["Assets rise $1 million and equity rises $1 million", "New owners' money comes in."],
        d: [["Assets and liabilities each rise $1 million", "Shares aren't a loan."], ["Revenue rises $1 million", "Selling shares isn't a sale of goods."]] }]),
    gen("2.1-49", 3, function (R) {
      var E = R.pick([2, 4, 5, 10]) * 1000, r = R.pick([0.5, 1, 1.5, 2, 3]), L = E * r, right = String(r);
      return { q: "A company has liabilities of " + m(R, L) + " and equity of " + m(R, E) + ". What is its debt-to-equity ratio (liabilities ÷ equity)?",
        a: [right, m(R, L) + " ÷ " + m(R, E) + " = " + r + "."],
        d: R.uniq(right, [[String(Math.round(E / L * 100) / 100), "That's equity ÷ liabilities."], [String(r + 1), "That's assets ÷ equity."], [String(Math.round(L / (L + E) * 100) / 100), "That's liabilities ÷ assets."]]) };
    }),
    tf("2.1-50", 3, [
      ["A company's equity on the balance sheet is usually different from its stock market value.", true, "Book equity records past amounts; market value reflects what investors expect."],
      ["A company's balance-sheet equity always equals its share price × number of shares.", false, "Market value usually differs from book equity."]]),
    mc("2.1-51", 3, [
      { q: "Which statement about the balance sheet is right?", a: ["It's a snapshot of what's owned and owed on one date", "That's why it's dated \"as of\" a day."],
        d: [["It shows profit for the year", "That's the income statement."], ["It only lists cash", "It lists all assets, liabilities and equity."]] }])
  ]);
})(window.P0Bank);
