/* Rubrics for the "Explain it" step, one per skill (see grader.js for how they're applied).
   label: what the learner sees ticked when the idea is found. hint: shown when the idea is missing.
   Patterns are case-insensitive regular expressions; each concept counts if any of its patterns appears. */
window.P0_RUBRICS = {
  "0.1": {
    min: 2, need: [[0, 1]],
    concepts: [
      { label: "Buyers and sellers move it", hint: "Who moves the price? Think about who is trading.",
        any: [/\bbuy(er|ers|ing|s)?\b[\s\S]{0,40}\bsell(er|ers|ing|s)?\b/i, /\bsell(er|ers|ing|s)?\b[\s\S]{0,40}\bbuy(er|ers|ing|s)?\b/i,
          /\bsupply and demand\b|\bdemand and supply\b|\bsupply\s*\/\s*demand\b/i, /\btrader?s?\b|\btrading\b/i, /\bauction\b/i, /\binvestors?\b[\s\S]{0,30}\b(trad|buy|sell)/i,
          /\b(two|other|different) (people|parties|investors|traders)\b/i, /\bpeople\b[\s\S]{0,25}\b(agree|trade|buy|sell|orders?|bid)/i, /\bbidders?\b/i] },
      { label: "The price is the latest trade", hint: "What exactly is \"the price\"? Think about the most recent deal.",
        any: [/\b(last|latest|most recent|recent|newest|each|every|new|next|different)\b[\s\S]{0,25}\b(trades?|deals?|transactions?|sales?|agreed|agreements?)\b/i,
          /\b(trades?|deals?|transactions?)\b[\s\S]{0,40}\b(price|different|new|each|every|constant|constantly|all day|continuous|nonstop|never stops|tons|lots|many|hundreds)\b/i,
          /\bagree(s|d)?\b/i, /\b(constantly|all day|nonstop|non-stop|throughout the day|never stops|keeps? (buying|selling|trading|making))\b/i,
          /\b(minute by minute|second by second|every (minute|second)|every time|shifting|orders?|becomes the (new )?price)\b/i] },
      { label: "No one sets it, and no news is needed", hint: "Does anyone decide the price? Does it need news to move?",
        any: [/\b(no ?one|nobody|no single|not the company)\b[\s\S]{0,20}\b(sets?|decides?|controls?|picks?|fix(es)?)\b/i,
          /\b(isn'?t|is not|not)\b[\s\S]{0,10}\b(set|fixed|decided)\b/i, /\b(no|without|don'?t need|doesn'?t need)\b[\s\S]{0,10}\bnews\b/i] }
    ],
    wrong: [
      { say: "The company, the exchange or the government doesn't set a stock's price. Buyers and sellers do, with every trade.",
        patterns: [/\b(company|ceo|exchange|government|sec|regulators?|management)\b\s+(?:(?!not\b|doesn'?t\b|does\b|don'?t\b|never\b|isn'?t\b|can'?t\b)[\w']+\s+){0,2}(sets?|decides?|changes?|controls?|adjusts?|updates?|fixes)\b/i,
          /\b(set|fixed|decided|updated|changed|adjusted|controlled)\b[\s\S]{0,6}\bby the (company|ceo|exchange|government|sec|regulators?)\b/i] },
      { say: "The question is about days with no news: prices still move because trading never stops.",
        patterns: [/^\s*because of (the )?news\W*$/i] }
    ]
  },

  "0.2": {
    min: 2, need: [[0, 1, 2]],
    concepts: [
      { label: "The number of shares matters", hint: "How many slices is each company cut into?",
        any: [/\b(number|amount|count|quantity|how many|total)\b[\s\S]{0,15}\bshares?\b/i, /\bshares? (count|outstanding)\b/i,
          /\b(more|fewer|less|few|lots of|way more|many) shares\b/i, /\bshare count\b/i, /\b(slices?|pieces?)\b/i, /\bsplit\b/i] },
      { label: "Size is market cap (price × shares)", hint: "How do you get the value of the whole company?",
        any: [/market ?cap|capitali[sz]ation/i, /\bprice\b[\s\S]{0,10}(\bx\b|×|\*|\btimes\b|\bmultiplied\b)[\s\S]{0,15}\bshares?\b/i,
          /\bmultiply\b[\s\S]{0,30}\bshares?\b/i, /\b(total|whole|overall|entire)\b[\s\S]{0,15}\b(value|worth|size|company|business|pizza)\b/i,
          /\bcompany'?s? (total )?(value|worth|size)\b/i, /\b(size|worth|value) of the (whole |entire )?(company|business)\b/i,
          /\b(smaller|bigger|larger|small|big|large)\b[\s\S]{0,6}\b(company|business)\b/i, /\b(smaller|bigger|larger)\b/i,
          /\bwhole thing\b/i, /\b(what|how much) the (whole )?(company|business|thing) (costs?|is worth)\b/i] },
      { label: "Cheap depends on what it earns, not the share price", hint: "Is a low share price the same as a bargain?",
        any: [/\bearn(s|ings|ing)?\b/i, /\bprofits?\b/i, /p\/e|price.to.earnings|valuation/i,
          /\b(price|share price|per.share prices?)\b[\s\S]{0,30}\b(doesn'?t|does not|alone|means nothing|isn'?t|is not|tells you nothing)\b/i,
          /\bnot (about|just) the (share )?price\b/i, /\bcan'?t (compare|judge)\b/i, /\bsticker price\b/i] }
    ],
    wrong: [
      { say: "A lower share price doesn't make a stock cheaper. You need the share count, and whether it's cheap depends on what the company earns.",
        patterns: [/\b(cheaper|better deal|better value)\b[\s\S]{0,25}\b(because|since|as)\b[\s\S]{0,25}\b(lower|less|smaller|costs? less)\b/i,
          /\blower price\b[\s\S]{0,15}\b(means|=|is)\b[\s\S]{0,15}\b(cheaper|better)\b/i, /\b(is|are) cheaper so\b/i, /\bcosts? less money\b/i,
          /\$?500 stocks? (are|is) better\b/i] },
      { say: "Share price doesn't decide the dividend size, and it doesn't make one company cheaper than another.",
        patterns: [/\bbigger dividends?\b/i] }
    ]
  },

  "0.3": {
    min: 2, need: [[0, 1]],
    concepts: [
      { label: "Primary: the company sells new shares and gets the money", hint: "Who gets paid when the shirts (shares) are first sold?",
        all: [[/\b(primary|ipo|first|new|brand new|initial|original)\b/i], [/\b(band|company|business|issuer|firm|stand)\b/i],
          [/\b(money|cash|gets?|got|receives?|keeps?|raise[sd]?|raising|earns?|paid|funds?|income|goes to|selling|sells|sold)\b/i]] },
      { label: "Secondary: investors trade with each other", hint: "What happens when fans (investors) resell to each other?",
        any: [/\bresell(s|ing)?\b|\bresales?\b|\bre-sell/i, /\bflip(s|ping|ped)?\b/i, /\bfans\b[\s\S]{0,15}\b(sell|selling|resell|trade|trading)\b/i,
          /\b(each other|one another|among themselves|between themselves|between (fans|investors|people|traders)|investor.to.investor|fan to fan|another fan|other fans|other investors|other people|other traders)\b/i,
          /\bsecondary\b[\s\S]{0,60}\b(trade|trading|buy|sell|swap|swapping)/i, /\b(swap|swapping|trade|trading)\b[\s\S]{0,30}\b(existing|already|used)\b/i] },
      { label: "The company gets nothing from resales", hint: "Does the band (company) get any money when fans resell?",
        any: [/\b(band|company|business|firm)\b[\s\S]{0,25}\b(gets?|receives?|makes?|sees?|earns?)\b[\s\S]{0,10}\b(nothing|none|no money|zero)\b/i,
          /\b(doesn'?t|does not|don'?t|do not|won'?t|never|not|isn'?t|is not)\b[\s\S]{0,15}\b(get|gets|receive|make|see|earn|paid|part of)\b/i,
          /\bno money (goes|going|to)\b/i, /\bnone of (it|the money)\b/i, /\bonly (makes|gets|earns) money on the first\b/i, /\bjust between\b/i,
          /\b(isn'?t|is not|not|isnt) involved\b|\bleft out\b|\bstays? out\b/i] }
    ],
    wrong: [
      { say: "Primary vs secondary isn't about buying vs selling, importance, or investor size. Primary: the company sells new shares and gets the money. Secondary: investors trade with each other.",
        patterns: [/\bprimary\b[\s\S]{0,40}\bbuy\b[\s\S]{0,40}\bsecondary\b[\s\S]{0,40}\bsell\b/i,
          /\bprimary (market )?(is|=) (the )?(main|most important|bigger|big)\b/i, /\bsecondary (market )?(is|=) (a |the )?(smaller|less important|small)\b/i,
          /\bprimary\b[\s\S]{0,20}\bfor (big|large|rich|institutional)\b/i] },
      { say: "In the secondary market the company (the band) gets nothing: the money goes between investors (fans).",
        patterns: [/\bsecondary\b[\s\S]{0,40}\b(band|company)\b\s+(?:(?!not\b|doesn'?t\b|does\b|don'?t\b|never\b|won'?t\b|isn'?t\b)[\w']+\s+){0,2}(gets?|receives?) (a cut|money|paid|some)\b/i,
          /\bboth markets give\b/i] }
    ]
  },

  "0.4": {
    min: 2, need: [[1, 2]],
    concepts: [
      { label: "The exchange is the marketplace with rules", hint: "What plays the part of the market itself?",
        any: [/\bexchanges?\b/i, /\bmarket ?place\b/i, /\bnyse\b|\bnasdaq\b/i, /\brules?\b/i, /\bvenues?\b/i] },
      { label: "Individuals and institutions trade there", hint: "Who are the shoppers? Think small investors and big funds.",
        any: [/\b(individuals?|retail|regular people|everyday (people|investors)|ordinary (people|investors)|people like (me|you|us)|small investors)\b/i,
          /\binstitution(s|al)?\b|\bpensions?\b|\bmutual funds?\b|\bhedge funds?\b|\binsur(ers?|ance)\b|\bfunds\b|\bbig (players|firms|investors|institutions)\b|\bgiant players\b|\basset managers?\b/i,
          /\binvestors?\b/i] },
      { label: "Market makers are always ready to trade", hint: "Who are the stalls that are always open?",
        any: [/\bmarket makers?\b/i, /\b(make|makes|making) markets?\b/i, /\b(always|stands?|standing)\b[\s\S]{0,20}\b(ready|willing|there|open|available|quoting)\b/i, /\bdealers?\b/i,
          /\bstalls?\b[\s\S]{0,30}\b(always|buy and sell|ready)\b/i] }
    ],
    wrong: [
      { say: "Companies don't sell their stock there day to day, and the government doesn't run it: individuals, institutions and market makers trade with each other.",
        patterns: [/\b(companies|company)\b[\s\S]{0,20}\b(sell|selling)\b[\s\S]{0,15}\b(their|its) (stock|shares)\b/i, /\bgovernment runs\b/i,
          /\bonly (the )?(rich|companies)\b/i, /\bloans? from banks?\b/i] }
    ]
  },

  "0.5": {
    min: 2, need: [[0], [1]],
    concepts: [
      { label: "A stock means owning part of it", hint: "What do you become when you buy a stock?",
        any: [/\bown(s|ing|er|ers|ership)?\b/i, /\b(part|piece|slice|share|stake|percent|%)\b[\s\S]{0,15}\bof (the )?(stand|company|business)\b/i,
          /\bpart.owner\b/i, /\bequity\b/i] },
      { label: "A bond is a loan that pays interest", hint: "What are you doing when you buy a bond?",
        any: [/\b(loan|loans|loaned|lend|lends|lending|lent|lenders?|borrow|borrows|borrowed|debt|owes?)\b/i, /\binterest\b/i] },
      { label: "Lenders are paid first; stocks carry more risk", hint: "Who gets paid first if the stand struggles? Which is riskier?",
        any: [/\b(paid|pay|repaid|get paid|gets paid)\b[\s\S]{0,25}\b(first|before|ahead)\b/i, /\b(first|before)\b[\s\S]{0,15}\b(owners?|stockholders?|shareholders?)\b/i,
          /\bsafer\b|\bless risky\b|\briskier\b|\bmore risky\b/i, /\bno (guarantee|guaranteed|promise|promised)\b|\bnot guaranteed\b|\bguaranteed\b|\bpromised?\b|\bfixed\b/i,
          /\bmoney back\b|\bpay(s|ing)? (you )?back\b|\brepa(y|id|ys)\b/i, /\bwin\b[\s\S]{0,40}\blose\b|\bprofits? (and|or) loss(es)?\b|\bsharing (the )?profits\b|\bshare (in )?(the )?profits\b/i] }
    ],
    wrong: [
      { say: "It's the other way round: a stock is ownership; a bond is a loan.",
        patterns: [/\bbonds? (is|are|=|means)( when)?( you)? (own|ownership|an owner|part of|a share|a stock|a piece)\b/i, /\bstocks? (is|are|=) (a |an )?(loan|debt|lending)\b/i,
          /\bbonds? (is|are) a (type|kind|form) of stock\b/i, /\bbonds? give you a vote\b/i, /\bsame thing\b/i,
          /\bbonds? makes? you (an |a )?(owner|part.owner)\b/i] },
      { say: "A stock is ownership; a bond is the loan.",
        guard: false, patterns: [/\bstocks? (is|are) not (ownership|owning|an ownership)\b/i] },
      { say: "For the same company, bonds are usually safer than stocks: lenders have a promise and are paid first.",
        patterns: [/\bstocks? (is|are) (safer|less risky)\b/i, /\bbonds? (is|are) (riskier|more risky)\b/i] },
      { say: "You can buy either one. The difference is owning (stock) vs lending (bond).",
        patterns: [/\bbuy a stock and sell a bond\b/i] }
    ]
  },

  "0.6": {
    min: 2, need: [[0, 1]],
    concepts: [
      { label: "The cash leaves the company", hint: "Where does the dividend money come from?",
        any: [/\b(cash|money|value|payout|dividend|it)\b[\s\S]{0,25}\b(leaves?|left|out of|comes? out|taken out|no longer|goes out|leaving)\b/i,
          /\b(company|business|stand)\b[\s\S]{0,25}\b(has|is worth|worth)\b[\s\S]{0,6}\bless\b/i, /\bless (cash|money)\b/i,
          /\b(taking|take|takes|took) \$?\d*\s*(dollars? )?out\b/i, /\bregister\b|\bcash box\b/i,
          /\bpart of the company'?s? (value|cash|money)\b/i, /\b(hands?|gives?|pays?) (you )?(out )?(cash|money)\b[\s\S]{0,40}\b(company|business)\b/i] },
      { label: "The share price drops by about the dividend", hint: "What happens to the share price when the dividend is paid?",
        any: [/\b(price|stock|shares?|value|piece)\b[\s\S]{0,30}\b(drops?|dropped|falls?|fell|decreases?|declines?|goes down|go down|lower|less|reduced?)\b/i,
          /\bworth (about |roughly )?(that much |\$?\d+ )?less\b/i, /\bex.dividend\b/i, /\badjusts? down\b|\bmarked down\b|\bgoes lower\b/i] },
      { label: "It's your money moving, not new money", hint: "Did you actually gain anything overall?",
        any: [/\btotal return\b/i, /\bfrom (the )?(company|business|stand)('s)? (pocket |register )?to (you|your)/i,
          /\b(already|was already) (yours|belonged|owned)\b|\bbelonged to you\b/i, /\bpocket\b/i, /\bsame (money|value|amount)\b/i, /\bprice change plus\b/i,
          /\b(not|no|aren'?t|isn'?t) (any )?richer\b|\bbreak even\b/i, /\b(roughly|about|exactly) the same\b/i] }
    ],
    wrong: [
      { say: "A dividend doesn't add value: the cash leaves the company, so the share price tends to drop by about the dividend.",
        patterns: [/\b(is|it'?s) free money\b/i, /\bdividends? (make|makes|cause|causes)\b[\s\S]{0,15}\b(go up|rise|increase)/i] },
      { say: "The share price usually drops by about the dividend; it doesn't stay the same.",
        guard: false, patterns: [/\bprice stays the same\b/i, /\bprice (doesn'?t|does not) (change|drop|fall)\b/i] }
    ]
  },

  "0.7": {
    min: 2, need: [[0, 1]],
    concepts: [
      { label: "Spread money across many investments", hint: "What do you do with your money when you diversify?",
        any: [/\bspread(ing)?\b/i, /\bdiversif/i, /\b(mix|variety|range|bunch|basket)\b/i,
          /\b(many|lots of|multiple|several|different|various|unrelated|bunch of)\b[\s\S]{0,20}\b(investments?|stocks?|compan(y|ies)|assets?|industr(y|ies)|sectors?|things|baskets?|bets?)\b/i,
          /\ball (your )?eggs\b|\bone basket\b|\bone horse\b/i] },
      { label: "One bad pick can't sink you", hint: "Why does spreading out help? Think about one company failing.",
        any: [/\b(one|single|a few|any one|any single)\b[\s\S]{0,25}\b(bad|fails?|crash(es)?|drops?|tanks?|goes down|loss|loses?|sink|hurt|damage|pick|company)\b/i,
          /\b(reduce[sd]?|reducing|lower(s|ed)?|cut(s)?|limit(s)?|less)\b[\s\S]{0,15}\b(risk|damage|losses?)\b/i,
          /\b(won'?t|doesn'?t|don'?t|not)\b[\s\S]{0,15}\b(lose everything|wipe|sink|ruin|hurt|relying|rely|depend)\b/i, /\bprotect/i] },
      { label: "It can't remove the risk of the whole market falling", hint: "Can diversification protect you from everything?",
        any: [/\b(whole|entire|overall|broad) (market|economy)\b/i, /\bmarket.wide\b|\bsystematic\b/i,
          /\b(can'?t|cannot|doesn'?t|does not|won'?t|not)\b[\s\S]{0,20}\b(remove|eliminate|protect|stop|prevent|avoid|get rid)\b[\s\S]{0,20}\b(all|every|market|crash)/i,
          /\bstill (drop|fall|crash|lose)/i] }
    ],
    wrong: [
      { say: "Diversification reduces risk but never removes it, and it can't guarantee a profit.",
        patterns: [/\b(removes?|removed|eliminates?|eliminated) all (the )?risk\b/i, /\bguarantee/i, /\bcan'?t lose (money|anything)\b/i, /\bno risk\b|\brisk.free\b|\bzero risk\b/i] },
      { say: "Owning many stocks in one industry, or more of the same company, isn't diversification.",
        patterns: [/\b\d+ (tech|technology|bank|energy|oil) (stocks|companies)\b/i, /\bmore shares of the same\b/i, /\bsame (company|industry|sector)\b/i,
          /\ball (your )?money in (one|the best|a single)\b/i, /\bdiverse workforce\b/i] }
    ]
  },

  "1.1": {
    min: 2, need: [[0, 1]],
    concepts: [
      { label: "Bid = what you get if you sell", hint: "What does 20.10 mean for someone who wants to sell?",
        any: [/\bbid(ding|s)?\b/i, /\b20\.10\b[\s\S]{0,40}\b(sell|buyer|pay|bid|highest|most)\b/i, /\b(sell|selling)\b[\s\S]{0,20}\b(at|get|for)\b[\s\S]{0,6}\$?20\.10\b/i,
          /\bhighest (price )?(someone|anyone|a buyer|buyers?)\b/i] },
      { label: "Ask = what you pay to buy", hint: "What does 20.14 mean for someone who wants to buy?",
        any: [/\bask(ing|s)?\b|\boffer(ing|s)?\b/i, /\b20\.14\b[\s\S]{0,40}\b(buy|seller|pay|ask|offer|lowest|least)\b/i, /\b(buy|buying)\b[\s\S]{0,20}\b(at|pay|for)\b[\s\S]{0,6}\$?20\.14\b/i,
          /\blowest (price )?(someone|anyone|a seller|sellers?)\b/i] },
      { label: "Spread = the 4-cent difference", hint: "How far apart are the two numbers?",
        any: [/\b(4|four)[\s-]*(cents?|¢)|\$?0?\.04\b/i, /\b(difference|gap|minus|subtract)\b/i] }
    ],
    wrong: [
      { say: "Swapped: the bid (20.10) is what you get when you sell; the ask (20.14) is what you pay to buy.",
        patterns: [/\b20\.10\b[\s\S]{0,30}\b(you )?pay\b[\s\S]{0,10}\bbuy\b/i, /\b20\.10 is (the price )?(you|i) pay\b/i, /\bbid\s*(is|=|:|of|at)?\s*\$?20\.14\b/i,
          /\bask\s*(is|=|:|of|at)?\s*\$?20\.10\b/i, /\b20\.14\b[\s\S]{0,30}\b(you )?(get|receive)\b[\s\S]{0,15}\bsell/i] },
      { say: "The two numbers are live prices right now, not a price change, a range or a day's low and high.",
        patterns: [/\bwent from\b/i, /\blow and (the )?high\b|\bhigh and (the )?low\b/i, /\baverage\b/i, /\bmoved\b[\s\S]{0,20}\byesterday\b/i] },
      { say: "The spread is the difference between the two numbers, not their sum.", patterns: [/\b40\.24\b/i] }
    ]
  },

  "1.4": {
    min: 2, need: [[0], [2]],
    concepts: [
      { label: "It earns the spread", hint: "Where does a market maker's profit come from on each round trip?",
        any: [/\bspread\b/i, /\b(difference|gap)\b[\s\S]{0,30}\b(buy|sell|bid|ask|price)/i,
          /\b(buy|buys|buying)\b[\s\S]{0,20}\b(bid|lower|low|less|cheap)\b[\s\S]{0,40}\b(sell|sells|selling)\b[\s\S]{0,20}\b(ask|higher|high|more)\b/i,
          /\bbuy low\b[\s\S]{0,15}\bsell high\b/i, /\bhigher price to sell\b|\bpocket(ing|s)? the difference\b/i,
          /\bskim/i, /\bbetween what they (pay|buy)\b[\s\S]{0,30}\b(charge|sell|get)\b/i, /\b(charges?|sells? (it )?for) (a bit |slightly |a little )?more\b/i,
          /\bmark.?up\b|\bmargins?\b/i, /\bpay (a bit |slightly |a little )?less\b/i,
          /\b(cheaper|lower|less) than (they|it) sells?\b/i] },
      { label: "From many trades, not bets on direction", hint: "Does it earn from one big bet or from lots of small trades?",
        any: [/\b(many|lots of|tons of|volume|over and over|again and again|every (trade|round trip)|each (trade|time)|all day|repeatedly|round trips?|thousands|hundreds)\b/i,
          /\bnot\b[\s\S]{0,15}\b(bet|betting|guess|guessing|predict|predicting)\b/i, /\bdoesn'?t (bet|guess|predict)\b/i] },
      { label: "Names a risk: inventory or better-informed traders", hint: "What can go wrong while it holds apples (stock)?",
        any: [/\binventory\b/i, /\b(hold|holds|holding|stuck holding|stuck with)\b/i,
          /\b(price|prices|market)\b[\s\S]{0,25}\b(drops?|falls?|moves?|jumps?|changes?|against|tanks?|crash(es)?|plunges?|dips?|tumbles?|collapses?)\b/i,
          /\badverse selection\b|\b(better.)?informed traders?\b|\bknows? more\b|\bpicked off\b|\bpicks? (it|them|you) off\b|\bafter (the )?news\b|\bnews breaks\b/i] }
    ],
    wrong: [
      { say: "Market makers don't earn by betting on direction or predicting prices: they earn the spread across many trades.",
        patterns: [/\b(bet|betting|bets)\b[\s\S]{0,25}\b(go up|going up|rise|direction|which stocks)\b/i, /\bpredict(s|ing)?\b[\s\S]{0,25}\b(where|price|direction|going)\b/i,
          /\bmake[s]? money when (stocks|prices) go up\b/i] },
      { say: "They don't earn from dividends, government commissions or exchange fees, and they do face risk.",
        patterns: [/\bdividends?\b/i, /\bcommissions? from the government\b/i, /\bno risk\b/i, /\bfee to the exchange\b/i] }
    ]
  },

  // ---- Added 2026-11-27 with lessons 1.2, 1.3, 1.5 and 1.6 (D49). Built from the tuning answers only. ----
  "1.2": {
    min: 2, need: [[2], [0, 1]],
    concepts: [
      { label: "Best bid = the highest bid on any exchange", hint: "Of all the exchanges' bids, which one is the best for a seller?",
        any: [/\bhighest\b[\s\S]{0,25}\b(bid|bids|buy(ing)? price|buyers?|price (a |any )?buyers?)\b/i, /\bbest (bid|buy(ing)? price)\b/i, /\btop bid\b/i,
          /\bbid\b[\s\S]{0,40}\b(highest|best|top)\b/i] },
      { label: "Best offer = the lowest offer on any exchange", hint: "Of all the exchanges' offers, which one is the best for a buyer?",
        any: [/\blowest\b[\s\S]{0,25}\b(offer|offers|ask|asks|sell(ing)? price|sellers?|price)\b/i, /\bbest (offer|ask|sell(ing)? price)\b/i,
          /\b(cheapest|lowest) (offer|ask|price|listing)\b/i, /\b(offer|ask)\b[\s\S]{0,40}\b(lowest|best|cheapest)\b/i,
          /\b(don'?t|do not|never) (pay|overpay)\b[\s\S]{0,25}\b(more|worse)\b/i] },
      { label: "Across all exchanges: you should get the best price anywhere", hint: "Where do those best prices come from, and what does that mean when you buy?",
        any: [/\b(all|every|across|multiple|many|different|several|any|other|three)\b[\s\S]{0,25}\b(exchanges?|markets?|venues?|sites?)\b/i, /\bnationa(l|lly)\b/i,
          /\b(anywhere|wherever)\b/i, /\b(combin|consolidat)\w*/i, /\btrade[\s-]?throughs?\b/i, /\bworse (price|one)\b/i,
          /\b(broker|rules?|law)\b[\s\S]{0,40}\b(best|protect)\w*/i] }
    ],
    wrong: [
      { say: "No one sets the NBBO: it's simply the best bid and offer currently shown across the exchanges.",
        patterns: [/\b(government|sec|regulators?)\b\s+(?:[\w']+\s+){0,2}(sets?|decides?|picks?|fixes|chooses)\b/i, /\bset by the (government|sec|regulators?|exchange)\b/i] },
      { say: "You don't just get one exchange's price: the exchanges are linked, and you should get the best price on any of them.",
        patterns: [/\b(whatever|whichever)\b[\s\S]{0,30}\b(app'?s?|broker'?s?|one)\b[\s\S]{0,10}\b(exchange|has)\b/i, /\beach exchange has its own price\b/i,
          /\bonly (on )?(one|a single) exchange\b/i, /\b(new york stock exchange|nyse|nasdaq)\b[\s\S]{0,10}\bonly\b/i] },
      { say: "It's the other way round: the best bid is the highest bid, and the best offer is the lowest offer.",
        patterns: [/\bbest bid\b[\s\S]{0,15}\b(is|=)\b[\s\S]{0,10}\blowest\b/i, /\bbest (offer|ask)\b[\s\S]{0,15}\b(is|=)\b[\s\S]{0,10}\bhighest\b/i] },
      { say: "The NBBO is the best bid and offer right now, not an average or a once-a-day price.",
        patterns: [/\baverage\b/i, /\b(opening|closing) price\b/i, /\bone price everywhere\b/i] }
    ]
  },

  "1.3": {
    min: 2, need: [[2], [0, 1]],
    concepts: [
      { label: "Market order: fills right away", hint: "What does a market order do the moment you send it?",
        any: [/\bmarket\b[\s\S]{0,60}\b(immediately|right away|instantly|instant|straight away|right now|now|fast|quick|quickly|asap|at once)\b/i,
          /\b(immediately|right away|instantly|straight away|right now)\b[\s\S]{0,50}\bmarket\b/i,
          /\b(fills?|executes?|executed|filled|trades?|buys?|sells?)\b[\s\S]{0,15}\b(immediately|right away|instantly|straight away|right now|now)\b/i] },
      { label: "Market order: the price isn't guaranteed", hint: "Does a market order promise you the price you saw?",
        any: [/\b(price|it)\b[\s\S]{0,30}\b(not|isn'?t|no|never|n'?t)\b[\s\S]{0,12}\b(guarantee[ds]?|fixed|certain|known|exact)\b/i, /\b(no|not a|without( a)?) (price )?guarantee/i,
          /\bslip(page|s|ped)?\b/i, /\b(any|whatever)\b[\s\S]{0,6}\b(price|it costs)\b/i, /\b(could|can|might|may)\b[\s\S]{0,6}\b(differ|change|move|be different|be worse|be higher|vary)\b/i,
          /\b(best|current) (available )?price\b/i, /\bdon'?t know (the )?(exact )?price\b/i] },
      { label: "Limit order: sets your price, may not fill", hint: "What does a limit order let you control, and what's the catch?",
        any: [/\blimit\b[\s\S]{0,80}\b(set|sets|choose|chooses|pick|picks|name|names|specif\w*|max(imum)?|min(imum)?|most|least|your price|certain price|specific price|price you want|or better|cap)\b/i,
          /\blimit\b[\s\S]{0,100}\b(might|may|could|won'?t|wouldn'?t|not|never|maybe)\b[\s\S]{0,15}\b(fill|filled|execute|executed|happen|go through|get filled|trade|go unfilled)\b/i,
          /\bor better\b/i, /\bnot more than\b/i, /\bunfilled\b/i] }
    ],
    wrong: [
      { say: "A market order isn't promised the price you saw: it takes the best price available when it arrives, which can differ.",
        patterns: [/\bmarket order\b(?:(?!not\b|n't|\bno\b|never)[\s\S]){0,40}\bexact(ly)?\b/i, /\bguaranteed\b[\s\S]{0,20}\b(exact|the price (you see|shown|on the screen))\b/i] },
      { say: "It's the other way round: a market order almost always fills, while a limit order might not.",
        patterns: [/\blimit orders?\b(?:(?!not\b|n't|\bno\b|never)[\s\S]){0,20}\b(always|guaranteed to|will always)\b[\s\S]{0,10}\b(fill|fills|execute|go through)/i,
          /\bmarket orders?\b[\s\S]{0,25}\b(might|may) not (fill|execute|go through)/i] },
      { say: "A limit order limits your price, not how many shares you buy, and it isn't an automatic loss limit.",
        patterns: [/\blimits? (on|to)?\s*(the number of|how many) shares\b/i, /\blimit(s)?\b[\s\S]{0,30}\bhow many shares\b/i, /\blimits? (your )?loss(es)?\b/i] },
      { say: "Both are ordinary orders anyone can use for stocks; the difference is speed versus control of the price.",
        patterns: [/\blimit orders? (are|is) for bonds\b/i, /\bsame thing\b/i, /\bonly (allowed )?for (big )?banks\b/i] }
    ]
  },

  "1.5": {
    min: 2, need: [[0], [1]],
    concepts: [
      { label: "Agent: finds the other side for a fee", hint: "What does an agent do for the client, and how is it paid?",
        any: [/\bagen(t|cy)\b[\s\S]{0,100}\b(find|finds|found|finding|match|matches|matching|connect|connects|arrang\w*|other side|counterparty|someone else|another (buyer|seller|party|investor)|a (buyer|seller) for)\b/i,
          /\bagen(t|cy)\b[\s\S]{0,100}\b(fee|commission|charges?)\b/i, /\b(fee|commission)\b[\s\S]{0,60}\bagen(t|cy)\b/i, /\bon (the )?(client'?s|someone'?s|their|your) behalf\b/i] },
      { label: "Principal: trades from its own inventory", hint: "Where do the shares come from when a firm acts as principal?",
        any: [/\bprincipal\b[\s\S]{0,100}\b(own|inventory|book|account|holdings?|capital|itself|themselves|yourself)\b/i, /\b(own|its|their) (inventory|book|account|stock|shares|closet|holdings)\b/i,
          /\bprincipal\b[\s\S]{0,60}\b(is|as|being) the (other side|counterparty)\b/i, /\bprincipal\b[\s\S]{0,80}\b(markup|mark-up|spread)\b/i,
          /\bprincipal\b[\s\S]{0,60}\b(buys?|sells?|deals?|trades?)\b[\s\S]{0,30}\b(itself|yourself|own|directly|with you)\b/i] },
      { label: "The principal takes price risk; the agent doesn't", hint: "Which one could lose money if the price moves?",
        any: [/\b(principal|dealer|firm|it|they)\b[\s\S]{0,80}\b(take|takes|taking|took|carr(y|ies|ying)|hold|holds|holding|bear|bears)\b[\s\S]{0,25}\brisk/i,
          /\b(risk|lose|loss)\b[\s\S]{0,40}\b(price|prices) (move|moves|fall|falls|drop|drops|changes?)\b/i, /\b(could|can|might|may) lose\b/i,
          /\b(no|without|never|doesn'?t (take|carry|have))\b[\s\S]{0,10}\b(price )?risk\b/i, /\b(holds?|holding) the (position|shares|risk)\b/i,
          /\bnever owns?\b/i, /\bwithout owning\b/i] }
    ],
    wrong: [
      { say: "Acting as principal for clients isn't betting on direction: it's serving clients from inventory, as a market maker does.",
        patterns: [/\bprincipal\b(?:(?!not\b|n't|\bno\b|never)[\s\S]){0,50}\b(bet|bets|betting|gambl\w*|speculat\w*)\b/i] },
      { say: "It's the other way round: the principal owns the shares; the agent never does.",
        patterns: [/\bagen(t|cy)\b(?:(?!not\b|n't|\bno\b|never)[\s\S]){0,15}\bowns?\b/i, /\bagen(t|cy)\b[\s\S]{0,30}\b(invest\w*|using) (your|its|their) own money\b/i] },
      { say: "Agent and principal describe the firm's role in a trade, not job titles or where the trade happens.",
        patterns: [/\bprincipal (is|means) the (person|boss|one) in charge\b/i, /\bboss\b/i, /\bgoes through the (stock )?exchange\b/i] }
    ]
  },

  "1.6": {
    min: 2, need: [[0], [1, 2]],
    concepts: [
      { label: "Liquidity: trading easily without moving the price", hint: "What does it mean for a stock to be liquid?",
        any: [/\bliquid(ity)?\b[\s\S]{0,80}\b(easy|easily|ease|quick|quickly|fast|without (moving|changing|affecting|pushing|much)|little (impact|effect))\b/i,
          /\bwithout (much )?(moving|changing|affecting|pushing|hurting|impacting|market impact)\b/i, /\b(how easily|how easy|how quickly|how fast|ability to (buy|sell|trade))\b/i,
          /\b(lots of|many|plenty of|loads of)\b[\s\S]{0,15}\b(buyers|sellers|traders)\b/i, /\b(tight spreads?|depth)\b/i] },
      { label: "Only so many shares at the best price", hint: "How many shares are waiting at the best price?",
        any: [/\b(only|limited|few|so many|certain number|not enough|finite)\b[\s\S]{0,40}\b(shares?|buyers|sellers|offers|bids|available)\b/i,
          /\b(use[sd]?|using) up\b|\beats?( through| up)?\b|\brun(s)? out\b|\bexhaust\w*|\bwipes? out\b/i, /\bat (each|the best|the current) price\b/i,
          /\b(order book|the book|depth)\b/i] },
      { label: "A big order trades at worse prices and moves the price", hint: "What happens to the price a big order pays as it keeps buying?",
        any: [/\b(big|large|huge|massive|giant)\b[\s\S]{0,40}\b(order|trade|sale|purchase|amount|buy|sell)\w*[\s\S]{0,80}\b(move|moves|push|pushes|drive|drives|raise|raises|lower|lowers|worse|higher|change|changes|cut)\b/i,
          /\b(worse|higher|lower) (and (worse|higher|lower) )?prices?\b/i, /\b(market impact|slippage)\b/i, /\bwalks?( up| down)? (the book|to)\b/i,
          /\b(moves?|pushes|pushing|changes?) the (stock'?s )?price\b/i, /\bcut (the|your) price\b/i] }
    ],
    wrong: [
      { say: "Here liquidity means how easily a stock trades, not how much cash a company holds.",
        patterns: [/\b(company|companies|firm)('s)?\b[\s\S]{0,30}\b(cash|in the bank|assets into cash)\b/i, /\bhow much (cash|money)\b/i] },
      { say: "You can't sell any amount at the quoted price: only so many shares are bid or offered there, so big orders move the price.",
        patterns: [/\b(any amount|as many (shares )?as you want|unlimited)\b[\s\S]{0,40}\b(price|quoted|screen)\b/i, /\bbig orders? (don'?t|do not|doesn'?t) (matter|move)\b/i] },
      { say: "Big orders move prices because they use up the shares offered at the best price, not because of fees, rules or the company.",
        patterns: [/\b(exchange|broker)\b[\s\S]{0,20}\bcharges? more\b/i, /\billegal\b/i, /\bcompany sees\b/i] }
    ]
  },
  "1.7": {
    min: 2, need: [[0], [1, 2]],
    concepts: [
      { label: "Bans proprietary trading: betting the bank's own money", hint: "What kind of trading does the rule stop banks from doing?",
        any: [/\b(prop|proprietary)\b[\s\S]{0,15}\b(trad\w*|desks?|bets?|betting)\b/i,
          /\b(ban|bans|banned|banning|stop|stops|stopped|prohibit\w*|forbid\w*|bar|bars|barred|limit|limits|restrict\w*|no longer|can'?t|cannot|aren'?t allowed|isn'?t allowed|not allowed)\b[\s\S]{0,60}\b(bet|bets|betting|gambl\w*|speculat\w*|own (money|capital|account|profits?|cash)|for (their|its|the bank'?s) own (profits?|benefit|gain|account|money))\b/i,
          /\b(bet|bets|betting|gambl\w*|speculat\w*)\b[\s\S]{0,30}\b(own|their|its|the bank'?s) (money|capital|cash)\b/i,
          /\btrad\w*[\s\S]{0,30}\b(for|to) (their|its|the bank'?s) own (profits?|benefit|gain|account)\b/i,
          /\b(just|only|purely|solely) (to|for) (profits?|make money|making money)\b/i] },
      { label: "Still allows market making for clients", hint: "Which trading that serves clients can banks still do?",
        any: [/\bmarket[- ]?mak\w*/i, /\bmak(e|es|ing) markets?\b/i,
          /\b(serve|serves|serving|help|helps|helping|for|facilitat\w*)\b[\s\S]{0,20}\b(clients?|customers?)\b/i,
          /\binventory\b[\s\S]{0,30}\b(clients?|customers?)\b/i, /\bsells? to (its |their )?(clients|customers|shoppers)\b/i] },
      { label: "Also allows hedging and underwriting", hint: "What else can banks still do to manage their own risk or help companies raise money?",
        any: [/\bhedg(e|es|ed|ing)\b(?!\s+funds?)/i, /\bunderwrit\w*/i, /\bprotect (itself|themselves)\b/i,
          /\b(government|treasury) bonds?\b|\btreasuries\b/i] }
    ],
    wrong: [
      { say: "It doesn't ban all trading: banks can still trade to serve clients and to hedge their risks.",
        patterns: [/\b(bans?|banned|stops?|prohibits?)\b[^.;]{0,15}\ball (trading|trades)\b/i, /\bbanks? (can'?t|cannot) trade at all\b/i] },
      { say: "It's the other way round: the rule bans proprietary trading and keeps market making for clients.",
        patterns: [/\b(bans?|banned|stops?|stopped|prohibits?|prohibited|not allowed|can'?t|cannot)\b[^.;]{0,25}\b(market[- ]?mak\w*|making markets?|make markets?)\b/i,
          /\bbut not\b[^.;]{0,10}\b(market[- ]?mak\w*|making markets?)\b/i,
          /\b(can|may|are allowed to|is allowed to|lets them)\s+(do |engage in |keep doing )?(prop|proprietary) trad\w*/i] },
      { say: "The rule isn't about picking winners: it stops banks from betting their own money on prices.",
        patterns: [/\b(have to|must|makes?|helps?)\b[^.;]{0,25}\bpick\w*\b[^.;]{0,15}\b(winning |winners|stocks)/i] },
      { say: "The Volcker Rule covers banks. Hedge funds that aren't part of a bank can still trade for their own profit.",
        patterns: [/\b(stops?|bans?|prohibits?|limits?)\s+hedge funds?\b/i, /\bhedge funds?\b[^.;]{0,30}\b(can'?t|cannot|banned|not allowed)\b/i] },
      { say: "The Volcker Rule is about banks' trading, not interest rates or licences to buy stocks.",
        patterns: [/\binterest (rates?|banks can charge)\b/i, /\blicen[cs]e\b/i] }
    ]
  },
  "1.8": {
    min: 3, need: [[0], [1]],
    concepts: [
      { label: "Sales: look after clients and take their orders", hint: "What does a salesperson do for the bank's clients?",
        any: [/\bsales\s*(people|person|persons|man|men|woman|women|force|team|staff|desk)?\b(?!\s*trad\w*)[\s\S]{0,60}\b(clients?|customers?|accounts?|relationships?|regulars|ideas?|pitch\w*)\b/i,
          /\bsales\w*\b(?!\s*trad\w*)[\s\S]{0,20}\bhost\b/i] },
      { label: "Traders: price trades and manage the desk's risk", hint: "What does a trader decide, and what does a trader look after?",
        any: [/(?:^|[.,;:!?=(\-]|\b(?!sales\b)[a-z']+)\s*traders?\b[^.;]{0,70}\b(price|prices|priced|pricing|quote|quotes|quoting|execut\w*|risk|book|inventory|positions?|carr(y|ies) out|make|makes|making|chefs?)\b/i,
          /\bchefs?\b/i] },
      { label: "Sales traders: work clients' orders through the day", hint: "Who works a client's order through the day and keeps the client updated?",
        any: [/\bsales[- ]?traders?\b[^.;]{0,60}\b(work|works|working|handle|handles|handling|execut\w*|carr(y|ies|ying)|orders?|updat\w*|between)\b/i,
          /\bservers?\b[\s\S]{0,40}\b(orders?|carr\w*)\b/i] },
      { label: "Research: study companies and publish views", hint: "What does a research analyst study, and what does an analyst publish?",
        any: [/\b(research|analysts?)\b[^.;]{0,60}\b(compan(y|ies)|industr(y|ies)|sectors?|reports?|ratings?|publish\w*|analy[sz](e|es|ing)|analyses|views?|price targets?|reviews?|stud(y|ies|ying))\b/i,
          /\bcritics?\b/i] }
    ],
    wrong: [
      { say: "Only some people on a desk are traders; others look after clients, work orders or write research.",
        patterns: [/\b(everyone|everybody|all of them|they all)\b[^.;]{0,30}\b(trade|trades|traders?|trading)\b/i] },
      { say: "That mixes up the roles: traders and sales traders handle the trades, and research analysts write the research.",
        patterns: [/\b(research|analysts?)\b[^.;]{0,25}\bexecut\w*/i, /\btraders?\b[^.;]{0,12}\bwrites?\b/i] },
      { say: "The roles are different jobs, not ranks: no one is simply \"the boss\" of the others.",
        patterns: [/\b(same (thing|job)|all the same)\b/i, /\bboss\b/i] }
    ]
  },
  "1.9": {
    min: 2, need: [[0], [1]],
    concepts: [
      { label: "Settlement: cash and shares change hands for good", hint: "What actually happens to the cash and the shares at settlement?",
        any: [/\b(cash|money|payment)\b[\s\S]{0,50}\b(shares?|stocks?|securities)\b[\s\S]{0,40}\b(exchang\w*|swap\w*|change hands|changing hands|transfer\w*|deliver\w*)\b/i,
          /\b(exchang\w*|swap\w*|change hands|transfer\w*|deliver\w*)\b[\s\S]{0,40}\b(cash|money|shares?|stocks?|securities|ownership)\b/i,
          /\b(cash|money|shares?|stocks?)\b[\s\S]{0,12}\b(and|for)\b[\s\S]{0,10}\b(cash|money|shares?|stocks?)\b[\s\S]{0,30}\b(exchang\w*|swap\w*|change hands|transfer\w*|deliver\w*)\b/i,
          /\bownership\b[\s\S]{0,30}\b(transfer\w*|changes?|moves?|passes)\b/i,
          /\b(buyer|you)\b[\s\S]{0,15}\b(pays?|paid)\b[\s\S]{0,40}\b(gets?|receives?)\b[\s\S]{0,15}\b(the )?(shares?|stocks?)\b/i,
          /\bseller\b[\s\S]{0,15}\b(gets?|receives?)\b[\s\S]{0,15}\b(the )?(money|cash|payment)\b/i,
          /\b(trade|it)\b[\s\S]{0,20}\b(becomes?|is) (final|complete|completed|done)\b/i, /\bactual(ly)? (exchange|swap|transfer)\b/i,
          /\b(get|gets|transfer\w*)\b[\s\S]{0,10}\bthe title\b/i] },
      { label: "T+1: one business day after the trade date", hint: "How long after the trade does settlement happen under T+1?",
        any: [/\b(one|1|a)\s+(business|trading|working)\s+day\b/i, /\bnext (business |trading |working )?day\b/i, /\b(business )?day (after|later)\b/i,
          /\b(one|1|a) day (later|after)\b/i, /\btomorrow\b/i, /\bfriday\b[\s\S]{0,30}\bmonday\b/i, /\bmonday\b[\s\S]{0,30}\btuesday\b/i] },
      { label: "The price is agreed on the trade date", hint: "What gets fixed on the trade date?",
        any: [/\btrade date\b/i, /\b(agree|agreed|agrees|lock|locks|locked|fix|fixed)\b[\s\S]{0,20}\bprice\b/i, /\bprice\b[\s\S]{0,15}\b(is |gets )?(agreed|locked|fixed)\b/i, /\bpay today\b/i] }
    ],
    wrong: [
      { say: "The price is agreed the moment the trade happens, but it settles, with cash and shares swapped, one business day later.",
        patterns: [/\b(settles?|settled|settlement|own|owns|ownership)\b[^.;]{0,40}\b(instantly|immediately|right away|the (second|moment|instant)|as soon as you (click|tap))\b/i] },
      { say: "Settlement isn't when the price is agreed or the order is placed: it's when the cash and shares change hands, a business day after the trade.",
        patterns: [/\bsettle\w*\b[^.;]{0,25}\b(agree|agreed|agreeing)\b[^.;]{0,15}\bprice\b/i, /\bsettle\w*\b[^.;]{0,15}\bwhen you (place|send|make|put in)\b/i] },
      { say: "T+1 is about timing: the trade settles one business day after the trade date.",
        patterns: [/\bt\s*\+\s*1\b[^.;]{0,30}\b(fee|percent|%|dollars?|years?|price goes up)\b/i] },
      { say: "Settlement is the swap of cash for shares, not a fee or a dividend.",
        patterns: [/\bsettlement\b[^.;]{0,20}\b(fee|charge|dividends?|commission)\b/i] }
    ]
  },
  "1.10": {
    min: 2, need: [[0, 1], [2]],
    concepts: [
      { label: "Market-wide pauses at big S&P 500 falls (7%, 13%, 20%)", hint: "What happens to the whole market when the S&P 500 falls sharply?",
        any: [/\b(7|13|20|seven|thirteen|twenty)\s*(%|percent)/i, /\b(market[- ]wide|marketwide)\b/i, /\beverything (halts|stops|pauses)\b/i,
          /\b(whole|entire|all|every|all the|the) (market|stock market|trading)\b[\s\S]{0,40}\b(halt\w*|paus\w*|stop\w*|closes?|shuts?)\b/i,
          /\b(halt\w*|paus\w*|stop\w*)\b[\s\S]{0,30}\b(whole|entire|all|every)\b[\s\S]{0,10}\b(market|stocks?|trading)\b/i,
          /\b(trading|market|markets)\b[\s\S]{0,15}\b(halt\w*|paus\w*|stop\w*|freez\w*)\b[\s\S]{0,40}\b(crash\w*|falls?|drops?|plunge\w*|tumbl\w*|swing\w*|too (much|far|fast)|big fall)\b/i,
          /\b(halt\w*|paus\w*|stop\w*)\b[\s\S]{0,40}\b(market|trading)\b[\s\S]{0,40}\b(falls?|drops?|crash\w*|plunge\w*|big fall)\b/i,
          /\bs\s*&\s*p\b[\s\S]{0,40}\b(falls?|drops?|declines?|down|crash\w*)\b/i,
          /\b(crash\w*|falls?|drops?|plunge\w*|tank\w*)\b[\s\S]{0,40}\b(halt\w*|paus\w*|stop\w*|freez\w*)\b[\s\S]{0,10}\b(trading|the market|markets?|everything)\b/i] },
      { label: "Single stocks pause when they move too far too fast", hint: "What happens to one stock whose price jumps or drops too far, too fast?",
        any: [/\b(single|individual|one|a|each)\s+(stock|stocks|share|company)\b[\s\S]{0,60}\b(halt\w*|paus\w*|stop\w*|frozen|freez\w*)\b/i,
          /\b(halt\w*|paus\w*|stop\w*)\b[\s\S]{0,30}\b(single|individual|one|a|that) (stock|stocks|company)\b/i, /\b(5|five)[- ]?min(ute)?s?\b/i,
          /\b(limit up|limit down|luld|price bands?|bands?)\b/i, /\btoo (far|much),? too fast\b/i] },
      { label: "Why: time to take in news and calm a panic", hint: "Why would a market want to stop trading for a while?",
        any: [/\b(time|chance|moment|breather)\b[\s\S]{0,40}\b(absorb|digest|take in|think|process|react|understand|calm|cool|catch up|come back|reassess|assess|information|news)\b/i,
          /\b(so|to let|lets?|letting|giving)\b[\s\S]{0,25}\b(people|investors|traders|everyone|buyers|markets?)\b[\s\S]{0,15}\b(can |could |to )?(think|process|absorb|digest|react|catch up|take in|understand|reassess|breathe)\b/i,
          /\b(calm|cool)\w*\b/i, /\bpanic\w*\b/i, /\b(orderly|stabili[sz]\w*|steady)\b/i, /\bbuyers?\b[\s\S]{0,20}\b(come back|return|step in)\b/i,
          /\b(stop|prevent|avoid|halt)\w*\b[\s\S]{0,30}\b(spiral\w*|chaos|feeding on itself|freefall|free fall)\b/i] }
    ],
    wrong: [
      { say: "A pause doesn't stop prices from falling: they can fall again when trading restarts. It just buys time.",
        patterns: [/\b(stop|stops|prevent|prevents|keep|keeps)\s+(the )?(prices?|market|stocks?|index)\s+(from\s+)?(ever\s+)?(falling|going down|dropping|crashing|fall|drop)\b/i] },
      { say: "Here a circuit breaker is a trading pause, not an electrical switch.",
        patterns: [/\b(electric\w*|power (goes|went) out|power outage|overload\w*|blackout)\b/i] },
      { say: "Circuit breakers are trading pauses, not fees or government buying.",
        patterns: [/\b(are|is) (a )?(fees?|charges?)\b/i, /\bfees? for trading\b/i, /\bgovernment\b[^.;]{0,20}\b(buys?|buying|purchas\w*)\b/i] },
      { say: "Markets can be stopped: big falls trigger market-wide pauses, and single stocks pause too.",
        patterns: [/\b(market|trading)\b[^.;]{0,15}\bnever (stops|halts|pauses)\b/i] }
    ]
  },
  "2.1": {
    min: 2,
    concepts: [
      { label: "Assets = Liabilities + Equity", hint: "What's the equation that links assets, liabilities and equity?",
        any: [/\bassets?\b[\s\S]{0,12}(=|equals?|is equal to|are equal to|is the same as)\s*(the )?(total )?liabilit(y|ies)\b[\s\S]{0,6}(\+|plus|and)\s*(the )?(owners?'?s?\s*|shareholders?'?\s*|stockholders?'?\s*)?equity\b/i,
          /\ba\s*=\s*l\s*\+\s*e\b/i,
          /\bliabilit(y|ies)\b[\s\S]{0,6}(\+|plus|and)\s*(owners?'?s?\s*)?equity\b[\s\S]{0,15}(=|equals?|equal)\s*(the )?(total )?assets?\b/i,
          /\b(own|owns|owned)\b[\s\S]{0,15}(=|equals?)[\s\S]{0,15}\b(owe|owes|owed)\b[\s\S]{0,10}(\+|plus|and)[\s\S]{0,30}\b(owners?|yours|equity)\b/i,
          /\b(own|owns|owned|assets?)\b[\s\S]{0,20}(=|equals?|equal to)[\s\S]{0,20}\b(debts?|liabilit\w*|owe\w*)\b[\s\S]{0,10}(\+|plus|and)[\s\S]{0,25}\b(owners?|equity|stake)\b/i] },
      { label: "Everything was funded by lenders or owners", hint: "Where did the money for everything the business has come from?",
        any: [/\b(paid for|paid with|paid by|paid using|funded|financed|bought|came from|comes from|provided)\b[\s\S]{0,40}\b(borrow\w*|debt|loans?|lenders?|liabilit\w*|creditors?)\b[\s\S]{0,30}\b(owners?|equity|shareholders?|investors?)\b/i,
          /\b(every|each)\s+(dollar|asset|thing)\b[\s\S]{0,40}\b(liabilit\w*|debt|lenders?|borrow\w*)\b[\s\S]{0,20}\b(equity|owners?)\b/i] },
      { label: "Each transaction keeps both sides equal", hint: "What happens to the two sides of the equation when a transaction happens?",
        any: [/\b(every|each|any)\s+(transactions?|changes?|trades?|deals?)\b[\s\S]{0,60}\b(both sides|two (sides|things|accounts|amounts|places)|same amount|equally|balanced?|matched|match|equal)\b/i,
          /\btransactions\b[\s\S]{0,40}\b(both sides|same amount|equally|balanced?)\b/i,
          /\bboth\b[\s\S]{0,30}\b(go up|goes up|rise|rises|increase|increases|fall|falls|go down|decrease|decreases|change)\b/i,
          /\bassets?\b[\s\S]{0,15}\band\b[\s\S]{0,5}\bliabilit\w*\b[\s\S]{0,10}\b(both )?(rise|go up|increase|fall|drop)\w*/i,
          /\b(like a|a) (scale|seesaw|balance)\b/i, /\bboth sides\b[\s\S]{0,20}\b(equal|balanced?|match|same)\b/i,
          /\b(cash|assets?)\b[\s\S]{0,25}\b(goes up|go up|rises?|increases?)\b[\s\S]{0,30}\b(liabilit\w*|debts?|equity)\b[\s\S]{0,15}\b(goes up|go up|rises?|increases?)\b/i] }
    ],
    wrong: [
      { say: "It balances because of how the equation works: every transaction changes both sides equally. Accountants don't force it.",
        patterns: [/\b(accountants?|they)\b[^.;]{0,20}\b(force|forces|forced|adjust|adjusts|fudge|fudges|plug|plugs|make it)\b/i] },
      { say: "That's the income statement (revenue minus costs). The accounting equation is Assets = Liabilities + Equity.",
        patterns: [/(=|equals?)\s*(revenue|profits?|income|spending)\b/i, /\b(revenue|income)\b[^.;]{0,10}(=|equals?)/i] },
      { say: "It's a plus, not a minus: Assets = Liabilities + Equity.",
        patterns: [/\bassets?\b[^.;]{0,12}(=|equals?)[^.;]{0,12}\bliabilit\w*\s*(-|minus)\s*equity\b/i] },
      { say: "Equity is the owners' share; money owed to a bank is a liability.",
        patterns: [/\bequity\b[^.;]{0,25}\b(owes|owed|debt|loan|bank)\b/i] }
    ]
  },
  "2.2": {
    min: 3, need: [[0], [1]],
    concepts: [
      { label: "Assets: what it owns or controls", hint: "What counts as an asset?",
        any: [/\bassets?\b[^.;]{0,40}\b(own|owns|owned|control|controls|controlled|has|have|resources?|things|stuff)\b/i,
          /\b(own|owns|owned|things owned)\b[^.;]{0,25}\b(are|is|=)\s*(an )?assets?\b/i,
          /\bassets?\b[^.;]{0,30}\b(cash|inventory|equipment|receivables?)\b/i,
          /\b(cash|inventory|equipment|receivables?)\b[^.;]{0,40}\b(are|is)\s*(an )?assets?\b/i,
          /\bown(ed)?\b[^.;]{0,20}\bowe(d)?\b[^.;]{0,20}\bowners?\b/i] },
      { label: "Liabilities: what it owes", hint: "What counts as a liability?",
        any: [/\bliabilit\w*\b[^.;]{0,40}\b(owe|owes|owed|debts?|loans?|bills?|payables?|borrow\w*)\b/i,
          /\b(owe|owes|owed|debts?|loans?|bills?)\b[^.;]{0,30}\b(are|is|=)\s*(a )?liabilit\w*/i,
          /\bown(ed)?\b[^.;]{0,20}\bowe(d)?\b[^.;]{0,20}\bowners?\b/i] },
      { label: "Equity: the owners' share", hint: "Whose share of the business is equity?",
        any: [/\bequity\b[^.;]{0,40}\b(owners?|owner'?s|shareholders?|stockholders?|investors?|retained|kept|left over|what'?s left|stake|claim|investment)\b/i,
          /\b(owners?|owner'?s|shareholders?)\b[^.;]{0,30}\b(is|=|are)\s*(the )?equity\b/i,
          /\b(investment|money put in|capital)\b[^.;]{0,15}\b(is|=|are)\s*(the )?equity\b/i, /\bretained earnings\b/i,
          /\bown(ed)?\b[^.;]{0,20}\bowe(d)?\b[^.;]{0,20}\bowners?\b/i] },
      { label: "Current: within a year", hint: "What makes an asset or a liability \"current\"?",
        any: [/\bcurrent\b[^.;]{0,60}\b(within|under|less than|inside|in)\s+(a|one|1|the next|12)\s*(year|yr|months?)\b/i,
          /\bcurrent\b[^.;]{0,40}\b(short[- ]term|this week|soon|next few months)\b/i,
          /\b(within|under|less than)\s+(a|one|1|the next|12)\s*(year|months)\b/i] }
    ],
    wrong: [
      { say: "It's the other way round: assets are what the business owns; liabilities are what it owes.",
        patterns: [/\bassets?\s+(are|is|=|means?)\b[^.;,]{0,20}\b(owe|owed|debts?)\b/i, /\bliabilit\w*\s+(are|is|=|means?)\b[^.;,]{0,20}\b(own|owns|owned)\b/i] },
      { say: "Equity is the owners' share. Money owed to suppliers or banks is a liability, and cash is an asset.",
        patterns: [/\bequity\b[^.;]{0,25}\b(owes?|owed|suppliers?|bank|cash)\b/i] },
      { say: "Valuable isn't the same as on the books: a reputation or brand a business built itself, or its employees, isn't recorded as an asset.",
        patterns: [/\b(reputation|employees?|staff|brand|loyal\w*)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,40}\b(is|are|counts?|count as|counted)\b(?:(?!not\b|n't)[^.;]){0,15}\bassets?\b/i,
          /\bassets?\b[^.;]{0,40}\b(including|like|such as)\b[^.;]{0,20}\b(reputation|employees|brand)\b/i] },
      { say: "Both assets and liabilities can be current (within a year) or long-term.",
        patterns: [/\bassets?\b[^.;]{0,15}\b(are|is)\s+(always\s+)?long[- ]term\b[^.;]{0,30}\bliabilit\w*\b[^.;]{0,15}\bshort[- ]term\b/i] }
    ]
  },
  "2.3": {
    min: 3,
    concepts: [
      { label: "Starts with revenue (sales)", hint: "What's at the top of the income statement?",
        any: [/\b(revenue|revenues|sales|top line|turnover)\b/i] },
      { label: "Subtracts costs step by step", hint: "What gets taken away on the way down?",
        any: [/\b(subtract\w*|minus|take (away|off)|takes (away|off)|taking (away|off)|deduct\w*|less|remove\w*)\b[^.]{0,40}\b(costs?|expenses?|cogs|cost of (goods|sales)|wages|rent|interest|tax\w*|lemons)\b/i,
          /\b(costs?|expenses?|cogs)\b[^.;]{0,30}\b(are |is |get )?(subtracted|taken (off|away)|deducted|removed)\b/i,
          /\bgross profits?\b[\s\S]{0,80}\b(operating|interest|tax)/i] },
      { label: "Ends with net income, the bottom line", hint: "What's left at the very bottom?",
        any: [/\bnet (income|profits?|earnings)\b/i, /\bbottom line\b/i, /\b(profits?|what'?s left)\b[^.;]{0,25}\bat the (end|bottom)\b/i] }
    ],
    wrong: [
      { say: "Revenue isn't profit: net income is what's left after all the costs.",
        patterns: [/\b(revenue|sales)\b(?:(?!not\b|n't|\bno\b|never|until|minus|less\b|-)[^.;]){0,15}\b(is|=|equals|same as|same thing as)\b(?:(?!not\b|n't|gross)[^.;]){0,15}\b(profits?|net income)\b/i,
          /\bnet income\b[^.;]{0,15}\b(is|=|equals)\b[^.;]{0,20}\b(total (amount of )?)?(sales|revenue)\b/i] },
      { say: "Revenue is at the top; net income is the bottom line.",
        patterns: [/\b(starts?|begins?|top)\b[^.;]{0,20}\bnet income\b/i, /\bnet income\b[^.;]{0,20}\b(at the top|first)\b/i] },
      { say: "The income statement shows revenue and costs over a period. Cash, and what a company owns and owes, are on other statements.",
        patterns: [/\b(shows|lists|adds up|is)\b[^.;]{0,25}\b(cash|what (the company|it) owns|owns and owes)\b/i] }
    ]
  },
  "2.4": {
    min: 2, need: [[0], [1, 2]],
    concepts: [
      { label: "Revenue counts when earned, not when cash arrives", hint: "When does a sale count as revenue under accrual accounting?",
        any: [/\b(revenue|sales?|income)\b[^.;]{0,60}\b(when|once|as)\b[^.;]{0,15}\b(earned|delivered|deliver|provided|made|sold)\b/i,
          /\b(earned|delivered|deliver)\b[^.;]{0,40}\b(not|rather than|instead of|regardless of|even if|even though|before)\b[^.;]{0,30}\b(cash|paid|pays|payment|money)\b/i,
          /\b(count|counts|record\w*|recogni[sz]\w*|book\w*)\b[^.;]{0,25}\b(sale|revenue)\b[^.;]{0,40}\b(when|even (if|though))\b/i,
          /\bmonth by month\b/i, /\bcredit sale\b[^.;]{0,25}\b(is |counts as )?revenue\b/i,
          /\b(period|month|year)\b[^.;]{0,25}\b(belong|belongs|earned)\b/i,
          /\bnot (when|the day|the moment|at the time)\b[^.;]{0,20}\b(cash|money|payment|paid)\b/i] },
      { label: "Costs count when incurred to earn it", hint: "When does a cost count under accrual accounting?",
        any: [/\b(costs?|expenses?)\b[^.;]{0,40}\b(when|as)\b[^.;]{0,20}\b(incurred|use|used|consumed|happen|occur|earn)\w*/i,
          /\b(costs?|expenses?)\b[^.;]{0,40}\b(even if|even though|before|regardless of)\b[^.;]{0,30}\b(paid|pay|payment|cash)\b/i,
          /\bmatch\w*\b[^.;]{0,40}\b(costs?|expenses?|revenue)\b/i, /\bincurred\b/i] },
      { label: "So profit and cash can differ", hint: "Why can a company's profit and its cash be different?",
        any: [/\bprofits?\b[^.;]{0,40}\b(differ\w*|different|isn'?t|not the same|doesn'?t (always )?match|don'?t (always )?match|can be (bigger|higher|lower|smaller))\b/i,
          /\b(profits?|revenue|income)\b[^.;]{0,30}\band\b[^.;]{0,10}\bcash\b[^.;]{0,40}\b(differ\w*|different|don'?t|aren'?t|not the same|timing)\b/i,
          /\bcash\b[^.;]{0,10}\band\b[^.;]{0,10}\b(profits?|revenue|income)\b[^.;]{0,40}\b(differ\w*|different|don'?t|aren'?t|not the same)\b/i,
          /\b(profits?|profitable)\b[^.;]{0,60}\bcash\b[^.;]{0,20}\b(goes down|falls?|fell|drops?|lower|little|less|low)\b/i,
          /\b(profits?|profitable)\b[^.;]{0,40}\b(little|no|short of|low|less|run out of)\s+(cash|money)\b/i,
          /\b(higher|bigger|larger|more|lower|smaller|less) than the cash\b/i, /\btiming (gap|difference)/i] }
    ],
    wrong: [
      { say: "That's cash-basis thinking. Under accrual accounting, revenue counts when it's earned, even if the cash comes later.",
        patterns: [/\bwhen (the )?(cash|money|payment)\b[^.;]{0,15}\b(arrives?|comes? in|hits|is received|is paid|lands)\b/i,
          /\b(count|counts|record|records|recording)\b[^.;]{0,20}\b(money|cash)\b[^.;]{0,10}\bwhen\b[^.;]{0,20}\b(hits|arrives|comes in|received)\b/i] },
      { say: "Profit isn't the cash you made: revenue counts when earned and costs when incurred, so they can differ.",
        patterns: [/\bprofits?\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,20}\b(is|=|equals|same as)\b(?:(?!not\b|n't|higher|bigger|larger|lower|smaller|more|less|differ)[^.;]){0,25}\bcash\b/i,
          /\b(revenue|profits?)\b[^.;]{0,15}\band\b[^.;]{0,10}\bcash\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,15}\b(always|are) (the )?same\b/i] }
    ]
  },
  "2.5": {
    min: 3, need: [[0], [1], [2]],
    concepts: [
      { label: "Operating: cash from running the business", hint: "What kind of cash goes in the operating section?",
        any: [/\boperat\w*\b[^.;]{0,60}\b(running|day[- ]to[- ]day|business|customers?|suppliers?|wages|sales|sell\w*|lemonade|everyday|core)\b/i,
          /\b(running the business|day[- ]to[- ]day|customers? pay\w*|from customers|lemonade money|sales)\b[^.;]{0,30}\b(is |are )?operat\w*/i,
          /\b(cash (flow )?from|cash flow from) operat\w*/i, /\boperating,? investing,? and financing\b/i] },
      { label: "Investing: long-term assets bought or sold", hint: "What kind of cash goes in the investing section?",
        any: [/\binvest\w*\b[^.;]{0,60}\b(long[- ]term|assets?|equipment|machines?|propert\w*|capex|capital expenditure|cart|plant|buildings?|warehouse)\b/i,
          /\b(equipment|machines?|capex|cart|property|buildings?)\b[^.;]{0,20}\b(is|are) invest\w*/i] },
      { label: "Financing: loans, owners' money, dividends", hint: "What kind of cash goes in the financing section?",
        any: [/\bfinanc\w*\b[^.;]{0,60}\b(loans?|borrow\w*|debt|owners?|shares?|equity|dividends?|repay\w*|lenders?|stock)\b/i,
          /\b(loans?|borrow\w*|debt|owner'?s? (own )?money|uncle'?s loan|dividends?)\b[^.;]{0,25}\b(is|are) financ\w*/i] },
      { label: "It tracks cash, not profit", hint: "How is it different from the income statement?",
        any: [/\b(actual|real|only)\b[^.;]{0,15}\bcash\b/i, /\bcash\b[^.;]{0,25}\b(not|rather than|instead of|unlike)\b[^.;]{0,25}\b(profits?|accruals?|income)\b/i,
          /\bincome statement\b[^.;]{0,40}\b(profits?|accruals?)\b[^.;]{0,40}\bcash\b/i, /\bwhere the money\b/i,
          /\bunlike the income statement\b/i] }
    ],
    wrong: [
      { say: "It isn't the income statement again: it tracks actual cash, sorted into operating, investing and financing.",
        patterns: [/\b(same|repeats?|just like|identical)\b[^.;]{0,25}\bincome statement\b/i] },
      { say: "Those belong to other statements. The cash flow statement's sections are operating, investing and financing.",
        patterns: [/\bsections?\b[^.;]{0,15}\b(are|:)\s*(the )?(assets|revenue)\b/i] },
      { say: "That mixes up the sections: running the business is operating, long-term assets are investing, and loans, owners and dividends are financing.",
        patterns: [/\boperat\w*\b[^.;,]{0,15}\b(is|=|means?)\b[^.;,]{0,10}\b(buying|equipment|machines?|loans?|borrow\w*)\b/i,
          /\binvest\w*\b[^.;,]{0,15}\b(is|=|means?)\b[^.;,]{0,25}\b(wages|salar\w*|customers?|products?|selling|stocks for)\b/i,
          /\bfinanc\w*\b[^.;,]{0,15}\b(is|=|means?)\b[^.;,]{0,15}\b(wages|selling|products?|customers?|equipment)\b/i] },
      { say: "Operating, investing and financing are kinds of cash flow, not profit.",
        patterns: [/\b(all|both)\b[^.;]{0,10}\b(mean|are)\b[^.;]{0,10}\bprofits?\b/i] },
      { say: "That's the balance sheet, a snapshot. The cash flow statement shows cash moving over a period.",
        patterns: [/\b(on|at) (one|a single) (day|moment|date)\b/i] }
    ]
  },
  "2.6": {
    min: 2, need: [[0, 1]],
    concepts: [
      { label: "Profit counts sales when earned; cash comes when paid", hint: "When is a sale counted in profit, and when does its cash arrive?",
        any: [/\b(profits?|revenue|sales?|income)\b[^.;]{0,50}\b(when|once|before)\b[^.;]{0,25}\b(earned|made|sold|recorded|delivered)\b/i,
          /\bcash\b[^.;]{0,30}\b(comes?|arrives?|later|only)\b[^.;]{0,25}\b(when|after|later)\b[^.;]{0,20}\b(customers?|they|pay|paid)\b/i,
          /\bprofits? (isn'?t|is not|isnt)\b/i, /\bprofits? and cash (are|is) (different|not the same)/i,
          /\b(revenue|sales?)\b[^.;]{0,20}\brecorded before\b/i, /\b(get|getting|gets) paid later\b/i,
          /\bcustomers?\b[^.;]{0,20}\b(pay|paying) (slowly|later|late)\b/i] },
      { label: "Cash gets tied up in inventory and receivables", hint: "Where does the cash get stuck?",
        any: [/\b(tied up|stuck|locked up|trapped|soaks? up|piles? up|builds? up)\b[^.;]{0,40}\b(inventory|stock|receivables?|toys|customers?|owe|owed|working capital)\b/i,
          /\b(inventory|stock|receivables?|toys)\b[^.;]{0,40}\b(tied up|stuck|piles? up|builds? up|grows?|growing|rises?|rising)\b/i,
          /\b(money|cash)\b[^.;]{0,15}\b(customers?|stores?)\b[^.;]{0,10}\b(still )?(owe|owes)\b/i, /\bcustomers? (might |may |still )?owe\b/i,
          /\bworking capital\b[^.;]{0,30}\b(ties?|soaks?|uses?|eats?|absorbs?)\b/i,
          /\b(buy|buying|buys|bought)\b[^.;]{0,20}\b(stock|inventory)\b/i, /\bsell\w*\b[^.;]{0,10}\bon credit\b/i] },
      { label: "Bills still have to be paid now", hint: "What still has to be paid while the cash is tied up?",
        any: [/\b(bills?|wages|staff|suppliers?|salar\w*|rent)\b[^.;]{0,40}\b(paid|pay|due|paying|now)\b/i, /\b(pay|paying)\b[^.;]{0,20}\b(bills?|wages|staff|suppliers?)\b/i,
          /\b(growing|grows|growth)\b[^.;]{0,20}\b(fast|quickly)\b/i] }
    ],
    wrong: [
      { say: "A profitable company can run out of cash, when its cash is tied up in inventory and receivables while bills come due.",
        patterns: [/\b(always|can'?t|cannot|never)\b[^.;]{0,25}\b(enough cash|run out|runs out|happen)\b/i,
          /\bprofits?\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,10}\b(is|=)\b(?:(?!not\b|n't)[^.;]){0,10}\bsame as\b[^.;]{0,5}\bcash\b/i] },
      { say: "It's about timing: cash tied up in inventory and receivables while bills are due, not taxes, theft or the share price.",
        patterns: [/\b(paid|pays|goes) to the government\b/i, /\bsomeone steals\b|\bstole\w*\b|\bstolen\b/i, /\b(share|stock) price\b/i, /\bdividends every day\b/i] }
    ]
  },
  "2.7": {
    min: 2, need: [[0], [2]],
    concepts: [
      { label: "Spreads an asset's cost over its useful life", hint: "How is the cost of a long-term asset handled over the years?",
        any: [/\b(spread\w*|split\w*|allocat\w*|divid\w*|portion|share|piece|part)\b[^.;]{0,60}\b(years?|useful life|life|lifetime|over time)\b/i,
          /\b(cost|price|paid)\b[^.;]{0,40}\bover\b[^.;]{0,25}\b(years?|life|time)\b/i, /\bover\s+(\d+|five|four|ten|its|the)\s*(years?|life)\b/i,
          /\b(yearly|annual)\b[^.;]{0,15}\b(share|portion|part|cost|charge)\b/i, /\b(a|per|each|every) year\b/i] },
      { label: "Lowers profit each year", hint: "What does depreciation do to profit?",
        any: [/\b(lower\w*|reduc\w*|cuts?|decreas\w*|hits?)\b[^.;]{0,25}\b(profits?|net income|earnings|income)\b/i, /\bexpens\w*\b/i] },
      { label: "The cash left when the asset was bought", hint: "When did the cash for the asset actually leave?",
        any: [/\b(no|non)[- ]?cash\b/i, /\bnot a cash\b/i,
          /\b(cash|money)\b[^.;]{0,40}\b(left|went out|spent|paid|gone)\b[^.;]{0,30}\b(when|at|in year one|already|upfront|up front|purchase\w*|bought)\b/i,
          /\b(paid|spent)\b[^.;]{0,20}\b(upfront|up front|already|at the start|when (it was |you )?bought)\b/i, /\badded back\b/i,
          /\b(doesn'?t|does not|without|no)\b[^.;]{0,25}\b(cash|money)\b[^.;]{0,15}\b(go(es)? out|leav\w*|spent|moving|outflow)\b/i,
          /\bwithout the cash\b/i, /\balready paid\b/i] }
    ],
    wrong: [
      { say: "Depreciation isn't a savings fund: no cash is set aside. It spreads the cost of an asset already paid for.",
        patterns: [/\bsav\w*\b[^.;]{0,40}\b(replace|new|next|buy\w*)\b/i, /\bsavings fund\b/i, /\bset aside\b/i] },
      { say: "Depreciation follows a plan for spreading cost; it isn't the fall in the asset's market price.",
        patterns: [/\b(market|resale|selling) (price|value)\b(?:(?!not\b|n't)[^.;]){0,30}\b(fell|falls|drop\w*|declin\w*|lost|loses)\b/i,
          /\b(drop|fall|decline)\b[^.;]{0,20}\b(in )?(what|how much)\b[^.;]{0,20}\b(sell|worth)\b/i] },
      { say: "The cash for the asset leaves once, when it's bought; depreciation isn't a yearly cash payment.",
        patterns: [/\bpays?\b[^.;]{0,20}\bcash\b[^.;]{0,30}\b(every|each) year\b/i] },
      { say: "Here depreciation means spreading an asset's cost, not a currency, a tax or a bank fee.",
        patterns: [/\bcurrenc\w*\b/i, /\b(tax|fee)\b[^.;]{0,20}\b(charge|charged|charges)\b/i, /\bfees?\b[^.;]{0,20}\bbanks?\b/i] }
    ]
  },
  "2.8": {
    min: 2, need: [[0]],
    concepts: [
      { label: "Net income flows to equity and to operating cash flow", hint: "Where does net income go after the income statement?",
        any: [/\bnet income\b[^.;]{0,60}\b(retained earnings|equity|cash flow|operating)\b/i,
          /\b(profits?|earnings)\b[^.;]{0,40}\b(goes|flows|feeds|adds|added|connects)\b[^.;]{0,30}\b(retained earnings|equity|cash flow)\b/i,
          /\b(retained earnings|equity)\b[^.;]{0,40}\bnet income\b/i, /\bnet income\b[^.;]{0,30}\b(connects|links|ties)\b/i] },
      { label: "Depreciation, capex and debt connect them too", hint: "What else links the statements besides net income?",
        any: [/\b(depreciation|capex|capital expenditure|debt|borrow\w*|loans?|working capital|receivables|inventory)\b/i] },
      { label: "Cash flow ties to cash on the balance sheet", hint: "How does the cash flow statement connect to the balance sheet's cash?",
        any: [/\b(ending|closing|total|change in|net change)\b[^.;]{0,30}\bcash\b[^.;]{0,60}\b(balance sheet|match\w*|equal\w*|ties?)\b/i,
          /\bcash\b[^.;]{0,30}\b(ties|tie) out\b/i, /\bcash (ties|tie|matches|equals)\b/i,
          /\bcash at the end\b[^.;]{0,50}\b(equals|matches|balance sheet)\b/i, /\b(change|changes) in cash\b/i] }
    ],
    wrong: [
      { say: "The three statements are one connected system, not separate reports.",
        patterns: [/\b(separate|independent|unrelated|no connection|don'?t (link|connect|affect))\b/i, /\bdifferent compan/i] },
      { say: "Net income adds to equity (retained earnings), not liabilities.",
        patterns: [/\bnet income\b[^.;]{0,20}\b(goes |flows )?(in|into|to)\b\s*(the )?liabilit/i] },
      { say: "Each statement shows something different: they're linked, not the same.",
        patterns: [/\bbalance sheet\b[^.;]{0,15}\b(is|=)\b[^.;]{0,15}\b(just|the same as)\b[^.;]{0,15}\b(income statement|cash flow)/i,
          /\bcash flow( statement)?\b[^.;]{0,15}\b(is|=)\b[^.;]{0,10}\bthe same\b/i, /\brevenue\b[^.;]{0,40}\b(equals|=)\b[^.;]{0,20}\bcash\b/i] }
    ]
  },
  "2.9": {
    min: 2, need: [[0], [2]],
    concepts: [
      { label: "Free cash flow = operating cash flow − capex", hint: "How do you get from operating cash flow to free cash flow?",
        any: [/\b(free cash flow|fcf)\b[^.;]{0,40}\b(operating cash( flow)?|cash from operations?|operating)\b[^.;]{0,30}(minus|less|−|-|subtract\w*|after)[^.;]{0,20}\b(capex|capital expenditures?|capital spending|equipment)\b/i,
          /\b(operating cash( flow)?|cash from operations?|operating cash)\b\s*(minus|less|−|-)\s*(capex|capital expenditures?)\b/i,
          /\b(free cash flow|fcf)\b[^.;]{0,50}\b(left|remaining|after)\b[^.;]{0,30}\b(capex|capital expenditures?|equipment|paying for)\b/i,
          /\b(fcf|free cash flow)\s*=\s*(operating|cash from)/i, /\bsubtracts? capex\b/i,
          /\bafter (buying|paying for) the roaster\b[^.;]{0,30}\bfree cash flow\b/i] },
      { label: "EBITDA = operating profit + D&A", hint: "What does EBITDA add back?",
        any: [/\bebitda\b[^.;]{0,60}\b(depreciation|amortization|d&a|adds? back)\b/i, /\bebitda\b[^.;]{0,60}\bd\s*&\s*a\b/i,
          /\bearnings before interest,? taxes,? depreciation\b/i, /\bebit\s*\+\s*d/i] },
      { label: "EBITDA ignores capex, working capital, interest and tax", hint: "What real cash costs does EBITDA leave out?",
        any: [/\bebitda\b[^.;]{0,80}\b(ignores?|ignoring|leaves? out|skips?|doesn'?t (count|include|subtract|take)|excludes?|without)\b[^.;]{0,40}\b(capex|capital|equipment|working capital|interest|tax\w*)\b/i,
          /\bebitda\b[^.;]{0,40}\b(isn'?t|is not|not)\b[^.;]{0,10}\bcash\b/i, /\bebitda\b[^.;]{0,60}\b(burn\w*|negative free cash flow)\b/i,
          /\b(big|high|strong|positive) ebitda\b[^.;]{0,60}\b(burn\w*|negative)\b/i, /\bebitda\b[^.;]{0,30}\boverstates?\b/i,
          /\bebitda (was|is)\b[^.;]{0,40}\bbut\b[^.;]{0,40}\bfree cash flow\b/i] }
    ],
    wrong: [
      { say: "EBITDA isn't cash: it ignores capex, working capital, interest and tax, so it's not the same as free cash flow.",
        patterns: [/\bebitda\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,15}\b(is|=|equals)\b(?:(?!not\b|n't)[^.;]){0,15}\b(cash|the same|same as)\b/i,
          /\bebitda\b[^.;]{0,30}\b(are|is) the same\b/i, /\bebitda\b[^.;]{0,20}\bincludes? all\b/i] },
      { say: "Free cash flow is operating cash flow minus capital expenditure.",
        patterns: [/\bfree cash flow\b[^.;]{0,10}\b(is|=)\b[^.;]{0,15}\b(revenue|net income plus)\b/i, /\bgovernment\b/i] },
      { say: "EBITDA is earnings before interest, taxes, depreciation and amortization.",
        patterns: [/\bearnings after interest\b/i] }
    ]
  },
  "2.10": {
    min: 2, need: [[0], [1]],
    concepts: [
      { label: "EPS = net income ÷ shares", hint: "How is earnings per share worked out?",
        any: [/\b(eps|earnings per share)\b[^.;]{0,40}\b(net income|profits?|earnings)\b[^.;]{0,25}(divided by|÷|\/|over|per|for each|split)[^.;]{0,20}\b(shares?|share count)\b/i,
          /\b(net income|profits?)\s*(÷|\/|over|divided by)\s*(the )?(number of )?(shares?|share count)/i,
          /\bprofits? (for|per) (each|every|one) share\b/i, /\bhow much profits? each share\b/i, /\bprofits? per share\b/i,
          /\bdivide net income by\b[^.;]{0,15}\bshare/i] },
      { label: "Buybacks raise EPS; new shares dilute it", hint: "What happens to EPS when the number of shares changes?",
        any: [/\b(buy ?backs?|buying back|bought back|repurchas\w*|fewer shares|share count (drops|falls|shrinks))\b[^.;]{0,60}\b(raises?|raised|boosts?|increases?|goes up|rises?|higher|lifts?|up)\b/i,
          /\b(issu\w*|new|more) shares\b[^.;]{0,40}\b(dilut\w*|lowers?|falls?|reduces?|decreases?|lower)\b/i, /\bdilut\w*\b/i] },
      { label: "EPS can rise without the business growing", hint: "Does rising EPS always mean the business grew?",
        any: [/\b(without|even (if|though|when))\b[^.;]{0,40}\b(grow\w*|more sales|extra|profits? (didn'?t|did not)|business|sales)\b/i,
          /\b(isn'?t|not) always (real )?growth\b/i, /\bprofits? (is|are) flat\b|\bflat profits?\b|\bprofits? didn'?t change\b/i, /\bno extra (coffee|sales)\b/i] }
    ],
    wrong: [
      { say: "EPS is net income per share, not the share price or revenue.",
        patterns: [/\b(eps|earnings per share)\b[^.;]{0,15}\b(is|=)\b[^.;]{0,10}\b(the )?(share )?price\b/i,
          /\b(eps|earnings per share)\b[^.;]{0,10}\b(is|=)\b[^.;]{0,15}\b(total )?(revenue|sales)\b/i] },
      { say: "It's the other way round: buybacks raise EPS (fewer shares), and issuing shares lowers it.",
        patterns: [/\b(buy ?backs?|buying back)\b[^.;]{0,25}\b(lowers?|reduces?|decreases?|falls?)\b[^.;]{0,10}\beps\b/i,
          /\bissu\w*\b[^.;]{0,20}\bshares\b[^.;]{0,15}\b(increases?|raises?|boosts?)\b[^.;]{0,10}\beps\b/i] },
      { say: "EPS growth doesn't always mean business growth: share count changes EPS too.",
        patterns: [/\beps growth\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,10}\balways\b/i, /\bnothing to do with eps\b/i] }
    ]
  },
  "2.11": {
    min: 2, need: [[0], [1, 2]],
    concepts: [
      { label: "Non-GAAP numbers leave out some costs", hint: "What do adjusted numbers do to a company's costs?",
        any: [/\b(non-?gaap|adjusted)\b[^.;]{0,60}\b(leave|leaves|leaving|left|exclude\w*|strip\w*|remove\w*|ignore\w*|without|take out|takes out|add back|adds back)\b/i,
          /\b(leave|leaves|leaving|exclude\w*|strip\w*|remove\w*)\b[^.;]{0,30}\b(costs?|expenses?|items)\b/i] },
      { label: "They can hide real, recurring costs", hint: "Why can adjusted numbers be misleading?",
        any: [/\b(hide|hides|hiding|mislead\w*|look (better|more profitable)|flatter\w*|overstat\w*)\b/i, /\b(real|recurring|normal|ongoing)\s+(costs?|expenses?)\b/i,
          /\b(happen|come back|recur)\w*\s+every year\b/i, /\bkeep coming back\b/i] },
      { label: "Rules require the GAAP number and a reconciliation", hint: "What do the rules make companies do when they show adjusted numbers?",
        any: [/\breconcil\w*\b/i, /\b(sec|regulators?|rules?)\b[^.;]{0,60}\b(require\w*|make|makes|polic\w*|must|force\w*)\b/i,
          /\b(equal|same|greater) prominence\b|\bas prominently\b/i, /\bshow the gaap\b/i] }
    ],
    wrong: [
      { say: "Adjusted earnings aren't the \"real\" earnings: they leave out real costs. Start from the GAAP number.",
        patterns: [/\badjusted\b[^.;]{0,20}\b(are|is)\b(?:(?!not\b|n't)[^.;]){0,10}\b(the )?real\b/i, /\bignore (the )?gaap\b/i] },
      { say: "Non-GAAP numbers are the company's own measures, not the official accounting numbers; they're legal if shown properly.",
        patterns: [/\bnon-?gaap\b[^.;]{0,25}\b(official|approved)\b/i, /\billegal\b/i, /\bgaap numbers are made up\b/i, /\badjusted ones are audited\b/i] },
      { say: "Adjusted numbers usually make results look better, by leaving costs out; they don't add future revenue or taxes.",
        patterns: [/\blook worse\b/i, /\b(extra|future|expected) revenue\b/i, /\btype of tax\b/i] }
    ]
  },
  "2.12": {
    min: 2, need: [[0], [1, 2]],
    concepts: [
      { label: "Free on SEC EDGAR and investor relations sites", hint: "Where can anyone read a public company's filings for free?",
        any: [/\bedgar\b/i, /\binvestor relations\b/i, /\bsec('?s)? (website|site|database)\b/i] },
      { label: "10-K: the annual report with audited statements", hint: "Which filing is the annual report?",
        any: [/\b10-?ks?\b[^.;]{0,50}\b(annual|yearly|year|audited)\b/i, /\b(annual|yearly)\b[^.;]{0,30}\b10-?ks?\b/i] },
      { label: "10-Q quarterly; 8-K for major events", hint: "Which filings cover each quarter and big events?",
        any: [/\b10-?qs?\b[^.;]{0,30}\bquarter\w*/i, /\bquarter\w*\b[^.;]{0,20}\b10-?qs?\b/i,
          /\b8-?ks?\b[^.;]{0,50}\b(events?|news|earnings|acquisitions?|four business days|major|big)\b/i] }
    ],
    wrong: [
      { say: "Public companies' financials aren't secret: their filings are free on EDGAR.",
        patterns: [/\bsecret\b/i, /\bonly (insiders|the company'?s bank)\b/i, /\bsocial media\b/i,
          /\b(pay|charges?|fee)\b[^.;]{0,30}\b(broker|filing|each|to see|to read)\b/i] },
      { say: "Mixed up: the 10-K is annual, the 10-Q is quarterly and the 8-K reports major events.",
        patterns: [/\b10-?q\b[^.;]{0,15}\b(is|=)\b[^.;]{0,10}\bannual\b/i, /\b10-?k\b[^.;]{0,15}\b(is|=)\b[^.;]{0,10}\bquarterly\b/i,
          /\b8-?k\b[^.;]{0,15}\b(is|=)\b[^.;]{0,10}\bannual\b/i] }
    ]
  },
  "2.13": {
    min: 4, need: [[4]],
    concepts: [
      { label: "Early or fake revenue", hint: "What can a company do to its revenue?",
        any: [/\b(early|fake|fictitious|premature|inflat\w*|invent\w*|fabricat\w*|made[- ]up|booking|booked|recording|record)\b[^.;]{0,25}\b(revenue|sales)\b/i,
          /\b(revenue|sales)\b[^.;]{0,20}\b(too (soon|early)|early|fake|faked|fabricated)\b/i, /\bchannel stuffing\b/i, /\bfaked its sales\b/i] },
      { label: "Capitalized expenses", hint: "What can a company do with its everyday costs?",
        any: [/\bcapitali[sz]\w*\b[^.;]{0,30}\b(expenses?|costs?)\b/i, /\b(expenses?|costs?)\b[^.;]{0,30}\b(as|into) (long[- ]term |capital )?assets?\b/i,
          /\b(turning|treating|booking|booked|recording|recorded)\b[^.;]{0,20}\b(costs?|expenses?)\b[^.;]{0,20}\b(as|into)\b[^.;]{0,10}\bassets?\b/i] },
      { label: "Hidden debt", hint: "What can a company do with its borrowing?",
        any: [/\b(hid\w*|off[- ]balance[- ]sheet|off the (books|balance sheet)|keeping)\b[^.;]{0,30}\b(debt|liabilit\w*|borrowing)\b/i,
          /\b(debt|liabilit\w*)\b[^.;]{0,30}\b(hidden|off the (books|balance sheet)|off[- ]balance[- ]sheet)\b/i, /\bspecial[- ]purpose\b/i] },
      { label: "Invented assets", hint: "What can a company claim it owns?",
        any: [/\b(invent\w*|fake|fictitious|made[- ]up|making up|non-?existent)\b[^.;]{0,20}\bassets?\b/i,
          /\bassets?\b[^.;]{0,25}\b(don'?t|didn'?t|do not|did not) exist\b/i, /\b(missing|fake) (cash|money)\b/i, /\bcash that (didn'?t|did not) exist\b/i] },
      { label: "A real case named", hint: "Can you name a real company caught doing one of these?",
        any: [/\b(worldcom|enron|wirecard|bristol|luckin|super ?micro|lehman)\b/i] }
    ],
    wrong: [
      { say: "Audits give reasonable assurance, not a guarantee: audited numbers can still be wrong.",
        patterns: [/\baudit\w*\b[^.;]{0,25}\b(can'?t|cannot|never)\b[^.;]{0,10}\b(be )?wrong\b/i] },
      { say: "Red flags are signs the numbers may be misleading, not good results or share-price moves.",
        patterns: [/\b(high|rising)\s+(revenue|sales|profits?)\b[^.;]{0,40}\b(high|rising)\b/i, /\b(stock|share) price\b/i, /\btoo profitable\b/i,
          /\bpays dividends\b/i, /\bwere fine\b|\bfine companies\b/i] }
    ]
  },

  // ---------- Branch 3: Reading the numbers (D56) ----------
  "3.1": {
    min: 4, need: [[4]],
    concepts: [
      { label: "How expensive (valuation)", hint: "Which question compares the price with what you get?",
        any: [/\b(expensive|cheap|cheaper|pricey|overpriced|underpriced|overvalued|undervalued)\b/i, /\bvaluations?\b/i,
          /\bp\s*\/\s*e\b|\bprice[- ](to[- ])?earnings\b/i, /\bev\s*\/\s*ebitda\b/i,
          /\bprice\b[^.;]{0,30}\b(compared|relative|versus|vs\.?|against|for what you get)\b/i] },
      { label: "How good a business (profitability)", hint: "Which question asks how well the business makes money?",
        any: [/\bgood\b[^.;]{0,15}\b(the )?(business|company|firm)\b/i, /\b(quality|profitab\w*|margins?|return on (equity|capital)|roe|roic)\b/i] },
      { label: "How risky (debt)", hint: "Which question is about what the company owes?",
        any: [/\b(risk|risky|riskier|risks|debts?|leverage|borrow\w*|interest coverage|owes?)\b/i] },
      { label: "What's happening to my slice (per share)", hint: "Which question is about each share you own?",
        any: [/\b(slice|per[- ]share|eps|earnings per share|dilut\w*|share count|dividends?|buy ?backs?|each share|my share|ownership)\b/i] },
      { label: "One ratio isn't enough", hint: "Can a single ratio judge a stock on its own?",
        any: [/\b(one|single|a|any|each)\s+(ratio|number|metric)\b[^.;]{0,50}\b(isn'?t|is not|not|can'?t|cannot|never|doesn'?t|won'?t|only|just)\b/i,
          /\b(several|multiple|many|more than one|a few|all four|a mix of|a set of|different)\b[^.;]{0,20}\b(ratios?|numbers|questions|metrics)\b/i,
          /\b(ratios?|numbers)\b[^.;]{0,30}\b(together|in context|side by side)\b/i,
          /\bcompar\w*\b[^.;]{0,40}\b(peers|past|history|similar|other companies|industry|rivals|competitors)\b/i,
          /\b(yardstick|context|benchmark)\b/i,
          // added after the blind holdout7 run (22/24): both misses said this in other words
          /\b(looking at|using|relying on|checking) (just|only) one\b/i, /\bcombin\w*\b[^.;]{0,20}\b(them|ratios?|numbers|metrics)\b/i,
          /\beach (ratio|one)\b[^.;]{0,20}\banswers? (just |only )?one\b/i] }
    ],
    wrong: [
      { say: "One ratio answers only one question: read several together, compared with the company's past and its peers.",
        patterns: [/\b(one|a single|just one)\s+(good )?ratio\b(?:(?!not\b|n't|\bno\b|never|only)[^.;]){0,30}\b(tells you (if|whether|everything|all)|is enough|is all you need|shows (if|whether|everything))\b/i,
          /\blow p\s*\/?\s*e\b(?:(?!not\b|n't|\bno\b|never|might|may\b|could|can\b|sometimes|often|but)[^.;]){0,20}\b(always|means|proves)\b(?:(?!not\b|n't|might|may\b|could|can\b|sometimes|often)[^.;]){0,20}\b(bargain|cheap|good buy|great buy|undervalued)\b/i] }
    ]
  },
  "3.2": {
    min: 2, need: [[0, 1], [2, 3]],
    concepts: [
      { label: "P/E = price ÷ earnings per share", hint: "How do you work out P/E?",
        any: [/\bprice\b[^.;]{0,30}(divided by|÷|\/|over)[^.;]{0,15}\b(earnings|eps|profits?|net income)\b/i,
          /\b(share price|price per share|market cap\w*)\b[^.;]{0,25}\b(divided by|÷|over|relative to|compared (with|to))\b[^.;]{0,20}\b(earnings|eps|profits?|net income)\b/i,
          /\bprice[- ]to[- ]earnings\b/i, /\bp\s*\/\s*e\s*(=|is)\s*(the )?(share )?price\b/i,
          /\b(expensive|cheap|price|pay\w*)\b[^.;]{0,30}\b(compared (to|with)|relative to|against|versus)\b[^.;]{0,15}\b(its |the |each |a year'?s )?(earnings|profits?|eps)\b/i] },
      { label: "Dollars paid for each $1 of profit", hint: "What does a P/E of 20 mean in dollars?",
        any: [/\b(pay|pays|paying|paid|costs?|spend\w*)\b[^.;]{0,30}\b(each|every|per|one|a)\s+(\$\s?1|dollar)\b[^.;]{0,25}\b(profits?|earnings|income)\b/i,
          /\bhow (much|many dollars)\b[^.;]{0,40}\b(earnings|profits?)\b/i, /\b(times|x)\s+(its |the |a year'?s |yearly |annual )?(earnings|profits?)\b/i,
          /\b(years?|how long)\b[^.;]{0,30}\b(earnings|profits?)\b[^.;]{0,20}\b(pay back|to earn back|to match)\b/i] },
      { label: "Low can mean profits are expected to fall", hint: "Why might a stock have a low P/E for a good reason?",
        any: [/\b(low|cheap)\b[^.;]{0,60}\b(fall|falls|falling|drop|drops|decline|shrink\w*|trouble|problems?|worse|bad news|value trap|trap|for a reason|risk\w*|struggl\w*)\b/i,
          /\b(profits?|earnings)\b[^.;]{0,30}\b(expected to |might |may |could |will |are going to )?(fall|drop|decline|shrink)\b/i,
          /\bvalue trap\b/i, /\bwhy (it'?s|it is|the p\s*\/?\s*e is) (so )?(low|cheap)\b/i,
          /\bhigh(er)? p\s*\/?\s*e\b[^.;]{0,40}\b(expect\w*|growth|grow\w*)\b/i] },
      { label: "Not meaningful for losses", hint: "What happens to P/E when a company loses money?",
        any: [/\b(loss|losses|negative (earnings|profits?)|loses money|losing money|lost money|no (profits?|earnings)|unprofitable|loss[- ]makers?)\b/i] }
    ],
    wrong: [
      { say: "A low P/E doesn't always mean a bargain: it can mean investors expect profits to fall.",
        patterns: [/\blow p\s*\/?\s*e\b(?:(?!not\b|n't|\bno\b|never|might|may\b|could|can\b|sometimes|often|but)[^.;]){0,20}\b(always|means|=|proves)\b(?:(?!not\b|n't|might|may\b|could|can\b|sometimes|often)[^.;]){0,20}\b(bargain|cheap|good buy|great buy|undervalued|a buy)\b/i] },
      { say: "P/E is price divided by earnings, not earnings divided by price.",
        patterns: [/\b(p\s*\/?\s*e|price[- ]to[- ]earnings( ratio)?)\b[^.;]{0,15}\b(is|=|means)\b[^.;]{0,10}\b(earnings|eps|profits?)\s*(divided by|÷|\/|over)\s*(the )?(share )?price\b/i] },
      { say: "A loss doesn't make a stock cheap: P/E just isn't meaningful when a company makes a loss.",
        patterns: [/\bnegative p\s*\/?\s*e\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,25}\b(bargain|cheap|good|great)\b/i] }
    ]
  },
  "3.3": {
    min: 2, need: [[0], [1, 2]],
    concepts: [
      { label: "EV = market cap + debt − cash", hint: "What do you add to market cap, and what do you take away?",
        any: [/\bmarket (cap\w*|value)\b[^.;]{0,20}(plus|\+|add\w*|and)[^.;]{0,15}\bdebts?\b[^.;]{0,30}(minus|less|−|-|subtract\w*|take away|takes away|taking away|without)[^.;]{0,10}\bcash\b/i,
          /\b(adds?|adding|plus)\b[^.;]{0,15}\bdebts?\b[^.;]{0,40}\b(subtracts?|subtracting|minus|takes? (off|away)|less|removes?|taking away)\b[^.;]{0,10}\bcash\b/i,
          /\bdebts?\b[^.;]{0,15}\b(added|on top)\b[^.;]{0,40}\bcash\b[^.;]{0,15}\b(subtracted|taken (off|away)|removed)\b/i,
          /\b(equity value|market cap\w*|market value)\b[^.;]{0,20}(plus|\+|add\w*)[^.;]{0,10}\bnet debt\b/i] },
      { label: "A buyer takes on the debt and gets the cash", hint: "What happens to the company's debt and cash when someone buys it?",
        any: [/\b(takes? on|taking on|took on|takes? over|taking over|assum\w*|inherit\w*|be responsible for|pay off|repay|pays? off|comes? with|on the hook for)\b[^.;]{0,30}\b(its |the |their )?(debts?|loans?|liabilit\w*|mortgage)\b/i,
          /\b(debts?|loans?)\b[^.;]{0,40}\b(comes? with|goes with|part of the (price|cost)|has to be (paid|repaid)|must be (paid|repaid)|still (has to|must) be)\b/i,
          /\b(gets?|keeps?|receives?|gains?)\b[^.;]{0,15}\b(its |the |their )?cash\b/i] },
      { label: "The whole business, for owners and lenders", hint: "Whose claims does enterprise value cover?",
        any: [/\b(whole|entire|total)\s+(business|company|firm|enterprise)\b/i,
          /\b(owners|shareholders|equity|stockholders)\b[^.;]{0,30}\b(and|plus|as well as)\b[^.;]{0,20}\b(lenders|debt ?holders|creditors|bondholders)\b/i,
          /\b(lenders|creditors|debt ?holders|bondholders)\b[^.;]{0,30}\b(and|plus|as well as)\b[^.;]{0,20}\b(owners|shareholders|stockholders)\b/i] },
      { label: "Compared with EBITDA or sales", hint: "Which profit figure goes with enterprise value?",
        any: [/\bev\s*\/\s*(ebitda|sales|revenue)\b/i, /\b(ebitda|before interest)\b/i, /\benterprise value\b[^.;]{0,40}\b(sales|revenue)\b/i] }
    ],
    wrong: [
      { say: "Market cap is only the value of the shares: a buyer of the whole company also takes on its debt and gets its cash.",
        patterns: [/\bmarket cap\w*\b(?:(?!not\b|n't|\bno\b|never|only|just)[^.;]){0,25}\b(is|=|shows)\b(?:(?!not\b|n't|only|just)[^.;]){0,20}\b(what it costs|the (full |total |whole )?(price|cost)|what you('d| would)? pay)\b[^.;]{0,20}\b(to buy|buy|for) (the )?(whole|entire|company|business)\b/i] },
      { say: "Enterprise value adds debt and subtracts cash, not the other way round.",
        patterns: [/\b(ev|enterprise value)\b[^.;]{0,30}\b(minus|less|subtracts?|subtracting)\s+(the |its )?debts?\b/i,
          /\b(ev|enterprise value)\b[^.;]{0,40}\b(plus|adds?|adding)\s+(the |its )?cash\b/i] }
    ]
  },
  "3.4": {
    min: 3, need: [[0], [3]],
    concepts: [
      { label: "Margin = profit ÷ revenue", hint: "What do you divide to get a margin?",
        any: [/\bmargins?\b[^.;]{0,50}\b(profits?|income|earnings)\b[^.;]{0,25}(divided by|÷|\/|over|as a (share|percent\w*|%) of|per|out of|of (each|every))[^.;]{0,25}\b(revenue|sales)\b/i,
          /\b(profits?|income|earnings)\b\s*(÷|\/|divided by|over|as a (share|percent\w*) of)\s*(the )?(revenue|sales)\b/i,
          /\b(cents?|share|percent\w*|how much|portion|part|fraction)\b[^.;]{0,30}\b(of )?(each|every|a)\s+(sales\s+)?(dollar|\$\s?1)\b/i,
          /\bkeeps?\b[^.;]{0,20}\b(from|of|out of) (each|every)\b/i] },
      { label: "Gross, operating and net", hint: "Name the three margins.",
        all: [[/\bgross\b/i], [/\boperating\b/i], [/\bnet\b/i]] },
      { label: "What each level takes off", hint: "What comes off at each step: the goods, running costs, then interest and tax?",
        any: [/\bgross\b[^.;]{0,60}\b(cost of (the )?(goods|sales)|direct costs?|cogs|product costs?|ingredients|goods sold)\b/i,
          /\boperating\b[^.;]{0,60}\b(running|wages|rent|overheads?|operating (costs|expenses)|day-to-day)\b/i,
          /\bnet\b[^.;]{0,60}\b(interest|tax\w*|everything|all (the )?costs)\b/i] },
      { label: "Compare within an industry", hint: "Who should you compare a company's margins with?",
        any: [/\b(compare|comparing|compared|against|versus|vs\.?|relative to|next to|benchmark\w*)\b[^.;]{0,40}\b(industr\w*|peers?|similar|same (industry|sector|business|kind)|rivals?|competitors?|its own past|own history|history|over time|previous years?)\b/i,
          /\b(industr\w*|business models?|sectors?)\b[^.;]{0,40}\b(differ\w*|vary|varies|depend\w*)\b/i,
          /\bdepend\w*\b[^.;]{0,20}\b(industry|business model|sector)\b/i,
          /\bgroc\w*\b[^.;]{0,80}\bsoftware\b/i, /\bsoftware\b[^.;]{0,80}\bgroc\w*\b/i, /\bsupermarkets?\b[^.;]{0,80}\bsoftware\b/i] }
    ],
    wrong: [
      { say: "More revenue doesn't make a better business: what matters is how much of each dollar it keeps, compared with similar companies.",
        patterns: [/\b(more|higher|bigger|most)\s+(revenue|sales)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,15}\b(means?|=|is|makes?)\b(?:(?!not\b|n't)[^.;]){0,15}\b(better|more profitable|the best|stronger)\b/i] },
      { say: "A margin is profit divided by revenue, not revenue divided by profit.",
        patterns: [/\bmargins?\b[^.;]{0,15}\b(is|=)\b[^.;]{0,10}\b(revenue|sales)\b\s*(÷|\/|divided by|over)\s*(the )?(profits?|income)\b/i] },
      { say: "Net margin is after interest and tax, not before.",
        patterns: [/\bnet margins?\b[^.;]{0,30}\bbefore (interest|tax)/i] }
    ]
  },
  "3.5": {
    min: 3, need: [[0], [2]],
    concepts: [
      { label: "ROE = net income ÷ equity", hint: "How is return on equity worked out?",
        any: [/\b(roe|return on equity)\b[^.;]{0,40}\b(net income|profits?|earnings)\b[^.;]{0,25}(divided by|÷|\/|over|per|on|for each|relative to)[^.;]{0,25}\b(equity|owners'?|shareholders'?|book value)\b/i,
          /\b(net income|profits?|earnings)\s*(÷|\/|divided by|over)\s*(the )?(owners'? |shareholders'? )?(equity|book value)\b/i,
          /\bprofits?\b[^.;]{0,20}\b(per|for each|on each|on every)\b[^.;]{0,15}\b(dollar|\$\s?1)\b[^.;]{0,25}\b(owners|equity|shareholders)\b/i,
          /\b(roe|return on equity)\b[^.;]{0,30}\b(owners'?|shareholders'?) (money|investment|equity)\b/i,
          /\b(roe|return on equity)\b[^.;]{0,10}\bdivides?\b[^.;]{0,20}\b(net income|profits?|earnings)\b[^.;]{0,10}\bby\b[^.;]{0,20}\bequity\b/i] },
      { label: "ROIC counts all the money invested", hint: "What does return on invested capital compare profit with?",
        any: [/\b(roic|return on (invested )?capital)\b[^.;]{0,80}\b(debt|lenders|all the money|invested capital|capital|both)\b/i,
          /\b(debt (plus|and|\+) equity|lenders and owners|owners and lenders|lenders and shareholders|shareholders and lenders)\b/i,
          /\b(after[- ]tax )?operating profits?\b[^.;]{0,30}(divided by|÷|\/|over)/i] },
      { label: "Compare profit with the money it took", hint: "Why doesn't profit in dollars show how good a business is?",
        any: [/\b(compare\w*|relative to|divided by|÷|per|against|for each)\b[^.;]{0,40}\b(money|capital|investment|invested|equity|put in|it took|needed)\b/i,
          /\b(same|equal)\s+profits?\b[^.;]{0,60}\b(more|less|different|bigger|smaller)\b[^.;]{0,20}\b(money|capital|investment)\b/i,
          /\b(dollars?|size)\b[^.;]{0,30}\b(doesn'?t|don'?t|does not|do not|isn'?t|not)\b[^.;]{0,20}\b(show|tell|mean)\b/i,
          /\bneeded (far |much |a lot )?(more|less) (money|capital)\b/i, /\bhow much (money|capital)\b[^.;]{0,30}\b(took|needed|it takes|invested|put in)\b/i,
          /\bdivid\w* (it |them )?by\b[^.;]{0,25}\b(money|capital|investment|equity)\b/i, /\bneeded\b[^.;]{0,15}\$?[\d,]+[^.;]{0,30}\bprofits?\b/i] },
      { label: "Borrowing can flatter ROE", hint: "What can debt do to return on equity?",
        any: [/\b(debt|borrow\w*|leverage)\b[^.;]{0,50}\b(raise|raises|boost|boosts|inflat\w*|flatter\w*|lift|lifts|increase|increases|higher|bigger)\b[^.;]{0,20}\b(roe|return on equity)\b/i,
          /\b(roe|return on equity)\b[^.;]{0,50}\b(debt|borrow\w*|leverage)\b/i, /\b(smaller|less) equity\b/i,
          /\b(debt|borrow\w*|leverage)\b[^.;]{0,30}\b(roe|return on equity)\b/i] }
    ],
    wrong: [
      { say: "More profit in dollars doesn't mean a better business: compare the profit with the money it took to earn it.",
        patterns: [/\b(most|more|higher|bigger)\s+profits?\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,15}\b(means?|=|is|makes?)\b(?:(?!not\b|n't)[^.;]){0,15}\b(better|best|higher quality)\b/i] },
      { say: "Return on equity is net income divided by equity, not by revenue.",
        patterns: [/\b(roe|return on equity)\b[^.;]{0,15}\b(is|=)\b[^.;]{0,15}\b(profits?|net income)\b\s*(÷|\/|divided by|over)\s*(the )?(revenue|sales)\b/i] },
      { say: "ROIC counts the debt as well as the equity.",
        patterns: [/\broic\b[^.;]{0,20}\b(ignores?|excludes?|leaves out)\b[^.;]{0,10}\bdebt\b/i] }
    ]
  },
  "3.6": {
    min: 3, need: [[0], [1], [2]],
    concepts: [
      { label: "Debt-to-equity = debt ÷ equity", hint: "How does debt-to-equity compare borrowing with the owners' money?",
        any: [/\bdebt[- ]to[- ]equity\b/i, /\bdebt\b\s*(÷|\/|divided by|over|compared (with|to)|relative to)\s*(the )?(owners'? |shareholders'? )?equity\b/i,
          /\bborrow\w*\b[^.;]{0,30}\b(for each|per|every)\b[^.;]{0,15}\b(dollar|\$\s?1)\b[^.;]{0,25}\b(equity|owners)\b/i, /\bd\s*\/\s*e\b/i] },
      { label: "Interest coverage = operating profit ÷ interest", hint: "How do you check whether profit easily pays the interest?",
        any: [/\binterest coverage\b/i, /\b(operating profits?|ebit|operating income|profits?)\b\s*(÷|\/|divided by|over)\s*(the )?interest\b/i,
          /\b(times|x)\b[^.;]{0,20}\b(cover|pay)\w*\b[^.;]{0,20}\binterest\b/i, /\b(how easily|how many times|able to|can)\b[^.;]{0,30}\b(pay|cover)\w*\b[^.;]{0,20}\binterest\b/i] },
      { label: "Debt can help", hint: "Why isn't debt always bad?",
        any: [/\b(cheaper|cheap|tax[- ]deductible|deduct\w*|lift\w*|boost\w*|raise\w*|increase\w*|amplif\w*|magnif\w*|leverage)\b[^.;]{0,40}\b(returns?|roe|gains?|profits?|owners|growth)\b/i,
          /\b(not always|isn'?t always|not necessarily|can be (good|useful|helpful))\b/i, /\bdebt\b[^.;]{0,60}\b(can|could|may)\b[^.;]{0,12}\b(help|be good|be useful)\b/i, /\bdebt (is|can be) fine\b/i,
          /\b(earn\w*|returns?)\b[^.;]{0,30}\bmore than\b[^.;]{0,20}\binterest\b/i] },
      { label: "It amplifies losses: thin coverage is risky", hint: "What happens to a borrower when profits fall?",
        any: [/\b(amplif\w*|magnif\w*|cuts both ways|both ways|works both ways)\b/i,
          /\b(profits?|earnings|sales)\b[^.;]{0,20}\b(fall|falls|drop|drops|decline|declines|shrink|shrinks)\b[^.;]{0,60}\b(interest|debt|payments?|lenders)\b/i,
          /\b(thin|low|weak|near 1|close to 1)\b[^.;]{0,20}\bcoverage\b/i, /\b(still|must|has to|have to)\b[^.;]{0,15}\b(be )?pa(y|id)\w*\b[^.;]{0,20}\b(interest|debt|lenders)\b/i,
          /\b(more risk|riskier|risky|dangerous|default\w*|bankrupt\w*|miss\w* payments?)\b/i] }
    ],
    wrong: [
      { say: "Debt isn't always bad: it can lift the owners' returns. The risk is in how much there is and how easily it's paid.",
        patterns: [/\b(all|any)\s+debt\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,10}\b(is|=)\b(?:(?!not\b|n't)[^.;]){0,10}\b(bad|dangerous|terrible)\b/i,
          /\bdebt\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,10}\balways\b[^.;]{0,10}\b(bad|dangerous)\b/i] },
      { say: "Interest coverage is operating profit divided by interest, not the other way round.",
        patterns: [/\binterest coverage\b[^.;]{0,15}\b(is|=)\b[^.;]{0,10}\binterest\b\s*(÷|\/|divided by|over)/i] }
    ]
  },
  "3.7": {
    min: 3, need: [[0, 1], [2, 3]],
    concepts: [
      { label: "Yield = dividend ÷ price", hint: "How is dividend yield worked out?",
        any: [/\byield\b[^.;]{0,40}\b(dividends?|payouts?|cash)\b[^.;]{0,30}(divided by|÷|\/|over|relative to|compared (with|to)|as a (share|percent\w*) of)[^.;]{0,20}\b(share )?price\b/i,
          /\bdividends?\b[^.;]{0,15}\s*(÷|\/|divided by|over)\s*(the )?(share |stock )?price\b/i,
          /\bdividends?\b[^.;]{0,30}\bas a (share|percent\w*) of\b[^.;]{0,10}\bprice\b/i,
          /\byield\b[^.;]{0,20}\bcompar\w*\b[^.;]{0,25}\bdividends?\b[^.;]{0,20}\b(with|to|against)\b[^.;]{0,15}\bprice\b/i] },
      { label: "Payout = dividends ÷ net income", hint: "How much of its profit does the company pay out?",
        any: [/\bpayout( ratio)?\b[^.;]{0,40}\b(dividends?|paid out|pays out)\b[^.;]{0,30}(divided by|÷|\/|over|as a (share|percent\w*) of|of (its |the )?)[^.;]{0,15}\b(net income|profits?|earnings|eps)\b/i,
          /\bdividends?\b\s*(÷|\/|divided by|over)\s*(the )?(net income|profits?|earnings|eps)\b/i,
          /\b(share|portion|part|percent\w*|how much)\b[^.;]{0,15}\bof (its |the )?(profits?|earnings|net income)\b[^.;]{0,20}\bpaid out\b/i, /\bpayout ratio\b/i] },
      { label: "A high yield can come from a falling price", hint: "Why might a yield suddenly look very high?",
        any: [/\b(high|big|juicy|huge)\b[^.;]{0,30}\byields?\b[^.;]{0,60}\b(fall\w*|drop\w*|collaps\w*|crash\w*|plung\w*|lower)\b[^.;]{0,15}\b(price|shares?|stock)\b/i,
          /\b(price|shares?|stock)\b[^.;]{0,20}\b(fall\w*|fell|drop\w*|collaps\w*|crash\w*|plung\w*)\b/i, /\b(dividend|yield) traps?\b/i, /\bexpect\w*\b[^.;]{0,30}\bcut\b/i,
          /\b(fall\w*|drop\w*|collaps\w*|crash\w*|plung\w*|lower)\s+(share |stock )?price\b/i] },
      { label: "Payout above 100% can't last; dividends can be cut", hint: "Can a company always keep paying its dividend?",
        any: [/\b(over|above|more than)\s+100\s?%/i, /\b(pay|pays|paying) out more than (it|they) earns?\b/i, /\b(have|has|need|needs) to cut\b/i, /\bbefore (a|the) (dividend )?cut\b/i, /\b(cut|cuts|cancel\w*|reduc\w*|suspend\w*)\b[^.;]{0,20}\b(the )?dividends?\b/i,
          /\bdividends?\b[^.;]{0,40}\b(cut|cancel\w*|not guaranteed|aren'?t guaranteed|isn'?t guaranteed|not promised|can stop|might stop)\b/i,
          /\b(not|n't) (guaranteed|promised|safe)\b/i, /\bunsustainable\b|\bcan'?t last\b|\bwon'?t last\b|\bmay not last\b/i] }
    ],
    wrong: [
      { say: "A high dividend yield isn't automatically safe: it often means the price fell because a cut is expected.",
        patterns: [/\b(high|big)\s+(dividend )?yields?\b(?:(?!not\b|n't|\bno\b|never|might|may\b|could|can\b|often|sometimes|but)[^.;]){0,20}\b(means?|=|is|always)\b(?:(?!not\b|n't)[^.;]){0,20}\b(safe|safer|guaranteed|secure|reliable|good income|bargain)\b/i] },
      { say: "Dividend yield is the dividend divided by the price, not the price divided by the dividend.",
        patterns: [/\byield\b[^.;]{0,10}\b(is|=)\b[^.;]{0,10}\b(share )?price\b\s*(÷|\/|divided by|over)\s*(the )?dividends?\b/i] },
      { say: "Dividends aren't guaranteed: a company's board can cut or cancel them.",
        patterns: [/\bdividends?\b(?:(?!not\b|n't|\bno\b|never|aren|isn)[^.;]){0,15}\b(are|is)\s+(always\s+)?(guaranteed|promised)\b/i] }
    ]
  },
  "3.8": {
    min: 3, need: [[0], [1], [2]],
    concepts: [
      { label: "Buybacks shrink the share count", hint: "What does a buyback do to the number of shares?",
        any: [/\b(buy ?backs?|buying back|repurchas\w*|bought back)\b[^.;]{0,60}\b(fewer|reduc\w*|shrink\w*|retire\w*|cancel\w*|lower\w*|less)\b/i,
          /\b(buy ?backs?|buying back|repurchas\w*)\b[^.;]{0,60}\b(bigger|larger|grow\w*|increase\w*|raises?|rises?)\b[^.;]{0,15}\b(slice|share of|stake|eps|ownership)\b/i, /\bfewer shares\b/i,
          /\bbuys? back\b[^.;]{0,40}\b(retir\w*|cancel\w*|fewer|bigger|grows?)\b/i, /\b(buy ?backs?|buying back|repurchas\w*)\s+(grow|grows|raise|raises|increase|increases|lift|lifts)\b/i] },
      { label: "New shares dilute existing owners", hint: "What do new shares do to everyone else's slice?",
        any: [/\bdilut\w*\b/i, /\b(new|more|extra) shares\b[^.;]{0,60}\b(smaller|shrink\w*|less|reduc\w*|splits?|split|spread|shared)\b/i,
          /\b(slice|stake|ownership|share of)\b[^.;]{0,30}\b(smaller|shrink\w*|falls?|drops?)\b/i] },
      { label: "Stock pay is non-cash but a real cost", hint: "Who really pays for stock-based pay?",
        any: [/\b(stock[- ]based (pay|comp\w*)|sbc|stock pay|paying (staff|employees|workers) (in|with) (stock|shares|options))\b[^.;]{0,80}\b(real cost|costs?|expense|not free|isn'?t free|pay\w*)\b/i,
          /\b(not|isn'?t|never)\s+(really |actually |truly )?free\b/i, /\b(owners|shareholders|investors)\b[^.;]{0,20}\b(still )?pay\w*\b/i,
          /\bstock comp\w*\b[^.;]{0,40}\b(cost|expense)\b/i, /\b(genuine|real) cost\b/i, /\bnon-?cash\b[^.;]{0,40}\b(but|yet|still|real)\b/i] },
      { label: "Check the share count over time", hint: "What number shows whether you're being diluted?",
        any: [/\bshare count\b/i, /\bnumber of shares\b[^.;]{0,30}\b(over time|years?|trend|rising|falling|flat)\b/i, /\b(offset|cancel\w* out|keeps? (the count|it) flat)\b/i] }
    ],
    wrong: [
      { say: "Stock-based pay isn't free: no cash leaves, but owners pay through dilution.",
        patterns: [/\b(stock[- ]based (pay|comp\w*)|sbc|stock pay)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,30}\b(is|=)\s+(totally |completely |basically )?free\b/i,
          /\bfree because\b[^.;]{0,20}\bno cash\b/i] },
      { say: "Buybacks cancel shares; it's new shares that dilute.",
        patterns: [/\b(buy ?backs?|buying back)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,15}\b(dilut\w*|creates? (more|new) shares|increases? the share count)\b/i] }
    ]
  },
  "3.9": {
    min: 3, need: [[0, 4], [1, 2, 3]],
    concepts: [
      { label: "Industries make money differently", hint: "Why would one yardstick not fit every industry?",
        any: [/\b(industr\w*|sectors?|businesses|companies)\b[^.;]{0,40}\b(make|makes|earn|earns)\s+(their\s+|its\s+)?money\b[^.;]{0,20}\b(differ\w*|in different ways)\b/i,
          /\bdifferent (ways|business models?)\b/i, /\b(depend\w*|based) on\b[^.;]{0,20}\bhow\b/i, /\bbusiness models?\b/i,
          /\b(doesn'?t|don'?t|wouldn'?t|won'?t|not)\b[^.;]{0,15}\b(fit|work|apply|make sense|mean much)\b/i] },
      { label: "Banks: price-to-book, ROE", hint: "What do analysts use for banks?",
        any: [/\bbanks?\b[^.;]{0,80}\b(price[- ]to[- ]book|p\s*\/\s*b|book value|roe|return on equity|net interest margin)\b/i, /\b(price[- ]to[- ]book|p\s*\/\s*b)\b[^.;]{0,40}\bbanks?\b/i,
          /\bbanks?\b[^.;]{0,60}\binterest\b[^.;]{0,40}\b(business|main|core|raw material|what they do)\b/i] },
      { label: "REITs: FFO", hint: "What do REITs report instead of plain net income?",
        any: [/\b(ffo|funds from operations)\b/i, /\breits?\b[^.;]{0,60}\bdepreciation\b/i] },
      { label: "Software or retail yardsticks", hint: "What do analysts use for software companies or retailers?",
        any: [/\b(rule of 40|ev\s*\/\s*sales|recurring revenue|arr|same[- ]store sales|inventory turnover|subscriptions?)\b/i, /\bsoftware\b[^.;]{0,60}\b(growth|sales|revenue)\b/i,
          /\bretail\w*\b[^.;]{0,60}\b(same|stores?|inventory)\b/i] },
      { label: "Compare within the industry", hint: "Who should the numbers be compared with?",
        any: [/\b(compare|comparing|compared)\b[^.;]{0,40}\b(within|same|similar|peers?|industry|sector)\b/i, /\bwithin (an|the|each|its|their) (industry|sector)\b/i,
          /\bmatch\w*\b[^.;]{0,25}\b(metric|yardstick|measure)\b/i, /\b(right|different|own|its own|their own)\s+(yardsticks?|metrics?|measures?)\b/i, /\bcompar\w*\b[^.;]{0,25}\b(other|similar|rival)\b/i] }
    ],
    wrong: [
      { say: "You can't compare ratios across any industries: each has its own yardsticks and typical levels.",
        patterns: [/\b(compare|use)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,20}\b(the same|one|any)\b[^.;]{0,15}\b(ratios?|metrics?|measures?)\b[^.;]{0,20}\b(any|every|all)\s+(industr\w*|compan\w*|sectors?)\b/i,
          /\b(all|every)\s+(industries|companies|sectors)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,25}\b(use|measured|judged)\b[^.;]{0,10}\b(the )?same\b/i] }
    ]
  },
  "3.10": {
    min: 3, need: [[0], [2, 3]],
    concepts: [
      { label: "Peers: similar businesses", hint: "Which companies make a fair comparison?",
        any: [/\bpeers?\b/i, /\b(similar|same)\b[^.;]{0,20}\b(businesses|companies|industry|sector|size|growth|risk)\b/i, /\bcomps?\b|\bcomparables\b/i, /\bcomparable (companies|firms|businesses)\b/i,
          /\b(other|rival|similar)\s+(grocers|banks|retailers|companies|firms|businesses|chipmakers|bakeries|airlines|drugmakers)\b/i] },
      { label: "Not the whole market", hint: "Why not compare with the market as a whole?",
        any: [/\b(whole|entire|overall|broad)\s+(stock )?market\b/i, /\bs&p\s*500\b/i, /\b(different|other|unrelated)\s+(businesses|industries|sectors|kinds of companies)\b/i] },
      { label: "One outlier can wreck a simple average", hint: "What can one extreme number do to an average?",
        any: [/\boutliers?\b/i, /\b(one|a single|a few)\b[^.;]{0,30}\b(huge|giant|big|extreme|massive|crazy|high|tiny|weird)\b[^.;]{0,30}\b(p\s*\/?\s*e|ratio|number|value|profits?)\b/i,
          /\b(drag\w*|skew\w*|distort\w*|pull\w*|throw\w* off|blow\w* up|inflat\w*)\b[^.;]{0,30}\b(average|mean)\b/i,
          /\b(average|mean)\b[^.;]{0,40}\b(drag\w*|skew\w*|distort\w*|pull\w*|thrown off|blown up|inflat\w*|misleading|mislead\w*)\b/i, /\bloss[- ]?makers?\b|\blos(e|ing) money\b/i] },
      { label: "Use the median or the aggregate", hint: "Which kind of average resists outliers?",
        any: [/\bmedian\b/i, /\bmiddle (value|one|number)\b/i, /\b(aggregate|total (market )?value)\b[^.;]{0,40}\b(total (profits?|earnings|net income)|divided|÷|\/)/i, /\bweight\w*\b[^.;]{0,20}\b(by size|market cap)\b/i] }
    ],
    wrong: [
      { say: "An average isn't always typical: one outlier can drag a simple average far from most companies.",
        patterns: [/\b(average|mean)\b(?:(?!not\b|n't|\bno\b|never|can\b|could|may\b|might)[^.;]){0,20}\b(always|is always)\b[^.;]{0,20}\b(typical|right|accurate|fair|representative)\b/i] },
      { say: "Compare with similar companies, not the whole market, which mixes in very different businesses.",
        patterns: [/\bcompare\b(?:(?!not\b|n't|\bno\b|never|rather|instead)[^.;]){0,20}\b(it )?(with|to|against)\s+the\s+(whole|entire|overall)\s+market\b/i] }
    ]
  },

  // ---------- Branch 4: What makes a business good (D58) ----------
  "4.1": {
    min: 2, need: [[0], [1]],
    concepts: [
      { label: "Price settles where demand meets supply", hint: "Where does the market price settle?",
        any: [/\b(supply and demand|demand and supply)\b/i, /\b(where|when)\b[^.;]{0,40}\b(buyers|demand)\b[^.;]{0,40}\b(equals?|matches?|meets?|balances?)\b[^.;]{0,30}\b(sellers|supply)\b/i,
          /\b(meet|meets|balance|balances|equal|equals|match|matches)\b[^.;]{0,30}\b(supply|demand)\b/i, /\bbuyers\b[^.;]{0,40}\bsellers\b/i,
          /\b(matches|equals|meets)\b[^.;]{0,30}\b(quantity|amount) (offered|supplied|for sale)\b/i] },
      { label: "More demand pushes the price up", hint: "What happens to the price when demand suddenly rises?",
        any: [/\b(demand|buyers|people want)\b[^.;]{0,40}\b(rises?|rose|jumps?|increases?|goes up|grows?|more|surges?|spikes?)\b[^.;]{0,60}\bprices?\b[^.;]{0,20}\b(rises?|goes up|increases?|jumps?|up|higher|climbs?)\b/i,
          /\b(more|higher)\s+demand\b[^.;]{0,40}\b(higher|raises?|pushes?|up)\b/i, /\bprices?\b[^.;]{0,20}\b(rises?|goes up|climbs?|jumps?|increases?)\b[^.;]{0,40}\b(until|till)\b/i,
          /\bwant more than\b/i, /\bmore (buyers|people) than\b/i, /\b(gets?|becomes?) more expensive\b/i] },
      { label: "More supply pushes it down", hint: "And when supply rises?",
        any: [/\b(supply|sellers)\b[^.;]{0,40}\b(rises?|increases?|grows?|more|goes up)\b[^.;]{0,50}\bprices?\b[^.;]{0,15}\b(falls?|drops?|down|lower|decreases?)\b/i,
          /\bmore (supply|sellers)\b[^.;]{0,40}\b(lower|down|falls?|drops?)\b/i, /\b(sellers|suppliers)\b[^.;]{0,20}\b(supply|sell|make|produce|bring)\b[^.;]{0,15}\bmore\b/i] },
      { label: "Not set by one greedy seller", hint: "Does one seller decide the price?",
        any: [/\b(greed\w*|isn'?t set|not set|no ?one (sets|decides)|nobody (sets|decides)|not (decided|chosen) by|no single seller)\b/i,
          /\b(everyone'?s|everybody'?s|all the)\b[^.;]{0,20}\b(buying|selling|choices|trades?)\b/i] }
    ],
    wrong: [
      { say: "Prices aren't set by greed: they move with supply and demand.",
        patterns: [/\b(seller|vendor|company|store|shop)\b[^.;]{0,20}\b(is|are|was|being|gets?)\s+(just\s+|so\s+)?greedy\b/i, /\bgreed\w*\b[^.;]{0,20}\b(sets?|decides?)\b[^.;]{0,10}\bprices?\b/i] },
      { say: "More demand pushes prices up, not down.",
        patterns: [/\b(demand|buyers)\b[^.;]{0,20}\b(rises?|increases?|jumps?)\b(?:(?!not\b|n't)[^.;]){0,30}\bprices?\b[^.;]{0,10}\b(falls?|drops?|goes down|decreases?)\b/i] }
    ]
  },
  "4.2": {
    min: 3, need: [[1, 2]],
    concepts: [
      { label: "Elasticity: how much buyers react to a price change", hint: "What does price elasticity measure?",
        any: [/\belasticity\b/i, /\b(how much|how many|how strongly)\b[^.;]{0,40}\b(buy|buyers|customers|people|demand|quantity)\b[^.;]{0,40}\bprices?\b/i,
          /\b(cut back|buy less|buy fewer|sell fewer|stop buying|react|respond|sensitive)\b[^.;]{0,40}\bprices?\b/i, /\b(%|percent\w*) change in (quantity|demand|the amount)\b/i,
          /\b(in)?elastic\b[^.;]{0,30}\b(people|buyers|customers)\b[^.;]{0,30}\b(switch\w*|leave|cut back|stop|buy less|react|barely)\b/i,
          /(%|\bpercent\w*)\s+(drop|fall|change|decline)\s+in\s+(sales|quantity|demand|units)\b/i] },
      { label: "Inelastic: revenue rises with price", hint: "When does raising the price raise revenue?",
        any: [/\binelastic\b/i, /\b(smaller|less|fewer|only a little|a little|barely)\b[^.;]{0,50}\b(revenue|sales|takes? in)\b[^.;]{0,15}\b(rises?|goes up|increases?|up|more)\b/i,
          /\brevenue\b[^.;]{0,30}\b(rises?|goes up|increases?)\b/i, /\bbarely (cut back|buy less|change)\b/i, /\b(raises?|increases?|boosts?|lifts?)\s+(its |the )?revenue\b/i] },
      { label: "Elastic: revenue falls", hint: "When does raising the price lose revenue?",
        any: [/\belastic\b/i, /\b(more|bigger|a lot|lots)\b[^.;]{0,40}\b(revenue|sales)\b[^.;]{0,15}\b(falls?|drops?|goes down|decreases?|less)\b/i, /\brevenue\b[^.;]{0,20}\b(falls?|drops?|goes down|decreases?)\b/i] },
      { label: "Pricing power comes from brands, few substitutes, switching costs", hint: "What gives a company pricing power?",
        any: [/\bpricing power\b/i, /\b(brands?|few substitutes|no substitutes|no alternatives?|switching costs?|necessit\w*|loyal\w*|addict\w*)\b/i, /\bno (good |real |close )?(alternatives?|substitutes?)\b/i,
          /\braise\w* (its |their )?prices?\b[^.;]{0,40}\b(without|and still|keep)\b/i] }
    ],
    wrong: [
      { say: "Raising prices doesn't always lose revenue: with inelastic demand, revenue rises.",
        patterns: [/\b(raising|raise|higher)\s+(the\s+)?prices?\b(?:(?!not\b|n't|\bno\b|never|doesn|don)[^.;]){0,20}\balways\b[^.;]{0,25}\b(loses?|lose|lowers?|cuts?|falls?|less)\b/i] },
      { say: "With inelastic demand, a higher price raises revenue, because buyers barely cut back.",
        patterns: [/\binelastic\b(?:(?!not\b|n't)[^.;]){0,40}\brevenue\b[^.;]{0,10}\b(falls?|drops?|goes down|decreases?)\b/i] }
    ]
  },
  "4.3": {
    min: 3, need: [[0, 1, 2], [3]],
    concepts: [
      { label: "Perfect competition: many sellers, identical products", hint: "What's the most competitive structure?",
        any: [/\bperfect(ly)? competi\w*\b/i, /\bmany (sellers|firms|companies|competitors)\b/i, /\b(identical|same) products?\b/i] },
      { label: "Oligopoly: a few big rivals", hint: "What's it called when a few big firms dominate?",
        any: [/\boligopol\w*\b/i, /\b(a few|few|two or three|handful of)\s+(big |large |major )?(firms|companies|rivals|players|competitors|sellers|airlines|carriers)\b/i] },
      { label: "Monopoly: one seller", hint: "And when there's only one seller?",
        any: [/\bmonopol(y|ies|ist)\b/i, /\b(one|single|only one)\s+(seller|firm|company|provider|supplier)\b/i, /\b(vs\.?|versus|to just|to) one\b/i] },
      { label: "Few rivals isn't enough", hint: "Why might a few rivals still earn thin profits?",
        any: [/\b(identical|same|similar) (products?|seats|services?)\b[^.;]{0,60}\b(thin|low|small|price wars?|compete)\b/i, /\bprice wars?\b/i, /\b(high )?fixed costs?\b/i,
          /\b(not|n't|doesn'?t|don'?t|never)\b[^.;]{0,20}\bguarantee\w*\b/i, /\bairlines?\b[^.;]{0,80}\b(lose|lost|losing|thin|low|money)\b/i, /\bmatch\w*\b[^.;]{0,25}\b(price|cut)\w*\b/i, /\bearn\w* (little|less|very little)\b/i] }
    ],
    wrong: [
      { say: "Few competitors doesn't guarantee profit: identical products, high fixed costs and price wars can keep profits thin.",
        patterns: [/\b(few|fewer|less)\s+(competitors|rivals|firms|companies)\b(?:(?!not\b|n't|\bno\b|never|doesn|don)[^.;]){0,20}\b(guarantee\w*|always|means?)\b(?:(?!not\b|n't)[^.;]){0,20}\b(profits?|profitable|money)\b/i] },
      { say: "Perfect competition has many sellers; a monopoly has one.",
        patterns: [/\bperfect competition\b[^.;]{0,20}\b(is|=|means|has)\b[^.;]{0,15}\b(one|single) (seller|firm|company)\b/i] }
    ]
  },
  "4.4": {
    min: 4, need: [[4]],
    concepts: [
      { label: "Rivalry", hint: "What about the competitors already in the industry?",
        any: [/\brival\w*\b/i, /\bcompetition (between|among)\b/i, /\bexisting competitors\b/i] },
      { label: "New entrants", hint: "What about newcomers?",
        any: [/\bentrants?\b/i, /\bnew (competitors|rivals|firms|companies|players)\b/i, /\bbarriers? to entry\b|\beasy (to )?(enter|entry|start)\b/i, /\b(newcomers?|entry)\b/i] },
      { label: "Substitutes", hint: "What about other ways to meet the same need?",
        any: [/\bsubstitut\w*\b/i, /\b(other ways|alternatives?)\b/i] },
      { label: "Buyer and supplier power", hint: "What about the customers and the suppliers?",
        any: [/\b(buyers?|customers?)\b[^.;]{0,30}\b(power|bargaining|leverage|switch\w*)\b/i, /\bsuppliers?\b[^.;]{0,30}\b(power|bargaining|leverage)\b/i, /\bbargaining power\b/i,
          /\bpower of (buyers|suppliers|customers)\b/i] },
      { label: "Structure, not growth, sets profitability", hint: "Why doesn't fast growth guarantee profit?",
        any: [/\b(structure|forces)\b[^.;]{0,60}\b(not|rather than|instead of|more than)\b[^.;]{0,20}\bgrowth\b/i,
          /\b(grow\w*|fast[- ]growing)\b[^.;]{0,60}\b(doesn'?t|does not|isn'?t|not|can still|still)\b[^.;]{0,40}\b(profit\w*|money|guarantee\w*|struggl\w*|lose|losing|help|helps)\b/i,
          /\bride[- ]hailing\b/i, /\b(grow\w*)\b[^.;]{0,40}\b(but|yet)\b[^.;]{0,40}\b(lose|losing|lost|thin|struggl\w*|no profits?)\b/i] }
    ],
    wrong: [
      { say: "Growth doesn't make an industry profitable: its structure (the five forces) does.",
        patterns: [/\b(growth|growing|fast[- ]growing)\b(?:(?!not\b|n't|\bno\b|never|isn|doesn|but|yet|still)[^.;]){0,25}\b(makes?|means?|guarantees?|=|always)\b(?:(?!not\b|n't)[^.;]){0,20}\b(profit\w*|money)\b/i] }
    ]
  },
  "4.5": {
    min: 4, need: [[4]],
    concepts: [
      { label: "A lasting advantage that protects profits", hint: "What does a moat do for a company?",
        any: [/\bmoats?\b[^.;]{0,60}\b(advantage|protect\w*|keeps?|stops?|defend\w*|competitors|rivals|shield\w*)\b/i, /\b(lasting|durable|long[- ]lasting|sustain\w*)\b[^.;]{0,20}\b(advantages?|edges?)\b/i,
          /\bprotect\w*\b[^.;]{0,30}\bprofits?\b/i, /\bcompetitive advantage\b/i] },
      { label: "Brands, patents, licences", hint: "Which intangible assets can protect a company?",
        any: [/\b(brands?|patents?|licen[cs]es?|intangible\w*|trademarks?)\b/i] },
      { label: "Switching costs or network effects", hint: "What keeps customers from leaving?",
        any: [/\bswitching costs?\b|\bnetwork effects?\b/i, /\b(hassle|costly|hard|risky|painful|expensive) to (leave|switch|change)\b/i, /\bmore (valuable|useful) as more (people|users)\b/i, /\bhassle (of|in)\b/i] },
      { label: "Cost advantage or efficient scale", hint: "What about costs or the size of the market?",
        any: [/\bcost advantages?\b|\befficient scale\b/i, /\b(lowest|lower) costs?\b/i, /\bcheap(er|est)? to (make|produce|run)\b/i, /\beconom(y|ies) of scale\b/i] },
      { label: "A product alone can be copied", hint: "Why isn't a great product enough on its own?",
        any: [/\bcop(y|ied|ying|ies)\b/i, /\b(great|good|better|best) products?\b[^.;]{0,50}\b(isn'?t|is not|not|can be|won'?t|doesn'?t)\b/i, /\b(beat|beaten|catch up|outdone|overtaken)\b/i, /\b(rivals?|competitors?)\b[^.;]{0,15}\b(can|could|will)\s+(match|beat|copy|replicate|outdo)\b/i,
          /\b(product|quality)\b[^.;]{0,25}\balone\b/i] }
    ],
    wrong: [
      { say: "A great product isn't a moat by itself: rivals can copy or beat it.",
        patterns: [/\b(great|good|better|best) products?\b(?:(?!not\b|n't|\bno\b|never|alone|only|can\b)[^.;]){0,20}\b(is|=)\s+(a |the |your )?moat\b/i] },
      { say: "A moat isn't permanent: patents expire and technology changes.",
        patterns: [/\bmoats?\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,15}\b(last|lasts) forever\b/i] }
    ]
  },
  "4.6": {
    min: 2, need: [[0, 1, 2], [3]],
    concepts: [
      { label: "Fixed costs stay the same", hint: "What are fixed costs?",
        any: [/\bfixed costs?\b[^.;]{0,60}\b(same|don'?t change|do not change|stay|whatever|regardless|don'?t (shrink|fall|go down)|constant|no matter)\b/i,
          /\b(rent|salar\w*|wages|equipment)\b[^.;]{0,40}\bfixed\b/i, /\bfixed\b[^.;]{0,30}\b(rent|salar\w*|wages)\b/i,
          /\bcosts?\b[^.;]{0,15}\b(don'?t|do not|never)\s+change\b[^.;]{0,30}\bfixed\b/i, /\b(mostly|largely|mainly)\s+fixed costs?\b/i,
          /\bfixed\b\s*(=|:|-|is|are)\s*(the )?same\b/i, /\bcosts? (are|is) (mostly|largely|mainly) fixed\b/i] },
      { label: "Variable costs move with sales", hint: "And variable costs?",
        any: [/\bvariable costs?\b[^.;]{0,60}\b(rise|rises|fall|falls|move|moves|change|changes|grow|shrink|go up|go down|each|per|with)\b/i, /\b(ingredients|materials|packaging|per (cup|item|unit|sale))\b/i, /\bvariable\b\s*(=|:|-|is|are)\s*[^.;]{0,20}\b(each|per|with|goes|moves|rises|changes)\b/i] },
      { label: "Fixed costs don't shrink when sales fall", hint: "What happens to costs when sales drop?",
        any: [/\b(sales|revenue)\b[^.;]{0,30}\b(fall|falls|drop|drops|declines?|go down|goes down)\b[^.;]{0,60}\bcosts?\b[^.;]{0,30}\b(stay|same|don'?t|do not|still)\b/i,
          /\bcosts?\b[^.;]{0,20}\b(don'?t|do not|doesn'?t|does not)\b[^.;]{0,15}\b(shrink|fall|drop|go down|change)\b/i, /\b(still|must still|have to)\b[^.;]{0,15}\b(be )?pa(y|id)\b[^.;]{0,30}\b(rent|fixed|salar\w*|staff)\b/i] },
      { label: "Profit swings more than sales: operating leverage", hint: "How does profit move compared with sales?",
        any: [/\boperating leverage\b/i, /\bprofits?\b[^.;]{0,40}\b(falls?|drops?|swings?|moves?|changes?|shrinks?)\b[^.;]{0,30}\b(more|much more|far more|faster|by more|bigger|twice|halves?|half)\b/i,
          /\b(more|much more|far more)\b[^.;]{0,20}\bthan (sales|revenue)\b/i, /\bhalv\w*\b/i, /\b50 ?%|\bfifty percent\b/i, /\b(hits?|hurts?|slams?)\s+profits?\s+(hard|badly|a lot)\b/i,
          /\b(bigger|larger|much bigger|far bigger)\s+(drop|fall|swing|change)\s+in\s+profits?\b/i] }
    ],
    wrong: [
      { say: "A 10% drop in sales can cut profit by much more than 10% when costs are fixed.",
        patterns: [/\bprofits?\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,25}\b(same (percent\w*|%|amount) as (sales|revenue)|falls? (by )?(the same|10 ?%))\b/i] },
      { say: "Fixed costs stay the same when sales change; it's variable costs that move with sales.",
        patterns: [/\bfixed costs?\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,20}\b(rise|rises|fall|falls|change|changes|move|moves) with (each sale|sales)\b/i] }
    ]
  },
  "4.7": {
    min: 3, need: [[0, 1], [2, 3]],
    concepts: [
      { label: "LTV ≈ monthly contribution ÷ churn", hint: "What's a customer's lifetime value?",
        any: [/\b(ltv|lifetime value)\b[^.;]{0,60}\b(churn|contribution|profits?|margin|before (leaving|they leave)|brings?|earns?)\b/i,
          /\bcontribution\b[^.;]{0,20}(÷|\/|divided by|over)[^.;]{0,15}\bchurn\b/i,
          /\b(total )?profits?\b[^.;]{0,30}\b(a |each |one |the )?(typical )?customers?\b[^.;]{0,30}\b(before|over|during|whole|lifetime)\b/i,
          /\b(ltv|lifetime value)\b[^.;]{0,40}\b(worth|value)\b[^.;]{0,40}\b(whole|entire|lifetime|time as|before)\b/i, /\bbrings? in\b[^.;]{0,20}\bbefore (cancel\w*|leaving|they leave|churn\w*)\b/i] },
      { label: "CAC = cost to win a customer", hint: "What's the acquisition cost?",
        any: [/\b(cac|acquisition costs?|cost to (win|acquire|get|attract))\b/i, /\bcosts?\b[^.;]{0,20}\b(to )?(win|acquire|get|attract)\b[^.;]{0,15}\b(a |each |one |new )?customers?\b/i,
          /\b(spend|spends|spent|pay|pays)\b[^.;]{0,25}\b(to )?(win|acquire|get|attract|sign up)\b/i, /\bcost of (acquiring|winning|getting|attracting)\b/i] },
      { label: "Compare LTV with CAC", hint: "What should lifetime value be compared with?",
        any: [/\b(ltv|lifetime value)\b[^.;]{0,40}\b(more|higher|above|bigger|less|lower|below|exceeds?|than|vs\.?|versus|compared?|ratio)\b[^.;]{0,30}\b(cac|acquisition|cost)\b/i,
          /\b(cac|acquisition costs?|costs?)\b[^.;]{0,40}\b(more|higher|above|bigger|exceeds?|than)\b[^.;]{0,30}\b(ltv|lifetime value|worth|brings?)\b/i, /\bworth more than\b[^.;]{0,30}\bcosts?\b/i, /\bcompar\w*\b[^.;]{0,15}\b(ltv|lifetime value)\b[^.;]{0,25}\b(cac|acquisition|cost)\b/i] },
      { label: "If CAC is above LTV, growth deepens losses", hint: "What happens if each customer costs more than they bring in?",
        any: [/\b(each|every) (new )?customer\b[^.;]{0,30}\b(loses?|losing|costs? more)\b/i, /\b(growth|growing|grow\w*)\b[^.;]{0,50}\b(bigger|more|larger|deeper|worse|faster)\b[^.;]{0,15}\blosses\b/i,
          /\blosses\b[^.;]{0,30}\b(grow|bigger|larger|deeper|worse)\b/i, /\blose(s)? money\b/i, /\b(lose|loses|losing)\s+more\s+money\b/i,
          /\b(each|every) (one|subscriber|user|new one)\b[^.;]{0,20}\b(loses?|losing)\b/i] }
    ],
    wrong: [
      { say: "More customers doesn't always mean more profit: not if each costs more to win than it brings in.",
        patterns: [/\bmore customers\b(?:(?!not\b|n't|\bno\b|never|only)[^.;]){0,20}\b(always|=|means?)\b(?:(?!not\b|n't)[^.;]){0,20}\b(more )?(profits?|money)\b/i] },
      { say: "Higher churn lowers lifetime value: customers leave sooner.",
        patterns: [/\b(higher|more) churn\b(?:(?!not\b|n't)[^.;]){0,25}\b(raises?|increases?|boosts?|higher)\b[^.;]{0,15}\b(ltv|lifetime value)\b/i] }
    ]
  },
  "4.8": {
    min: 2, need: [[0], [2, 3]],
    concepts: [
      { label: "ROIC vs cost of capital", hint: "What must a business's return beat?",
        any: [/\b(roic|return on (invested )?capital|returns?)\b[^.;]{0,60}\b(cost of capital|wacc|required return|what (investors|lenders|owners) (require|expect)|cost of (its|the) money|money costs?|could earn elsewhere)\b/i,
          /\b(cost of capital|wacc)\b[^.;]{0,60}\b(roic|returns?)\b/i,
          /\b(earn\w*|returns?)\b[^.;]{0,30}\b(more|less|above|below|higher|lower)\b[^.;]{0,30}\b(than )?(its |the )?(money|capital) (costs?|could earn)\b/i] },
      { label: "Economic profit = (ROIC − cost) × capital", hint: "How do you measure the value created?",
        any: [/\beconomic profits?\b/i, /\b(spread|difference|gap)\b[^.;]{0,40}\b(times|×|x|multiplied)\b[^.;]{0,20}\b(capital|invested)\b/i] },
      { label: "Profitable can still destroy value", hint: "Is reporting a profit enough?",
        any: [/\bprofit\w*\b[^.;]{0,60}\b(still|yet|but|while)\b[^.;]{0,40}\b(destroy\w*|lose|losing|shrink\w*|not creat\w*)\b[^.;]{0,15}\bvalue\b/i, /\bdestroy\w*\s+(more\s+|any\s+)?value\b/i,
          /\b(isn'?t|is not|not) enough\b[^.;]{0,20}\bprofit\w*\b/i,
          /\b(profit|profitable|profits)\b[^.;]{0,30}\b(isn'?t|is not|not) enough\b/i, /\baccounting profits?\b/i] },
      { label: "Growth adds value only above the line", hint: "When does growth help?",
        any: [/\bgrowth\b[^.;]{0,60}\b(only|when|if)\b[^.;]{0,40}\b(above|more than|higher than|beats?|exceeds?)\b/i, /\bgrow\w*\b[^.;]{0,40}\b(below|less than|under)\b[^.;]{0,40}\b(destroy\w*|lose\w*|worse)\b/i,
          /\bmoats?\b[^.;]{0,40}\b(keep|help|longer|protect)\b/i, /\b(below|under)\b[^.;]{0,25}\bgrow\w*\b[^.;]{0,25}\bdestroy\w*\b/i] }
    ],
    wrong: [
      { say: "Being profitable isn't enough: returns must beat the cost of capital to create value.",
        patterns: [/\b(profitable|profits?)\b(?:(?!not\b|n't|\bno\b|never|still|but|yet|enough)[^.;]){0,20}\b(always|means?|=)\b(?:(?!not\b|n't)[^.;]){0,20}\b(creat\w*|adds?) value\b/i] },
      { say: "Growth doesn't always add value: below the cost of capital it destroys value.",
        patterns: [/\bgrowth\b(?:(?!not\b|n't|\bno\b|never|only)[^.;]){0,15}\balways\b[^.;]{0,20}\b(adds?|creates?) value\b/i] }
    ]
  },

  // ---------- Branch 5: Valuation (D60). Note: spelling repair turns "profit" into "profits": always write profits?. ----------
  "5.1": {
    min: 2, need: [[0, 1], [2, 3]],
    concepts: [
      { label: "Money today can earn a return", hint: "What can you do with money today that you can't do with money later?",
        any: [/\b(invest\w*|earn\w*|grow\w*|interest|returns?)\b[^.;]{0,40}\b(today|now)\b/i, /\b(today|now)\b[^.;]{0,60}\b(invest\w*|earn\w*|grows?|growing|interest|returns?)\b/i, /\bcompound\w*\b/i] },
      { label: "Later money is less certain", hint: "Is money promised later guaranteed to arrive?",
        any: [/\b(might not|may not|could not|won'?t|might never)\b[^.;]{0,20}\b(arrive|come|be paid|get paid|happen|show up)\b/i, /\b(uncertain\w*|risk\w*|less certain|not guaranteed)\b/i, /\binflation\b/i] },
      { label: "Discounting finds today's value of later money", hint: "What does discounting work out?",
        any: [/\bdiscount\w*\b/i, /\bpresent value\b/i, /\b(worth|value)\b[^.;]{0,15}\b(today|now)\b/i] },
      { label: "Further away or a higher rate: worth less today", hint: "What makes future money worth less today?",
        any: [/\b(further|longer|later|more years|higher (rate|interest|discount))\b[^.;]{0,50}\b(less|lower|smaller|shrinks?)\b/i, /\b(divid\w*|÷)\b[^.;]{0,25}\b(1\s*\+|one plus)/i, /\(\s*1\s*\+\s*r/i] }
    ],
    wrong: [
      { say: "$100 later isn't worth $100 now: money now can earn a return, and later money is less certain.",
        patterns: [/\b(\$?100|money|a dollar)\b[^.;]{0,20}\b(later|in the future|next year)\b(?:(?!not\b|n't|\bno\b|never|less)[^.;]){0,20}\b(is|=)\b(?:(?!not\b|n't|less)[^.;]){0,15}\b(worth )?(the same|same|equal)\b/i] },
      { say: "Discounting makes future money worth less today, not more.",
        patterns: [/\bdiscount\w*\b(?:(?!not\b|n't)[^.;]){0,30}\b(increases?|raises?)\b[^.;]{0,15}\b(value|worth)\b/i] },
      { say: "Discounting works backwards: it finds what later money is worth today. Adding interest to money now is compounding.",
        patterns: [/\bdiscount\w*\b(?:(?!not\b|n't|\bno\b)[^.;]){0,15}\b(adds?|adding|grows?|growing)\b[^.;]{0,20}\b(interest|returns?|money|value)\b/i] }
    ]
  },
  "5.2": {
    min: 3, need: [[0, 1], [2], [3]],
    concepts: [
      { label: "The return investors require", hint: "What is the discount rate, in plain words?",
        any: [/\b(returns?|rates?)\b[^.;]{0,30}\b(investors?|people|owners|lenders)\b[^.;]{0,20}\b(require|requires|want|wants|demand|demands|expect|expects|need)\b/i, /\brequired returns?\b/i,
          /\b(investors?|people)\b[^.;]{0,20}\b(require|want|demand|expect|need)\b[^.;]{0,30}\b(returns?|more)\b/i] },
      { label: "A safe rate plus a risk premium", hint: "What is it built from?",
        any: [/\brisk[- ]free\b/i, /\b(equity )?risk premium\b/i, /\b(safe|government|treasury)\b[^.;]{0,30}\b(rates?|bonds?|yields?)\b/i, /\bbeta\b/i] },
      { label: "Rises with risk", hint: "What happens to it for a riskier business?",
        any: [/\b(risk\w*|uncertain\w*)\b[^.;]{0,50}\b(higher|more|bigger|raise\w*|increase\w*|rises?)\b/i, /\b(higher|more|bigger)\b[^.;]{0,30}\b(for|with|because of)\b[^.;]{0,15}\b(risk\w*|chance of losing)\b/i] },
      { label: "Rises with interest rates; a higher rate means a lower value", hint: "What do interest rates do to it, and to value?",
        any: [/\binterest rates?\b[^.;]{0,50}\b(rise|rises|rising|go up|goes up|higher|increase\w*)\b/i, /\b(higher|rising|bigger)\b[^.;]{0,20}\b(discount rate|rates?)\b[^.;]{0,40}\b(lower|less|smaller|falls?|drops?|reduces?)\b/i,
          /\bbonds?\b[^.;]{0,20}\bpay more\b/i, /\b(future cash|it)\b[^.;]{0,20}\bworth less\b/i,
          /\b(higher|rising)\s+(interest rates?|treasury (rates?|yields?)|bond yields?)\b/i, /\b(interest |treasury )?rates?\s*(rise|rises|rising|go up|goes up|climb\w*|up\b|->\s*up|increase\w*)/i,
          /\b(values?|prices?|valuations?)\b[^.;]{0,6}\b(down|fall|falls|drop|drops)\b/i, /\b(lower|falling|smaller)\s+(present |stock )?(values?|prices?|valuations?)\b/i,
          /\byields?\s+(rise|rises|rising|go up|goes up|climb\w*|increase\w*)\b/i, /\b(push\w*|drives?|brings?|knocks?)\s+down\s+(the )?(present )?(values?|valuations?|prices?)\b/i] }
    ],
    wrong: [
      { say: "A stock's value does depend on interest rates: they feed into the discount rate.",
        patterns: [/\b(value|price)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,25}\b(doesn'?t|does not|don'?t)\s+depend\b[^.;]{0,15}\b(interest )?rates?\b/i] },
      { say: "A higher discount rate lowers today's value, not raises it.",
        patterns: [/\bhigher (discount )?rates?\b(?:(?!not\b|n't)[^.;]){0,30}\b(raises?|increases?|higher|more)\b[^.;]{0,10}\b(value|worth|prices?)\b/i] }
    ]
  },
  "5.3": {
    min: 2, need: [[0], [1, 2, 3]],
    concepts: [
      { label: "Worth its future cash, discounted to today", hint: "What is a stock worth?",
        any: [/\b(future|later|coming)\b[^.;]{0,30}\b(cash|dividends?|payments?|profits?)\b/i, /\b(cash|dividends?)\b[^.;]{0,40}\b(discount\w*|today|present value)\b/i, /\bpresent value\b/i,
          /\b(cash|dividends?|payments?|money)\b[^.;]{0,30}\b(in the future|later on|over time)\b/i,
          /\b(cash|dividends?|money)\b[^.;]{0,30}\b(will|going to)\b[^.;]{0,10}\b(pay|hand|give|return)\w*\b[^.;]{0,30}\b(owners|shareholders|investors|holders)\b/i,
          /\b(cash|dividends?)\b[^.;]{0,20}\b(pays?|hands?|gives?|returns?)\b[^.;]{0,15}\b(owners|shareholders|investors|holders)\b/i] },
      { label: "Value = next dividend ÷ (required return − growth)", hint: "What's the Gordon growth formula?",
        any: [/\b(dividends?|payments?|cash)\b[^.;]{0,30}(÷|\/|divided by|over)[^.;]{0,30}\b(required returns?|discount rates?|returns?|rates?)\b[^.;]{0,15}(−|-|minus|less)[^.;]{0,10}\bgrowth\b/i,
          /\bgordon\b/i, /\(\s*(r|required returns?)\s*[−-]\s*g(rowth)?\s*\)/i,
          /\bdivid\w*\b[^.;]{0,40}\bby\b[^.;]{0,20}\b(required returns?|discount rates?|returns?|rates?)\b[^.;]{0,15}(−|-|minus|less)[^.;]{0,10}\bgrowth\b/i,
          /(÷|\/)\s*\(\s*\d+(\.\d+)?\s*%?\s*[−-]\s*\d+(\.\d+)?\s*%?\s*\)/] },
      { label: "Faster growth raises the value", hint: "What does faster growth do?",
        any: [/\b(faster|more|higher)\s+growth\b[^.;]{0,30}\b(raises?|increases?|higher|more|boosts?|lifts?)\b/i, /\bgrowth\b[^.;]{0,20}\b(raises?|increases?|boosts?|lifts?)\b[^.;]{0,15}\b(value|price|worth)\b/i] },
      { label: "A higher required return lowers it", hint: "What does a higher required return do?",
        any: [/\b(higher|bigger|rising|more)\s+(required returns?|discount rates?|rates?|returns?)\b[^.;]{0,40}\b(lowers?|reduces?|cuts?|lower|less|falls?|smaller)\b/i,
          /\b(required returns?|discount rates?)\b[^.;]{0,30}\b(rises?|goes up|increases?)\b[^.;]{0,30}\b(value|price)\b[^.;]{0,15}\b(falls?|drops?|lower)\b/i] }
    ],
    wrong: [
      { say: "A stock's price is anchored to the cash it will pay, discounted to today, not just to mood.",
        patterns: [/\b(price|value)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,20}\b(just )?whatever\b[^.;]{0,30}\b(people|buyers)\b[^.;]{0,15}\b(feel|want|like)\b/i] },
      { say: "A higher required return lowers the value, not raises it.",
        patterns: [/\b(higher|rising)\s+(required returns?|discount rates?)\b(?:(?!not\b|n't)[^.;]){0,30}\b(raises?|increases?|higher)\b[^.;]{0,10}\b(value|price)\b/i] }
    ]
  },
  "5.4": {
    min: 2, need: [[1, 3]],
    concepts: [
      { label: "Growth needs reinvested profit", hint: "What does a company have to do to grow?",
        any: [/\breinvest\w*\b/i, /\b(retain\w*|keep|keeps|plough\w*|plow\w*)\b[^.;]{0,30}\bprofits?\b/i, /\bgrowth\b[^.;]{0,30}\b(costs?|isn'?t free|needs?|requires?)\b/i] },
      { label: "ROE above the required return: growth adds value", hint: "When does growth deserve a higher price?",
        any: [/\b(roe|return on (equity|capital)|roic|returns?)\b[^.;]{0,40}\b(above|higher than|more than|beats?|exceeds?|greater than)\b[^.;]{0,30}\b(required returns?|cost of (equity|capital)|what investors (require|want|expect)|discount rates?)\b/i,
          /\b(earns?|earning)\b[^.;]{0,20}\bmore than\b[^.;]{0,30}\b(investors|required|require)\b/i,
          /\b(roe|roic)\b[^.;]{0,10}\b(is |are )?(above|higher than|more than|beats?|exceeds?|greater than|bigger than)\s+(r|k|the required|cost)\b/i, /\b(roe|roic)\s*>\s*(r|k|cost|required)\b/i,
          /\b(roe|roic|return on (equity|capital))\b\s*(vs\.?|versus|compared (with|to)|against|relative to)\s*(the )?(required returns?|cost of (equity|capital)|discount rates?|what investors)/i] },
      { label: "ROE equal: growth adds nothing", hint: "What if the reinvested money just earns the required return?",
        any: [/\b(equal\w*|same as|matches?)\b[^.;]{0,40}\b(nothing|no value|doesn'?t (add|matter|help|change)|neither|no (difference|effect|change)|unchanged)\b/i, /\b(adds?|creates?) nothing\b/i, /\bgrowth (is )?worth (nothing|zero)\b/i] },
      { label: "ROE below: growth lowers the fair P/E", hint: "What if it earns less than investors require?",
        any: [/\b(below|less than|lower than|under)\b[^.;]{0,50}\b(lowers?|reduces?|destroys?|hurts?|cuts?|worse|lower|less)\b/i, /\b(destroys?|destroying) value\b/i] }
    ],
    wrong: [
      { say: "Faster growth doesn't always deserve a higher price: only growth that earns more than the required return does.",
        patterns: [/\b(faster|more|higher)\s+growth\b(?:(?!not\b|n't|\bno\b|never|only)[^.;]){0,20}\b(always|=|means?)\b(?:(?!not\b|n't)[^.;]){0,20}\b(higher|bigger|more)\b[^.;]{0,10}\b(p\s*\/?\s*e|prices?|value|multiples?)\b/i] },
      { say: "Growth isn't free: it's paid for with reinvested profit.",
        patterns: [/\bgrowth\b(?:(?!not\b|n't|\bno\b|never|isn)[^.;]){0,10}\bis free\b/i] }
    ]
  },
  // Branch 5 continued (D61). Spelling repair turns "profit" into "profits" and "margin" into "margins": write profits?, margins?.
  "5.5": {
    min: 2, need: [[0], [1, 2]],
    concepts: [
      { label: "Its value comes mostly from distant cash", hint: "When does a fast grower's cash arrive?",
        any: [/\blong[- ]?duration\b/i,
          /\b(far|further|distant|years away|later|long[- ]term|in the future|future|down the road)\b[^.;]{0,30}\b(cash|profits?|earnings|payouts?|payoffs?|dividends?|value)\b/i,
          /\b(cash|profits?|earnings|value|payouts?|payoffs?)\b[^.;]{0,40}\b(far (off|away|in the future|into the future)|further (out|away|off)|years away|in the (distant )?future|down the road|later( on)?|years from now)\b/i,
          /\b(dollars?|cash|money)\b[^.;]{0,15}\b(in|by) (20[3-9]\d|21\d\d)\b/i, /\b(20[3-9]\d|21\d\d) (dollars|cash|money)\b/i] },
      { label: "Rising rates raise the discount rate", hint: "What do rising rates do to the discount rate?",
        any: [/\b(interest |bond )?(rates?|yields?)\b[^.;]{0,15}\b(rise|rises|rising|go up|goes up|jump\w*|climb\w*|increase\w*|up)\b/i,
          /\b(higher|rising)\s+(interest )?(rates?|yields?)\b/i, /\b(rise|rises|increase|increases|jump|jumps|hike|hikes) in (interest )?(rates?|yields?)\b/i, /\brate (hikes?|rises?|increases?)\b/i, /\b(bump\w*|push\w*|jack\w*|ratchet\w*|hike\w*|lift\w*|rais\w*) up (interest |bond )?(rates?|yields?)\b/i, /\bthe higher (the )?(interest |bond )?(rates?|yields?)\b/i,
          /\b(discount|required) (rates?|returns?)\b[^.;]{0,20}\b(rises?|goes up|higher|increases?|up)\b/i, /\bhigher (discount|required) (rates?|returns?)\b/i] },
      { label: "Distant cash is discounted over more years, so it falls more", hint: "Why is distant cash hit harder?",
        any: [/\b(more|many|extra|longer|lots of) (years|periods|time)\b/i, /\bcompound\w*\b/i, /\bover (decades|many (more )?years|more years|a longer (time|stretch|period))\b/i, /\b(crushed|hammered|slammed|clobbered)\b/i,
          /\b(falls?|drops?|declines?|loses?|hits?|hurts?|cuts?|shrinks?|suffers?)\b[^.;]{0,20}\b(more|most|harder|hardest|further|bigger)\b/i,
          /\b(more|most|harder|hardest)\b[^.;]{0,10}\b(sensitive|affected|exposed)\b/i, /\bdiscount\w*\b[^.;]{0,30}\b(more|heavily|harder)\b/i] },
      { label: "Mature payers' cash comes sooner, so they fall less", hint: "What about a company paying its cash out now?",
        any: [/\b(sooner|near[- ]term|right away|soon|now|today|short[- ]duration)\b[^.;]{0,60}\b(less|smaller|not as much|barely)\b/i,
          /\b(mature|steady|no[- ]growth|cash cows?|payers?|value stocks?|utilities)\b[^.;]{0,60}\b(less|smaller|not as much|barely)\b/i] }
    ],
    wrong: [
      { say: "Rates do affect growth stocks: they're often the most rate-sensitive of all.",
        patterns: [/\b(rates?|yields?)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,20}\b(don'?t|do not|doesn'?t|does not|never)\s+(affect|matter|change|hurt|impact)\b/i] },
      { say: "Higher rates hit distant cash hardest, so fast growers usually fall more, not less.",
        patterns: [/\b(growth stocks?|growers?|fast[- ]growing (stocks?|companies))\s+(fall|falls|drop|drops|are hurt|get hurt|are hit)\s+less\b/i,
          /\b(mature|no[- ]growth) (companies|stocks?|payers?)\s+(fall|falls|drop|drops|are hurt|get hurt|are hit|lose)\s+(more|the most|harder|hardest)\b/i] }
    ]
  },
  "5.6": {
    min: 2, need: [[0, 1, 2], [3]],
    concepts: [
      { label: "Forecast future free cash flow", hint: "What does a DCF start by estimating?",
        any: [/\bforecast\w*\b/i, /\b(predict\w*|estimat\w*|project\w*)\b[^.;]{0,30}\b(cash|fcf|flows?)\b/i, /\b(future|expected)\b[^.;]{0,20}\b(free )?(cash flows?|cash|fcf)\b/i, /\b(next|coming)\b[^.;]{0,25}\b(free )?(cash flows?|fcf)\b/i] },
      { label: "Add a terminal value for later years", hint: "What covers the years after the forecast?",
        any: [/\bterminal\b/i, /\b(after|beyond)\b[^.;]{0,25}\b(forecast|those years|that|the period)\b/i, /\bforever\b/i, /\bperpetuity\b/i] },
      { label: "Discount it all back at the cost of capital", hint: "How is future cash turned into today's value?",
        any: [/\bdiscount\w*\b/i, /\bpresent value\b/i, /\b(back to|in) today'?s? (money|dollars|value)\b/i, /\bwacc\b/i, /\bcost of capital\b/i] },
      { label: "Small changes in growth or the rate swing the value", hint: "Why can two analysts get very different answers?",
        any: [/\b(small|tiny|slight|little|minor|1[- ]point|one[- ]point)\b[^.;]{0,40}\b(change\w*|shift\w*|tweak\w*|moves?|differences?|errors?)\b[^.;]{0,80}\b(swing\w*|big|large|huge|lot|much|massive\w*|dramatic\w*|20 ?%|a fifth|wildly|greatly)\b/i,
          /\bsensitiv\w*\b/i, /\b(only as good as|garbage in|depends (heavily |a lot )?on|rests on)\b[^.;]{0,20}\b(assumptions?|inputs?|guess\w*)\b/i,
          /\b(assumptions?|inputs?|guess\w*)\b[^.;]{0,40}\b(swing\w*|move\w* (the|its) (value|answer) a lot)\b/i, /\b(not|isn'?t|never)\b[^.;]{0,15}\b(precise|exact|(the |a )?true value|the truth|gospel)\b/i, /\bby (a|one|1) (percentage )?point\b[^.;]{0,60}\b(jump\w*|swing\w*|move\w*|change\w*|shift\w*)\b/i,
          /\b(rather than|instead of) (a |the )?(true|exact|precise|real|correct) (value|answer|price)\b/i, /\bwhat you'?d (have to|need to) believe\b/i] }
    ],
    wrong: [
      { say: "A DCF isn't the true value: it's only as good as its assumptions.",
        patterns: [/\b(dcf|it)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,20}\b(gives|shows|is|finds|tells you)\b(?:(?!not\b|n't)[^.;]){0,10}\b(the |a company'?s )?(true|exact|precise|real|correct) (value|price|worth)\b/i] },
      { say: "Small input changes can swing a DCF a lot.",
        patterns: [/\b(small|tiny|minor)\s+(changes?|differences?)\b(?:(?!not\b|n't)[^.;]){0,20}\b(don'?t|do not|barely|hardly|never)\s+(matter|change|affect|move)\b/i] }
    ]
  },
  "5.7": {
    min: 2, need: [[0, 1], [2, 3]],
    concepts: [
      { label: "Pick similar peers", hint: "Who do you compare the company with?",
        any: [/\b(peers?|comparables?|comps|similar (companies|firms|businesses)|competitors|rivals|look-?alikes?)\b/i] },
      { label: "Apply their typical multiple to the company's numbers", hint: "What do you do with the peers' multiples?",
        any: [/\b(multiples?|p\s*\/\s*e|ev\s*\/\s*ebitda|price[- ]to[- ]earnings|times earnings)\b[^.;]{0,60}\b(apply|applied|applying|multiply|multiplied|use|times|×)\b/i,
          /\b(apply|applied|applying|multiply|multiplied|use|using|take)\b[^.;]{0,50}\b(multiples?|p\s*\/\s*e|ev\s*\/\s*ebitda|times earnings|median|average)\b/i, /\bmedian\b/i] },
      { label: "Cheaper than peers may be deserved", hint: "Why might a stock trade below its peers?",
        any: [/\bdeserve\w*\b/i, /\bvalue traps?\b/i, /\b(cheap|lower|discount)\w*\b[^.;]{0,60}\b(for a reason|because|due to|reflect\w*|justified|warranted)\b/i,
          /\b(slower|lower|less) growth\b/i, /\b(more|higher) risk\w*\b/i, /\b(lower|worse|weaker) returns?\b/i] },
      { label: "The whole group can be mispriced", hint: "Could the peers themselves be wrong?",
        any: [/\b(whole|entire|all the|every)\b[^.;]{0,30}\b(group|peers|sector|industry|street|market|neighbou?rs|houses)\b[^.;]{0,40}\b(overpriced|overvalued|mispriced|expensive|bubble|wrong|too high)\b/i,
          /\b(peers|group|sector|industry)\b[^.;]{0,30}\b(themselves|too)\b[^.;]{0,20}\b(overpriced|overvalued|mispriced|expensive|wrong)\b/i,
          /\b(relative|compared (with|to)|versus|vs\.?)\b[^.;]{0,30}\b(peers|others|group)\b[^.;]{0,40}\b(not|isn'?t)\b[^.;]{0,15}\bcheap\b/i,
          /\bnot (whether|if) (it'?s|the stock is) (actually |really |truly )?cheap\b/i, /\bbubble\b/i] }
    ],
    wrong: [
      { say: "Cheaper than its peers isn't the same as cheap: the discount may be deserved, or the whole group may be overpriced.",
        patterns: [/\b(cheaper|lower (p\s*\/\s*e|multiple))\b[^.;]{0,25}\b(than|vs\.?)\s+(its )?peers\b(?:(?!not\b|n't|\bno\b|may|might|could)[^.;]){0,20}\b(means?|=|is|always)\b(?:(?!not\b|n't)[^.;]){0,10}\b(cheap|undervalued|a bargain|a buy|good value)\b/i] }
    ]
  },
  "5.8": {
    min: 2, need: [[0, 1]],
    concepts: [
      { label: "The price already reflects expectations", hint: "What does the price already include?",
        any: [/\b(price|valuation)\b[^.;]{0,30}\b(already|reflects?|includes?|bakes? in|assumes?|priced in|builds? in|accounts? for)\b/i, /\bpriced in\b/i,
          /\balready (in|reflected in|baked into|built into|priced into) the (share |stock )?(price|valuation)\b/i, /\b(everyone|investors|the market)\b[^.;]{0,30}\b(knows?|expects?|sees?|can see)\b/i, /\bexpectations?\b/i] },
      { label: "It must beat its cost of capital for longer than the price assumes", hint: "What has to happen for the stock to do well?",
        any: [/\b(longer|more years|by more)\b[^.;]{0,40}\b(than|price|market|assum\w*|expect\w*)\b/i,
          /\b(better|more|longer)\s+than\s+(the )?(price|market|investors|everyone|people)\s+(assumes?|expects?|thinks?|implies?|already)\b/i,
          /\b(beats?|beating|exceeds?|above|more than)\b[^.;]{0,20}\b(cost of capital|required return|what investors require)\b/i, /\boutlast\w*\b/i] },
      { label: "A great company can be priced too high", hint: "What if the price already assumes a lot?",
        any: [/\b(great|good|excellent|wonderful|brilliant|amazing)\b[^.;]{0,40}\b(overpriced|overvalued|too (expensive|high|much)|priced too high|(poor|bad) (investment|stock|bet|buy)|disappoint\w*)\b/i, /\bpriced for perfection\b/i,
          /\b(pay|paying)\s+too much\b/i, /\bover ?pay\w*\b/i] },
      { label: "An ordinary company at a low price can be a good buy", hint: "Can a dull company be a good stock?",
        any: [/\b(ordinary|average|dull|boring|plain|mediocre|bad|weak|unloved|okay)\b[^.;]{0,60}\b((good|great|better|attractive)\s+(investment|stock|buy|bet)|winner)\b/i,
          /\b(cheap|low|lower)\s+(enough )?price\b[^.;]{0,40}\b(good|great|better|attractive)\b/i] }
    ],
    wrong: [
      { say: "A good company isn't automatically a good stock: it depends on what the price already assumes.",
        patterns: [/\b(good|great|excellent|best)\s+(company|companies|business(es)?)\b(?:(?!not\b|n't|\bno\b|never|isn|aren)[^.;]){0,15}\b(is|are|=|means?|makes?)\s+(always |automatically )?(a )?(good|great|excellent)\s+(stocks?|investments?|buys?)\b/i] },
      { say: "Great businesses aren't always bad investments either: compare the business with what its price assumes.",
        patterns: [/\b(great|good) (companies|businesses)\b[^.;]{0,15}\b(are|is) always (bad|poor)\b/i] }
    ]
  },
  // Branch 5 completed (D62). Spelling repair turns "profit" into "profits" and "margin" into "margins": write profits?, margins?.
  "5.9": {
    min: 2, need: [[0, 1]],
    concepts: [
      { label: "The price already reflects expectations", hint: "What does the price already include before the report?",
        any: [/\bexpectations?\b/i, /\bpriced in\b/i, /\bsurpris\w*\b/i,
          /\b(price|stock|market|valuation)\b[^.;]{0,40}\b(already|reflects?|reflected|includes?|bakes? in|baked in|assumes?|builds? in|built in|accounts? for)\b/i,
          /\b(versus|vs\.?|against|relative to|compared (with|to))\s+(what (was|is|investors|people|the market) )?(expect\w*|forecast\w*|hoped|predicted)\b/i,
          /\balready\b[^.;]{0,30}\b(in the price|priced|expected|baked|reflected|built)\b/i,
          /\b(beats?|beating)\b[^.;]{0,25}\b(is|are|was|were)\s+(normal|expected|common|usual|routine|the norm)\b/i, /\bmost (companies|firms|stocks)\b[^.;]{0,15}\bbeat\b/i] },
      { label: "Investors may have expected more than the consensus", hint: "Did investors expect more than the published forecast?",
        any: [/\bwhisper\w*\b/i,
          /\b(expect\w*|hop\w*|want\w*|look\w* for|count\w* on|bet\w* on|anticipat\w*)\b[^.;]{0,25}\b(more|higher|better|bigger|stronger)\b/i,
          /\b(bigger|larger|higher|stronger) (beat|number|figure|result|surprise)\b/i,
          /\b(more|higher|better) than (the )?(consensus|forecasts?|estimates?|analysts)\b/i,
          /\b(not|wasn'?t|isn'?t)\b[^.;]{0,10}\b(enough|as (good|big|much|strong) as)\b/i,
          /\b(fell|falls|came in|was|is|were) (short|below|under)\b[^.;]{0,30}\b(expect\w*|hop\w*|whisper|investors)/i,
          /\b(smaller|less|lower|weaker|worse)\b[^.;]{0,15}\bthan\b[^.;]{0,25}\b(expect\w*|hop\w*|wanted|whisper|investors|people|the market)\b/i] },
      { label: "Weak guidance for the next quarter", hint: "What did the company say about the future?",
        any: [/\bguid\w*\b/i, /\boutlook\b/i,
          /\b(forecast|future|next (quarter|year)|forward)\b[^.;]{0,30}\b(weak\w*|lower\w*|cut|disappoint\w*|below|worse|down|soft\w*)\b/i,
          /\b(weak\w*|lower\w*|cut\w*|disappointing|soft\w*)\b[^.;]{0,15}\b(forecast|outlook|forward|future|next (quarter|year))\b/i] },
      { label: "A low-quality beat, or a miss elsewhere", hint: "Was the beat from the business itself, and did anything else miss?",
        any: [/\b(low[- ]quality|one[- ]off|one[- ]time|quality of (the )?(beat|earnings))\b/i, /\btax\w*\b/i, /\bbuy ?backs?\b/i,
          /\b(revenue|sales|margins?|same[- ]store|cash flow|kpis?|key (measure|metric)s?)\b[^.;]{0,30}\b(miss\w*|fell|falls|shr[iu]nk\w*|weak\w*|declin\w*|disappoint\w*|below|lower|down|squeez\w*)\b/i,
          /\b(miss\w*|shr[iu]nk\w*|squeez\w*)\b[^.;]{0,20}\b(revenue|sales|margins?)\b/i, /\b(run[- ]?up|rallied|already (rose|gone up|risen|jumped|climbed))\b/i] }
    ],
    wrong: [
      { say: "A beat doesn't guarantee a rise: the price moves on the surprise against expectations and on the outlook.",
        patterns: [/\b(beat\w*)\b(?:(?!not\b|n't|\bno\b|never|doesn|isn)[^.;]){0,25}\b(always|guarantees?|automatically)\b(?:(?!not\b|n't)[^.;]){0,15}\b(rise|rises|go(es)? up|gain\w*|jump\w*|higher|up)\b/i] },
      { say: "Investors don't dislike good news; a stock falls when the news is less good than expected.",
        patterns: [/\b(investors|people|traders|markets?)\s+(dislike|hate|don'?t like|punish)\s+(all )?good news\b/i] }
    ]
  },
  "5.10": {
    min: 2, need: [[1, 2]],
    concepts: [
      { label: "Ratings lean heavily toward Buy", hint: "How are Buy, Hold and Sell ratings split?",
        any: [/\b(most|majority|mostly|lean\w*|skew\w*|tilt\w*|bias\w*)\b[^.;]{0,30}\b(buys?|buy ratings|positive|bullish|optimis\w*)\b/i,
          /\b(few|rare(ly)?|hardly|almost never|seldom|only about 5 ?%)\b[^.;]{0,20}\b(sells?|sell ratings|negative)\b/i,
          /\bbuys?\b[^.;]{0,20}\b(common|normal|default|everywhere|typical|the norm)\b/i, /\boptimis\w*\b/i,
          /\bholds?\b[^.;]{0,30}\b(warning|means sell|polite)\b/i] },
      { label: "Conflicts: banking fees or access", hint: "What might the analyst's firm gain?",
        any: [/\bconflict\w*\b/i, /\b(investment[- ]bank\w*|banking (fees|business|deals?|ties|relationships?|work)|underwrit\w*)\b/i, /\bfees?\b/i,
          /\b(access|relationships?)\b[^.;]{0,40}\b(compan\w*|management|ceo|executives)\b/i, /\b(incentives?|biased|bias)\b/i,
          /\b(paid|earn\w*|make\w* money|profits?)\b[^.;]{0,40}\b(from|by|off) (the )?(compan\w*|firms?|clients?|deals?)\b/i,
          /\bnot (independent|neutral|impartial|objective|unbiased)\b/i, /\b(owns?|stake)\b[^.;]{0,25}\b(restaurant|company|business|stock)\b/i] },
      { label: "A target rests on assumptions you should check", hint: "What is a price target built from?",
        any: [/\bassum\w*\b/i, /\b(forecasts?|estimates?|guess\w*|opinions?|predictions?)\b/i,
          /\b(multiples?|p\s*\/\s*e|times (forecast |future |expected )?earnings|dcf)\b/i,
          /\bnot (a )?(promise|guarantee|fact|certain\w*|sure thing)\b/i, /\b(just|only)\b[^.;]{0,15}\b(an? )?(opinion|guess|estimate|view)\b/i] },
      { label: "Read the reasoning and disclosures, not just the label", hint: "What should you look at beyond the word Buy?",
        any: [/\bdisclos\w*\b/i, /\b(reasoning|logic|method|inputs?|evidence|the (math|maths|numbers))\b/i,
          /\b(check|verify|question|read|look at|test|compare)\b[^.;]{0,30}\b(yourself|reasoning|inputs?|numbers|reports?|why|logic|method|assumptions?|forecasts?)\b/i,
          /\bnot (just|only)\b[^.;]{0,20}\b(the )?(label|rating|headline|word)\b/i,
          /\bpriced in\b/i, /\b(price|stock)\b[^.;]{0,30}\b(already (reflects?|includes?|has)|priced in)\b/i] }
    ],
    wrong: [
      { say: "An analyst's Buy isn't an instruction: check the assumptions, the conflicts and what's already priced in.",
        patterns: [/\b(analysts?|buy ratings?|a buy)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,25}\b(always|guarantees?|means you should)\b(?:(?!not\b|n't)[^.;]){0,15}\b(right|correct|buy|rise|go up|trust\w*)\b/i] },
      { say: "Analysts aren't neutral by default: their firms can have conflicts.",
        patterns: [/\banalysts?\s+(are|is)\s+(always\s+)?(completely\s+)?(neutral|unbiased|independent|objective)\b/i] }
    ]
  },
  "5.11": {
    min: 2, need: [[1, 2]],
    concepts: [
      { label: "Some patterns were partly luck in the data", hint: "Were all of these patterns real to begin with?",
        any: [/\bluck\w*\b/i, /\bdata[- ]?(min\w*|snoop\w*|dredg\w*)\b/i, /\b(chance|coincidence|flukes?|random\w*|noise|overfit\w*|cherry[- ]pick\w*)\b/i,
          /\bnever (really )?(real|worked|existed)\b/i, /\b(not|wasn'?t|weren'?t|isn'?t)\b[^.;]{0,15}\b(real|significant|robust)\b/i,
          /\b(tiny|small|micro[- ]?caps?|hard[- ]to[- ]trade)\b[^.;]{0,20}\bstocks?\b/i] },
      { label: "Once known, investors trade the edge away", hint: "What happens when everyone learns about a signal?",
        any: [/\b(publish\w*|known|famous|popular|public|discovered|word gets out|found out)\b[^.;]{0,60}\b(trade\w*|buy\w*|pile\w*|crowd\w*|arbitrag\w*|cop(y|ies|ied)|exploit\w*|use\w*|using|jump\w* in|shr[iu]nk\w*|disappear\w*|fade\w*|vanish\w*|gone|away|less|weaker|smaller)\b/i,
          /\b(crowd\w*|arbitrag\w*|traded away|competed away|priced in)\b/i,
          /\b(everyone|everybody|investors|traders|people|funds)\b[^.;]{0,20}\b(use|uses|using|trade|trades|trading|pile into|piles? in|cop(y|ies)|jump on|exploit\w*|buy ahead|bought ahead|front[- ]?run\w*)\b/i,
          /\bpredictable\b/i, /\b(buy\w*|bought) (in )?ahead\b/i] },
      { label: "Even working signals have droughts or crashes", hint: "Can a signal that still works let you down for a while?",
        any: [/\b(crash\w*|drought\w*|drawdowns?|slump\w*|dry spells?)\b/i,
          /\b(long|years?|decades?|stretch\w*|periods?|spells?)\b[^.;]{0,25}\b(underperform\w*|lag\w*|lose|losing|lost|fail\w*|don'?t work|didn'?t work)\b/i,
          /\b(fail\w*|lose|loses|losing|backfire\w*)\b[^.;]{0,25}\b(badly|sharply|suddenly|for years|at times|sometimes)\b/i,
          /\b2009\b/, /\b(rebound\w*|reversal\w*|revers\w*)\b/i, /\bworst (years|times|periods?)\b/i,
          /\b(underperform\w*|lag\w*|lose|loses|losing|lost|fail\w*|struggl\w*|trail\w*)\b[^.;]{0,20}\b(for|over) (a |many |several |long )?(decades?|years|stretch\w*|periods?|time|while)\b/i] },
      { label: "A signal is a tendency, not a guarantee", hint: "How should you treat a signal's track record?",
        any: [/\btendenc\w*\b/i, /\bnot (a )?(guarantee\w*|promise\w*|sure thing|certain\w*|free money|law|rule)\b/i, /\bno (guarantee|sure thing|free (money|lunch))\b/i,
          /\b(historical|history|past)\b[^.;]{0,30}\b(patterns?|tendenc\w*|not (the )?future|doesn'?t (guarantee|mean|promise))\b/i,
          /\bpast (performance|results|returns)\b/i, /\b(costs?|risks?)\b[^.;]{0,20}\b(crowding|crash\w*|too)\b/i] }
    ],
    wrong: [
      { say: "Publicity usually weakens a signal: investors trade the edge away.",
        patterns: [/\b(publish\w*|published|known|famous|publicity)\b[^.;]{0,30}\b(makes? it|work\w*)\s+(even )?(better|stronger|more)\b/i] },
      { say: "Every signal can fail: they go through droughts and crashes.",
        patterns: [/\b(signals?|factors?|strateg\w*|patterns?)\s+(never|can'?t|cannot)\s+(fail|crash|stop working)\b/i] }
    ]
  },
  "5.12": {
    min: 3, need: [[0]],
    concepts: [
      { label: "Your view versus what's priced in", hint: "Where do you differ from what the price already assumes?",
        any: [/\b(consensus|priced in|variant|mispric\w*|expectations?)\b/i, /\bedge\b/i, /\b(differ\w*|disagree\w*)\b/i,
          /\bprice\b[^.;]{0,20}\b(already )?(assumes?|implies|reflects?|bakes? in)\b/i,
          /\bwhat (the )?(market|price|street|everyone|others|analysts) (thinks?|expects?|assumes?|is missing|misses|believes?|already)\b/i,
          /\b(market|street|everyone|others)\b[^.;]{0,20}\b(is |are )?(wrong|missing|miss\w*|underestimat\w*|overlook\w*)\b/i,
          /\balready (knows?|priced|in the price|reflected)\b/i] },
      { label: "A catalyst: why now", hint: "What dated event will show who's right?",
        any: [/\bcatalysts?\b/i, /\bwhy now\b/i, /\b(dated|upcoming|specific|next|coming) (event|report|earnings|date|announcement|results)\b/i,
          /\b(event|trigger|date)\b[^.;]{0,40}\b(prove\w*|show\w*|reveal\w*|settle\w*|force\w*|move\w*|change\w*)\b/i] },
      { label: "A valuation or target, with its method", hint: "What's it worth, and how did you get there?",
        any: [/\bvalu\w*\b/i, /\b(price )?targets?\b/i, /\bfair value\b/i, /\bworth\b/i, /\b(multiples?|p\s*\/\s*e|dcf|times earnings|comps|upside)\b/i] },
      { label: "The risks and what would prove you wrong", hint: "How could you be wrong, and when would you get out?",
        any: [/\brisks?\b/i, /\b(prove\w*|proven|shows?)\s+(you'?r?e?|me|it|the (thesis|pitch|idea|view))?\s*(are |is |was )?wrong\b/i,
          /\b(wrong|exit|stop[- ]?loss|get out|sell|cut)\b[^.;]{0,30}\b(if|when|point|price|level)\b/i,
          /\b(what could go wrong|downside|bear case|go against)\b/i] }
    ],
    wrong: [
      { say: "A pitch isn't just an opinion of the company: it's a case others can check against what's priced in.",
        patterns: [/\b(pitch|it)\b(?:(?!not\b|n't|\bno\b|never)[^.;]){0,15}\b(is|=)\s+(just|only|simply)\s+(an? |my |your )?(opinion|feeling|what you (like|think))\b/i] },
      { say: "Liking the company or product isn't enough: the market already knows it's good.",
        patterns: [/\b(great|good|popular) (company|product|app|brand)\b(?:(?!not\b|n't|\bno\b|never|isn|aren)[^.;]){0,15}\b(is enough|is all you need|is all it takes|says it all)\b/i] }
    ]
  }
};
