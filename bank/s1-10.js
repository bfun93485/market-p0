/* Question bank, skill 1.10: Trading pauses and circuit breakers (D44, D50). Levels: 1 Foundation, 2 Applied, 3 Desk-level.
   Sources behind the facts: U.S. market-wide circuit breaker rules (e.g. NYSE Rule 7.12: Level 1 7%, Level 2 13%, 15-minute
   halts until 3:25 p.m.; Level 3 20% closes the day); the Limit Up-Limit Down plan (5% bands for Tier 1 stocks above $3,
   doubled to 10% from 3:35 p.m. to the close; 10% for Tier 2 above $3, not doubled; the Eighteenth Amendment, approved
   April 2019 and live February 2020, ended doubling at the open; 15-second limit state, 5-minute pause; pilot 2013,
   permanent 2019; Amendment 27, approved 5 August 2026, adds 20% overnight bands); SEC Exchange Act 12(k)
   (suspensions up to 10 trading days). History: adopted 1988 after the October 1987 crash; triggered 27 Oct 1997 and four
   times in March 2020; China's January 2016 circuit breaker was suspended after four days. */
(function (B) {
  var mc = B.mc, tf = B.tf, gen = B.gen, sc = B.sc;
  function c2(R, x) { return R.money(x, 2); }
  function r2(x) { return Math.round(x * 100) / 100; }
  var CARRY = "Trading carries on", PAUSE = "A 15-minute pause across the market", CLOSE = "Trading stops for the rest of the day", SINGLE = "Only single stocks pause, for 5 minutes";
  B.add("1.10", [
    // ---------- Level 1: Foundation ----------
    tf("1.10-01", 1, [
      ["A 7% fall in the S&P 500 from the previous close pauses U.S. stock trading for 15 minutes.", true, "That's a Level 1 circuit breaker (until 3:25 p.m.)."],
      ["A 7% fall in the S&P 500 closes the market for the rest of the day.", false, "7% brings a 15-minute pause; only 20% closes the day."]]),
    tf("1.10-02", 1, [
      ["A 20% fall in the S&P 500 stops trading for the rest of the day.", true, "That's Level 3, at any time of day."],
      ["A 20% fall brings a 5-minute pause, then trading resumes.", false, "Level 3 ends trading for the day."]]),
    tf("1.10-03", 1, [
      ["A single stock can pause for 5 minutes if its price moves too far, too fast.", true, "That's the Limit Up-Limit Down plan."],
      ["One stock's price moves never cause any pause.", false, "Single stocks pause under Limit Up-Limit Down."]]),
    mc("1.10-04", 1, [
      { q: "Which index decides when market-wide circuit breakers fire?", a: ["The S&P 500", "Falls of 7%, 13% and 20% in the S&P 500."],
        d: [["The Dow Jones Industrial Average", "The Dow was used in older rules; today it's the S&P 500."], ["The Nasdaq Composite", "It's the S&P 500."]] }]),
    mc("1.10-05", 1, [
      { q: "A referee stops a game for a few minutes when it gets out of hand. Why do markets do something similar in a crash?", a: ["To give people time to take in news and let buyers come back", "A pause can stop panic feeding on itself."],
        d: [["To punish the sellers", "Pauses aren't penalties."], ["To change the final score", "Pauses don't fix prices."]] }]),
    tf("1.10-06", 1, [
      ["The 7%, 13% and 20% falls are measured from the S&P 500's previous close.", true, "Each day starts from yesterday's close."],
      ["The falls are measured from that morning's opening price.", false, "They're measured from the previous day's close."]]),
    mc("1.10-07", 1, [
      { q: "How long is a Level 1 or Level 2 market-wide pause?", a: ["15 minutes", "Then trading resumes."],
        d: [["5 minutes", "That's a single-stock pause."], ["The rest of the day", "That's Level 3."]] }]),
    mc("1.10-08", 1, [
      { q: "How long is a single-stock Limit Up-Limit Down pause?", a: ["5 minutes", "Then the stock usually reopens with an auction."],
        d: [["15 minutes", "That's a market-wide Level 1 or 2 pause."], ["One week", "It's a short pause."]] }]),
    tf("1.10-09", 1, [
      ["A pause doesn't stop prices from falling; they can fall again when trading restarts.", true, "It buys time; it doesn't fix prices."],
      ["Once a circuit breaker fires, prices can't fall any more that day.", false, "Prices can keep falling after trading restarts."]]),
    mc("1.10-10", 1, [
      { q: "Which is the misconception?", a: ["\"Markets can't be stopped.\"", "Big falls trigger market-wide pauses, and single stocks pause too."],
        d: [["\"A 20% S&P 500 fall closes the market for the day.\"", "That's true."], ["\"Single stocks can pause for 5 minutes.\"", "That's true."]] }]),
    tf("1.10-11", 1, [
      ["An exchange can halt one stock while major news, such as a takeover, comes out.", true, "So everyone gets the news before trading resumes."],
      ["Exchanges are never allowed to halt a single stock.", false, "Exchanges halt stocks for news and under Limit Up-Limit Down."]]),
    mc("1.10-12", 1, [
      { q: "What does the Limit Up-Limit Down plan set for each stock?", a: ["Price bands around its average price over the last five minutes", "Trades can't happen outside the bands."],
        d: [["A maximum number of shares per day", "It limits prices, not volume."], ["A fixed price for the whole day", "The bands move with the recent average."]] }]),
    tf("1.10-13", 1, [
      ["Market-wide circuit breakers were first adopted after the October 1987 crash.", true, "They began in 1988."],
      ["Circuit breakers were invented in 2020.", false, "They date from 1988, after the 1987 crash; 2020 was when they were used four times."]]),
    mc("1.10-14", 1, [
      { q: "What happens at Level 2 (a 13% fall, before 3:25 p.m.)?", a: ["A 15-minute pause across the market", "Like Level 1, but at a bigger fall."],
        d: [["Trading stops for the rest of the day", "That's Level 3, at 20%."], ["Nothing", "13% triggers a pause."]] },
      { q: "Which market-wide circuit breaker level closes trading for the rest of the day?", a: ["Level 3: a 20% fall in the S&P 500", "At any time of day, a 20% fall ends trading for the day."],
        d: [["Level 1: a 7% fall", "Level 1 brings a 15-minute pause (if before 3:25 p.m.)."], ["Level 2: a 13% fall", "Level 2 also brings a 15-minute pause (if before 3:25 p.m.)."]] }]),
    tf("1.10-15", 1, [
      ["In March 2020, the market-wide circuit breaker fired four times.", true, "Each was a Level 1 pause, as the pandemic hit."],
      ["The market-wide circuit breaker has never actually fired.", false, "It fired four times in March 2020, and once in 1997."]]),
    mc("1.10-16", 1, [
      { q: "Why have single-stock pauses as well as market-wide ones?", a: ["One stock can swing wildly from a glitch or news even when the market is calm", "Single-stock bands catch those moves."],
        d: [["Because market-wide pauses don't exist", "They do; single-stock pauses add protection."], ["To stop that company issuing shares", "Pauses are about trading prices."]] }]),

    // ---------- Level 2: Applied ----------
    gen("1.10-20", 2, function (R) {
      // Pick the outcome first (carry on / pause / close, a third each), then a situation that leads to it
      var C = R.int(3500, 6500), outcome = R.pick(["carry", "pause", "close"]);
      var kind = outcome === "close" ? "L3" : outcome === "pause" ? R.pick(["L1", "L2"]) : R.pick(["none", "L1", "L2"]);
      var f = kind === "none" ? R.pick([3.2, 4.5, 5.8]) : kind === "L1" ? R.pick([7.5, 8.6, 10.2, 12.1]) : kind === "L2" ? R.pick([13.6, 15.2, 18.4]) : R.pick([20.6, 22.3]);
      var late = outcome === "carry" && kind !== "none";
      var time = late ? R.pick(["3:31 p.m.", "3:40 p.m.", "3:52 p.m."]) : R.pick(["9:48 a.m.", "11:15 a.m.", "1:20 p.m.", "2:45 p.m."]);
      var X = Math.round(C * (1 - f / 100)), pct = Math.round((C - X) / C * 1000) / 10;
      var right = kind === "none" ? CARRY : kind === "L3" ? CLOSE : late ? CARRY : PAUSE;
      var why = kind === "none" ? "A fall of about " + pct + "% is below the 7% Level 1 line." : kind === "L3" ? "About " + pct + "% is past 20%: Level 3 closes the day." :
        late ? "About " + pct + "% would be Level " + (kind === "L1" ? 1 : 2) + ", but after 3:25 p.m. Levels 1 and 2 don't pause trading." : "About " + pct + "% is Level " + (kind === "L1" ? 1 : 2) + ": a 15-minute pause.";
      var wrongWhy = { };
      wrongWhy[CARRY] = "A fall of about " + pct + "% at " + time + " does trigger a rule."; wrongWhy[PAUSE] = "Check the size of the fall and the time.";
      wrongWhy[CLOSE] = "Only a 20% fall closes the day."; wrongWhy[SINGLE] = "Market-wide falls are judged on the S&P 500, not single stocks.";
      return { q: "The S&P 500 closed at " + R.count(C) + " yesterday. At " + time + " Eastern today it's at " + R.count(X) + ", the first time it has fallen this far today. What happens?",
        a: [right, why], d: [CARRY, PAUSE, CLOSE, SINGLE].filter(function (o) { return o !== right; }).map(function (o) { return [o, wrongWhy[o]]; }) };
    }),
    gen("1.10-21", 2, function (R) {
      var C = R.int(3500, 6500), lv = R.pick([1, 2, 3]), P = { 1: 7, 2: 13, 3: 20 }, val = function (p) { return R.count(Math.round(C * (1 - p / 100))); };
      var right = val(P[lv]);
      return { q: "The S&P 500 closed at " + R.count(C) + " yesterday. At about what level would today's Level " + lv + " circuit breaker (" + P[lv] + "% fall) trigger?",
        a: [right, R.count(C) + " × (1 − " + P[lv] + "%) ≈ " + right + "."],
        d: R.uniq(right, [1, 2, 3].filter(function (k) { return k !== lv; }).map(function (k) { return [val(P[k]), "That's Level " + k + ", a " + P[k] + "% fall."]; })
          .concat([[R.count(Math.round(C * P[lv] / 100)), "That's the size of the fall in points, not the level the index falls to."]])) };
    }),
    gen("1.10-22", 2, function (R) {
      var P = R.int(1000, 20000) / 100, low = Math.random() < 0.5, right = c2(R, r2(P * (low ? 0.95 : 1.05)));
      return { q: "A large company's stock (above $3) has a 5% Limit Up-Limit Down band. Its average price over the last five minutes is " + c2(R, P) + ". What's its " + (low ? "lower" : "upper") + " band?",
        a: [right, c2(R, P) + " × " + (low ? "0.95" : "1.05") + " = " + right + "."],
        d: R.uniq(right, [[c2(R, r2(P * (low ? 0.9 : 1.1))), "That's a 10% band; this stock's band is 5%."], [c2(R, r2(P * (low ? 1.05 : 0.95))), "That's the " + (low ? "upper" : "lower") + " band."], [c2(R, r2(P + (low ? -0.05 : 0.05))), "The band is 5% of the price, not 5 cents."]]) };
    }),
    tf("1.10-23", 2, [
      ["Level 1 and Level 2 pauses only happen until 3:25 p.m. Eastern; after that, trading carries on.", true, "Late in the day, only a 20% fall stops trading."],
      ["Level 1 and Level 2 pauses can happen right up to the 4 p.m. close.", false, "They only apply until 3:25 p.m."]]),
    mc("1.10-24", 2, [
      { q: "The S&P 500 is down 8% at 3:30 p.m. Eastern. What happens?", a: ["Trading carries on: Level 1 only pauses trading until 3:25 p.m.", "Only a 20% fall stops trading that late."],
        d: [["A 15-minute pause", "After 3:25 p.m., Level 1 doesn't pause trading."], ["Trading stops for the day", "That takes a 20% fall."]] },
      { q: "The S&P 500 is down 8% at 2:30 p.m. Eastern. What happens?", a: ["A 15-minute pause across the market", "Level 1, before 3:25 p.m."],
        d: [["Trading carries on", "Before 3:25 p.m., a 7% fall pauses trading."], ["Trading stops for the day", "That takes a 20% fall."]] }]),
    sc("1.10-25", 2, [
      { s: "On 6 May 2010, U.S. stock prices plunged and recovered within about half an hour, the \"Flash Crash\". Some stocks briefly traded for a penny; others at $100,000 a share.",
        p: [{ q: "Why did some stocks trade at absurd prices?", a: ["Buyers and sellers vanished, so orders filled against far-away placeholder quotes", "Liquidity dried up for a few minutes."], d: [["The companies changed their share prices", "Companies don't set trading prices."], ["Exchanges closed", "Markets were open; liquidity vanished."]] },
            { q: "What did regulators add afterwards?", a: ["Single-stock pauses, which became the Limit Up-Limit Down plan", "Bands stop trades at absurd prices."], d: [["A ban on selling", "Selling wasn't banned."], ["The first market-wide circuit breakers", "Those dated from 1988."]] }] }]),
    tf("1.10-26", 2, [
      ["A market-wide circuit breaker pauses trading on all U.S. stock and options exchanges, not just one.", true, "It's coordinated across markets."],
      ["A market-wide circuit breaker only pauses the New York Stock Exchange.", false, "All U.S. stock and options exchanges pause."]]),
    mc("1.10-27", 2, [
      { q: "A stock's 5-minute average is $40.00 and its band is 5%. Its best offer falls to $38.00, the lower band, and stays there for 15 seconds. What happens?", a: ["Trading in the stock pauses for 5 minutes", "It hit the band and stayed there."],
        d: [["The whole market pauses for 15 minutes", "Market-wide pauses depend on the S&P 500."], ["The stock trades at $37.50", "Trades can't happen outside the band."]] }]),
    tf("1.10-28", 2, [
      ["After a single-stock pause, trading often restarts with an auction to find a fair price.", true, "The listing exchange gathers orders and reopens the stock."],
      ["After a pause, the stock automatically reopens at its band price.", false, "It usually reopens with an auction."]]),
    mc("1.10-29", 2, [
      { q: "What is the \"magnet effect\" worry about circuit breakers?", a: ["Traders rush to trade before a known halt, pushing prices toward it faster", "A halt level can pull prices toward it."],
        d: [["Halts attract new companies to list", "It's about prices near a halt level."], ["Prices always bounce back after a halt", "Not always; that isn't the magnet effect."]] }]),
    tf("1.10-30", 2, [
      ["Smaller or cheaper stocks get wider Limit Up-Limit Down bands than big-company stocks above $3.", true, "For example 10% instead of 5%, and wider still for stocks under $3."],
      ["Every stock has exactly the same 5% band.", false, "Bands are wider for smaller and cheaper stocks."],
      ["In the last 25 minutes of trading, a big-company stock's 5% band widens to 10%.", true, "From 3:35 p.m. to the 4 p.m. close, Tier 1 bands double."],
      ["A big-company stock keeps a 5% band right up to the 4 p.m. close.", false, "From 3:35 p.m. its band doubles to 10%."]]),
    mc("1.10-31", 2, [
      { q: "A company is about to announce a takeover during market hours. What might its listing exchange do?", a: ["Halt the stock briefly so the news reaches everyone before trading resumes", "A news halt levels the playing field."],
        d: [["Close the whole market", "News about one company only halts that stock."], ["Nothing: it's not allowed to act", "Exchanges can halt a stock for pending news."]] }]),
    mc("1.10-32", 2, [
      { q: "What can't a circuit breaker do?", a: ["Stop prices from falling once trading restarts", "It buys time; it doesn't set prices."],
        d: [["Pause trading after a big fall", "That's exactly what it does."], ["Give investors time to take in news", "That's its purpose."]] }]),
    tf("1.10-33", 2, [
      ["A Level 3 halt (20% fall) can happen at any time of the trading day.", true, "Unlike Levels 1 and 2, it has no 3:25 p.m. cut-off."],
      ["A Level 3 halt only applies before 3:25 p.m.", false, "Level 3 applies at any time."]]),
    sc("1.10-34", 2, [
      { s: "The S&P 500 closed at 4,000 yesterday. Today it falls fast: 3,700 at 9:40 a.m., 3,470 at 1:00 p.m., and 3,190 at 2:30 p.m.",
        p: [{ q: "What happens at 9:40 a.m. (3,700, a 7.5% fall)?", a: ["A 15-minute pause (Level 1)", "7% or more before 3:25 p.m."], d: [["Nothing", "7.5% triggers Level 1."], ["Trading stops for the day", "That needs 20%."]] },
            { q: "What happens at 1:00 p.m. (3,470, about a 13.3% fall)?", a: ["Another 15-minute pause (Level 2)", "13% or more before 3:25 p.m."], d: [["Nothing: Level 1 already happened", "Level 2 is a separate trigger."], ["Trading stops for the day", "That needs 20%."]] },
            { q: "What happens at 2:30 p.m. (3,190, about a 20.3% fall)?", a: ["Trading stops for the rest of the day (Level 3)", "20% or more, at any time."], d: [["A third 15-minute pause", "At 20% the market closes for the day."], ["Nothing", "20% triggers Level 3."]] }] }]),

    // ---------- Level 3: Desk-level ----------
    gen("1.10-40", 3, function (R) {
      var P = R.int(1000, 20000) / 100, lo = r2(P * 0.95), hi = r2(P * 1.05), inside = Math.random() < 0.5, up = Math.random() < 0.5;
      var Q = r2(inside ? P * (1 + (up ? 1 : -1) * R.pick([1, 2, 3, 4]) / 100) : P * (1 + (up ? 1 : -1) * R.pick([6, 7, 8, 9]) / 100));
      var yes = "Yes: it's inside the band (" + c2(R, lo) + " to " + c2(R, hi) + ")", no = "No: it's outside the band (" + c2(R, lo) + " to " + c2(R, hi) + ")";
      return { q: "A big company's stock has a 5% band around its 5-minute average of " + c2(R, P) + ". Can a trade happen at " + c2(R, Q) + " right now?",
        a: [inside ? yes : no, "The band runs from " + c2(R, lo) + " to " + c2(R, hi) + "."],
        d: [[inside ? no : yes, "The band runs from " + c2(R, lo) + " to " + c2(R, hi) + "."], ["Only if the exchange approves it by phone", "Bands are automatic; there's no phone approval."], ["It depends on yesterday's closing price", "Single-stock bands use the last five minutes' average, not yesterday's close."]] };
    }),
    gen("1.10-41", 3, function (R) {
      var big = Math.random() < 0.5, P = R.int(500, 9000) / 100, band = big ? 5 : 10, right = c2(R, r2(P * (1 - band / 100)));
      return { q: (big ? "A stock in the S&P 500" : "A small company's stock that isn't in the S&P 500 or Russell 1000") + " trades above $3. At 11 a.m. its 5-minute average is " + c2(R, P) + ". About where is its lower band?",
        a: [right, (big ? "Big-company (Tier 1) stocks above $3 have 5% bands until 3:35 p.m." : "Other (Tier 2) stocks above $3 have 10% bands") + ": " + c2(R, P) + " × " + (1 - band / 100).toFixed(2) + " = " + right + "."],
        d: R.uniq(right, [[c2(R, r2(P * (1 - (big ? 10 : 5) / 100))), big ? "That uses a 10% band; S&P 500 stocks above $3 have 5% until 3:35 p.m." : "That uses a 5% band; this smaller stock has 10%."], [c2(R, r2(P * (1 + band / 100))), "That's the upper band."], [c2(R, r2(P - band / 100)), "The band is a percentage, not cents."]]) };
    }),
    tf("1.10-42", 3, [
      ["Level 1 and Level 2 can each pause trading only once a day.", true, "After a Level 1 pause, another 7% fall doesn't pause trading again; the next trigger is 13%."],
      ["Level 1 can pause trading again every time the index falls another 7%.", false, "Each of Levels 1 and 2 can halt trading only once a day."]]),
    mc("1.10-43", 3, [
      { q: "In January 2016, China launched a circuit breaker on its stock market. What happened?", a: ["It fired twice in its first week and was suspended after four days", "Critics said traders rushed to sell before the halt levels: a magnet effect."],
        d: [["It was never triggered", "It fired on 4 and 7 January."], ["It stopped all falls for the year", "Circuit breakers can't stop falls."]] }]),
    tf("1.10-44", 3, [
      ["Before March 2020, the U.S. market-wide circuit breaker had fired only once, in October 1997.", true, "Under the older Dow-based rules."],
      ["The market-wide circuit breaker fires most years.", false, "It's rare: October 1997, then four times in March 2020."]]),
    tf("1.10-45", 3, [
      ["The Limit Up-Limit Down plan started as a pilot in 2013 and was made permanent in 2019.", true, "It replaced the earlier single-stock circuit breakers from 2010."],
      ["Limit Up-Limit Down dates from the 1987 crash.", false, "It began in 2013, after the 2010 Flash Crash."]]),
    mc("1.10-46", 3, [
      { q: "Why are circuit breaker levels measured from the previous day's close?", a: ["It's a fixed reference that everyone knows before the day starts", "Everyone can see exactly where the lines are."],
        d: [["Because the market can't move overnight", "Markets can gap overnight; the close is just a known starting point."], ["Because intraday prices aren't recorded", "They are; the close is simply a clear reference."]] }]),
    tf("1.10-47", 3, [
      ["The SEC can suspend trading in a stock for up to 10 trading days.", true, "For example, when there are doubts about a company's information."],
      ["The SEC can't stop trading in any stock.", false, "It can suspend trading for up to 10 trading days."]]),
    sc("1.10-48", 3, [
      { s: "A trader is selling 200,000 shares of a stock through the day. Suddenly the stock drops 5% in a minute, hits its lower band and pauses for 5 minutes.",
        p: [{ q: "What happens to trading in that stock during the pause?", a: ["No trades happen until it reopens, usually through an auction", "Orders can gather for the reopening."], d: [["Trades carry on below the band", "Trades can't happen outside the band, and the stock is paused."], ["The stock is delisted", "It's a short pause, not a delisting."]] },
            { q: "What should the trader weigh before the reopening?", a: ["Whether to join the reopening auction or wait to see where the price settles", "Selling into a disorderly reopening can be costly."], d: [["Nothing: paused stocks always reopen higher", "They can reopen higher or lower."], ["Whether to sell the shares outside the market at any price", "Panic selling is what the pause is meant to calm."]] }] }]),
    tf("1.10-49", 3, [
      ["On Black Monday, 19 October 1987, the Dow fell about 22.6% in a single day.", true, "Still its largest one-day percentage fall."],
      ["On Black Monday in 1987, the Dow fell about 2%.", false, "It fell about 22.6%, its largest one-day percentage drop."]]),
    mc("1.10-50", 3, [
      { q: "What's a downside of halting trading?", a: ["Investors who need to trade can't, and pressure can build up for the reopening", "Halts trade off orderly markets against access."],
        d: [["Halts make prices fall to zero", "They pause trading; they don't set prices."], ["There are no downsides", "Critics point to blocked access and the magnet effect."]] }]),
    tf("1.10-51", 3, [
      ["Circuit breaker levels are percentages, so the points the index must fall to trigger them grow as the index rises.", true, "7% of 6,000 is more points than 7% of 3,000."],
      ["Circuit breakers trigger after a fixed number of index points, whatever the index level.", false, "Today's rules use percentages, so the points change with the index."]])
  ]);
})(window.P0Bank);
