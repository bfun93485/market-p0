/* P0 lesson content: branch 0 (market basics) plus skills 1.1 to 1.6 (1.2, 1.3, 1.5 and 1.6 added 2026-11-27, D49).
   Skill IDs and order follow breakdown/skill_map.md. Starting point: the learner knows only that a stock is a
   share of a company you can buy, whose value can go up or down.
   Question format: { q, o: [{ t: option text, ok: true for the correct option, why: feedback for that option }] }
   Financial education only, not personalized investment advice. */
window.P0_CONTENT = {
  skills: [
    {
      id: "0.1",
      title: "What sets a stock price",
      needs: [],
      hook: {
        q: "A company announces nothing all day, yet its stock price changes hundreds of times. Who changed it?",
        o: ["The company's CEO", "The stock exchange", "Buyers and sellers trading with each other"],
        ans: 2,
        reveal: "Every price is just the latest price a buyer and a seller agreed on. Nobody “sets” it."
      },
      cards: [
        {
          title: "A share is a slice of the company",
          body: "You already know a stock is a share of a company you can buy, and that its value can rise or fall. Owning one share means you own a tiny slice of the business: a claim on its future profits and, usually, a vote at shareholder meetings."
        },
        {
          title: "The price is the latest deal",
          body: "A stock's price is the price at which the last buyer and seller agreed to trade. If more people want to buy than sell at today's price, buyers have to offer more, and the price rises. If more want to sell, the price falls.",
          scenario: "Resale concert tickets: the face value stops mattering. The price is whatever the next fan will pay and the next seller will accept."
        }
      ],
      practice: [
        { q: "Who sets the price of a share on the stock market?", o: [
          { t: "The company, once a day", why: "The company doesn't control its trading price. Once shares trade between investors, buyers and sellers set it." },
          { t: "Buyers and sellers, through the trades they agree on", ok: true, why: "Right. Each trade's price is whatever one buyer and one seller agreed on." },
          { t: "The government regulator", why: "Regulators such as the SEC police fairness, but they don't set prices." } ] },
        { q: "More investors want to buy a stock than sell it at today's price. What usually happens?", o: [
          { t: "The price rises until enough sellers appear", ok: true, why: "Right. Buyers compete by offering more, and higher prices pull in sellers." },
          { t: "The price falls", why: "Falling prices come from more sellers than buyers." },
          { t: "The price stays the same because the company fixed it", why: "No one fixes the price of a traded stock." } ] },
        { q: "Owning one share of a company gives you…", o: [
          { t: "A small slice of ownership, with a claim on its profits", ok: true, why: "Right. A share is a piece of ownership." },
          { t: "A loan to the company that it must repay with interest", why: "That describes a bond, not a share. You'll meet bonds in a later lesson." },
          { t: "A guaranteed payment every year", why: "Nothing is guaranteed to shareholders. Many companies pay shareholders nothing directly." } ] }
      ],
      explain: {
        prompt: "In your own words: why can a stock's price change hundreds of times on a day with no news?",
        model: "Because the price is just the latest deal between a buyer and a seller. Every time someone trades at a slightly different price, the price changes, even when there's no news.",
        checklist: ["Mentions buyers and sellers", "Says the price is the latest trade", "Says no one sets the price"]
      },
      mastery: [
        { q: "A sneaker resale site shows the last pair sold for $220. A minute later a buyer pays $240. What is the market price now?", o: [
          { t: "$240, the latest agreed trade", ok: true, why: "Right. The market price is the most recent deal." },
          { t: "$220, because it came first", why: "Older trades don't hold the price in place. The latest deal is the price." },
          { t: "The original store price", why: "The store price is like face value. Once resale starts, buyers and sellers set the price." } ] },
        { q: "Which statement about a share price is true?", o: [
          { t: "It moves when buyers and sellers agree on new prices", ok: true, why: "Right." },
          { t: "The exchange resets it each morning", why: "Exchanges run the marketplace. They don't choose prices." },
          { t: "It only changes when the company reports results", why: "News moves prices more, but prices change all day long." } ] },
        { q: "If sellers outnumber buyers at today's price, the price tends to…", o: [
          { t: "Fall", ok: true, why: "Right. Sellers have to accept less to find buyers." },
          { t: "Rise", why: "Rising prices come from more buyers than sellers." },
          { t: "Stay fixed", why: "Prices aren't fixed. They move with buying and selling." } ] },
        { q: "A shareholder owns…", o: [
          { t: "Part of the company", ok: true, why: "Right." },
          { t: "Part of the company's debt", why: "Lenders (bondholders) hold the company's debt, not shareholders." },
          { t: "A promise of a fixed return", why: "Stocks promise no return, which is one reason they're riskier than bonds." } ] }
      ]
    },

    {
      id: "0.2",
      title: "Market cap: how big a company is",
      needs: ["0.1"],
      hook: {
        q: "Stock A costs $5. Stock B costs $500. Which company is bigger?",
        o: ["A", "B", "You can't tell yet"],
        ans: 2,
        reveal: "You can't tell. You also need the number of shares. A price on its own says nothing about size."
      },
      cards: [
        {
          title: "Size = price × number of shares",
          body: "Market capitalization (market cap) is the share price times the number of shares. It's what the market says all of the company's shares are worth together. A $5 stock with 10 billion shares is worth $50 billion. A $500 stock with 10 million shares is worth $5 billion."
        },
        {
          title: "More slices, same pizza",
          body: "Cut a pizza into 8 slices or 80 slices and it's the same pizza; each slice is just smaller. A company with more shares has a lower price per share, not a smaller business. Whether a stock is cheap depends on what the business earns, which comes later in the path.",
          scenario: "When a company does a 2-for-1 stock split, you get two shares for each one you had, each worth about half as much. The company didn't change."
        }
      ],
      practice: [
        { q: "A company has 2 million shares at $30 each. What is its market cap?", o: [
          { t: "$60 million", ok: true, why: "Right. 2,000,000 × $30 = $60,000,000." },
          { t: "$30 million", why: "That would be 1 million shares × $30. Check the share count." },
          { t: "$2 million", why: "That's just the number of shares, in millions." } ] },
        { q: "Which number tells you how big a company is?", o: [
          { t: "Its share price", why: "Price depends on how many slices the company is cut into." },
          { t: "Its market cap", ok: true, why: "Right. Market cap adds up the value of every share." },
          { t: "How many people own it", why: "Many people can own a small company." } ] },
        { q: "Company X: $5 a share, 10 billion shares. Company Y: $500 a share, 10 million shares. Which is bigger?", o: [
          { t: "X: $50 billion vs $5 billion", ok: true, why: "Right. 5 × 10 billion = 50 billion; 500 × 10 million = 5 billion." },
          { t: "Y, because its price is higher", why: "This is the classic beginner trap: price isn't size." },
          { t: "They're the same size", why: "Multiply each price by its share count. They're very different." } ] }
      ],
      explain: {
        prompt: "Why isn't a $5 stock automatically “cheaper” than a $500 stock?",
        model: "Because the price per share depends on how many shares exist. To compare size, multiply by the share count (market cap). Whether a stock is actually cheap also depends on what the business earns.",
        checklist: ["Mentions the number of shares", "Mentions market cap, or price × shares", "Doesn't treat a low price as cheap"]
      },
      mastery: [
        { q: "A company has 500 million shares trading at $40. What is its market cap?", o: [
          { t: "$20 billion", ok: true, why: "Right. 500,000,000 × $40 = $20,000,000,000." },
          { t: "$2 billion", why: "Check the zeros: 500 million × 40 is 20,000 million, which is $20 billion." },
          { t: "$40 billion", why: "That would need 1 billion shares." } ] },
        { q: "A company with 100 shares at $50 splits each share into two. Right after, each share is worth about…", o: [
          { t: "$25, and the market cap is unchanged at $5,000", ok: true, why: "Right. Twice the slices, half the price each." },
          { t: "$50, and the market cap doubles", why: "Cutting a pizza into more slices doesn't make more pizza." },
          { t: "$100", why: "A split makes each share worth less, not more." } ] },
        { q: "Is a $1,000 stock always a bigger company than a $10 stock?", o: [
          { t: "No. You need the share count to compare", ok: true, why: "Right. Size is price × shares." },
          { t: "Yes, a higher price means a bigger company", why: "Price per share says nothing about size on its own." },
          { t: "Yes, only big companies have high prices", why: "Small companies can have high prices if they have few shares." } ] },
        { q: "Market cap is best described as…", o: [
          { t: "What the market says all the company's shares are worth together", ok: true, why: "Right." },
          { t: "The company's sales for the year", why: "Sales (revenue) is a different number. It comes from the company's income statement." },
          { t: "The cash the company has in the bank", why: "Cash is one thing a company owns. Market cap is the value of all its shares." } ] }
      ]
    },

    {
      id: "0.3",
      title: "Why companies sell shares",
      needs: ["0.1"],
      hook: {
        q: "You buy one share of a big, well-known company on an app today. Does the company get your money?",
        o: ["Yes, all of it", "No", "Some of it"],
        ans: 1,
        reveal: "No. You bought the share from another investor. The company only got money when it first sold those shares."
      },
      cards: [
        {
          title: "Companies sell shares to raise money",
          body: "A growing company needs cash to build, hire and develop products. Instead of borrowing, it can sell slices of ownership. The first time a company sells shares to the public is its IPO (initial public offering). That's the primary market: the money goes to the company."
        },
        {
          title: "After that, investors trade with each other",
          body: "Once the shares exist, investors buy and sell them among themselves on the secondary market. When you buy a share on an app, your money goes to whoever sold it, not to the company. When a company sells new shares, existing owners' slices get smaller. That's called dilution.",
          scenario: "A band sells its first run of T-shirts (primary market). When fans resell those shirts later (secondary market), the band gets nothing."
        }
      ],
      practice: [
        { q: "What is an IPO?", o: [
          { t: "A company's first sale of shares to the public", ok: true, why: "Right. IPO stands for initial public offering." },
          { t: "A company buying back its own shares", why: "That's a buyback, the opposite direction." },
          { t: "A yearly payment to shareholders", why: "That describes a dividend, covered later in the path." } ] },
        { q: "You buy a share of an established company through a brokerage app. Who receives your money?", o: [
          { t: "The investor who sold you the share", ok: true, why: "Right. That's the secondary market." },
          { t: "The company", why: "The company only receives money in the primary market, such as an IPO." },
          { t: "The stock exchange keeps it", why: "Exchanges can charge fees, but the money goes to the seller." } ] },
        { q: "Why might a company sell shares instead of borrowing?", o: [
          { t: "Shares don't have to be repaid like a loan", ok: true, why: "Right. The trade-off is giving up part of the ownership and future profits." },
          { t: "Selling shares costs nothing", why: "It has costs: fees, and existing owners own a smaller share." },
          { t: "Shareholders can never sell their shares", why: "They can, on the secondary market." } ] }
      ],
      explain: {
        prompt: "Use the T-shirt example to explain the difference between the primary and secondary market.",
        model: "Primary market: the band sells new shirts and keeps the money, like a company selling new shares in an IPO. Secondary market: fans resell those shirts to each other, like investors trading shares, and the band gets nothing.",
        checklist: ["Primary: the company gets the money", "Secondary: investors trade with each other", "Links the IPO to the primary market"]
      },
      mastery: [
        { q: "Which of these is a primary-market transaction?", o: [
          { t: "A company sells new shares in its IPO", ok: true, why: "Right. New shares, money to the company." },
          { t: "You sell your share to another investor", why: "That's the secondary market." },
          { t: "A fund buys shares from a pension fund", why: "Investor to investor is the secondary market." } ] },
        { q: "When a company sells new shares, existing owners…", o: [
          { t: "Own a smaller percentage of the company", ok: true, why: "Right. That's dilution." },
          { t: "Get paid by the company", why: "Existing owners aren't paid. New buyers pay the company." },
          { t: "Lose their shares", why: "They keep their shares; each is now a smaller slice." } ] },
        { q: "Most day-to-day stock trading happens in the…", o: [
          { t: "Secondary market", ok: true, why: "Right. New share sales are rare compared with everyday trading." },
          { t: "Primary market", why: "Companies sell new shares only now and then." },
          { t: "Company's own office", why: "Investors trade with each other through brokers and trading venues." } ] },
        { q: "A bakery sells 1,000 new shares at $10 each in its IPO. How much does it raise before fees?", o: [
          { t: "$10,000", ok: true, why: "Right. 1,000 × $10." },
          { t: "$1,000", why: "That's the number of shares, not the money raised." },
          { t: "Nothing; the investors keep the money", why: "In an IPO, investors pay the company for the new shares." } ] }
      ]
    },

    {
      id: "0.4",
      title: "Exchanges and who trades",
      needs: ["0.3"],
      hook: {
        q: "Who handles most of the money traded in U.S. stocks: individuals like you, or big institutions?",
        o: ["Individuals", "Institutions and professional firms", "About half and half"],
        ans: 1,
        reveal: "Big institutions (mutual funds, pension funds, hedge funds and professional trading firms) handle most of the money. Individuals matter, but they're a smaller share."
      },
      cards: [
        {
          title: "An exchange is a marketplace with rules",
          body: "A stock exchange, such as the New York Stock Exchange or Nasdaq, is a regulated marketplace where buy and sell orders meet. Think of a farmers' market: many stalls, many shoppers, one set of rules. A lot of trading also happens away from exchanges, through dealers and other venues. In 2025, slightly more than half of U.S. stock volume traded off-exchange.",
          source: "Cboe, 2025 U.S. Equities Year in Review (Jan 2026)"
        },
        {
          title: "Who's at the market",
          body: "Individuals (retail investors) buy through apps and brokers. Institutions such as mutual funds, pension funds, insurers and hedge funds invest other people's money. Market makers are professional firms that stand ready to buy and sell all day so others can trade quickly. Banks' sales and trading desks serve the institutions."
        }
      ],
      practice: [
        { q: "What is a stock exchange?", o: [
          { t: "A regulated marketplace where buy and sell orders meet", ok: true, why: "Right." },
          { t: "A bank that lends money to companies", why: "Exchanges match trades. They don't lend." },
          { t: "A government agency that sets prices", why: "Exchanges are marketplaces, and no one sets prices." } ] },
        { q: "Which of these is an institutional investor?", o: [
          { t: "A pension fund managing teachers' retirement money", ok: true, why: "Right. It invests money on behalf of many people." },
          { t: "A student buying one share on an app", why: "That's an individual, or retail, investor." },
          { t: "The stock exchange itself", why: "The exchange runs the market. It isn't an investor." } ] },
        { q: "What does a market maker do?", o: [
          { t: "Stands ready to buy and sell all day so others can trade quickly", ok: true, why: "Right. You'll see how they earn money in a later lesson." },
          { t: "Decides which companies can sell shares", why: "Regulators and exchanges set listing rules. Market makers don't." },
          { t: "Picks stocks it thinks will rise", why: "That's the common myth. Market makers earn mostly from the gap between their buying and selling prices." } ] }
      ],
      explain: {
        prompt: "Using the farmers' market picture, describe who is at the “stock market.”",
        model: "The exchange is the market with rules. The shoppers and sellers include individuals and big institutions such as pension funds. Market makers are like stalls that always stand ready to buy and sell.",
        checklist: ["Exchange as the marketplace", "Individuals and institutions", "Market makers always ready to trade"]
      },
      mastery: [
        { q: "A hedge fund, a pension fund and an insurance company are all…", o: [
          { t: "Institutional investors", ok: true, why: "Right. They invest large pools of other people's money." },
          { t: "Retail investors", why: "Retail means individuals investing their own money." },
          { t: "Stock exchanges", why: "Exchanges are marketplaces, not investors." } ] },
        { q: "Which job belongs to a market maker?", o: [
          { t: "Quoting prices to buy and sell throughout the day", ok: true, why: "Right." },
          { t: "Writing the rules for the exchange", why: "Exchanges and regulators write the rules." },
          { t: "Checking companies' accounts", why: "That's what auditors do." } ] },
        { q: "Why do markets need rules?", o: [
          { t: "So buyers and sellers can trust that trades are fair and get completed", ok: true, why: "Right. Trust keeps people trading." },
          { t: "So prices never fall", why: "Rules don't stop prices from falling." },
          { t: "So only big firms can trade", why: "Rules apply to everyone. They don't keep individuals out." } ] },
        { q: "Where does U.S. stock trading happen?", o: [
          { t: "On exchanges, and also through other venues off-exchange", ok: true, why: "Right. In 2025 slightly more than half of U.S. volume traded off-exchange." },
          { t: "Only on the New York Stock Exchange", why: "There are several exchanges and many other venues." },
          { t: "Only directly with the company", why: "After the IPO, investors trade with each other." } ] }
      ]
    },

    {
      id: "0.5",
      title: "Stocks vs bonds",
      needs: ["0.1"],
      hook: {
        q: "A lemonade stand. Option 1: own 10% of it. Option 2: lend it $100 at 5% a year. If the stand struggles, who gets paid first?",
        o: ["The owner", "The lender", "Both equally"],
        ans: 1,
        reveal: "The lender. Lenders are paid before owners. Owners get what's left over, which could be a lot or nothing."
      },
      cards: [
        {
          title: "Owning vs lending",
          body: "A stock is ownership: you share in the profits and losses, with no promised payment. A bond is a loan: the company or government promises to pay interest and to repay the amount borrowed on a set date. If a company fails, lenders are paid before owners."
        },
        {
          title: "Why the risk is different",
          body: "Bondholders have a promise and stand first in line, so a company's bonds are usually less risky than its stock. Stockholders take more risk, so they expect a higher return over time. Nothing is guaranteed, though, and bonds can lose value too.",
          scenario: "Owning 10% of the lemonade stand could pay off hugely in a hot summer or pay nothing in a rainy one. Lending $100 at 5% pays the same $5 a year either way, unless the stand can't pay."
        }
      ],
      practice: [
        { q: "A bond is best described as…", o: [
          { t: "A loan to a company or government that pays interest", ok: true, why: "Right." },
          { t: "A slice of ownership", why: "That's a stock." },
          { t: "A promise that a stock will rise", why: "Nothing promises a stock will rise." } ] },
        { q: "If a company goes bankrupt, who is generally paid first?", o: [
          { t: "Bondholders (lenders)", ok: true, why: "Right. Lenders come before owners." },
          { t: "Stockholders (owners)", why: "Owners are last in line." },
          { t: "Whoever bought most recently", why: "The order depends on the type of claim, not on timing." } ] },
        { q: "Why do investors expect a higher return from stocks than from bonds over time?", o: [
          { t: "Stocks carry more risk and have no promised payments", ok: true, why: "Right. More risk, so a higher expected return." },
          { t: "The government guarantees stocks", why: "No one guarantees stock returns." },
          { t: "Bonds never pay interest", why: "Paying interest is exactly what bonds do." } ] }
      ],
      explain: {
        prompt: "Explain the difference between a stock and a bond using the lemonade stand.",
        model: "Owning 10% of the stand (a stock) means sharing its profits or losses with no promise. Lending it $100 at 5% (a bond) means receiving interest and your money back on schedule, and being paid before the owners if it struggles.",
        checklist: ["Stock = ownership", "Bond = a loan with interest", "Lenders are paid before owners"]
      },
      mastery: [
        { q: "You lend a city $1,000 for 10 years at 4% a year. What do you own?", o: [
          { t: "A bond", ok: true, why: "Right. A loan that pays interest." },
          { t: "A stock", why: "You can't own a slice of a city. This is a loan." },
          { t: "Part of the city", why: "Lending doesn't make you an owner." } ] },
        { q: "Which one comes with promised payments?", o: [
          { t: "A bond", ok: true, why: "Right. Interest and repayment are promised." },
          { t: "A stock", why: "Stocks promise nothing." },
          { t: "Neither", why: "Bonds do promise payments, though the borrower can still fail to pay." } ] },
        { q: "A company's profits triple. Who benefits most?", o: [
          { t: "Its stockholders, because they own the profits", ok: true, why: "Right. Bondholders still receive the same promised interest." },
          { t: "Its bondholders, because their interest triples", why: "Bond interest is fixed in advance." },
          { t: "Neither", why: "The owners benefit." } ] },
        { q: "For the same company, which is usually riskier?", o: [
          { t: "Its stock", ok: true, why: "Right. No promise, and last in line." },
          { t: "Its bonds", why: "Bonds have a promise and stand ahead of stock." },
          { t: "They're always equally risky", why: "The promise and the order of payment make them different." } ] }
      ]
    },

    {
      id: "0.6",
      title: "Two ways to earn: price and dividends",
      needs: ["0.1", "0.5"],
      hook: {
        q: "A stock pays its owners a $1 dividend. Right after, does the stock price tend to stay the same, rise by $1, or fall by about $1?",
        o: ["Stay the same", "Rise by $1", "Fall by about $1"],
        ans: 2,
        reveal: "It tends to fall by about the dividend. The cash left the company and went to the owners."
      },
      cards: [
        {
          title: "Two ways shareholders earn",
          body: "Price change (a capital gain or loss): you sell for more or less than you paid. Dividends: some companies pay part of their profits to shareholders in cash. Total return = price change + dividends."
        },
        {
          title: "Dividends aren't free money",
          body: "When a company pays a dividend, cash leaves the company, so the company is worth about that much less. On the day the stock starts trading without the dividend (the ex-dividend date), the price typically drops by about the dividend amount. Many fast-growing companies pay no dividend and reinvest instead.",
          scenario: "A friend hands you $1 from the lemonade stand's cash box. You're $1 richer, and the stand is worth $1 less."
        }
      ],
      practice: [
        { q: "You buy a share at $50, receive $2 in dividends, and sell at $55. What is your total return in dollars?", o: [
          { t: "$7", ok: true, why: "Right. $5 price gain + $2 dividends." },
          { t: "$5", why: "That leaves out the dividends." },
          { t: "$2", why: "That leaves out the price gain." } ] },
        { q: "Does every company pay dividends?", o: [
          { t: "No. Many reinvest their profits instead", ok: true, why: "Right." },
          { t: "Yes, the law requires it", why: "No law requires dividends." },
          { t: "Only companies that are losing money", why: "Usually it's profitable companies that pay dividends." } ] },
        { q: "Right after a $1 dividend is paid out, the share price tends to…", o: [
          { t: "Drop by about $1", ok: true, why: "Right. The company is worth about $1 less per share." },
          { t: "Rise by $1", why: "Cash left the company, so it's worth less, not more." },
          { t: "Not change at all", why: "Other news can move it, but the dividend itself takes value out of the company." } ] }
      ],
      explain: {
        prompt: "Explain why a dividend isn't free money.",
        model: "The cash comes out of the company, so the company is worth about that much less and the share price tends to fall by roughly the dividend. The money just moved from the company's pocket to yours.",
        checklist: ["Cash leaves the company", "The price tends to drop by about the dividend", "Total return counts both price and dividends"]
      },
      mastery: [
        { q: "You buy at $20, receive $1 in dividends, and sell at $18. What is your total return?", o: [
          { t: "−$1", ok: true, why: "Right. −$2 on the price + $1 in dividends." },
          { t: "+$1", why: "The price fell $2, which outweighs the $1 dividend." },
          { t: "−$2", why: "Don't forget the $1 dividend." } ] },
        { q: "Total return equals…", o: [
          { t: "Price change plus dividends", ok: true, why: "Right." },
          { t: "Dividends only", why: "The price change counts too." },
          { t: "Price change only", why: "Dividends count too." } ] },
        { q: "Why might a fast-growing company pay no dividend?", o: [
          { t: "It reinvests its profits to grow the business", ok: true, why: "Right." },
          { t: "Dividends are illegal for growing companies", why: "There's no such rule." },
          { t: "It has no shareholders", why: "Every company with stock has shareholders." } ] },
        { q: "A company pays a $3 dividend on a $60 stock. Ignoring other news, right after the ex-dividend date the price is about…", o: [
          { t: "$57", ok: true, why: "Right. $60 − $3." },
          { t: "$63", why: "Paying out cash lowers the price." },
          { t: "$60", why: "The $3 left the company, so the price usually adjusts down." } ] }
      ]
    },

    {
      id: "0.7",
      title: "Risk, return and diversification",
      needs: ["0.6"],
      hook: {
        q: "Would you put all your savings into one sneaker drop, or spread it across many items?",
        o: ["One drop", "Spread it out", "It doesn't matter"],
        ans: 1,
        reveal: "Spreading it out (diversifying) means one bad drop can't wipe you out. Investors face the same choice."
      },
      cards: [
        {
          title: "Return and risk travel together",
          body: "Investments that can earn more can usually also lose more. Risk here means uncertainty: how widely the results can swing. No investment offers a high expected return with no risk. Anyone promising that is a red flag."
        },
        {
          title: "Diversification",
          body: "Owning many different investments means one company's bad news hurts you less. Diversification cuts the risk of any single company, but it can't remove the risk of the whole market falling.",
          scenario: "Ten umbrella shops all suffer in a drought. Umbrellas plus sunglasses balance each other out."
        }
      ],
      practice: [
        { q: "Someone promises you a “guaranteed 30% a year with zero risk.” What should you think?", o: [
          { t: "It's a red flag: return and risk go together", ok: true, why: "Right. High promised returns with no risk are a classic warning sign." },
          { t: "It's a great deal", why: "No legitimate investment offers that." },
          { t: "It's normal for stocks", why: "Stocks have no guaranteed return at all." } ] },
        { q: "Which portfolio is more diversified?", o: [
          { t: "20 companies across different industries", ok: true, why: "Right. Different industries don't all fall for the same reason." },
          { t: "20 technology companies", why: "Companies in the same industry often fall together." },
          { t: "One large company", why: "One company is no diversification at all." } ] },
        { q: "Diversification can remove…", o: [
          { t: "Much of the risk of any single company", ok: true, why: "Right." },
          { t: "All risk, including the whole market falling", why: "A market-wide drop hits almost everything." },
          { t: "No risk at all", why: "It does reduce single-company risk." } ] }
      ],
      explain: {
        prompt: "Explain diversification to a friend in one or two sentences.",
        model: "Don't put everything in one basket: owning many different investments means one bad outcome doesn't sink you. It cuts single-company risk, but not the risk that the whole market falls.",
        checklist: ["Spreading across many investments", "Reduces single-company risk", "Can't remove market-wide risk"]
      },
      mastery: [
        { q: "Ten umbrella shops, or umbrellas plus sunglasses: which is better diversified?", o: [
          { t: "Umbrellas plus sunglasses", ok: true, why: "Right. They do well in different weather." },
          { t: "Ten umbrella shops", why: "They all suffer in the same drought." },
          { t: "They're the same", why: "Ten of the same bet is still one bet." } ] },
        { q: "A higher expected return usually comes with…", o: [
          { t: "Higher risk", ok: true, why: "Right." },
          { t: "Lower risk", why: "Return and risk usually rise together." },
          { t: "A guarantee", why: "There are no guarantees." } ] },
        { q: "Owning shares in 500 large companies mostly protects you from…", o: [
          { t: "One company's bad news", ok: true, why: "Right." },
          { t: "A market-wide crash", why: "Diversification can't stop the whole market from falling." },
          { t: "Losing any money at all", why: "You can still lose money when the market falls." } ] },
        { q: "Which claim is a warning sign?", o: [
          { t: "“You can't lose”", ok: true, why: "Right. Every investment can lose value." },
          { t: "“Past results don't guarantee future returns”", why: "That's an honest, standard disclosure." },
          { t: "“Prices can go down as well as up”", why: "That's an honest warning, not a red flag." } ] }
      ]
    },

    {
      id: "1.1",
      title: "Bid, ask and the spread",
      needs: ["0.4"],
      hook: {
        q: "A trading screen shows a stock as 20.10 / 20.14. What do you think the two numbers mean?",
        o: ["Yesterday's price and today's price", "The best price you'd get if you sold, and the best price you'd pay if you bought", "The day's low and high"],
        ans: 1,
        reveal: "20.10 is the bid: the most anyone will pay you right now. 20.14 is the ask: the least anyone will sell to you for."
      },
      cards: [
        {
          title: "Two prices, not one",
          body: "The bid is the highest price a buyer is willing to pay right now. The ask (also called the offer) is the lowest price a seller will accept. If you sell immediately, you get the bid. If you buy immediately, you pay the ask.",
          scenario: "Concert tickets: the highest “want to buy” offer for a seat versus the lowest “for sale” listing for the same seat."
        },
        {
          title: "The spread",
          body: "The spread is the ask minus the bid. For 20.10 / 20.14 the spread is $0.04. Popular, heavily traded stocks have tight spreads, often a penny. Rarely traded stocks have wide spreads. The best bid and best ask across all U.S. exchanges together are called the National Best Bid and Offer (NBBO)."
        }
      ],
      practice: [
        { q: "The quote is 50.00 / 50.05. If you sell right now, you'll get about…", o: [
          { t: "$50.00, the bid", ok: true, why: "Right. Sellers receive the bid." },
          { t: "$50.05, the ask", why: "That's what buyers pay. Sellers receive the bid." },
          { t: "$50.025, the middle", why: "You trade at the bid or the ask, not the middle." } ] },
        { q: "What is the spread on 50.00 / 50.05?", o: [
          { t: "$0.05", ok: true, why: "Right. 50.05 − 50.00." },
          { t: "$50.05", why: "That's the ask, not the gap." },
          { t: "$100.05", why: "The spread is the difference, not the sum." } ] },
        { q: "Which stock is likely to have the tighter spread?", o: [
          { t: "A huge company traded millions of times a day", ok: true, why: "Right. Lots of buyers and sellers squeeze the gap." },
          { t: "A tiny company traded a few times a day", why: "Few traders means a wider gap between buyers and sellers." },
          { t: "Spreads are the same for every stock", why: "Spreads vary a lot with how actively a stock trades." } ] }
      ],
      explain: {
        prompt: "Explain what 20.10 / 20.14 means and what the spread is.",
        model: "20.10 is the bid: the most a buyer will pay right now, which you get if you sell. 20.14 is the ask: the least a seller will take, which you pay if you buy. The spread is 4 cents.",
        checklist: ["Bid = what you get if you sell", "Ask = what you pay if you buy", "Spread = ask − bid"]
      },
      mastery: [
        { q: "The quote is 12.40 / 12.43. You want to buy immediately. You pay about…", o: [
          { t: "$12.43", ok: true, why: "Right. Buyers pay the ask." },
          { t: "$12.40", why: "That's the bid, what sellers receive." },
          { t: "$12.415", why: "You trade at the bid or the ask, not the middle." } ] },
        { q: "The bid is…", o: [
          { t: "The highest price a buyer will pay right now", ok: true, why: "Right." },
          { t: "The lowest price a seller will accept", why: "That's the ask." },
          { t: "Yesterday's closing price", why: "The bid is live, right now." } ] },
        { q: "The quote is 8.00 / 8.20. What is the spread?", o: [
          { t: "$0.20", ok: true, why: "Right. 8.20 − 8.00." },
          { t: "$0.02", why: "Check the decimal: 8.20 − 8.00 is 20 cents." },
          { t: "$16.20", why: "The spread is the difference, not the sum." } ] },
        { q: "You buy at the ask and immediately sell at the bid. Ignoring fees, you…", o: [
          { t: "Lose the spread", ok: true, why: "Right. That's why the spread is a real cost of trading." },
          { t: "Break even", why: "You bought higher than you sold." },
          { t: "Earn the spread", why: "The trader on the other side earns it, not you." } ] }
      ]
    },

    {
      id: "1.2",
      title: "The best price across exchanges",
      needs: ["1.1"],
      hook: {
        q: "The same stock is offered at $20.15 on one exchange, $20.13 on another and $20.14 on a third. You buy right now through your app. What price should you expect?",
        o: ["Whatever the exchange your app happens to use is asking", "About $20.13, the best offer across all of them", "The average, about $20.14"],
        ans: 1,
        reveal: "U.S. rules link the exchanges, so you should get the best displayed price anywhere: $20.13 here. That best price is part of the National Best Bid and Offer."
      },
      cards: [
        {
          title: "One national best price",
          body: "The same stock trades on many exchanges at once. The National Best Bid and Offer (NBBO) is the highest bid and the lowest offer across all of them, combined into one quote that updates all day. If one exchange bids $20.10 and another $20.09, the best bid is $20.10. If one offers $20.13 and another $20.14, the best offer is $20.13.",
          scenario: "The same concert seat listed on three resale sites: the best deal is the lowest price on any of them, not just the site you happen to open."
        },
        {
          title: "Rules protect the best price",
          body: "U.S. rules generally stop a trade from happening at a worse price than the best displayed quote on another exchange; that's called a trade-through. Your broker also has a duty of best execution: to seek the best terms reasonably available for your order. The NBBO shows only the best prices and the shares offered there, so a big order may need more shares than the best price offers.",
          source: "SEC Regulation NMS, Rule 611 (Order Protection Rule); FINRA Rule 5310 (Best Execution)"
        }
      ],
      practice: [
        { q: "Exchange A quotes 30.05 / 30.09. Exchange B quotes 30.06 / 30.10. What is the national best bid?", o: [
          { t: "30.06", ok: true, why: "Right. The best bid is the highest bid on any exchange." },
          { t: "30.05", why: "That's the lower of the two bids. Sellers want the highest." },
          { t: "30.09", why: "That's an offer (ask), not a bid." } ] },
        { q: "Exchange A quotes 30.05 / 30.09. Exchange B quotes 30.06 / 30.10. What is the national best offer?", o: [
          { t: "30.09", ok: true, why: "Right. The best offer is the lowest ask on any exchange." },
          { t: "30.10", why: "That's the higher of the two offers. Buyers want the lowest." },
          { t: "30.06", why: "That's a bid, not an offer." } ] },
        { q: "What does the NBBO combine?", o: [
          { t: "The best bid and best offer across all U.S. exchanges", ok: true, why: "Right. One national best quote." },
          { t: "Every price traded so far today", why: "That's the day's trade history, not the best current quote." },
          { t: "The prices on the biggest exchange only", why: "It combines all U.S. exchanges, not just one." } ] }
      ],
      explain: {
        prompt: "Explain what the National Best Bid and Offer is and why it matters when you buy a stock.",
        model: "The NBBO is the highest bid and the lowest offer across all U.S. exchanges combined. When you buy, rules and your broker's duty of best execution mean you should get the best offer available anywhere, not just one exchange's price.",
        checklist: ["Best bid = the highest bid on any exchange", "Best offer = the lowest offer on any exchange", "You should get the best price available anywhere"]
      },
      mastery: [
        { q: "Three exchanges bid 15.20, 15.22 and 15.21. What is the national best bid?", o: [
          { t: "15.22", ok: true, why: "Right. The highest bid anywhere." },
          { t: "15.20", why: "That's the lowest bid." },
          { t: "15.21", why: "That's in the middle; the best bid is the highest." } ] },
        { q: "Three exchanges offer 15.25, 15.24 and 15.27. What is the national best offer?", o: [
          { t: "15.24", ok: true, why: "Right. The lowest offer anywhere." },
          { t: "15.27", why: "That's the highest offer." },
          { t: "15.25", why: "There's a lower offer at 15.24." } ] },
        { q: "What is a trade-through?", o: [
          { t: "A trade at a worse price than the best displayed quote on another exchange", ok: true, why: "Right. U.S. rules generally prevent this." },
          { t: "A trade that passes through two brokers", why: "It's about price, not how many firms handle it." },
          { t: "A trade made after the market closes", why: "That's after-hours trading." } ] },
        { q: "The NBBO is 40.00 / 40.02 with only 100 shares offered at 40.02. You buy 1,000 shares immediately. What should you expect?", o: [
          { t: "Some shares at 40.02 and the rest at higher prices", ok: true, why: "Right. The best price only has 100 shares; the rest come from higher offers." },
          { t: "All 1,000 at 40.02, guaranteed", why: "Only 100 shares are offered at 40.02." },
          { t: "All 1,000 at 40.00", why: "40.00 is the bid, the selling side." } ] }
      ]
    },

    {
      id: "1.3",
      title: "Market orders and limit orders",
      needs: ["1.1"],
      hook: {
        q: "The screen shows $50.00 and you tap \"buy\" with a market order. A second later it fills. At what price?",
        o: ["Exactly $50.00, the price on the screen", "At the best price available when the order arrives, which may differ a little", "At the day's average price"],
        ans: 1,
        reveal: "A market order says \"fill me now at the best price available.\" It's almost certain to fill, but the price can differ from what you saw, especially in fast or thinly traded markets."
      },
      cards: [
        {
          title: "Market order: now, at the best available price",
          body: "A market order buys or sells immediately at the best price available. It's very likely to fill, but the price isn't guaranteed: the quote can move before your order arrives, and a big order can use up the best price and fill at worse ones. The gap between the price you expected and the price you got is called slippage.",
          scenario: "Telling a friend at a concert: \"Get me a T-shirt, whatever it costs.\""
        },
        {
          title: "Limit order: your price or better",
          body: "A limit order sets the most you'll pay to buy, or the least you'll accept to sell. It fills only at that price or better, so it protects your price, but it may fill only partly or not at all if the market never reaches it. A buy limit below the ask waits in line with the other bids.",
          scenario: "\"Get me a T-shirt, but not for more than $30.\""
        }
      ],
      practice: [
        { q: "Which order is most likely to fill right away?", o: [
          { t: "A market order", ok: true, why: "Right. It takes the best price available now." },
          { t: "A buy limit order well below the ask", why: "That waits until a seller comes down to its price." },
          { t: "Both are equally likely", why: "A limit below the market may not fill at all." } ] },
        { q: "The ask is $25.40. You place a buy limit order at $25.00. What happens?", o: [
          { t: "It waits until a seller will sell at $25.00 or less", ok: true, why: "Right. Your limit is below the ask, so it rests with the bids." },
          { t: "It fills now at $25.40", why: "That's above your limit; a limit order never pays more than its price." },
          { t: "It fills now at $25.00", why: "Nobody is selling at $25.00 yet." } ] },
        { q: "What does a limit order guarantee?", o: [
          { t: "Your price or better, if it fills", ok: true, why: "Right. It protects the price, not the fill." },
          { t: "That it will fill", why: "It may never fill if the market doesn't reach your price." },
          { t: "The fastest possible fill", why: "Market orders are the fast ones." } ] }
      ],
      explain: {
        prompt: "Explain the difference between a market order and a limit order.",
        model: "A market order fills right away at the best price available, but the price isn't guaranteed. A limit order sets the worst price you'll accept, so it protects your price, but it might fill only partly or not at all.",
        checklist: ["Market: fills right away", "Market: price not guaranteed", "Limit: sets your price, may not fill"]
      },
      mastery: [
        { q: "You need to sell immediately, whatever happens. Which order fits?", o: [
          { t: "A market order", ok: true, why: "Right. It fills now at the best available bid." },
          { t: "A sell limit far above the bid", why: "That waits for a buyer to come up to your price." },
          { t: "A buy limit order", why: "That's an order to buy, not sell." } ] },
        { q: "A sell limit order at $40 can fill at…", o: [
          { t: "$40 or higher", ok: true, why: "Right. A sell limit is the least you'll accept." },
          { t: "$40 or lower", why: "That would sell below your limit." },
          { t: "Only exactly $40, never better", why: "Limits fill at your price or better." } ] },
        { q: "What is slippage?", o: [
          { t: "The gap between the price you expected and the price you got", ok: true, why: "Right. Market orders can slip in fast or thin markets." },
          { t: "A fee your broker charges", why: "Slippage is a price difference, not a fee." },
          { t: "The time an order waits in line", why: "Waiting isn't slippage; price difference is." } ] },
        { q: "The quote is 10.00 / 10.05 and you place a buy limit at 10.05. What happens?", o: [
          { t: "It can fill right away, because your limit reaches the ask", ok: true, why: "Right. A limit at or through the ask is marketable." },
          { t: "It must wait for the price to drop", why: "Your limit already matches the ask." },
          { t: "It's rejected", why: "It's a normal order." } ] }
      ]
    },

    {
      id: "1.4",
      title: "How a market maker earns",
      needs: ["1.1"],
      hook: {
        q: "A fruit stall buys apples from farmers at $1.00 and sells them to shoppers at $1.10, all day long. How does it make money?",
        o: ["By betting that apple prices will rise", "By earning the 10-cent gap, over and over", "By charging an entry fee"],
        ans: 1,
        reveal: "The gap. That's exactly how a market maker earns: buying at its bid and selling at its ask, many times a day."
      },
      cards: [
        {
          title: "Earning the spread",
          body: "A market maker quotes both a bid and an ask and trades with whoever shows up. Each time it buys at its bid and later sells at its ask, it earns the spread. It makes money from many trades and the spread, not from guessing where prices go. Banks' trading desks make markets for their clients; under the Volcker Rule, U.S. banks generally can't trade just to bet the bank's own money."
        },
        {
          title: "Inventory risk and better-informed traders",
          body: "While the stall holds apples, it's exposed: if a huge harvest floods the market overnight, the apples it holds are suddenly worth less. That's inventory risk. Market makers keep inventory small and lean their prices: if they hold too much, they lower both bid and ask to sell more and buy less. They also watch out for traders who know more than they do. Trading with better-informed traders, and losing, is called adverse selection.",
          scenario: "Frost news breaks. A trader who heard first buys every apple the stall has at its old $1.10 price, before the stall raises its prices."
        }
      ],
      practice: [
        { q: "A stall quotes 1.00 / 1.10 and trades 50 apples each way. Ignoring price changes, it earns about…", o: [
          { t: "$5.00 (50 × $0.10)", ok: true, why: "Right. 50 round trips × 10 cents." },
          { t: "$0.10", why: "That's the spread on one apple. It traded 50 each way." },
          { t: "$55", why: "That's total sales, not what it earned." } ] },
        { q: "The stall is holding far more apples than it wants. What should it do with its prices?", o: [
          { t: "Lower both its bid and ask, to sell more and buy less", ok: true, why: "Right. That's leaning the quotes." },
          { t: "Raise both", why: "That attracts more sellers and fewer buyers, so apples pile up." },
          { t: "Stop quoting forever", why: "Then it can't earn the spread at all." } ] },
        { q: "Frost news means apples will be scarce. A trader who heard first buys all the stall's apples at its old $1.10 ask. This is…", o: [
          { t: "Adverse selection: trading with someone who knows more", ok: true, why: "Right. The stall sold below the new value." },
          { t: "Earning the spread", why: "The stall sold below what apples were now worth, so it lost on those trades." },
          { t: "Diversification", why: "Diversification is about owning many things. This is about information." } ] }
      ],
      explain: {
        prompt: "Explain how a market maker makes money, and one risk it faces.",
        model: "It buys at its bid and sells at its ask, earning the spread many times a day. Its main risk is inventory: if prices move while it's holding apples, or a better-informed trader picks it off, it can lose more than the spread.",
        checklist: ["Earns the spread", "From many trades, not from betting on direction", "Names inventory risk or adverse selection"]
      },
      mastery: [
        { q: "Why do market makers want lots of trades?", o: [
          { t: "They earn a small spread on each one", ok: true, why: "Right." },
          { t: "Each trade is a bet on direction", why: "They're paid for providing trades, not for picking direction." },
          { t: "More trades always mean less risk", why: "Big one-sided trading can pile up inventory and raise risk." } ] },
        { q: "A market maker holds almost no apples, and lots of buyers want to buy from it. To slow its selling, it would…", o: [
          { t: "Raise its ask", ok: true, why: "Right. A higher ask means fewer buyers take it." },
          { t: "Lower its ask", why: "That would attract even more buyers." },
          { t: "Lower its bid", why: "That slows its buying, but it's running out of apples, so it wants to buy more, not less." } ] },
        { q: "Inventory risk means…", o: [
          { t: "Losing money because prices move while you hold inventory", ok: true, why: "Right." },
          { t: "Running out of shelf space", why: "It's about price moves, not storage." },
          { t: "Paying tax on inventory", why: "It's about price moves, not tax." } ] },
        { q: "Which best describes a bank's market-making desk?", o: [
          { t: "It stands ready to trade with clients and earns the spread while managing risk", ok: true, why: "Right." },
          { t: "It bets the bank's money on its favourite stocks", why: "Under the Volcker Rule, U.S. banks generally can't do that." },
          { t: "It sets the official price for the whole market", why: "No single firm sets the market price." } ] }
      ]
    },

    {
      id: "1.5",
      title: "Agency vs principal",
      needs: ["1.4"],
      hook: {
        q: "A sneaker reseller can find you a pair from another seller for a $10 fee, or sell you a pair from their own closet. Which one is taking a risk on the sneakers?",
        o: ["Finding you a pair for a fee", "Selling you a pair from their own closet", "Neither"],
        ans: 1,
        reveal: "Selling from their own closet means they bought the sneakers first and carried the risk that prices fall. That's acting as principal. Finding you a pair for a fee is acting as agent."
      },
      cards: [
        {
          title: "Agency: finding the other side",
          body: "Acting as agent, a broker finds someone to take the other side of your trade and charges a fee or commission. The broker never owns the shares, so it takes no price risk. Its job is to get you a good price.",
          scenario: "A sneaker reseller finds you a pair from another seller and charges $10 for the service."
        },
        {
          title: "Principal: trading from your own book",
          body: "Acting as principal, a dealer trades with you from its own inventory, as a market maker does. It earns the spread or a markup and takes the risk that the price moves while it holds the position. Banks' desks do both: they work clients' orders as agent, and they make markets or take on large blocks as principal to serve clients. Trade confirmations must say which capacity the firm acted in.",
          scenario: "The reseller sells you a pair from their own closet: they bought it earlier and carried the risk that prices fell.",
          source: "SEC Rule 10b-10 (trade confirmations disclose whether the firm acted as agent or principal)"
        }
      ],
      practice: [
        { q: "A broker finds a seller for the shares you want and charges a commission, never owning them. That's…", o: [
          { t: "Acting as agent", ok: true, why: "Right. It found the other side for a fee." },
          { t: "Acting as principal", why: "A principal trades from its own inventory." },
          { t: "Proprietary betting", why: "No one is betting here; the broker is matching you with a seller." } ] },
        { q: "A dealer sells you shares from its own inventory. That's…", o: [
          { t: "Acting as principal", ok: true, why: "Right. It's the other side of your trade." },
          { t: "Acting as agent", why: "An agent finds someone else to trade with you." },
          { t: "An IPO", why: "An IPO is a company selling new shares." } ] },
        { q: "In an agency trade, who takes the price risk on the shares?", o: [
          { t: "Not the broker: it never owns them", ok: true, why: "Right. The client and the other side carry the risk." },
          { t: "The broker", why: "An agent doesn't own the shares, so it isn't exposed to their price." },
          { t: "The stock exchange", why: "Exchanges don't own the shares being traded." } ] }
      ],
      explain: {
        prompt: "Explain the difference between acting as agent and acting as principal.",
        model: "An agent finds the other side of a client's trade and charges a commission, never owning the shares, so it takes no price risk. A principal trades with the client from its own inventory, earning a spread or markup and taking the risk that the price moves while it holds the position.",
        checklist: ["Agent: finds the other side for a fee", "Principal: trades from its own inventory", "The principal takes price risk; the agent doesn't"]
      },
      mastery: [
        { q: "Which earns money mainly from a commission?", o: [
          { t: "An agent", ok: true, why: "Right. The commission is its fee for finding the other side." },
          { t: "A principal", why: "A principal earns a spread or markup, and takes risk." },
          { t: "A shareholder", why: "Shareholders earn from price changes and dividends." } ] },
        { q: "A bank buys a fund's 1 million shares itself, then sells them over the next few days. How did it act?", o: [
          { t: "As principal, taking the risk that the price moves", ok: true, why: "Right. It owned the shares in between." },
          { t: "As agent", why: "It bought the shares itself rather than finding another buyer." },
          { t: "As neither", why: "Buying for its own book is acting as principal." } ] },
        { q: "Does serving clients as principal mean the bank is betting on the market's direction?", o: [
          { t: "No: trading from inventory to serve clients is market making, not a directional bet", ok: true, why: "Right. The risk is a side effect of serving clients, and banks manage it down." },
          { t: "Yes, always", why: "Principal trading for clients is different from betting on direction." },
          { t: "Yes, so U.S. banks are banned from it", why: "U.S. rules allow market making for clients; they limit trading just to bet the bank's own money." } ] },
        { q: "Why might a client prefer that a broker act as agent?", o: [
          { t: "The broker isn't on the other side of the trade, so its job is just to find the best price", ok: true, why: "Right. There's no inventory of its own to sell you." },
          { t: "Agency trades are always cheaper", why: "Not always; a principal's quote can be competitive too." },
          { t: "Agents guarantee a better price", why: "Agents seek the best price but can't guarantee it." } ] }
      ]
    },

    {
      id: "1.6",
      title: "Liquidity and big orders",
      needs: ["1.4"],
      hook: {
        q: "The night before a show, you could easily sell 1 concert ticket at $120. What happens if you try to sell 500 tickets that night?",
        o: ["You sell all 500 at $120", "You'd have to drop the price to find enough buyers", "The price rises because you have more"],
        ans: 1,
        reveal: "Only so many buyers want tickets at $120. To sell 500 you'd keep lowering the price to reach more buyers. A big order does the same thing to a stock's price."
      },
      cards: [
        {
          title: "Liquidity: trading without moving the price",
          body: "A liquid market lets you buy or sell quickly without moving the price much. Signs of liquidity: tight spreads, lots of shares offered at each price (called depth), and heavy daily trading. Big companies' shares are usually very liquid; small companies' shares, houses and collectibles are much less so.",
          scenario: "Selling one concert ticket at the going price is easy: the market can absorb it."
        },
        {
          title: "Big orders walk the book",
          body: "Only so many shares are offered at the best price. A large buy order uses them up and moves on to higher offers, so the price you pay climbs; a large sell order pushes down through the bids. That's market impact. Traders reduce it by splitting big orders into smaller pieces over time or by finding a large buyer or seller off-exchange. Liquidity can also dry up suddenly in a panic, when everyone wants to sell at once.",
          scenario: "Selling 500 tickets the night before the show: after the first buyers, you have to cut your price to find more."
        }
      ],
      practice: [
        { q: "Which is usually the most liquid?", o: [
          { t: "Shares of a huge, heavily traded company", ok: true, why: "Right. Many buyers and sellers, tight spreads, lots of depth." },
          { t: "A rare painting", why: "Finding a buyer can take months, and the price can swing a lot." },
          { t: "Shares of a tiny company that trades a few times a day", why: "Few traders means wide spreads and little depth." } ] },
        { q: "Sellers offer 100 shares at $10.00 and 400 more at $10.05. You buy 300 shares immediately. What happens?", o: [
          { t: "100 fill at $10.00 and 200 at $10.05", ok: true, why: "Right. The order uses up the best price, then moves to the next." },
          { t: "All 300 fill at $10.00", why: "Only 100 shares are offered at $10.00." },
          { t: "Nothing fills", why: "There are enough shares offered; they're just at two prices." } ] },
        { q: "What is market impact?", o: [
          { t: "The price moving because of your own order", ok: true, why: "Right. Big orders push the price against themselves." },
          { t: "News that affects the whole market", why: "That's market news, not your order's impact." },
          { t: "A fee charged for trading", why: "Impact is a price effect, not a fee." } ] }
      ],
      explain: {
        prompt: "Explain what liquidity is and why a large order can move a stock's price.",
        model: "Liquidity is how easily you can buy or sell without moving the price. Only so many shares are offered at the best price, so a large order uses them up and has to trade at worse prices, which moves the price.",
        checklist: ["Liquidity: trading easily without moving the price", "Only so many shares at the best price", "A big order trades at worse prices and moves it"]
      },
      mastery: [
        { q: "Which is a sign of a liquid stock?", o: [
          { t: "A tight spread with lots of shares at each price", ok: true, why: "Right. Tight and deep means easy to trade." },
          { t: "A wide spread and very little trading", why: "That's a sign of an illiquid stock." },
          { t: "A very high share price", why: "Share price says nothing about liquidity." } ] },
        { q: "Why do big funds split large orders into smaller pieces over time?", o: [
          { t: "To reduce how much their own trading moves the price", ok: true, why: "Right. Smaller pieces use less of the available depth at once." },
          { t: "Because exchanges cap orders at 100 shares", why: "There's no such cap; it's about market impact." },
          { t: "To pay more commission", why: "Nobody wants to pay more commission; it's about impact." } ] },
        { q: "In a market panic, what often happens to liquidity?", o: [
          { t: "It dries up: buyers step back and spreads widen", ok: true, why: "Right. Liquidity is often scarcest exactly when people want it most." },
          { t: "It increases sharply", why: "Panics usually reduce the number of willing buyers." },
          { t: "It stays exactly the same", why: "Liquidity changes with market conditions." } ] },
        { q: "Buyers bid for 200 shares at $8.00 and 300 at $7.95. You sell 400 shares immediately. Your average price is about…", o: [
          { t: "$7.975", ok: true, why: "Right. 200 at $8.00 and 200 at $7.95 average $7.975." },
          { t: "$8.00", why: "Only 200 shares were bid at $8.00." },
          { t: "$7.95", why: "The first 200 sold at $8.00." } ] }
      ]
    },

    {
      id: "1.7",
      title: "The Volcker Rule",
      needs: ["1.5"],
      hook: {
        q: "A trader at a big U.S. bank is sure a stock will soar and wants to buy $50 million of it for the bank, just to profit if it rises. No client asked for it. Is that allowed today?",
        o: ["Yes: picking winning stocks is what bank traders do", "No: that's proprietary trading, which U.S. banks generally can't do", "Only if the trader is very confident"],
        ans: 1,
        reveal: "Since the Volcker Rule, U.S. banks generally can't trade just to bet their own money on prices. They can still buy and sell to serve clients, as market makers do."
      },
      cards: [
        {
          title: "Serving clients, not betting the bank's money",
          body: "Proprietary trading means a firm trading only to profit for itself from price moves, with no client involved. The Volcker Rule, part of the 2010 Dodd-Frank Act passed after the 2008 financial crisis, generally bans U.S. banks and the companies connected to them from proprietary trading. The idea: banks that hold government-insured deposits shouldn't gamble with them. It's named after Paul Volcker, a former chair of the Federal Reserve.",
          scenario: "A grocery store earns by selling food to its shoppers, not by betting its cash on whether the price of eggs will rise.",
          source: "Bank Holding Company Act section 13, added by section 619 of the Dodd-Frank Act (2010); rules adopted 2013, amended 2019 and 2020"
        },
        {
          title: "What banks can still do",
          body: "The rule keeps the activities that serve clients or reduce risk: market making (holding inventory so clients can trade, sized to what clients are expected to want), underwriting new securities, hedging the bank's own risks, and trading U.S. government bonds. It also limits banks' stakes in hedge funds and private equity funds. Telling market making from betting is hard, so big banks report measurements of every trading desk. Hedge funds aren't banks, so they can still trade for their own profit.",
          scenario: "The store can keep its shelves stocked for shoppers and insure a delivery against breaking, but it can't hoard eggs as a bet on prices."
        }
      ],
      practice: [
        { q: "A bank trader buys shares only because they think the price will rise; no client is involved. That's…", o: [
          { t: "Proprietary trading", ok: true, why: "Right. Trading just to profit for the bank itself." },
          { t: "Market making", why: "Market making serves clients who want to trade." },
          { t: "Underwriting", why: "Underwriting helps a company sell new securities." } ] },
        { q: "Which can a U.S. bank still do under the Volcker Rule?", o: [
          { t: "Make markets so clients can trade", ok: true, why: "Right. Serving clients from inventory is allowed." },
          { t: "Bet its own money on price moves", why: "That's proprietary trading, which is banned for banks." },
          { t: "Nothing: banks can't trade at all", why: "Banks still trade to serve clients and hedge their risks." } ] },
        { q: "Why did lawmakers stop banks from proprietary trading?", o: [
          { t: "Banks hold government-insured deposits, so they shouldn't gamble with them", ok: true, why: "Right. Taxpayers stand behind those deposits." },
          { t: "To make stock prices go up", why: "The rule is about banks' risk, not stock prices." },
          { t: "Because all trading for profit is illegal", why: "Hedge funds and others can still trade for profit; the ban is on banks." } ] }
      ],
      explain: {
        prompt: "Explain what the Volcker Rule bans and what it still lets banks do.",
        model: "It bans U.S. banks from proprietary trading: trading just to profit for themselves from price moves, with no client involved. Banks can still make markets for clients, underwrite new securities and hedge their own risks, because those serve clients or reduce risk.",
        checklist: ["Bans proprietary trading: betting the bank's own money", "Still allows market making for clients", "Also allows hedging and underwriting"]
      },
      mastery: [
        { q: "A bank keeps some shares in inventory because its clients buy and sell that stock every day. Under the Volcker Rule, that's…", o: [
          { t: "Allowed market making, sized to what clients are expected to want", ok: true, why: "Right. Inventory to serve clients is the point of the exemption." },
          { t: "Banned proprietary trading", why: "It's there for clients, not to bet on the price." },
          { t: "Allowed only if the shares rise", why: "Whether it's allowed doesn't depend on the price." } ] },
        { q: "Which firm can still trade purely for its own profit?", o: [
          { t: "A hedge fund that isn't part of a bank", ok: true, why: "Right. The rule covers banks and the companies connected to them." },
          { t: "A U.S. bank that holds customer deposits", why: "That's exactly who the rule covers." },
          { t: "Neither of them", why: "Hedge funds outside banks aren't covered." } ] },
        { q: "A bank buys a contract that pays off if the bonds it holds fall in value. Why is that allowed?", o: [
          { t: "It's hedging: it reduces the bank's risk", ok: true, why: "Right. Hedging the bank's own risks is allowed." },
          { t: "It's proprietary trading, which is allowed", why: "Proprietary trading is banned; this is a hedge." },
          { t: "It isn't allowed", why: "Hedging the bank's own risks is one of the exemptions." } ] },
        { q: "Why is the Volcker Rule hard to enforce?", o: [
          { t: "Market making and hedging can look a lot like betting from the outside", ok: true, why: "Right. That's why regulators measure each desk's activity." },
          { t: "Nobody keeps records of bank trades", why: "Banks keep detailed records and report desk measurements." },
          { t: "It only applies one day a year", why: "It applies all the time." } ] }
      ]
    },

    {
      id: "1.8",
      title: "Who's who on a trading desk",
      needs: ["1.5"],
      hook: {
        q: "A bank's trading floor has hundreds of people at screens. What are most of them doing?",
        o: ["All of them are buying and selling for the bank", "Different jobs: looking after clients, pricing trades, working orders, writing research", "Mostly watching the news"],
        ans: 1,
        reveal: "Only some of them are traders. Others look after clients, work clients' orders through the day or write research. Like a restaurant: not everyone is the chef."
      },
      cards: [
        {
          title: "Sales and traders",
          body: "Salespeople look after a list of clients, such as investment funds and pension plans: they share trade ideas, explain what's happening in the market and take clients' orders. Traders price and carry out those trades and manage the desk's inventory and risk, often making markets as principal. A salesperson asks, \"Where would you buy 50,000 shares?\" and the trader answers with a price.",
          scenario: "In a restaurant, the host knows the regulars and passes on what they want; the chef decides how to make it and what it costs."
        },
        {
          title: "Sales traders and research",
          body: "Sales traders sit between the two, mainly on stock desks: they work clients' orders through the day, often as agent, and keep clients updated on the order and the market. Research analysts study companies and industries and publish views, such as buy or sell ratings and price targets. Rules keep research separate from the bank's deal-making, so analysts' views aren't bent to win business. Behind the desk, other teams check risk and settle the trades.",
          scenario: "The server carries orders to the kitchen and keeps the table updated; the food critic writes reviews the whole town reads.",
          source: "FINRA Rule 2241 (research analysts and research reports)"
        }
      ],
      practice: [
        { q: "Who looks after a list of clients, shares ideas and takes their orders?", o: [
          { t: "A salesperson", ok: true, why: "Right. Sales covers the clients." },
          { t: "A trader", why: "Traders price and carry out the trades and manage the risk." },
          { t: "A research analyst", why: "Analysts study companies and publish views." } ] },
        { q: "Who prices trades and manages the desk's inventory and risk?", o: [
          { t: "A trader", ok: true, why: "Right. The trader runs the desk's book." },
          { t: "A salesperson", why: "Sales looks after clients and passes on their orders." },
          { t: "A research analyst", why: "Analysts publish research; they don't run the desk's risk." } ] },
        { q: "A research analyst's main job is to…", o: [
          { t: "Study companies and publish views on them", ok: true, why: "Right. Ratings, price targets and reports." },
          { t: "Carry out clients' trades", why: "That's the traders and sales traders." },
          { t: "Approve the bank's loans", why: "That's credit, a different part of the bank." } ] }
      ],
      explain: {
        prompt: "Name the main roles on a trading desk (sales, trader, sales trader, research) and what each one does.",
        model: "Salespeople look after clients, sharing ideas and taking their orders. Traders price and carry out the trades and manage the desk's risk. Sales traders work clients' orders through the day and keep them updated. Research analysts study companies and publish their views.",
        checklist: ["Sales: look after clients and take their orders", "Traders: price trades and manage the desk's risk", "Sales traders: work clients' orders through the day", "Research: study companies and publish views"]
      },
      mastery: [
        { q: "A fund manager wants a trade idea about oil companies and then wants to place an order. Who usually takes the call?", o: [
          { t: "Their salesperson at the bank", ok: true, why: "Right. Sales covers the client and brings the order to the desk." },
          { t: "The research analyst, who also executes it", why: "Analysts publish research; they don't take orders." },
          { t: "The bank's settlement team", why: "Settlement happens after the trade." } ] },
        { q: "A client wants 200,000 shares bought carefully through the day, with updates on how it's going. Who usually works that order?", o: [
          { t: "A sales trader", ok: true, why: "Right. Working orders and updating clients is their job." },
          { t: "A research analyst", why: "Analysts don't work orders." },
          { t: "The company whose shares are being bought", why: "The company isn't involved in the trade." } ] },
        { q: "Why is research kept separate from the bank's deal-making?", o: [
          { t: "So analysts' views aren't bent to win business for the bank", ok: true, why: "Right. Investors need research they can trust." },
          { t: "So analysts can trade on their research first", why: "That would be a conflict, not a reason for separation." },
          { t: "Because research is kept secret", why: "Research is published to clients." } ] },
        { q: "Which statement about a trading floor is true?", o: [
          { t: "Only some people are traders; others cover clients, work orders or write research", ok: true, why: "Right. It's a team with different jobs." },
          { t: "Everyone on it is a trader", why: "That's the misconception this lesson fixes." },
          { t: "Nobody trades; it's all research", why: "Traders are a core part of the desk." } ] }
      ]
    },

    {
      id: "1.9",
      title: "Settlement: T+1",
      needs: ["1.3"],
      hook: {
        q: "You buy 10 shares on a Monday morning and your app shows them right away. When do the cash and the shares actually change hands for good?",
        o: ["The instant you tap buy", "One business day later: on Tuesday", "A week later"],
        ans: 1,
        reveal: "Since 28 May 2024, most U.S. stock trades settle one business day after the trade: \"T+1\". Your app shows the trade at once, but the swap of cash for shares becomes final the next business day."
      },
      cards: [
        {
          title: "Trade date and settlement date",
          body: "The trade date (T) is when your order fills: the price is locked in and you're committed. Settlement is when the cash and the shares actually change hands and the trade becomes final. For most U.S. stocks, ETFs and company bonds, that's one business day later, called T+1. Weekends and market holidays don't count, so a trade on Friday settles on Monday.",
          scenario: "Buying a used car: you agree the price and pay today, and the title is transferred to you tomorrow.",
          source: "SEC Rule 15c6-1, amended to T+1 from 28 May 2024"
        },
        {
          title: "Why faster settlement matters",
          body: "Until a trade settles, each side is exposed to the risk that the other fails to pay or deliver. A clearinghouse stands in the middle of most U.S. stock trades, guaranteeing them and collecting collateral from brokers to cover that risk. Shorter settlement means less risk piling up and less collateral tied up. The U.S. went from five business days to three in 1995, to two in 2017 and to one in 2024.",
          scenario: "When a friend owes you money, the sooner they pay you back, the less can go wrong in between."
        }
      ],
      practice: [
        { q: "You buy shares on a Wednesday (no holidays that week). When does the trade settle?", o: [
          { t: "Thursday", ok: true, why: "Right. T+1 is one business day later." },
          { t: "Wednesday, the instant you buy", why: "The price is locked in, but settlement comes a business day later." },
          { t: "Friday", why: "That would be T+2, the old rule." } ] },
        { q: "What happens at settlement?", o: [
          { t: "The cash and the shares change hands and the trade becomes final", ok: true, why: "Right. That's settlement." },
          { t: "The price is agreed", why: "The price is agreed on the trade date." },
          { t: "Your order is sent to the exchange", why: "That happens before the trade, not at settlement." } ] },
        { q: "You buy shares on a Friday (no holidays). When does the trade settle?", o: [
          { t: "Monday", ok: true, why: "Right. Weekends aren't business days." },
          { t: "Saturday", why: "Saturday isn't a business day." },
          { t: "Friday", why: "Settlement is one business day after the trade." } ] }
      ],
      explain: {
        prompt: "Explain what settlement is and what T+1 means.",
        model: "Settlement is when the cash and the shares actually change hands and the trade becomes final. T+1 means it happens one business day after the trade date, when the price was agreed, so a trade on Monday settles on Tuesday and a trade on Friday settles on Monday.",
        checklist: ["Settlement: cash and shares change hands for good", "T+1: one business day after the trade date", "The price is agreed on the trade date"]
      },
      mastery: [
        { q: "You trade on a Thursday, and Friday is a market holiday. When does the trade settle?", o: [
          { t: "Monday", ok: true, why: "Right. Holidays and weekends don't count as business days." },
          { t: "Friday", why: "Friday is a holiday, so it isn't a business day." },
          { t: "Thursday", why: "Settlement is one business day after the trade." } ] },
        { q: "Why does faster settlement reduce risk?", o: [
          { t: "There's less time for one side to fail to pay or deliver", ok: true, why: "Right. Less time, less exposure." },
          { t: "Prices can't move after the trade", why: "Prices still move; the trade price is already locked in." },
          { t: "It removes all trading fees", why: "Settlement speed doesn't remove fees." } ] },
        { q: "Since when have most U.S. stock trades settled T+1?", o: [
          { t: "28 May 2024", ok: true, why: "Right. Before that it was T+2, from 2017." },
          { t: "1995", why: "1995 was the move from T+5 to T+3." },
          { t: "Always", why: "Settlement used to take longer: T+5, then T+3, then T+2." } ] },
        { q: "Who stands in the middle of most U.S. stock trades, guaranteeing them until they settle?", o: [
          { t: "A clearinghouse", ok: true, why: "Right. It collects collateral from brokers to cover the risk." },
          { t: "The company whose shares are traded", why: "The company isn't part of everyday trading." },
          { t: "The SEC", why: "The SEC writes and enforces rules; it doesn't guarantee trades." } ] }
      ]
    },

    {
      id: "1.10",
      title: "Trading pauses and circuit breakers",
      needs: ["1.6"],
      hook: {
        q: "On 9 March 2020, the S&P 500 fell 7% within minutes of the open. What happened next?",
        o: ["Trading carried on non-stop", "All U.S. stock trading paused for 15 minutes", "The market closed for a week"],
        ans: 1,
        reveal: "A 7% fall triggers a market-wide circuit breaker: a 15-minute pause across U.S. stock markets. It fired four times that March, as the pandemic hit."
      },
      cards: [
        {
          title: "Market-wide circuit breakers",
          body: "If the S&P 500 falls 7% below the previous day's close, U.S. stock trading pauses for 15 minutes (Level 1); at 13% it pauses for another 15 minutes (Level 2). Those two pauses only happen until 3:25 p.m. Eastern time; after that, trading carries on. A 20% fall (Level 3) stops trading for the rest of the day, at any time. The pause gives people time to take in the news and lets buyers come back.",
          scenario: "A referee stops the game for a few minutes when it's getting out of hand, so everyone can calm down.",
          source: "U.S. market-wide circuit breaker rules (e.g. NYSE Rule 7.12); first adopted after the October 1987 crash"
        },
        {
          title: "Single-stock pauses",
          body: "Each stock also has price bands around its average price over the last five minutes, under the Limit Up-Limit Down plan. If a stock hits a band and doesn't come back inside it within 15 seconds, its trading pauses for 5 minutes. For most large companies' stocks above $3 the band is 5%, widening to 10% in the last 25 minutes of the day; it's wider for others. Exchanges can also halt a stock while big news, such as a takeover, comes out. The plan grew out of the 2010 Flash Crash.",
          scenario: "A ticket site pauses sales for a few minutes when prices suddenly jump, so a glitch or a panic doesn't set the price."
        }
      ],
      practice: [
        { q: "The S&P 500 is down 7% from yesterday's close at 10:30 a.m. What happens?", o: [
          { t: "A 15-minute pause across the U.S. stock market", ok: true, why: "Right. That's a Level 1 circuit breaker." },
          { t: "Trading stops for the rest of the day", why: "That's Level 3, at a 20% fall." },
          { t: "Nothing: that's a normal day", why: "A 7% fall triggers a pause." } ] },
        { q: "The S&P 500 is down 20% from yesterday's close. What happens?", o: [
          { t: "Trading stops for the rest of the day", ok: true, why: "Right. Level 3 ends trading for the day, at any time." },
          { t: "A 15-minute pause", why: "That's Levels 1 and 2, at 7% and 13%." },
          { t: "A 5-minute pause for one stock", why: "That's a single-stock pause." } ] },
        { q: "A stock hits its price band and stays there for 15 seconds. What happens?", o: [
          { t: "Trading in that stock pauses for 5 minutes", ok: true, why: "Right. A single-stock pause." },
          { t: "The whole market stops", why: "Market-wide halts depend on the S&P 500, not one stock." },
          { t: "The stock is removed from the exchange", why: "It's a short pause, not a delisting." } ] }
      ],
      explain: {
        prompt: "Explain what circuit breakers and trading pauses are, and why markets use them.",
        model: "Circuit breakers pause all U.S. stock trading for 15 minutes when the S&P 500 falls 7% or 13% from the previous close, and stop it for the day at 20%. Single stocks also pause for 5 minutes if their price moves too far too fast. The pauses give people time to take in news and let buyers come back, so a panic doesn't feed on itself.",
        checklist: ["Market-wide pauses at big S&P 500 falls (7%, 13%, 20%)", "Single stocks pause when they move too far too fast", "Why: time to take in news and calm a panic"]
      },
      mastery: [
        { q: "The S&P 500 falls 13% at 3:40 p.m. Eastern. What happens?", o: [
          { t: "Trading carries on: Level 1 and 2 pauses only happen until 3:25 p.m.", ok: true, why: "Right. Only a 20% fall stops trading that late." },
          { t: "A 15-minute pause", why: "After 3:25 p.m., Levels 1 and 2 don't pause trading." },
          { t: "Trading stops for the rest of the day", why: "That takes a 20% fall." } ] },
        { q: "The 7%, 13% and 20% falls are measured from…", o: [
          { t: "The S&P 500's close the previous trading day", ok: true, why: "Right. Each day starts from yesterday's close." },
          { t: "That day's opening price", why: "They're measured from the previous close." },
          { t: "The index's all-time high", why: "They're measured from the previous close." } ] },
        { q: "Why do markets pause trading in a crash?", o: [
          { t: "To give people time to take in news and let buyers come back", ok: true, why: "Right. A pause can stop panic feeding on itself." },
          { t: "To stop prices from ever falling", why: "Prices can still fall after a pause." },
          { t: "So exchanges can charge extra fees", why: "Pauses are about orderly markets, not fees." } ] },
        { q: "Which event led to the first market-wide circuit breakers in the U.S.?", o: [
          { t: "The October 1987 crash", ok: true, why: "Right. They were adopted the following year." },
          { t: "The 2008 financial crisis", why: "They already existed by then." },
          { t: "The 2020 pandemic", why: "They were used in 2020, but adopted long before." } ] }
      ]
    },

    {
      id: "2.1",
      title: "The accounting equation",
      needs: ["0.1"],
      hook: {
        q: "Lily puts $1,000 of her savings into a new lemonade stand, so the stand has $1,000 in cash. On the stand's books, whose money is that $1,000?",
        o: ["Nobody's: it's just cash", "Lily's: it's her equity, the owner's share", "The bank's"],
        ans: 1,
        reveal: "Every dollar a business has came from somewhere: from its owners (equity) or from lenders (liabilities). Cash $1,000 = Lily's equity $1,000. That's the accounting equation."
      },
      cards: [
        {
          title: "Assets = Liabilities + Equity",
          body: "Assets are what a business owns or controls: cash, lemons, a cart. Liabilities are what it owes to others: a loan, unpaid bills. Equity is the owners' share: the money they put in plus profits kept in the business. The accounting equation says Assets = Liabilities + Equity, because everything the business has was paid for either with borrowed money or with the owners' money.",
          scenario: "Lily's stand: cash $1,000 = her equity $1,000. If she also borrows $200 from her uncle, cash is $1,200 = liabilities $200 + equity $1,000.",
          source: "SEC, Beginners' Guide to Financial Statements (the balance sheet: what a company owns and owes at a point in time)"
        },
        {
          title: "Why it always balances",
          body: "Every transaction changes at least two amounts, so the equation stays true. Buy $300 of lemons on credit: assets rise $300 (the lemons) and liabilities rise $300 (money owed to the grocer). Pay the grocer: cash falls $300 and the debt falls $300. The balance sheet lists assets, liabilities and equity at one moment. It balances because of how the equation works, not because accountants force it.",
          scenario: "Like a scale that stays level: whatever is added on one side, a matching amount goes somewhere else."
        }
      ],
      practice: [
        { q: "Which is an asset of Lily's stand?", o: [
          { t: "The cash in its cash box", ok: true, why: "Right. Cash is something the stand owns." },
          { t: "The $300 it owes the grocer", why: "Money owed is a liability." },
          { t: "Lily's ownership stake", why: "The owner's share is equity." } ] },
        { q: "A business has assets of $1,500 and liabilities of $300. What is its equity?", o: [
          { t: "$1,200", ok: true, why: "Right. Equity = assets − liabilities = $1,500 − $300." },
          { t: "$1,800", why: "That adds them; equity is assets minus liabilities." },
          { t: "$300", why: "That's the liabilities." } ] },
        { q: "Lily's stand buys $300 of lemons on credit. What happens?", o: [
          { t: "Assets and liabilities both rise by $300", ok: true, why: "Right. Lemons in, and $300 owed to the grocer." },
          { t: "Assets rise and equity falls", why: "Buying on credit adds a debt, not a loss for the owner." },
          { t: "Nothing changes until the grocer is paid", why: "The stand has the lemons and owes the money right away." } ] }
      ],
      explain: {
        prompt: "Explain the accounting equation and why it always balances.",
        model: "Assets = Liabilities + Equity: what a business owns equals what it owes to lenders plus the owners' share. Everything it has was paid for with borrowed money or the owners' money, and every transaction changes the two sides by the same amount, so it always balances.",
        checklist: ["Assets = Liabilities + Equity", "Everything was funded by lenders or owners", "Each transaction keeps both sides equal"]
      },
      mastery: [
        { q: "A business has assets of $5,000 and equity of $3,500. What are its liabilities?", o: [
          { t: "$1,500", ok: true, why: "Right. Liabilities = assets − equity." },
          { t: "$8,500", why: "That adds them; liabilities are assets minus equity." },
          { t: "$3,500", why: "That's the equity." } ] },
        { q: "Lily pays the grocer the $300 she owes. What happens?", o: [
          { t: "Cash and liabilities both fall by $300", ok: true, why: "Right. Less cash, and no more debt to the grocer." },
          { t: "Cash falls and equity rises", why: "Paying a debt doesn't add to the owner's share." },
          { t: "Liabilities rise", why: "Paying a bill reduces what's owed." } ] },
        { q: "Why does the balance sheet always balance?", o: [
          { t: "Every transaction changes the two sides of the equation by the same amount", ok: true, why: "Right. It's built into the equation." },
          { t: "Accountants adjust the numbers until it does", why: "That's the misconception this lesson fixes." },
          { t: "Because assets always equal cash", why: "Assets include much more than cash." } ] },
        { q: "What is equity?", o: [
          { t: "The owners' share: assets minus liabilities", ok: true, why: "Right. What's left for the owners." },
          { t: "The company's cash", why: "Cash is an asset." },
          { t: "Money owed to the bank", why: "That's a liability." } ] }
      ]
    },

    {
      id: "2.2",
      title: "Assets, liabilities and equity",
      needs: ["2.1"],
      hook: {
        q: "Lily's stand owns a $400 cart she'll use for years and $50 of lemons she'll use this week. Should the balance sheet list them the same way?",
        o: ["Yes: they're both just things she owns", "No: both are assets, but the lemons are current and the cart is long-term", "Neither belongs on the balance sheet"],
        ans: 1,
        reveal: "Both are assets, but balance sheets split them by time. Current assets turn into cash or get used up within a year; long-term assets last longer. Liabilities are split the same way."
      },
      cards: [
        {
          title: "Sorting the balance sheet",
          body: "Assets are things the business owns or controls that should bring future benefit: cash, inventory (goods to sell), money customers owe it (receivables) and equipment. Liabilities are amounts it owes: unpaid bills to suppliers (payables), wages owed and loans. Equity is the owners' share: money they put in plus profits kept in the business (retained earnings). Not everything valuable is an asset on the books: a loyal following the business built itself, or a talented employee, isn't recorded.",
          scenario: "Lily's cash box, lemons and cart are assets; the $300 she owes the grocer is a liability; her $1,000 plus profits kept in the stand is equity.",
          source: "SEC, Beginners' Guide to Financial Statements"
        },
        {
          title: "Current vs long-term",
          body: "Balance sheets split assets and liabilities by time. Current assets are expected to become cash or be used up within a year: cash, receivables, inventory. Long-term assets last longer, like equipment and buildings. Current liabilities are due within a year, like supplier bills and wages; long-term liabilities are due later, like a five-year loan. Comparing the two current groups shows whether bills coming due can be paid.",
          scenario: "The lemons will be squeezed this week; the cart will roll for years. Next week's grocer bill is current; a five-year loan from her uncle is long-term."
        }
      ],
      practice: [
        { q: "Money customers owe the business for things it has already sold is…", o: [
          { t: "An asset (accounts receivable)", ok: true, why: "Right. The business expects to collect it." },
          { t: "A liability", why: "The business is owed this money; it doesn't owe it." },
          { t: "Equity", why: "It's an amount owed to the business, not the owners' share." } ] },
        { q: "Which is a current liability?", o: [
          { t: "A supplier bill due next month", ok: true, why: "Right. Owed, and due within a year." },
          { t: "A loan due in five years", why: "That's a long-term liability." },
          { t: "A delivery van", why: "That's a long-term asset." } ] },
        { q: "Lily's stand has a loyal following that's worth a lot to her. Is it recorded as an asset?", o: [
          { t: "No: value the stand built up itself isn't recorded", ok: true, why: "Right. Valuable isn't the same as on the books." },
          { t: "Yes, at whatever Lily thinks it's worth", why: "Value the stand built up itself isn't recorded, whatever Lily thinks it's worth." },
          { t: "Yes, as a liability", why: "A following isn't something owed." } ] }
      ],
      explain: {
        prompt: "Explain the difference between assets, liabilities and equity, and what makes an item \"current\".",
        model: "Assets are what the business owns or controls, like cash, inventory and equipment. Liabilities are what it owes, like supplier bills and loans. Equity is the owners' share: the money they put in plus profits kept. Current items are turned into cash, used up or due within a year.",
        checklist: ["Assets: what it owns or controls", "Liabilities: what it owes", "Equity: the owners' share", "Current: within a year"]
      },
      mastery: [
        { q: "A bakery's oven, expected to last ten years, is…", o: [
          { t: "A long-term asset", ok: true, why: "Right. Owned, and used for many years." },
          { t: "A current asset", why: "Current assets are used up or turned into cash within a year." },
          { t: "A liability", why: "The bakery owns the oven." } ] },
        { q: "Wages the business owes its staff for last week are…", o: [
          { t: "A current liability", ok: true, why: "Right. Owed, and due soon." },
          { t: "A long-term asset", why: "Money owed to staff is a liability." },
          { t: "Equity", why: "Wages owed are owed to staff, not part of the owners' share." } ] },
        { q: "Profits the business has kept rather than paid out to its owners appear in…", o: [
          { t: "Equity, as retained earnings", ok: true, why: "Right. Kept profits add to the owners' share." },
          { t: "Liabilities", why: "Kept profits aren't owed to anyone outside." },
          { t: "Nowhere on the balance sheet", why: "They're part of equity." } ] },
        { q: "Current assets are $8,000 and current liabilities are $5,000. What does that suggest?", o: [
          { t: "It has more coming in within a year than it owes within a year", ok: true, why: "Right. A cushion for bills coming due." },
          { t: "It can't pay its bills", why: "Its current assets exceed its current liabilities." },
          { t: "It has no long-term debt", why: "These figures say nothing about long-term debt." } ] }
      ]
    },

    {
      id: "2.3",
      title: "The income statement",
      needs: ["2.1"],
      hook: {
        q: "Lily sells $500 of lemonade. The lemons cost her $300. How much did the stand make?",
        o: ["$500: that's what came in", "$200: sales minus the cost of the lemons", "$800"],
        ans: 1,
        reveal: "$500 is revenue: everything the stand sold. Profit is what's left after costs: $500 − $300 = $200. The income statement walks down from one to the other."
      },
      cards: [
        {
          title: "From revenue to profit",
          body: "The income statement shows how a business performed over a period, such as a year or a quarter. It starts with revenue (sales), subtracts the cost of the goods sold to reach gross profit, then subtracts operating costs such as wages and rent to reach operating profit. After interest and taxes comes net income, the \"bottom line\". Revenue is not profit: a company can sell a lot and still lose money.",
          scenario: "Lily: revenue $500, minus lemons $300 = gross profit $200. She paid a friend $50 to help, so operating profit is $150.",
          source: "SEC, Beginners' Guide to Financial Statements"
        },
        {
          title: "Down to the bottom line",
          body: "Below operating profit, the business subtracts interest on its loans and then income taxes; what's left is net income. Net income kept in the business adds to equity on the balance sheet, as retained earnings. Unlike the balance sheet, a snapshot at one moment, the income statement covers a stretch of time, more like a video of the year.",
          scenario: "Lily's stand: operating profit $150, interest on her uncle's loan $10, tax $35, so net income is $105, and her equity grows by $105."
        }
      ],
      practice: [
        { q: "What's at the very top of an income statement?", o: [
          { t: "Revenue", ok: true, why: "Right. Sales come first; costs are taken off below." },
          { t: "Net income", why: "Net income is the bottom line." },
          { t: "Cash", why: "Cash is on the balance sheet and the cash flow statement." } ] },
        { q: "Revenue is $800 and the cost of goods sold is $500. What's gross profit?", o: [
          { t: "$300", ok: true, why: "Right. $800 − $500." },
          { t: "$1,300", why: "That adds them; gross profit is revenue minus the cost of goods sold." },
          { t: "$800", why: "That's revenue." } ] },
        { q: "Which is true?", o: [
          { t: "A company can have high revenue and still lose money", ok: true, why: "Right. If costs are higher than sales." },
          { t: "Revenue is the same as profit", why: "Profit is what's left after costs." },
          { t: "Net income is at the top of the income statement", why: "It's at the bottom." } ] }
      ],
      explain: {
        prompt: "Explain how an income statement gets from revenue to net income.",
        model: "It starts with revenue, the sales for the period. It subtracts the cost of the goods sold to get gross profit, then operating costs like wages and rent to get operating profit, then interest and taxes. What's left is net income, the bottom line. Revenue isn't profit until all the costs are taken off.",
        checklist: ["Starts with revenue (sales)", "Subtracts costs step by step", "Ends with net income, the bottom line"]
      },
      mastery: [
        { q: "Revenue is $1,000, the cost of goods sold is $600, and wages and rent are $250. What's operating profit?", o: [
          { t: "$150", ok: true, why: "Right. $1,000 − $600 − $250." },
          { t: "$400", why: "That's gross profit; operating costs come off too." },
          { t: "$1,850", why: "That adds everything; costs are subtracted." } ] },
        { q: "Operating profit is $150, interest is $10 and taxes are $35. What's net income?", o: [
          { t: "$105", ok: true, why: "Right. $150 − $10 − $35." },
          { t: "$150", why: "Interest and taxes still come off." },
          { t: "$195", why: "Interest and taxes are subtracted, not added." } ] },
        { q: "Where does net income kept in the business end up on the balance sheet?", o: [
          { t: "In equity, as retained earnings", ok: true, why: "Right. It grows the owners' share." },
          { t: "In liabilities", why: "Kept profit isn't owed to anyone outside." },
          { t: "Nowhere", why: "It adds to equity." } ] },
        { q: "How is the income statement different from the balance sheet?", o: [
          { t: "It covers a period of time; the balance sheet is a snapshot at one moment", ok: true, why: "Right. A video versus a photo." },
          { t: "They're the same report", why: "They show different things." },
          { t: "The income statement only shows cash", why: "It shows revenue and costs, which aren't the same as cash." } ] }
      ]
    },

    {
      id: "2.4",
      title: "Accrual accounting",
      needs: ["2.3"],
      hook: {
        q: "Lily sells $100 of lemonade to the school PTA in June, but the PTA pays in July. In which month does the stand count the $100 as revenue?",
        o: ["July, when the cash arrives", "June, when the lemonade was sold", "Never, because it was on credit"],
        ans: 1,
        reveal: "Under accrual accounting, revenue counts when it's earned, when the lemonade is delivered, not when the cash arrives. June gets the $100 of revenue; until July the stand has a $100 receivable."
      },
      cards: [
        {
          title: "Earned, not received",
          body: "Accrual accounting records revenue when it's earned (the goods or service are delivered) and costs when they're incurred to earn it, whenever the cash moves. A sale on credit is revenue now, plus an asset called accounts receivable until the customer pays. Lemons used this month are a cost this month, even if the grocer is paid next month; until then the bill is accounts payable. Companies reporting under U.S. accounting rules (GAAP) use accrual accounting.",
          scenario: "Lily's June: revenue $500 (including $100 the PTA pays in July), cost of lemons $300 (the grocer is paid in July), so June's profit is $200.",
          source: "FASB Conceptual Framework (Concepts Statement No. 8); SEC, Beginners' Guide to Financial Statements"
        },
        {
          title: "Profit isn't cash",
          body: "Because of accruals, profit and cash can differ a lot in the short run. In June, Lily's stand earned $200 of profit while collecting $400 in cash and still owing the grocer $300. In July it pays the grocer and collects from the PTA, so cash falls $200. Over the two months cash is up $200, matching the profit. Counting only cash in and out is simpler but can make a business look better or worse than it is in any one month.",
          scenario: "A gym that sells a one-year membership in January has all the cash in January, but earns it month by month through the year."
        }
      ],
      practice: [
        { q: "Under accrual accounting, when is revenue recorded?", o: [
          { t: "When it's earned, as the goods or services are delivered", ok: true, why: "Right. Not when the cash happens to arrive." },
          { t: "When the cash arrives", why: "That's cash-basis accounting." },
          { t: "Only at the end of each year", why: "It's recorded in the period it's earned." } ] },
        { q: "A customer buys on credit. Until they pay, the business records…", o: [
          { t: "Accounts receivable, an asset", ok: true, why: "Right. Money it expects to collect." },
          { t: "Nothing at all", why: "The sale and the amount owed are both recorded." },
          { t: "A liability", why: "The customer owes the business, not the other way round." } ] },
        { q: "Lemons are used in June but paid for in July. When is their cost recorded?", o: [
          { t: "June, when they were used to make the sales", ok: true, why: "Right. Costs match the revenue they helped earn." },
          { t: "July, when they're paid for", why: "That's cash-basis timing." },
          { t: "Never", why: "The cost is real; it's recorded when incurred." } ] }
      ],
      explain: {
        prompt: "Explain accrual accounting and why profit isn't the same as cash.",
        model: "Accrual accounting records revenue when it's earned and costs when they're incurred, not when cash changes hands. So a sale on credit counts as revenue now even though the cash comes later, and the profit in a period can be very different from the cash that came in.",
        checklist: ["Revenue counts when earned, not when cash arrives", "Costs count when incurred to earn it", "So profit and cash can differ"]
      },
      mastery: [
        { q: "A gym sells a $1,200 one-year membership on 1 January, paid up front. How much revenue does it record in January?", o: [
          { t: "$100: it's earned month by month", ok: true, why: "Right. $1,200 ÷ 12 months." },
          { t: "$1,200: the cash arrived in January", why: "Cash arrived, but the service is delivered over the year." },
          { t: "$0", why: "One month of the service was delivered in January." } ] },
        { q: "Until the gym provides the months it was paid for, the unearned cash is…", o: [
          { t: "A liability: it still owes the service (deferred revenue)", ok: true, why: "Right. It shrinks as each month is delivered." },
          { t: "Revenue", why: "It isn't earned yet." },
          { t: "Equity", why: "It's owed to the members as service." } ] },
        { q: "A business reports a big profit, but its cash fell. Can both be true?", o: [
          { t: "Yes: sales on credit and other timing gaps can make profit and cash differ", ok: true, why: "Right. Profit isn't cash." },
          { t: "No: profit always equals the change in cash", why: "Accruals make them differ." },
          { t: "Only if there's fraud", why: "Timing differences are normal." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Profit is the cash I made.\"", ok: true, why: "Right. Profit and cash can differ because of timing." },
          { t: "\"Revenue counts when it's earned.\"", why: "That's true under accrual accounting." },
          { t: "\"A sale on credit creates a receivable.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "2.5",
      title: "The cash flow statement",
      needs: ["2.4"],
      hook: {
        q: "Over the summer, Lily's stand made $105 of profit, yet its cash went from $0 to $905. Where did the extra cash come from?",
        o: ["It must be a mistake", "Her own $1,000 and her uncle's $200 loan brought cash in, and the cart used some", "The stand sold more than it recorded"],
        ans: 1,
        reveal: "Cash moves for three kinds of reasons: running the business (operating), buying or selling long-term assets (investing) and raising or paying back money (financing). The cash flow statement sorts every dollar into one of the three."
      },
      cards: [
        {
          title: "Three sections",
          body: "The cash flow statement shows the actual cash that came in and went out over a period, sorted into three sections. Operating: cash from running the business, like customers paying, and suppliers, wages, interest and taxes being paid. Investing: cash spent on or received from long-term assets, like buying equipment (capital expenditure, or capex). Financing: cash from or to the people who fund the business, like borrowing, repaying loans, owners putting money in and dividends paid out.",
          scenario: "Lily's summer: operating +$105, investing −$400 for her cart, financing +$1,200 ($1,000 of her own money plus her uncle's $200 loan). Her cash went from $0 to $905.",
          source: "FASB ASC 230 (statement of cash flows); SEC, Beginners' Guide to Financial Statements"
        },
        {
          title: "Not the income statement again",
          body: "The income statement measures profit with accruals; the cash flow statement tracks cash only. Most companies start the operating section from net income and adjust it, adding back costs that used no cash and allowing for changes in receivables, inventory and payables. Investing and financing cash never shows up in profit: borrowing $200 brings in cash but isn't income, and buying a cart uses cash but isn't an expense right away. Investors watch operating cash flow because it's harder to dress up than profit.",
          scenario: "A company can report a profit while its cash shrinks, or a loss while a new loan fills its bank account. Only the cash flow statement shows which."
        }
      ],
      practice: [
        { q: "Lily's stand borrows $200 from her uncle. Which section of the cash flow statement?", o: [
          { t: "Financing", ok: true, why: "Right. Borrowing is money from the people who fund the business." },
          { t: "Operating", why: "Borrowing isn't part of selling lemonade." },
          { t: "Investing", why: "Investing is buying or selling long-term assets." } ] },
        { q: "A café buys a new espresso machine for cash. Which section?", o: [
          { t: "Investing", ok: true, why: "Right. A long-term asset: capital expenditure." },
          { t: "Operating", why: "The machine lasts years; it isn't a day-to-day cost." },
          { t: "Financing", why: "Financing is about lenders and owners." } ] },
        { q: "Customers pay a shop for goods it sold. Which section?", o: [
          { t: "Operating", ok: true, why: "Right. Cash from running the business." },
          { t: "Investing", why: "Selling everyday goods isn't selling a long-term asset." },
          { t: "Financing", why: "Customers aren't funding the business." } ] }
      ],
      explain: {
        prompt: "Explain the three sections of a cash flow statement and how it differs from the income statement.",
        model: "It shows the actual cash in and out, in three sections: operating (running the business, like customers paying and suppliers being paid), investing (buying or selling long-term assets like equipment) and financing (borrowing, repaying, owners putting money in and dividends paid out). Unlike the income statement, it tracks cash, not accrual profit.",
        checklist: ["Operating: cash from running the business", "Investing: long-term assets bought or sold", "Financing: loans, owners' money, dividends", "It tracks cash, not profit"]
      },
      mastery: [
        { q: "A company pays a dividend to its shareholders. Which section?", o: [
          { t: "Financing", ok: true, why: "Right. Cash returned to the owners." },
          { t: "Operating", why: "Dividends aren't a cost of running the business." },
          { t: "Investing", why: "No long-term asset is bought or sold." } ] },
        { q: "A company sells an old warehouse for cash. Which section?", o: [
          { t: "Investing", ok: true, why: "Right. Selling a long-term asset." },
          { t: "Operating", why: "Warehouses aren't what it sells day to day." },
          { t: "Financing", why: "The buyer isn't a lender or owner." } ] },
        { q: "How can a company's cash rise in a year when it made a loss?", o: [
          { t: "It may have borrowed or raised money, which is financing cash, not income", ok: true, why: "Right. Cash and profit are different things." },
          { t: "It can't: a loss always means less cash", why: "Financing and timing can add cash despite a loss." },
          { t: "Losses are added to cash", why: "Losses aren't cash coming in." } ] },
        { q: "Which statement is true?", o: [
          { t: "The cash flow statement tracks actual cash; the income statement uses accruals", ok: true, why: "Right. That's why they differ." },
          { t: "The cash flow statement repeats the income statement", why: "That's the misconception this lesson fixes." },
          { t: "Borrowing money counts as revenue", why: "Borrowing is financing cash, not revenue." } ] }
      ]
    },

    {
      id: "2.6",
      title: "Why profit isn't cash",
      needs: ["2.4", "2.5"],
      hook: {
        q: "A toy maker posts record profits as holiday orders pour in, yet in November it can't pay its staff. How is that possible?",
        o: ["It isn't: profitable companies always have cash", "Its cash is tied up in toys on shelves and money stores still owe it", "Profits are paid out to the owners the same day"],
        ans: 1,
        reveal: "Profit is counted when sales are earned; cash arrives when customers pay. In between, cash sits in inventory and receivables. A growing, profitable business can run out of cash."
      },
      cards: [
        {
          title: "Working capital ties up cash",
          body: "Working capital is the money tied up in running the business day to day: inventory waiting to be sold and receivables waiting to be collected, minus payables the business hasn't paid yet. When inventory or receivables grow, cash is tied up, so operating cash flow comes in below profit. When payables grow, the business is holding on to its suppliers' cash for now, so operating cash flow comes in above profit.",
          scenario: "Lily's June: profit $200, but the PTA still owed $100 (−$100 of cash) and she hadn't paid the grocer $300 (+$300). June's cash rose $400. In July both were settled and cash fell $200."
        },
        {
          title: "Profitable, but out of cash",
          body: "So a profitable company can run out of cash, especially when it's growing fast: each new sale on credit needs stock bought now and is paid for later. That's why lenders and investors check operating cash flow, not just profit, and watch how many days customers take to pay. A business that keeps reporting profits while its operating cash flow stays weak deserves a closer look.",
          scenario: "A wholesaler doubles its sales. It must buy twice the stock now, while customers pay in 60 days. Profits soar as the bank account empties."
        }
      ],
      practice: [
        { q: "Receivables rose by $50 this year. Compared with profit, operating cash flow is…", o: [
          { t: "$50 lower: that cash hasn't been collected yet", ok: true, why: "Right. More owed to you means less cash in hand." },
          { t: "$50 higher", why: "Rising receivables tie up cash." },
          { t: "The same", why: "Receivables change the timing of cash." } ] },
        { q: "Payables rose by $30. Compared with profit, operating cash flow is…", o: [
          { t: "$30 higher: those bills haven't been paid yet", ok: true, why: "Right. The cash is still in the business, for now." },
          { t: "$30 lower", why: "Unpaid bills keep cash in the business." },
          { t: "The same", why: "Payables change the timing of cash." } ] },
        { q: "Can a profitable company run out of cash?", o: [
          { t: "Yes, if its cash is tied up in inventory and receivables", ok: true, why: "Right. Profit isn't cash." },
          { t: "No, profit always means cash", why: "That's the misconception this lesson fixes." },
          { t: "Only if it's breaking the law", why: "It's a timing problem, not a legal one." } ] }
      ],
      explain: {
        prompt: "Explain why a profitable company can still run out of cash.",
        model: "Profit counts sales when they're earned, but cash only comes in when customers pay. If cash is tied up in inventory waiting to be sold and in money customers still owe, while bills and wages must be paid now, the company can run short of cash even though it's profitable, especially when it's growing fast.",
        checklist: ["Profit counts sales when earned; cash comes when paid", "Cash gets tied up in inventory and receivables", "Bills still have to be paid now"]
      },
      mastery: [
        { q: "Net income is $100. Receivables rose $40, inventory rose $20 and payables rose $10. Roughly what's operating cash flow?", o: [
          { t: "$50", ok: true, why: "Right. $100 − $40 − $20 + $10." },
          { t: "$170", why: "Rising receivables and inventory reduce cash flow." },
          { t: "$100", why: "Working capital changes move cash away from profit." } ] },
        { q: "A fast-growing company sells mostly on 90-day credit. What's the cash risk?", o: [
          { t: "It pays for stock and wages now but collects 90 days later, so cash can run short", ok: true, why: "Right. Growth eats cash." },
          { t: "None: fast growth always brings in cash", why: "Growth on credit ties cash up." },
          { t: "Its profit will be too high", why: "The risk is cash, not reported profit." } ] },
        { q: "Which would raise operating cash flow without changing profit?", o: [
          { t: "Getting customers to pay faster", ok: true, why: "Right. Lower receivables, more cash." },
          { t: "Raising prices", why: "That changes profit." },
          { t: "Buying more inventory", why: "That ties up more cash." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"A profitable company can't run out of cash.\"", ok: true, why: "Right. It can, if cash is tied up in working capital." },
          { t: "\"Rising receivables tie up cash.\"", why: "That's true." },
          { t: "\"Unpaid supplier bills keep cash in the business for now.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "2.7",
      title: "Depreciation",
      needs: ["2.3", "2.5"],
      hook: {
        q: "Sunny Cup Coffee buys a $250,000 roaster that will last five years. Should the whole $250,000 count as a cost in year one?",
        o: ["Yes: it was paid for in year one", "No: spread it over the five years it's used, $50,000 a year", "No: equipment never counts as a cost"],
        ans: 1,
        reveal: "The roaster earns money for five years, so its cost is spread over them: that's depreciation. Year one shows a $50,000 cost, even though all $250,000 of cash left at the start."
      },
      cards: [
        {
          title: "Spreading the cost",
          body: "Depreciation spreads the cost of a long-term asset, like a machine or a van, over the years it's expected to be used. The simplest method, straight-line, charges (cost − expected leftover value) ÷ years of use as an expense each year. On the balance sheet the asset's value falls by that amount each year. It's a planned share of the cost used up, not a measure of what the asset could be sold for.",
          scenario: "Sunny Cup's $250,000 roaster, five years, nothing left at the end: $50,000 of depreciation a year. After year one, the balance sheet shows it at $200,000.",
          source: "FASB ASC 360 (property, plant and equipment)"
        },
        {
          title: "A cost that uses no cash this year",
          body: "The cash left when the roaster was bought, shown as capital expenditure in the investing section. Each year's depreciation is a real cost that lowers profit, but no cash leaves that year, so the cash flow statement adds it back to net income in the operating section. Depreciation isn't a savings fund set aside for the next roaster, and it isn't the fall in the roaster's market price.",
          scenario: "Sunny Cup's year one: depreciation of $50,000 lowers profit and is added back in operating cash flow; the $250,000 appears once, in investing."
        }
      ],
      practice: [
        { q: "A $40,000 van will last 4 years and be worth nothing at the end. What's the straight-line depreciation each year?", o: [
          { t: "$10,000", ok: true, why: "Right. $40,000 ÷ 4." },
          { t: "$40,000", why: "That's the whole cost in one year." },
          { t: "$160,000", why: "Divide by the years; don't multiply." } ] },
        { q: "Does depreciation use cash in the year it's recorded?", o: [
          { t: "No: the cash left when the asset was bought", ok: true, why: "Right. Depreciation spreads a cost already paid." },
          { t: "Yes, the same amount", why: "No cash moves when depreciation is recorded." },
          { t: "Yes, double the amount", why: "No cash moves when depreciation is recorded." } ] },
        { q: "Where does the cash spent on a new machine show up?", o: [
          { t: "In the investing section, as capital expenditure", ok: true, why: "Right. Once, when it's bought." },
          { t: "In the operating section, as depreciation", why: "Depreciation isn't a cash payment." },
          { t: "In financing", why: "Financing is about lenders and owners." } ] }
      ],
      explain: {
        prompt: "Explain what depreciation is and why it's a cost that uses no cash this year.",
        model: "Depreciation spreads the cost of a long-term asset over the years it's used, so each year carries part of the cost as an expense that lowers profit. The cash left when the asset was bought, so the yearly depreciation lowers profit without any cash going out, which is why the cash flow statement adds it back.",
        checklist: ["Spreads an asset's cost over its useful life", "Lowers profit each year", "The cash left when the asset was bought"]
      },
      mastery: [
        { q: "Sunny Cup's $250,000 roaster lasts five years with nothing left. What's its value on the balance sheet after two years?", o: [
          { t: "$150,000", ok: true, why: "Right. $250,000 − 2 × $50,000." },
          { t: "$200,000", why: "That's after one year." },
          { t: "$250,000", why: "Depreciation lowers its book value each year." } ] },
        { q: "Why does the cash flow statement add depreciation back to net income?", o: [
          { t: "It lowered profit, but no cash left this year", ok: true, why: "Right. The cash went out when the asset was bought." },
          { t: "Because depreciation is a source of new cash", why: "It doesn't bring cash in; it just used none this year." },
          { t: "Because it was counted twice by mistake", why: "Adding it back is how cash flow is worked out from profit." } ] },
        { q: "Is depreciation money set aside to buy the next machine?", o: [
          { t: "No: it's an accounting cost; no cash is set aside", ok: true, why: "Right. That's a common misconception." },
          { t: "Yes, it's kept in a separate bank account", why: "No account is funded by depreciation." },
          { t: "Yes, by law", why: "There's no such requirement." } ] },
        { q: "A machine's resale price falls sharply this year. Does depreciation track that?", o: [
          { t: "No: depreciation follows a plan for spreading cost, not market prices", ok: true, why: "Right. It isn't a market value estimate." },
          { t: "Yes: depreciation is the fall in market price", why: "That's the misconception." },
          { t: "Only for cars", why: "The same rule applies to all equipment." } ] }
      ]
    },

    {
      id: "2.8",
      title: "How the three statements link",
      needs: ["2.5", "2.7"],
      hook: {
        q: "Sunny Cup earned $60,000 of net income in year one. Where else does that $60,000 show up?",
        o: ["Nowhere else: each statement stands alone", "In equity on the balance sheet, and at the top of operating cash flow", "Only in the bank account"],
        ans: 1,
        reveal: "Net income links all three statements: it ends the income statement, starts operating cash flow and adds to retained earnings in equity. The statements are one connected system."
      },
      cards: [
        {
          title: "Five links",
          body: "Five links tie the statements together. (1) Net income ends the income statement, starts operating cash flow and adds to retained earnings. (2) Depreciation lowers profit, is added back in operating cash flow and lowers the asset's value on the balance sheet. (3) Capital expenditure is cash out in investing and adds to long-term assets. (4) Borrowing or repaying debt is financing cash and changes liabilities; interest on it is a cost in profit. (5) Changes in receivables, inventory and payables on the balance sheet adjust operating cash flow.",
          scenario: "Sunny Cup's year one, in $ thousands: net income 60 goes to equity and operating cash flow; depreciation 50 is added back and the roaster goes from 250 to 200; capex 250 is in investing; the 200 loan is in financing and liabilities; working capital up 10 trims operating cash flow to 100."
        },
        {
          title: "Cash ties out",
          body: "Operating, investing and financing cash flows add up to the change in cash, and the ending cash matches the cash on the balance sheet. That's how analysts check their models, and why interviewers ask you to \"walk a change through the three statements\". Sunny Cup: operating +100, investing −250, financing +290 (the 200 loan plus 90 from the owners) = +140, and the balance sheet shows cash of 140.",
          scenario: "Sunny Cup's balance sheet: assets 390 (cash 140, receivables and inventory 50, roaster 200) = liabilities 240 (loan 200, payables 40) + equity 150 (owners' 90 + retained 60)."
        }
      ],
      practice: [
        { q: "Net income kept in the business goes to which balance sheet line?", o: [
          { t: "Retained earnings, in equity", ok: true, why: "Right. It grows the owners' share." },
          { t: "Accounts payable", why: "Kept profit isn't owed to suppliers." },
          { t: "Long-term assets", why: "Profit adds to equity; what it's held in can vary." } ] },
        { q: "Operating cash flow +100, investing −250, financing +290. What's the change in cash?", o: [
          { t: "+140", ok: true, why: "Right. 100 − 250 + 290." },
          { t: "+640", why: "Investing was a cash outflow: subtract it." },
          { t: "−150", why: "That leaves out financing." } ] },
        { q: "A company buys a $100 machine with cash. What changes right away?", o: [
          { t: "Investing cash flow (−100) and the balance sheet (cash −100, machine +100); not profit yet", ok: true, why: "Right. Profit is hit later, through depreciation." },
          { t: "Profit falls by $100 today", why: "The machine's cost is spread over its life." },
          { t: "Nothing until year-end", why: "The cash and the asset change immediately." } ] }
      ],
      explain: {
        prompt: "Explain how the income statement, balance sheet and cash flow statement are linked.",
        model: "Net income from the income statement starts the operating section of the cash flow statement and adds to retained earnings on the balance sheet. Depreciation lowers profit and the asset's value and is added back to cash flow; capex and debt move cash and change the balance sheet; and the total change in cash matches the change in the balance sheet's cash.",
        checklist: ["Net income flows to equity and to operating cash flow", "Depreciation, capex and debt connect them too", "Cash flow ties to cash on the balance sheet"]
      },
      mastery: [
        { q: "Depreciation rises by $10 and the tax rate is 25%. What happens to net income and cash?", o: [
          { t: "Net income falls $7.50; cash rises $2.50, from paying less tax", ok: true, why: "Right. The extra $10 is added back; only the $2.50 tax saving is cash." },
          { t: "Net income falls $10; cash falls $10", why: "Depreciation uses no cash, and it cuts tax." },
          { t: "Nothing changes", why: "Profit and tax both change." } ] },
        { q: "A company borrows $100. Which statements change right away?", o: [
          { t: "Cash flow (financing +100) and the balance sheet (cash +100, debt +100)", ok: true, why: "Right. Profit only changes later, through interest." },
          { t: "The income statement: revenue +100", why: "Borrowing isn't revenue." },
          { t: "Only the balance sheet", why: "The cash comes in through financing too." } ] },
        { q: "Sunny Cup's cash flow statement ends the year with cash of 140. What must its balance sheet show?", o: [
          { t: "Cash of 140", ok: true, why: "Right. The two must match." },
          { t: "Net income of 140", why: "Net income was 60, and it's on the income statement." },
          { t: "Equity of 140", why: "Equity was 150; it's cash that must match." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"The three statements are separate reports.\"", ok: true, why: "Right. They're tightly linked." },
          { t: "\"Net income adds to retained earnings.\"", why: "That's true." },
          { t: "\"Depreciation is added back in operating cash flow.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "2.9",
      title: "Free cash flow vs EBITDA",
      needs: ["2.8"],
      hook: {
        q: "In year one, Sunny Cup's EBITDA was +$140,000. How much cash did the business generate after paying for its roaster?",
        o: ["+$140,000, the same as EBITDA", "−$150,000: it spent more on the roaster than its operations brought in", "+$60,000, its net income"],
        ans: 1,
        reveal: "EBITDA ignores the cash spent on equipment, working capital, interest and tax. Free cash flow takes capital spending off operating cash flow: 100 − 250 = −150 (in $ thousands). EBITDA isn't cash."
      },
      cards: [
        {
          title: "Free cash flow",
          body: "Free cash flow (FCF) is operating cash flow minus capital expenditure: the cash a business produces after paying to keep its equipment going and to grow. It's what's left to repay debt, pay dividends or buy back shares. Negative free cash flow isn't always bad (a young company investing heavily often has it), but no business can run on it forever without new money coming in.",
          scenario: "Sunny Cup's year one (in $ thousands): operating cash flow 100 − capex 250 = free cash flow −150. The loan and the owners' money filled the gap."
        },
        {
          title: "EBITDA isn't cash",
          body: "EBITDA is earnings before interest, taxes, depreciation and amortization: operating profit with D&A added back. It's popular for comparing businesses before financing and tax choices, and lenders use it to size loans. But it isn't cash: it ignores capital spending, changes in working capital, interest and taxes, which all use real cash. A company can show strong EBITDA while burning cash.",
          scenario: "Sunny Cup: EBIT 90 + D&A 50 = EBITDA 140. Free cash flow: −150. Same company, same year, a gap of 290."
        }
      ],
      practice: [
        { q: "Operating cash flow is $500 and capital expenditure is $200. What's free cash flow?", o: [
          { t: "$300", ok: true, why: "Right. $500 − $200." },
          { t: "$700", why: "Capex is subtracted." },
          { t: "$500", why: "That's before capex." } ] },
        { q: "EBITDA adds which costs back to operating profit?", o: [
          { t: "Depreciation and amortization", ok: true, why: "Right. The D and the A." },
          { t: "Wages and rent", why: "Those stay subtracted." },
          { t: "Capital expenditure", why: "Capex isn't on the income statement at all." } ] },
        { q: "Why isn't EBITDA the same as cash?", o: [
          { t: "It ignores capex, working capital, interest and taxes", ok: true, why: "Right. All of those use real cash." },
          { t: "It counts revenue twice", why: "It doesn't double-count; it leaves things out." },
          { t: "It's always lower than cash", why: "It's often higher than the cash a business actually generates." } ] }
      ],
      explain: {
        prompt: "Explain what free cash flow is and why EBITDA isn't the same as cash.",
        model: "Free cash flow is operating cash flow minus capital expenditure: the cash left after paying to keep the business's equipment going. EBITDA adds depreciation and amortization back to operating profit, but it ignores the cash spent on capex, working capital, interest and taxes, so it can be positive while a company burns cash.",
        checklist: ["Free cash flow = operating cash flow − capex", "EBITDA = operating profit + D&A", "EBITDA ignores capex, working capital, interest and tax"]
      },
      mastery: [
        { q: "EBIT is $90 and depreciation and amortization are $50. What's EBITDA?", o: [
          { t: "$140", ok: true, why: "Right. $90 + $50." },
          { t: "$40", why: "D&A is added back, not subtracted." },
          { t: "$90", why: "Add back the D&A." } ] },
        { q: "A phone network reports EBITDA of $5 billion but spends $6 billion a year building networks. What's the risk?", o: [
          { t: "Its free cash flow may be negative despite strong EBITDA", ok: true, why: "Right. EBITDA ignores the capex." },
          { t: "None: EBITDA shows it's generating $5 billion of cash", why: "EBITDA isn't cash." },
          { t: "Its revenue must be falling", why: "Nothing here says so." } ] },
        { q: "What can free cash flow be used for?", o: [
          { t: "Repaying debt, paying dividends or buying back shares", ok: true, why: "Right. It's cash left over after reinvesting." },
          { t: "Nothing: it's only a number on paper", why: "It's real cash." },
          { t: "Only paying wages", why: "Wages are already paid before free cash flow." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"EBITDA is cash.\"", ok: true, why: "Right. It ignores capex, working capital, interest and tax." },
          { t: "\"Free cash flow can be negative.\"", why: "That's true." },
          { t: "\"EBITDA adds back D&A.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "2.10",
      title: "Earnings per share",
      needs: ["2.3", "0.2"],
      hook: {
        q: "Sunny Cup earns $60,000 and has 60,000 shares. It buys back 5% of its shares but sells no extra coffee. What happens to earnings per share?",
        o: ["Nothing: profit didn't change", "It rises about 5.3%: the same profit is split over fewer shares", "It falls 5%"],
        ans: 1,
        reveal: "EPS = net income ÷ shares. $60,000 ÷ 57,000 shares = $1.053, up 5.3% from $1.00, with no extra coffee sold."
      },
      cards: [
        {
          title: "Profit per share",
          body: "Earnings per share (EPS) is net income divided by the number of shares (strictly, net income minus any preferred dividends, divided by the average number of shares over the period). It tells a shareholder how much profit belongs to each share. Companies report basic EPS and diluted EPS, which also counts shares that could be created from stock options and convertible securities. Investors compare EPS with the share price: the price-to-earnings ratio.",
          scenario: "Sunny Cup: $60,000 of net income ÷ 60,000 shares = $1.00 of EPS.",
          source: "FASB ASC 260 (earnings per share)"
        },
        {
          title: "Share count changes EPS",
          body: "EPS can change without the business changing. Buying back shares spreads the same profit over fewer shares, so EPS rises; issuing new shares spreads it over more, so EPS falls (dilution). A 2-for-1 stock split doubles the shares and halves EPS, but each holder's slice of the company stays the same. So EPS growth doesn't always mean business growth: check whether net income grew too.",
          scenario: "Sunny Cup buys back 5% of its shares: 57,000 shares, EPS $1.053, up 5.3%. If it instead issued 20% more shares, EPS would fall to about $0.83."
        }
      ],
      practice: [
        { q: "Net income is $200,000 and there are 100,000 shares. What's EPS?", o: [
          { t: "$2.00", ok: true, why: "Right. $200,000 ÷ 100,000." },
          { t: "$0.50", why: "That's upside down: divide net income by shares." },
          { t: "$200,000", why: "That's net income, not per share." } ] },
        { q: "A company buys back shares while its net income stays flat. EPS…", o: [
          { t: "Rises", ok: true, why: "Right. Same profit, fewer shares." },
          { t: "Falls", why: "Fewer shares means more profit per share." },
          { t: "Stays the same", why: "The share count changed." } ] },
        { q: "Diluted EPS also counts…", o: [
          { t: "Shares that could be created from options and convertibles", ok: true, why: "Right. It shows the effect if they turned into shares." },
          { t: "Shares the company has bought back", why: "Bought-back shares are no longer outstanding." },
          { t: "Shares of other companies it owns", why: "It's about the company's own shares." } ] }
      ],
      explain: {
        prompt: "Explain what earnings per share is and how a company's share count can change it.",
        model: "Earnings per share is net income divided by the number of shares: the profit belonging to each share. Buying back shares spreads the same profit over fewer shares, so EPS rises even if the business didn't grow; issuing new shares dilutes it, so EPS falls.",
        checklist: ["EPS = net income ÷ shares", "Buybacks raise EPS; new shares dilute it", "EPS can rise without the business growing"]
      },
      mastery: [
        { q: "Net income stays at $60,000 while shares fall from 60,000 to 50,000. What's the new EPS?", o: [
          { t: "$1.20", ok: true, why: "Right. $60,000 ÷ 50,000." },
          { t: "$1.00", why: "That's the old EPS, before the share count fell." },
          { t: "$0.83", why: "That's what more shares would do." } ] },
        { q: "EPS was $4 before a 2-for-1 stock split. What is it after?", o: [
          { t: "$2", ok: true, why: "Right. Twice the shares, half the EPS; each holder's slice is unchanged." },
          { t: "$8", why: "More shares means less profit per share." },
          { t: "$4", why: "The share count doubled." } ] },
        { q: "EPS rose 10% but net income was flat. What's the most likely reason?", o: [
          { t: "The company bought back shares", ok: true, why: "Right. Fewer shares, same profit." },
          { t: "Sales grew 10%", why: "Then net income would probably have grown too." },
          { t: "It issued new shares", why: "That would lower EPS." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"EPS growth always means the business grew.\"", ok: true, why: "Right. Buybacks can lift EPS alone." },
          { t: "\"Issuing shares can dilute EPS.\"", why: "That's true." },
          { t: "\"EPS is net income per share.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "2.11",
      title: "Adjusted (non-GAAP) numbers",
      needs: ["2.9"],
      hook: {
        q: "A student quotes an \"adjusted GPA\" of 3.9 that leaves out their two hardest classes. Their real GPA is 3.2. Which tells you more?",
        o: ["The adjusted 3.9: it shows true potential", "The real 3.2, plus a look at what was left out", "They're equally useful"],
        ans: 1,
        reveal: "Companies do this too. \"Adjusted\", or non-GAAP, numbers leave out some costs. They can be useful, but you need the official (GAAP) number and a clear list of what was removed."
      },
      cards: [
        {
          title: "GAAP and non-GAAP",
          body: "GAAP numbers follow the official accounting rules (generally accepted accounting principles). Companies often also report \"adjusted\", or non-GAAP, figures, such as adjusted EBITDA or adjusted EPS, that leave out items they call unusual: restructuring costs, one-off legal settlements, stock-based pay or amortization from acquisitions. Headlines and analysts' forecasts often use the adjusted numbers. They can show the ongoing business more clearly, but every adjustment removes a real cost.",
          scenario: "A company reports GAAP EPS of $1.10 and adjusted EPS of $1.60, leaving out $0.50 a share of costs it calls one-off. If those costs come back every year, they aren't one-off."
        },
        {
          title: "Why regulators police them",
          body: "In SEC filings and earnings releases, a company that shows a non-GAAP number must also show the closest GAAP number with equal or greater prominence, and reconcile the two line by line. SEC staff warn that leaving out normal, recurring cash operating expenses can be misleading, and filings can't show liquidity measures like free cash flow per share. When adjustments grow every year, or turn losses into profits, look harder.",
          scenario: "WeWork's 2018 \"community-adjusted EBITDA\" left out so many everyday costs that it became a byword for aggressive adjustments.",
          source: "SEC Regulation G and Regulation S-K Item 10(e); SEC staff non-GAAP interpretations (updated December 2022)"
        }
      ],
      practice: [
        { q: "What are GAAP numbers?", o: [
          { t: "Figures that follow the official accounting rules", ok: true, why: "Right. Generally accepted accounting principles." },
          { t: "Figures a company picks to look its best", why: "That's closer to aggressive non-GAAP numbers." },
          { t: "Estimates made by analysts", why: "GAAP figures are the company's reported numbers." } ] },
        { q: "A company's adjusted EPS leaves out stock-based pay. Is that pay a real cost?", o: [
          { t: "Yes: staff are paid in shares, which dilutes the owners", ok: true, why: "Right. It's non-cash, but real." },
          { t: "No: it isn't paid in cash, so it costs nothing", why: "Owners pay through dilution." },
          { t: "No: it's a one-off", why: "It usually recurs every year." } ] },
        { q: "When a company shows a non-GAAP number in an earnings release, it must also…", o: [
          { t: "Show the closest GAAP number at least as prominently and reconcile the two", ok: true, why: "Right. So readers can see what was left out." },
          { t: "Hide the GAAP number", why: "The GAAP number must be shown." },
          { t: "Get the SEC's approval first", why: "There's no pre-approval; rules and reviews apply." } ] }
      ],
      explain: {
        prompt: "Explain what adjusted (non-GAAP) numbers are and why regulators police them.",
        model: "Adjusted, or non-GAAP, numbers are figures a company reports that leave out some costs it calls unusual, such as restructuring or stock-based pay. They can show the ongoing business, but they can also hide real, recurring costs, so the SEC requires the closest GAAP number to be shown with equal prominence and reconciled, and warns against leaving out normal recurring costs.",
        checklist: ["Non-GAAP numbers leave out some costs", "They can hide real, recurring costs", "Rules require the GAAP number and a reconciliation"]
      },
      mastery: [
        { q: "A company has a GAAP net loss of $20m but an \"adjusted\" profit of $30m after removing $50m of costs. What should you check?", o: [
          { t: "What the $50m was, and whether those costs come back every year", ok: true, why: "Right. Recurring costs aren't one-off." },
          { t: "Nothing: adjusted profit is the real profit", why: "That's the misconception." },
          { t: "Only the share price", why: "The adjustments are the issue." } ] },
        { q: "Which is a non-GAAP measure?", o: [
          { t: "Adjusted EBITDA", ok: true, why: "Right. It isn't defined by the accounting rules." },
          { t: "Net income", why: "Net income is a GAAP figure." },
          { t: "Revenue as reported", why: "Reported revenue follows GAAP." } ] },
        { q: "SEC staff warn that it can be misleading to leave out…", o: [
          { t: "Normal, recurring cash operating expenses", ok: true, why: "Right. Those are the costs of doing business." },
          { t: "Any number at all", why: "Some adjustments are allowed with reconciliation." },
          { t: "Revenue", why: "The warning is about costs left out." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Adjusted earnings are the real earnings.\"", ok: true, why: "Right. They leave out real costs." },
          { t: "\"Non-GAAP numbers must be reconciled to GAAP.\"", why: "That's true." },
          { t: "\"Stock-based pay is a real cost.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "2.12",
      title: "Finding real filings on EDGAR",
      needs: ["2.8"],
      hook: {
        q: "You want to read a public company's audited financial statements. Where can you get them?",
        o: ["Nowhere: company financials are secret", "Free, on the SEC's EDGAR website and the company's investor relations site", "Only from an expensive data service"],
        ans: 1,
        reveal: "U.S. public companies must file their reports with the SEC, and EDGAR makes them free for anyone to read."
      },
      cards: [
        {
          title: "The main filings",
          body: "EDGAR is the SEC's free online database of company filings. The 10-K is the annual report: audited financial statements and their notes, risk factors, and management's discussion and analysis (MD&A). The 10-Q is the quarterly report, with unaudited statements. An 8-K reports major events within four business days, and quarterly earnings releases are often attached to one. Companies post the same documents on their investor relations websites.",
          scenario: "Looking up a company's 10-K is like getting its full annual report card, free.",
          source: "SEC EDGAR; SEC Forms 10-K, 10-Q and 8-K"
        },
        {
          title: "Reading a 10-K",
          body: "Start with the three statements, then read the notes: they explain the numbers, such as how revenue is recognized, when each debt must be repaid and what sits off the balance sheet. The risk factors list what management thinks could go wrong. The MD&A explains the year in management's own words. The auditor's report says whether the statements are fairly presented. Private companies generally don't file with the SEC, so their numbers usually aren't public.",
          scenario: "Checking a company's debt: the balance sheet shows the total; a note shows when each piece must be repaid."
        }
      ],
      practice: [
        { q: "Which filing is the annual report?", o: [
          { t: "The 10-K", ok: true, why: "Right. Audited statements, notes, risks and MD&A." },
          { t: "The 10-Q", why: "That's quarterly." },
          { t: "The 8-K", why: "That's for major events." } ] },
        { q: "A company agrees a big acquisition. Which filing reports it within four business days?", o: [
          { t: "An 8-K", ok: true, why: "Right. Major events go in an 8-K." },
          { t: "Next year's 10-K only", why: "Major events must be reported much sooner." },
          { t: "Nothing: deals are kept secret", why: "Material events must be disclosed." } ] },
        { q: "Where can anyone read a U.S. public company's audited statements for free?", o: [
          { t: "On the SEC's EDGAR website", ok: true, why: "Right. Also on the company's investor relations site." },
          { t: "Only at the company's head office", why: "They're online for free." },
          { t: "Nowhere: they're private", why: "Public companies' filings are public." } ] }
      ],
      explain: {
        prompt: "Explain where to find a public company's financial statements and what the main filings are.",
        model: "They're free on the SEC's EDGAR website and the company's investor relations site. The 10-K is the annual report with audited statements, notes, risk factors and management's discussion; the 10-Q is the quarterly report; and an 8-K reports major events, often including earnings releases.",
        checklist: ["Free on SEC EDGAR and investor relations sites", "10-K: the annual report with audited statements", "10-Q quarterly; 8-K for major events"]
      },
      mastery: [
        { q: "Which part of a 10-K explains how a company recognizes revenue and when its debts are due?", o: [
          { t: "The notes to the financial statements", ok: true, why: "Right. The details behind the numbers." },
          { t: "The cover page", why: "That just identifies the company and filing." },
          { t: "The share price chart", why: "Filings don't explain accounting with price charts." } ] },
        { q: "Are the financial statements in a 10-Q audited?", o: [
          { t: "No: they're reviewed, but unaudited", ok: true, why: "Right. Only the annual statements are audited." },
          { t: "Yes, just like the 10-K", why: "Quarterly statements are reviewed, not audited." },
          { t: "A 10-Q has no financial statements", why: "It has unaudited statements." } ] },
        { q: "Which section of a 10-K lists what management thinks could go wrong?", o: [
          { t: "Risk factors", ok: true, why: "Right." },
          { t: "The auditor's report", why: "That gives the auditor's opinion on the statements." },
          { t: "The income statement", why: "That shows performance, not risks." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Company financials are secret.\"", ok: true, why: "Right. Public companies' filings are free on EDGAR." },
          { t: "\"The 10-K is the annual report.\"", why: "That's true." },
          { t: "\"Private companies usually don't file with the SEC.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "2.13",
      title: "Accounting red flags",
      needs: ["2.8"],
      hook: {
        q: "In 2002 WorldCom, a giant phone company, had been reporting healthy profits. What had it actually done?",
        o: ["Earned them honestly", "Recorded billions of everyday costs as long-term assets, keeping them out of profit", "Sold its headquarters"],
        ans: 1,
        reveal: "WorldCom capitalized ordinary operating costs, more than $3.8 billion at first count, so they sat on the balance sheet instead of reducing profit. Audited numbers can still be wrong."
      },
      cards: [
        {
          title: "Four patterns",
          body: "Most accounting frauds use one of four levers. Early or fake revenue: booking sales too soon or inventing them (Bristol-Myers Squibb pushed about $1.5 billion of extra stock onto wholesalers; Luckin Coffee admitted in 2020 that 2019 sales had been fabricated). Capitalized expenses: recording costs as assets (WorldCom). Hidden debt: keeping borrowing off the balance sheet (Enron's special-purpose entities). Invented assets: assets that don't exist (Wirecard's missing €1.9 billion in 2020).",
          scenario: "Each lever leaves fingerprints: receivables outrunning sales, capex jumping while costs fall, debt-like promises in the notes, or cash nobody can confirm.",
          source: "SEC 2004-105 (Bristol-Myers Squibb); SEC Lit. Rel. 17588 (WorldCom)"
        },
        {
          title: "Fingerprints to look for",
          body: "Warning signs include net income rising while operating cash flow lags; receivables or inventory growing much faster than sales; capital spending jumping while expenses fall; big obligations tucked into the notes or into entities off the balance sheet; cash that can't be confirmed with banks; auditor changes, late filings or restatements; and ever-growing adjustments. Audits give reasonable assurance, not a guarantee, which is why the 2002 Sarbanes-Oxley Act tightened the rules after Enron and WorldCom.",
          scenario: "Wirecard's auditor signed off for years before the missing cash came to light, though journalists and short sellers had raised doubts long before."
        }
      ],
      practice: [
        { q: "Recording everyday operating costs as long-term assets is…", o: [
          { t: "Capitalizing expenses, which inflates profit", ok: true, why: "Right. WorldCom's lever." },
          { t: "Channel stuffing", why: "That's pulling revenue forward." },
          { t: "Hidden debt", why: "That's keeping borrowing off the balance sheet." } ] },
        { q: "Receivables grow 60% while sales grow 10%. What might that signal?", o: [
          { t: "Revenue booked too early, or customers who aren't paying", ok: true, why: "Right. A classic warning sign." },
          { t: "A very healthy business", why: "Receivables racing ahead of sales is a warning." },
          { t: "Nothing: receivables don't matter", why: "They show whether sales turn into cash." } ] },
        { q: "Do audited statements guarantee there's no fraud?", o: [
          { t: "No: audits give reasonable assurance, not a guarantee", ok: true, why: "Right. Frauds have passed audits." },
          { t: "Yes, always", why: "That's the misconception." },
          { t: "Audits don't look at the numbers", why: "They do; they just can't guarantee everything." } ] }
      ],
      explain: {
        prompt: "Explain the four main accounting red-flag patterns, and name a real case for at least one.",
        model: "Frauds usually involve early or fake revenue, like Bristol-Myers Squibb's channel stuffing; capitalizing everyday expenses as assets, like WorldCom; hiding debt off the balance sheet, like Enron; or inventing assets, like Wirecard's missing €1.9 billion. Warning signs include profit outrunning operating cash flow and receivables growing faster than sales.",
        checklist: ["Early or fake revenue", "Capitalized expenses", "Hidden debt", "Invented assets", "A real case named"]
      },
      mastery: [
        { q: "Enron's main trick, in red-flag terms, was…", o: [
          { t: "Hidden debt in special-purpose entities off its balance sheet", ok: true, why: "Right." },
          { t: "Capitalizing phone-line costs", why: "That was WorldCom." },
          { t: "Missing cash in trust accounts", why: "That was Wirecard." } ] },
        { q: "Wirecard's collapse in 2020 centred on…", o: [
          { t: "€1.9 billion of cash that didn't exist", ok: true, why: "Right. Invented assets." },
          { t: "Stuffing wholesalers with stock", why: "That was Bristol-Myers Squibb." },
          { t: "Booking costs as assets", why: "That was WorldCom." } ] },
        { q: "A company's net income rises three years in a row while its operating cash flow falls. What does that suggest?", o: [
          { t: "The profits may not be turning into cash: check receivables and accruals", ok: true, why: "Right. A classic warning sign." },
          { t: "A perfectly healthy company", why: "Profit without cash deserves a closer look." },
          { t: "That it paid too much tax", why: "Tax doesn't explain the gap." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Audited numbers can't be wrong.\"", ok: true, why: "Right. Audits give reasonable assurance, not a guarantee." },
          { t: "\"Receivables outrunning sales is a warning sign.\"", why: "That's true." },
          { t: "\"Hidden debt can sit off the balance sheet.\"", why: "That's true." } ] }
      ]
    },

    // ---------- Branch 3: Reading the numbers (D56). Sunny Cup's year one carries on: revenue 500, gross profit 350,
    // operating profit 90, net income 60, EBITDA 140, loan 200, cash 140 (in $ thousands); 60,000 shares, EPS $1.00.
    // Where a share price is needed, the lessons say "if its shares sold at $15" (it isn't a listed company). ----------
    {
      id: "3.1",
      title: "The four questions ratios answer",
      needs: ["2.8"],
      hook: {
        q: "A friend says: \"This stock's P/E is only 6, so it's a great buy.\" What's missing from that argument?",
        o: ["Nothing: a low P/E proves it's cheap and good", "Whether the business is good, how risky it is, and what's happening to each share", "The company's logo and ticker symbol"],
        ans: 1,
        reveal: "One ratio answers one question. Investors ask four: how expensive is it, how good is the business, how risky is it, and what's happening to my slice?"
      },
      cards: [
        {
          title: "Four questions, four kinds of ratio",
          body: "A ratio compares two numbers, such as price with profit. Most ratios answer one of four questions. How expensive is it? Valuation ratios like the price-to-earnings ratio (P/E) compare the price with what you get. How good is the business? Profitability ratios like profit margins and return on equity. How risky is it? Debt ratios like debt compared with equity, and interest coverage. What's happening to my slice? Per-share figures like earnings per share, dividends per share and the share count.",
          scenario: "Buying a used car: you check the price against similar cars, its condition, whether a loan is still owed on it, and whether anyone else has a claim on it. Four different checks."
        },
        {
          title: "One ratio is never enough",
          body: "Each ratio answers only its own question, and means little without a yardstick: the company's own past and similar companies. A low P/E might be a bargain or a business whose profits are about to fall; high margins don't help if the company can't pay its debts; rising EPS can come from buybacks rather than growth. Read several ratios together, and for each one ask what it does and doesn't tell you.",
          scenario: "Two stocks both trade at 10 times earnings. One is a steady supermarket chain; the other is a carmaker whose profits are forecast to halve next year. Same ratio, very different stories."
        }
      ],
      practice: [
        { q: "Which question does the price-to-earnings ratio (P/E) mainly answer?", o: [
          { t: "How expensive is the stock?", ok: true, why: "Right. It compares the price with the profit you get." },
          { t: "How risky is its debt?", why: "That's a debt ratio's job." },
          { t: "How many shares are there?", why: "P/E compares price with earnings." } ] },
        { q: "Debt compared with equity mainly tells you…", o: [
          { t: "How risky the company is", ok: true, why: "Right. More borrowing means more risk if profits fall." },
          { t: "How expensive the stock is", why: "That's valuation, like P/E." },
          { t: "How big its profit margins are", why: "That's profitability." } ] },
        { q: "Why does a ratio need a yardstick?", o: [
          { t: "A number like \"P/E of 15\" means little until you compare it with the company's past and similar companies", ok: true, why: "Right. Context turns a number into information." },
          { t: "Because ratios are always wrong", why: "They're useful in context." },
          { t: "It doesn't: every ratio is good or bad on its own", why: "That's the misconception this lesson fixes." } ] }
      ],
      explain: {
        prompt: "Explain the four questions ratios help answer, and why one ratio isn't enough to judge a stock.",
        model: "Ratios answer four questions: how expensive the stock is (like P/E), how good the business is (like profit margins), how risky it is (like debt compared with equity), and what's happening to each share (like EPS or dilution). One ratio answers only one question, so you read several together and compare them with the company's past and its peers.",
        checklist: ["How expensive (valuation)", "How good (profitability)", "How risky (debt)", "What's happening to my slice (per share)", "One ratio isn't enough"]
      },
      mastery: [
        { q: "Which kind of ratio answers \"how risky is this company?\"", o: [
          { t: "Debt ratios, like debt compared with equity", ok: true, why: "Right. Debt raises the risk if profits fall." },
          { t: "Valuation ratios, like P/E", why: "Those answer \"how expensive?\"" },
          { t: "Per-share figures, like dividends per share", why: "Those answer \"what's happening to my slice?\"" } ] },
        { q: "A stock has the lowest P/E in its industry. What should you check before calling it a bargain?", o: [
          { t: "Whether its profits are shrinking, it's heavily in debt or it keeps issuing shares", ok: true, why: "Right. A low price can have a good reason." },
          { t: "Nothing: the lowest P/E is always the best buy", why: "Low can mean trouble ahead." },
          { t: "Only yesterday's share price", why: "That doesn't explain why the P/E is low." } ] },
        { q: "Company X keeps 30 cents of profit from every dollar of sales but owes ten times its equity. What does that show?", o: [
          { t: "A good business can still be risky: each question needs its own ratio", ok: true, why: "Right. Profitability and risk are separate questions." },
          { t: "High margins cancel out any amount of debt", why: "Debt can sink a profitable company if sales fall." },
          { t: "Debt doesn't matter to shareholders", why: "Lenders are paid first; heavy debt puts owners at risk." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"One ratio tells you if a stock is good.\"", ok: true, why: "Right. Each ratio answers one question." },
          { t: "\"A ratio needs a yardstick, like the company's past or its peers.\"", why: "That's true." },
          { t: "\"Debt ratios measure risk.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "3.2",
      title: "The P/E ratio",
      needs: ["3.1", "2.10"],
      hook: {
        q: "Two pizza shops are each for sale for $300,000. Shop A makes $60,000 of profit a year; Shop B makes $15,000. Which costs more for each dollar of profit?",
        o: ["Shop A, because it makes more", "Shop B: $20 for each $1 of profit, against $5 for Shop A", "They cost the same: both are $300,000"],
        ans: 1,
        reveal: "That's the price-to-earnings ratio: price ÷ earnings. Shop A sells for 5 times its profit; Shop B for 20 times. Whether Shop B is too expensive depends on what happens to its profit next."
      },
      cards: [
        {
          title: "Price ÷ earnings",
          body: "The price-to-earnings ratio (P/E) is the share price divided by earnings per share. (Market cap ÷ net income gives the same answer.) It tells you how many dollars investors pay for each $1 of a year's profit. A trailing P/E uses the last 12 months' earnings; a forward P/E uses analysts' forecasts for the next 12 months, so it's only as good as the forecast.",
          scenario: "A $30 share with earnings per share of $1.50 has a P/E of 20: you pay $20 for each $1 of yearly profit. If Sunny Cup's shares sold at $15, with EPS of $1.00, its P/E would be 15."
        },
        {
          title: "Low isn't automatically cheap",
          body: "A high P/E usually means investors expect profits to grow; a low P/E can mean a bargain, or that investors expect profits to fall. A stock that looks cheap for a good reason is called a value trap. P/E also jumps around when profits include one-off gains or losses. And when a company makes a loss, P/E isn't meaningful: data sites leave it blank or show \"n/m\" (not meaningful).",
          scenario: "A carmaker at 6 times this year's profit looks cheap, until you learn this year was a record and next year's profit is forecast to halve. On next year's profit, it's 12 times."
        }
      ],
      practice: [
        { q: "A share trades at $40 and earnings per share are $2. What's the P/E?", o: [
          { t: "20", ok: true, why: "Right. $40 ÷ $2." },
          { t: "80", why: "Divide, don't multiply." },
          { t: "0.05", why: "That's upside down: it's price ÷ earnings." } ] },
        { q: "A P/E of 25 means investors pay…", o: [
          { t: "$25 for each $1 of a year's earnings", ok: true, why: "Right." },
          { t: "25% interest a year", why: "P/E isn't an interest rate." },
          { t: "$25 a share", why: "That would be the price, not the ratio." } ] },
        { q: "A company lost money over the last year. What's its P/E?", o: [
          { t: "Not meaningful: P/E doesn't work with losses", ok: true, why: "Right. Data sites leave it blank or show n/m." },
          { t: "Negative, which makes it a bargain", why: "A loss doesn't make a stock cheap; P/E just stops working." },
          { t: "Zero", why: "It isn't zero; it isn't meaningful." } ] }
      ],
      explain: {
        prompt: "Explain what the P/E ratio tells you, and why a low P/E doesn't always mean a bargain.",
        model: "P/E is the share price divided by earnings per share: how many dollars investors pay for each $1 of a year's profit. A low P/E can mean a bargain, but it can also mean investors expect profits to fall, so you need to know why it's low. If a company makes a loss, P/E isn't meaningful.",
        checklist: ["P/E = price ÷ earnings per share", "Dollars paid for each $1 of profit", "Low P/E can mean profits are expected to fall", "Not meaningful for losses"]
      },
      mastery: [
        { q: "Market cap is $600 million and net income is $40 million. What's the P/E?", o: [
          { t: "15", ok: true, why: "Right. $600m ÷ $40m: the same as price ÷ EPS." },
          { t: "24", why: "Check the division: 600 ÷ 40." },
          { t: "6.7%", why: "That's earnings ÷ price, the earnings yield." } ] },
        { q: "Stock A trades at 40 times earnings and Stock B at 10 times. What does the market most likely expect?", o: [
          { t: "Faster profit growth from Stock A", ok: true, why: "Right. Investors pay up for expected growth." },
          { t: "That Stock A's profits will fall", why: "A high P/E usually signals expected growth." },
          { t: "Nothing: P/E says nothing about expectations", why: "It reflects what investors expect." } ] },
        { q: "This year's profit included a one-off $50 million gain from selling a building. What does that do to the P/E?", o: [
          { t: "Makes it look lower than the ongoing business deserves", ok: true, why: "Right. A one-off gain inflates earnings, shrinking the P/E." },
          { t: "Makes it look higher", why: "Bigger earnings make the P/E smaller." },
          { t: "Nothing: one-off gains aren't in net income", why: "They are, which is why analysts adjust for them." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"A low P/E means the stock is a bargain.\"", ok: true, why: "Right. It can mean profits are expected to fall." },
          { t: "\"P/E isn't meaningful when a company makes a loss.\"", why: "That's true." },
          { t: "\"A forward P/E depends on forecasts.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "3.3",
      title: "Enterprise value: price plus debt",
      needs: ["3.2", "2.2"],
      hook: {
        q: "You buy a house for $300,000, take over the seller's $200,000 mortgage, and keep $20,000 of cash left in the safe. What did the house really cost you?",
        o: ["$300,000, the price", "$480,000: the price plus the mortgage, minus the cash", "$100,000"],
        ans: 1,
        reveal: "Buying a whole company works the same way. Enterprise value is market cap plus debt minus cash: the price of the whole business, not just its shares."
      },
      cards: [
        {
          title: "The price of the whole business",
          body: "Market cap is the value of the shares only. Someone buying the whole company also takes on its debt, but gets its cash. Enterprise value (EV) = market cap + debt − cash. (Strictly, other claims such as preferred shares are added too.) It's the value of the whole business, which belongs to its lenders as well as its owners.",
          scenario: "If Sunny Cup's 60,000 shares sold at $15: market cap $900,000 + loan $200,000 − cash $140,000 = enterprise value $960,000."
        },
        {
          title: "Why debt matters",
          body: "Two companies with the same market cap can have very different enterprise values if one carries far more debt. Because EV covers lenders and owners, it's compared with profit before interest, which both share: EV/EBITDA and EV/sales. P/E uses net income, which is left after interest, so it pairs with market cap. Mixing them, such as market cap ÷ EBITDA, makes a company with lots of debt look cheaper than it is.",
          scenario: "Two shops each have a $1 million market cap. One has no debt; the other owes $2 million. A buyer of the second pays $3 million in total."
        }
      ],
      practice: [
        { q: "Market cap is $500, debt is $200 and cash is $50. What's enterprise value?", o: [
          { t: "$650", ok: true, why: "Right. $500 + $200 − $50." },
          { t: "$750", why: "Cash is subtracted, not added." },
          { t: "$350", why: "Debt is added, not subtracted." } ] },
        { q: "Why is debt added to get enterprise value?", o: [
          { t: "A buyer of the whole company takes on its debt", ok: true, why: "Right. The debt comes with the business." },
          { t: "Debt is extra cash for the buyer", why: "Debt is owed; it has to be repaid." },
          { t: "To make the number bigger", why: "It's added because it's part of the price." } ] },
        { q: "Which pairing is consistent?", o: [
          { t: "Enterprise value with EBITDA; market cap with net income", ok: true, why: "Right. Before-interest profit goes with EV; after-interest profit with market cap." },
          { t: "Market cap with EBITDA", why: "That mixes the shares' value with profit shared with lenders." },
          { t: "Enterprise value with earnings per share", why: "EPS is a per-share, after-interest figure." } ] }
      ],
      explain: {
        prompt: "Explain what enterprise value is and why it includes debt.",
        model: "Enterprise value is market cap plus debt minus cash: the price of the whole business. A buyer of the company takes on its debt but gets its cash, so market cap alone understates the cost when a company owes money. Because EV covers both owners and lenders, it's compared with profit before interest, like EBITDA.",
        checklist: ["EV = market cap + debt − cash", "A buyer takes on the debt and gets the cash", "It's the whole business, for owners and lenders", "Compared with EBITDA or sales"]
      },
      mastery: [
        { q: "Company A: market cap $1 billion, no debt, cash $100 million. Company B: market cap $1 billion, debt $600 million, cash $100 million. Which has the higher enterprise value?", o: [
          { t: "Company B: $1.5 billion against $0.9 billion", ok: true, why: "Right. Same market cap, but B's buyer takes on $600 million of debt." },
          { t: "Company A", why: "A's EV is $1 billion − $100 million = $0.9 billion." },
          { t: "Neither: their market caps match", why: "Debt makes the difference." } ] },
        { q: "Enterprise value is $800 million and EBITDA is $100 million. What's EV/EBITDA?", o: [
          { t: "8×", ok: true, why: "Right. $800m ÷ $100m." },
          { t: "12.5%", why: "That's upside down." },
          { t: "80×", why: "Check the division." } ] },
        { q: "Why do analysts compare enterprise value with EBITDA rather than with net income?", o: [
          { t: "EBITDA is profit before interest, shared by lenders and owners, just as EV is", ok: true, why: "Right. Keep the top and bottom of the ratio for the same group." },
          { t: "Net income is always negative", why: "It isn't; it just belongs to the owners only." },
          { t: "EBITDA is cash", why: "EBITDA isn't cash (lesson 2.9)." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Market cap is what it costs to buy the whole company.\"", ok: true, why: "Right. A buyer also takes on the debt and gets the cash." },
          { t: "\"Enterprise value adds debt and subtracts cash.\"", why: "That's true." },
          { t: "\"EV/EBITDA helps compare companies with different amounts of debt.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "3.4",
      title: "Profit margins",
      needs: ["3.3", "2.3"],
      hook: {
        q: "Store A sells $10 million a year and keeps $100,000 as profit. Store B sells $2 million and keeps $300,000. Which keeps more of each dollar of sales?",
        o: ["Store A: it sells five times as much", "Store B: 15 cents of every dollar, against 1 cent", "They're the same"],
        ans: 1,
        reveal: "That's a margin: profit ÷ revenue. Bigger sales don't make a better business; what matters is how much of each dollar it keeps, compared with similar businesses."
      },
      cards: [
        {
          title: "Three margins",
          body: "A margin is a profit divided by revenue, shown as a percentage. Gross margin = gross profit ÷ revenue: what's left after the direct cost of the goods sold. Operating margin = operating profit ÷ revenue: what's left after running costs such as wages and rent too. Net margin = net income ÷ revenue: what's left after interest and tax as well. Reading them from top to bottom shows where each dollar of sales goes.",
          scenario: "Sunny Cup's year one (in $ thousands): revenue 500, gross profit 350, operating profit 90, net income 60. Gross margin 70%, operating margin 18%, net margin 12%."
        },
        {
          title: "Compare like with like",
          body: "Margins depend on the business model. Supermarkets usually keep only a few cents of profit from each dollar of sales but sell huge volumes; big software companies can keep 20 cents or more, because each extra copy costs almost nothing to make. So compare a company's margins with similar companies and with its own past, not with a different industry. Margins falling while sales rise can mean costs are growing faster than prices.",
          scenario: "A grocery chain with a 3% net margin may be beating rivals at 2%, while a software company at 3% may be struggling next to peers at 25%."
        }
      ],
      practice: [
        { q: "Revenue is $200 and gross profit is $80. What's the gross margin?", o: [
          { t: "40%", ok: true, why: "Right. $80 ÷ $200." },
          { t: "80%", why: "Divide by revenue: $80 ÷ $200." },
          { t: "250%", why: "That's upside down." } ] },
        { q: "Which margin is left after interest and tax?", o: [
          { t: "Net margin", ok: true, why: "Right. It uses net income, the bottom line." },
          { t: "Gross margin", why: "That's only after the cost of goods." },
          { t: "Operating margin", why: "That's before interest and tax." } ] },
        { q: "What's the best way to judge a grocery chain's 3% net margin?", o: [
          { t: "Compare it with other grocery chains and with its own past", ok: true, why: "Right. Margins depend on the business model." },
          { t: "Compare it with a software company's margin", why: "Different business models have very different margins." },
          { t: "Call it bad: anything under 10% is weak", why: "There's no single cut-off across industries." } ] }
      ],
      explain: {
        prompt: "Explain what gross, operating and net margins measure, and why you compare them within an industry.",
        model: "A margin is profit divided by revenue. Gross margin is after the direct cost of the goods, operating margin is after running costs too, and net margin is after interest and tax. Margins depend on the business model, so a grocer's thin margins and a software firm's fat ones aren't comparable: compare a company with similar companies and its own past.",
        checklist: ["Margin = profit ÷ revenue", "Gross, operating and net", "What each level takes off", "Compare within an industry and over time"]
      },
      mastery: [
        { q: "Revenue is $800, operating profit is $120 and net income is $80. What's the operating margin?", o: [
          { t: "15%", ok: true, why: "Right. $120 ÷ $800." },
          { t: "10%", why: "That's the net margin: $80 ÷ $800." },
          { t: "6.7×", why: "That's upside down: $800 ÷ $120." } ] },
        { q: "A company's sales grew 20%, but its operating margin fell from 15% to 9%. What should you ask?", o: [
          { t: "Why its costs are rising faster than its sales", ok: true, why: "Right. Growth that keeps less of each dollar needs explaining." },
          { t: "Nothing: sales growth is all that matters", why: "Profit per dollar of sales fell sharply." },
          { t: "Whether its share count changed", why: "Share count doesn't affect margins." } ] },
        { q: "Which comparison makes most sense for a supermarket's 2% net margin?", o: [
          { t: "Other supermarkets' net margins", ok: true, why: "Right. Same business model." },
          { t: "A software company's net margin", why: "Very different business model." },
          { t: "The interest rate on a savings account", why: "A margin isn't a rate of return." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"The company with the most revenue is the better business.\"", ok: true, why: "Right. What matters is how much of each dollar it keeps." },
          { t: "\"Net margin is after interest and tax.\"", why: "That's true." },
          { t: "\"Margins vary by industry.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "3.5",
      title: "Returns on the money invested",
      needs: ["3.4", "2.8"],
      hook: {
        q: "Two lemonade stands each make $200 of profit a summer. Stand A needed $1,000 to start; Stand B needed $10,000. Which is the better business?",
        o: ["They're equal: same $200 profit", "Stand A: it earns 20% on the money put in, against 2%", "Stand B: it's ten times bigger"],
        ans: 1,
        reveal: "Profit in dollars doesn't show quality. Divide the profit by the money it took to earn it: that's a return."
      },
      cards: [
        {
          title: "Return on equity",
          body: "Return on equity (ROE) = net income ÷ shareholders' equity: the profit earned on each dollar of the owners' money in the business. Higher is better, all else equal. But borrowing can flatter it: the more of the business is paid for with debt, the smaller the equity, and the bigger the same profit looks. ROE also stops meaning much when equity is tiny or negative, which can happen after years of big buybacks.",
          scenario: "Sunny Cup's year one: net income $60,000 ÷ equity $150,000 = ROE 40%."
        },
        {
          title: "Return on invested capital",
          body: "Return on invested capital (ROIC) measures the return on all the money in the business, from lenders and owners: after-tax operating profit ÷ invested capital (debt + equity − cash). Because it counts the debt too, borrowing can't flatter it the way it flatters ROE. A business adds value when its ROIC beats the return its lenders and owners could expect elsewhere (its cost of capital). One that earns less is shrinking value, even while it reports a profit.",
          scenario: "Sunny Cup: operating profit $90,000 × (1 − 25% tax) = $67,500. Invested capital: loan $200,000 + equity $150,000 − cash $140,000 = $210,000. ROIC ≈ 32%."
        }
      ],
      practice: [
        { q: "Net income is $50 and equity is $250. What's return on equity?", o: [
          { t: "20%", ok: true, why: "Right. $50 ÷ $250." },
          { t: "5%", why: "Check the division: $50 ÷ $250." },
          { t: "500%", why: "That's upside down." } ] },
        { q: "Why can borrowing raise return on equity?", o: [
          { t: "Less of the business is paid for by the owners, so the same profit is a bigger return on their money", ok: true, why: "Right. Smaller equity, bigger ROE, and more risk." },
          { t: "Borrowed money counts as profit", why: "Borrowing isn't profit." },
          { t: "It can't", why: "It can, which is why ROIC is checked too." } ] },
        { q: "Which return counts the lenders' money as well as the owners'?", o: [
          { t: "Return on invested capital (ROIC)", ok: true, why: "Right. Debt + equity − cash." },
          { t: "Return on equity (ROE)", why: "That's the owners' money only." },
          { t: "Net margin", why: "That's profit ÷ revenue, not a return on money invested." } ] }
      ],
      explain: {
        prompt: "Explain what return on equity and return on invested capital measure, and why profit in dollars doesn't show how good a business is.",
        model: "Return on equity is net income divided by the owners' equity: the profit on each dollar of the owners' money. Return on invested capital is after-tax operating profit divided by all the money lenders and owners have put in. Profit in dollars doesn't show quality, because a business that needed far more money to earn the same profit is the worse business, and borrowing can flatter ROE, which ROIC catches.",
        checklist: ["ROE = net income ÷ equity", "ROIC = after-tax operating profit ÷ debt + equity − cash", "Compare profit with the money it took", "Borrowing can flatter ROE"]
      },
      mastery: [
        { q: "Stand A earns $200 on $1,000. Stand B earns $300 on $6,000. Which earns the better return?", o: [
          { t: "Stand A: 20%, against 5%", ok: true, why: "Right. $200 ÷ $1,000 and $300 ÷ $6,000." },
          { t: "Stand B: it makes more profit", why: "More dollars, but on six times the money." },
          { t: "They're equal", why: "Their returns differ a lot." } ] },
        { q: "Two companies earn the same profit on the same total capital, but one is funded mostly with debt. How does its ROE compare?", o: [
          { t: "Higher, because its equity is smaller, but it carries more risk", ok: true, why: "Right. Debt flatters ROE." },
          { t: "Lower, because it has debt", why: "Same profit over less equity means a higher ROE." },
          { t: "The same", why: "Equity differs, so ROE differs." } ] },
        { q: "A company's ROIC is 4%, and its lenders and owners expect 8% a year. What does that suggest?", o: [
          { t: "It earns less than its money costs, so investing more may destroy value", ok: true, why: "Right. ROIC below the cost of capital shrinks value." },
          { t: "It's creating a lot of value", why: "It earns less than its money costs." },
          { t: "Nothing: only ROE matters", why: "ROIC is the fuller test." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"The company with the most profit in dollars is the best business.\"", ok: true, why: "Right. Compare profit with the money it took." },
          { t: "\"Borrowing can flatter ROE.\"", why: "That's true." },
          { t: "\"ROIC counts the lenders' money too.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "3.6",
      title: "Debt: help or harm?",
      needs: ["3.5", "2.2"],
      hook: {
        q: "Jo and Sam each have a mortgage costing $24,000 a year. Jo earns $150,000 a year; Sam earns $40,000. Whose debt is risky?",
        o: ["Both equally: same payments", "Sam's: the payments eat 60% of income, against 16% for Jo", "Neither: debt is always fine"],
        ans: 1,
        reveal: "Debt isn't good or bad by itself. What matters is how big it is next to what you own and earn, and how easily the interest gets paid."
      },
      cards: [
        {
          title: "Debt-to-equity",
          body: "Debt-to-equity = debt ÷ shareholders' equity: how much the company has borrowed for each dollar the owners have in. (The SEC's beginners' guide uses total liabilities instead of debt, so check which version you're looking at.) Debt isn't always bad: it's often cheaper than raising money from new shareholders, interest usually cuts the tax bill, and it can lift the owners' returns. But it amplifies both ways: when profits fall, the interest still has to be paid.",
          scenario: "Sunny Cup: loan $200,000 ÷ equity $150,000 ≈ 1.3. It has borrowed about $1.30 for each $1 its owners have in."
        },
        {
          title: "Can it pay? Interest coverage",
          body: "Interest coverage = operating profit ÷ interest expense: how many times over this year's profit could pay this year's interest. Coverage of 8× leaves a big cushion; coverage near 1× means almost all operating profit goes to lenders, and one bad year could mean missed payments. Lenders also watch net debt ÷ EBITDA (debt minus cash, compared with a year's EBITDA), and loans often carry covenants: limits on numbers like these that the borrower must stay within.",
          scenario: "Sunny Cup: operating profit $90,000 ÷ interest $10,000 = 9× coverage. Net debt ÷ EBITDA: ($200,000 − $140,000) ÷ $140,000 ≈ 0.4×."
        }
      ],
      practice: [
        { q: "Debt is $600 and equity is $300. What's debt-to-equity?", o: [
          { t: "2", ok: true, why: "Right. $600 ÷ $300." },
          { t: "0.5", why: "That's upside down." },
          { t: "$900", why: "That's a total, not a ratio." } ] },
        { q: "Operating profit is $120 and interest is $40. What's interest coverage?", o: [
          { t: "3×", ok: true, why: "Right. $120 ÷ $40." },
          { t: "$80", why: "That's profit after interest, not coverage." },
          { t: "0.33×", why: "That's upside down." } ] },
        { q: "How can debt help a company's owners?", o: [
          { t: "If the business earns more on borrowed money than the interest costs, the owners keep the difference", ok: true, why: "Right. That's leverage working for them." },
          { t: "Borrowed money never has to be repaid", why: "It does." },
          { t: "Debt makes a company safer", why: "It adds risk." } ] }
      ],
      explain: {
        prompt: "Explain how debt-to-equity and interest coverage show a company's debt risk, and why debt isn't always bad.",
        model: "Debt-to-equity is debt divided by the owners' equity: how much the company has borrowed for each dollar the owners have in. Interest coverage is operating profit divided by interest: how easily profit pays the interest. Debt isn't always bad, since it's often cheaper and can lift the owners' returns, but it amplifies losses too, so a high ratio or thin coverage means more risk if profits fall.",
        checklist: ["Debt-to-equity = debt ÷ equity", "Interest coverage = operating profit ÷ interest", "Debt can lift returns", "It amplifies losses: thin coverage is risky"]
      },
      mastery: [
        { q: "Company A's interest coverage is 12×; Company B's is 1.5×. Profits fall 40% at both. Which is likelier to struggle with its interest?", o: [
          { t: "Company B", ok: true, why: "Right. Its profit would no longer cover its interest." },
          { t: "Company A", why: "At 12×, a 40% fall still leaves about 7× coverage." },
          { t: "Neither", why: "B's profit would fall below its interest bill." } ] },
        { q: "Why do debt-to-equity figures for the same company sometimes differ between sources?", o: [
          { t: "Some use total liabilities, others only borrowings", ok: true, why: "Right. Always check the definition." },
          { t: "Debt changes every second", why: "Debt is reported each quarter." },
          { t: "They can't differ", why: "Definitions vary." } ] },
        { q: "Which company can most safely carry a lot of debt?", o: [
          { t: "A utility with steady, predictable profits", ok: true, why: "Right. Steady profits make interest reliable to pay." },
          { t: "A start-up with no profits yet", why: "It has no profit to pay interest from." },
          { t: "A company whose profits swing wildly", why: "A bad year could leave it unable to pay." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"All debt is bad.\"", ok: true, why: "Right. Debt can lift returns; the risk is in how much and how safely." },
          { t: "\"Debt amplifies gains and losses.\"", why: "That's true." },
          { t: "\"Interest coverage shows how easily interest is paid.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "3.7",
      title: "Dividend yield and payout",
      needs: ["3.6", "0.6"],
      hook: {
        q: "Stock X pays $2 a share each year. After bad news its price falls from $50 to $20, and the dividend hasn't changed yet. What happens to its dividend yield?",
        o: ["It falls", "It jumps from 4% to 10%, and that may be a warning", "It stays at 4%"],
        ans: 1,
        reveal: "Dividend yield = yearly dividend ÷ price. A collapsing price makes the yield look juicy, often just before the dividend is cut. That's a dividend trap."
      },
      cards: [
        {
          title: "Yield and payout",
          body: "Dividend yield = yearly dividend per share ÷ share price: the cash return from dividends at today's price. Payout ratio = dividends ÷ net income (or dividend per share ÷ EPS): the share of profit paid out; the rest is kept to reinvest. A payout well below 100% leaves room to keep paying through a bad year. Above 100%, the company is paying out more than it earns, which can't last unless profits recover.",
          scenario: "If Sunny Cup paid out $30,000 of its $60,000 profit, its payout ratio would be 50%: $0.50 a share. At a share price of $15, that's a yield of about 3.3%."
        },
        {
          title: "The dividend trap",
          body: "A very high yield is often a warning, not a bargain. It usually means the price has fallen because investors expect the dividend to be cut. Check whether the payout ratio is above 100%, whether profits and free cash flow are falling, and whether the company is borrowing to keep paying. Dividends aren't promised: a company's board can cut or cancel them, and many companies did in 2020.",
          scenario: "A stock paying $2 a year slides from $50 to $20: its yield jumps from 4% to 10%. Months later the dividend is cut to $0.50, and the yield at $20 is 2.5%."
        }
      ],
      practice: [
        { q: "A stock pays $3 a year in dividends and trades at $60. What's its dividend yield?", o: [
          { t: "5%", ok: true, why: "Right. $3 ÷ $60." },
          { t: "20%", why: "That's upside down." },
          { t: "3%", why: "Divide the dividend by the price." } ] },
        { q: "Net income is $100 million and dividends are $40 million. What's the payout ratio?", o: [
          { t: "40%", ok: true, why: "Right. $40m ÷ $100m." },
          { t: "60%", why: "That's the share kept (the retention ratio)." },
          { t: "250%", why: "That's upside down." } ] },
        { q: "A stock yields 14% while similar companies yield about 3%. What's the most likely reason?", o: [
          { t: "Its price has fallen because investors expect a dividend cut", ok: true, why: "Right. A classic dividend trap warning." },
          { t: "It's a guaranteed bargain", why: "Dividends aren't guaranteed." },
          { t: "It's growing fastest", why: "Fast growers usually yield little." } ] }
      ],
      explain: {
        prompt: "Explain dividend yield and the payout ratio, and why a high dividend yield isn't always safe income.",
        model: "Dividend yield is the yearly dividend per share divided by the share price, and the payout ratio is dividends divided by net income. A very high yield often comes from a falling price, because investors expect a cut. If the payout ratio is above 100%, the company pays out more than it earns, so the dividend may not last. Dividends aren't guaranteed.",
        checklist: ["Yield = dividend ÷ price", "Payout = dividends ÷ net income", "A high yield can come from a falling price", "Payout above 100% can't last; dividends can be cut"]
      },
      mastery: [
        { q: "A stock pays $1.20 a year, trades at $30 and has EPS of $1.50. What are its yield and payout ratio?", o: [
          { t: "4% yield, 80% payout", ok: true, why: "Right. $1.20 ÷ $30 and $1.20 ÷ $1.50." },
          { t: "80% yield, 4% payout", why: "They're swapped." },
          { t: "4% yield, 125% payout", why: "Payout is dividend ÷ EPS: $1.20 ÷ $1.50." } ] },
        { q: "Which is the biggest warning sign for a dividend?", o: [
          { t: "A payout ratio of 130% while profits are falling", ok: true, why: "Right. It's paying out more than it earns, and earnings are shrinking." },
          { t: "A payout ratio of 35%", why: "That leaves plenty of room." },
          { t: "A yield in line with similar companies", why: "That's normal." } ] },
        { q: "Why do fast-growing companies often pay little or no dividend?", o: [
          { t: "They reinvest their profits to grow", ok: true, why: "Right. Kept profit funds growth." },
          { t: "They're not allowed to pay one", why: "They can; they usually choose not to." },
          { t: "They never make profits", why: "Many do; they reinvest them." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"A high dividend yield means safe income.\"", ok: true, why: "Right. It often signals an expected cut." },
          { t: "\"A board can cut a dividend.\"", why: "That's true." },
          { t: "\"Payout ratio = dividends ÷ net income.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "3.8",
      title: "Buybacks, stock pay and dilution",
      needs: ["3.7", "2.10"],
      hook: {
        q: "A pizza is cut into 8 slices and you own 2. The owner cuts 2 more slices from the same pizza to pay the cooks. What happened to your share?",
        o: ["Nothing: you still have 2 slices", "It shrank from 25% to 20% of the pizza", "It grew"],
        ans: 1,
        reveal: "Paying staff in new shares works the same way. No cash leaves, but every other owner's slice shrinks. That's dilution, and it's a real cost."
      },
      cards: [
        {
          title: "Your slice can grow or shrink",
          body: "Your slice of a company is your shares ÷ all its shares. New shares, whether sold to raise money, used to buy another company or given to staff, dilute you: the same profit is shared among more slices. Buybacks do the opposite: the company uses cash to buy its own shares and cancel them, so each remaining share owns more. Watch the diluted share count over several years: is it rising, flat or falling?",
          scenario: "Sunny Cup has 60,000 shares and EPS of $1.00. If it gave 3,000 new shares to staff, the same $60,000 of profit would be split 63,000 ways: EPS about $0.95."
        },
        {
          title: "Stock pay is a real cost",
          body: "Many companies, especially in tech, pay staff partly in shares or options: stock-based compensation. It's recorded as an expense, but because no cash leaves, it's added back in the cash flow statement and is often left out of adjusted profit. The owners still pay, through dilution. Many companies also spend cash on buybacks partly to cancel out those new shares, so a buyback that only keeps the share count flat is really paying staff, not returning cash to owners.",
          scenario: "A company gives staff 2% more shares each year and spends $1 billion on buybacks that shrink the count by 2%. The share count stays flat: in effect, the $1 billion went to employees."
        }
      ],
      practice: [
        { q: "The share count rises from 100 million to 105 million while net income stays the same. What happens to EPS?", o: [
          { t: "It falls about 4.8%", ok: true, why: "Right. 100 ÷ 105 ≈ 0.952." },
          { t: "It rises 5%", why: "More shares means less profit per share." },
          { t: "Nothing", why: "The same profit is split over more shares." } ] },
        { q: "Why is stock-based pay added back in the cash flow statement?", o: [
          { t: "It's an expense, but no cash leaves when the shares are granted", ok: true, why: "Right. It's non-cash." },
          { t: "Because it isn't a cost at all", why: "Owners pay through dilution." },
          { t: "Because the government pays it", why: "The company's owners bear it." } ] },
        { q: "A company buys back 3% of its shares in a year while issuing 3% new shares to staff. What happens to your slice?", o: [
          { t: "It stays about the same", ok: true, why: "Right. The buyback only cancelled out the new shares." },
          { t: "It grows 3%", why: "The new shares offset the buyback." },
          { t: "It shrinks 6%", why: "The two cancel out." } ] }
      ],
      explain: {
        prompt: "Explain how buybacks and stock-based pay change your slice of a company, and why stock-based pay isn't free.",
        model: "Buybacks use cash to cancel shares, so each remaining share owns a bigger slice and EPS rises. Stock-based pay gives staff new shares, which dilutes every other owner: the same profit is split among more shares. It's non-cash, so it's added back in cash flow and often left out of adjusted profit, but owners still pay through dilution, so it's a real cost.",
        checklist: ["Buybacks shrink the share count", "New shares dilute existing owners", "Stock pay is non-cash but paid through dilution", "Check the share count over time"]
      },
      mastery: [
        { q: "A company's free cash flow looks strong, but it adds back $2 billion of stock-based pay every year. What should an analyst do?", o: [
          { t: "Treat the stock-based pay as a real cost when judging the cash", ok: true, why: "Right. Owners pay for it through dilution." },
          { t: "Ignore it: it's non-cash", why: "Non-cash isn't free." },
          { t: "Add it back a second time", why: "That would overstate cash even more." } ] },
        { q: "Over five years, a company's share count rose 15% and its net income rose 15%. What happened to EPS?", o: [
          { t: "It stayed roughly flat", ok: true, why: "Right. Profit grew, but so did the slices." },
          { t: "It rose 15%", why: "The extra shares soaked up the growth." },
          { t: "It rose 30%", why: "More shares lower EPS, they don't raise it." } ] },
        { q: "When does a buyback most clearly help the owners who don't sell?", o: [
          { t: "When the company buys its shares for less than they're worth", ok: true, why: "Right. Value moves from sellers to remaining owners." },
          { t: "Whenever the share price is at a record high", why: "Overpaying moves value to the sellers." },
          { t: "Always, at any price", why: "Price matters." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Stock-based pay is free because no cash is spent.\"", ok: true, why: "Right. Owners pay through dilution." },
          { t: "\"New shares dilute existing owners.\"", why: "That's true." },
          { t: "\"Buybacks shrink the share count.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "3.9",
      title: "Different industries, different yardsticks",
      needs: ["3.8"],
      hook: {
        q: "You'd judge a bakery by the profit it makes on its bread. Would you judge a bank by its EBITDA, profit before interest?",
        o: ["Yes: every company is measured the same way", "No: interest is a bank's main business, so a measure before interest leaves out the core", "Banks don't make profits"],
        ans: 1,
        reveal: "Each industry has its own yardsticks, built around how it makes money. Use the right one, then compare within the industry."
      },
      cards: [
        {
          title: "Banks and REITs",
          body: "Banks borrow and lend for a living, so interest is their raw material: EBITDA, enterprise value and debt-to-equity tell you little. Analysts use price-to-book (share price ÷ book equity per share), return on equity and the net interest margin (interest earned minus interest paid, compared with the assets that earn it). Real estate investment trusts (REITs) own buildings, and depreciation can understate what those are worth, so they report funds from operations (FFO): net income with real-estate depreciation added back and gains from selling property taken out. They're valued on price ÷ FFO per share.",
          scenario: "A REIT reports net income of $50 million, real-estate depreciation of $80 million and a $10 million gain from selling a building. FFO = 50 + 80 − 10 = $120 million."
        },
        {
          title: "Software and retailers",
          body: "Young software companies often have no profit yet, so analysts look at EV/sales, recurring revenue and the \"Rule of 40\": revenue growth (%) plus profit margin (%) should be at least 40. It's a rule of thumb, not a law, and companies pick which margin to use. Retailers are judged on same-store sales (growth at stores open for over a year, leaving out new openings), inventory turnover and gross margin. Match the yardstick to the business, then compare within the industry.",
          scenario: "A software firm growing 30% a year with a 15% free-cash-flow margin scores 45 on the Rule of 40. One growing 50% with a −20% margin scores 30."
        }
      ],
      practice: [
        { q: "Which yardsticks suit a bank best?", o: [
          { t: "Price-to-book and return on equity", ok: true, why: "Right. Plus the net interest margin." },
          { t: "EV/EBITDA", why: "Interest is a bank's business, so a before-interest measure misses the core." },
          { t: "Same-store sales", why: "That's for retailers." } ] },
        { q: "What does FFO add back to a REIT's net income?", o: [
          { t: "Depreciation on its buildings", ok: true, why: "Right. And it takes out gains from selling property." },
          { t: "Its rent", why: "Rent is already in revenue." },
          { t: "Its dividends", why: "Dividends are paid out of earnings; they aren't added back." } ] },
        { q: "What do same-store sales measure?", o: [
          { t: "Sales growth at stores open for over a year, leaving out new openings", ok: true, why: "Right. It shows whether existing stores are selling more." },
          { t: "How many stores a retailer owns", why: "That's a store count." },
          { t: "Sales at rivals' stores", why: "It's the retailer's own stores." } ] }
      ],
      explain: {
        prompt: "Explain why different industries use different metrics, with an example.",
        model: "Each industry makes money differently, so the right yardstick differs. Banks earn from interest, so EBITDA and EV don't fit; they're judged on price-to-book and return on equity. REITs use funds from operations because depreciation understates their buildings. Software companies are judged on sales growth and the Rule of 40, and retailers on same-store sales. Match the metric to the business and compare within the industry.",
        checklist: ["Industries make money differently", "Banks: price-to-book, ROE", "REITs: FFO", "Software: growth, Rule of 40; retailers: same-store sales", "Compare within the industry"]
      },
      mastery: [
        { q: "Why is EV/EBITDA rarely used for banks?", o: [
          { t: "Interest is a bank's main business, so a measure before interest leaves out the core", ok: true, why: "Right. Deposits and loans are its raw material." },
          { t: "Banks have no debt", why: "Banks are mostly funded by deposits and debt." },
          { t: "Banks aren't allowed to report EBITDA", why: "It's just not meaningful for them." } ] },
        { q: "A REIT's P/E is 60, but its price ÷ FFO is 15. Why the gap?", o: [
          { t: "Big depreciation on its buildings cuts net income but not FFO", ok: true, why: "Right. FFO adds real-estate depreciation back." },
          { t: "FFO includes next year's rent", why: "It uses this year's results." },
          { t: "The P/E must be a mistake", why: "Both are right; they measure different things." } ] },
        { q: "A software company grows revenue 25% a year with a 20% profit margin. What's its Rule of 40 score?", o: [
          { t: "45: it passes", ok: true, why: "Right. 25 + 20." },
          { t: "5", why: "Add, don't subtract." },
          { t: "500", why: "Add, don't multiply." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"You can compare ratios across any industries.\"", ok: true, why: "Right. Each industry has its own yardsticks and typical levels." },
          { t: "\"Banks are often judged on price-to-book.\"", why: "That's true." },
          { t: "\"REITs use FFO.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "3.10",
      title: "Peers, not the whole market",
      needs: ["3.9"],
      hook: {
        q: "Five similar companies have P/Es of 12, 14, 15, 16 and 200. The last one's profit nearly vanished this year. What's a fair \"typical\" P/E for the group?",
        o: ["51.4, the simple average", "About 15: the middle value, since one outlier wrecks the average", "200, the highest"],
        ans: 1,
        reveal: "One tiny profit made a giant P/E and dragged the simple average to 51. The median (15), or the group's total value ÷ total profit (about 16.5), describes the group far better."
      },
      cards: [
        {
          title: "Compare with true peers",
          body: "A company's ratios mean most next to its peers: companies in the same business, of similar size, growth and risk. Comparing a grocer's P/E with the whole stock market's mixes in software and chip companies that grow faster and trade at very different multiples. Analysts build a comparables (\"comps\") table of peers and ask why the company trades at a premium or a discount. Cheaper than peers can be a bargain, or deserved: slower growth, more debt or lower returns.",
          scenario: "\"Trading at 12 times earnings against peers at 15\" is a classic pitch line. The next question is always: why is it cheaper?"
        },
        {
          title: "Averages can mislead",
          body: "A simple average of ratios is easily wrecked by one outlier: a company whose profit almost vanished can have a P/E of 200. The median (the middle value) ignores outliers, and the aggregate (the group's total market value ÷ its total profit) weights each company by size. Loss-making companies have no meaningful P/E, so they drop out of P/E averages, which can hide how many in a group lose money. Always ask which average you're looking at.",
          scenario: "In one January 2026 dataset of about 6,000 U.S. listed companies, 57% had lost money over the previous year, so most had no meaningful P/E at all."
        }
      ],
      practice: [
        { q: "What's the best yardstick for a grocery chain's P/E?", o: [
          { t: "Other grocery chains' P/Es", ok: true, why: "Right. Same business model." },
          { t: "The whole stock market's P/E", why: "That mixes in very different businesses." },
          { t: "A software company's P/E", why: "A very different business." } ] },
        { q: "Five P/Es: 10, 11, 12, 13 and 90. What's the median?", o: [
          { t: "12", ok: true, why: "Right. The middle value." },
          { t: "27.2", why: "That's the simple average, dragged up by the 90." },
          { t: "90", why: "That's the outlier." } ] },
        { q: "Why can a simple average of P/Es mislead?", o: [
          { t: "One company with tiny profits and a huge P/E can drag it far up", ok: true, why: "Right. Use the median or the aggregate." },
          { t: "Averages are always wrong", why: "They're fine without outliers." },
          { t: "P/Es can't be added", why: "They can; the problem is outliers." } ] }
      ],
      explain: {
        prompt: "Explain why you compare a company with its peers rather than the whole market, and why an average ratio can mislead.",
        model: "Peers are companies in the same business with similar size, growth and risk, so their ratios are a fair yardstick; the whole market mixes in very different businesses. A simple average of ratios can be dragged far off by one outlier, like a P/E of 200 from a company whose profit nearly vanished, so use the median or the group's total value divided by its total profit, and ask which average you're looking at.",
        checklist: ["Peers: same business, similar size, growth and risk", "Not the whole market", "One outlier can wreck a simple average", "Use the median or the aggregate"]
      },
      mastery: [
        { q: "A chipmaker trades at 30 times earnings. The whole market trades at 22 times; similar chipmakers at 38 times. Next to its peers, it looks…", o: [
          { t: "Cheaper", ok: true, why: "Right. 30 against 38. Then ask why." },
          { t: "More expensive", why: "That's against the whole market, not its peers." },
          { t: "Exactly fairly priced", why: "Ratios alone can't show that." } ] },
        { q: "Peers' P/Es: 8, 9, 10, 11 and 120. Which number best describes a typical peer?", o: [
          { t: "10, the median", ok: true, why: "Right. The 120 is an outlier." },
          { t: "31.6, the simple average", why: "The outlier drags it up." },
          { t: "120", why: "That's the outlier." } ] },
        { q: "A company trades at a 20% discount to its peers. What should you ask first?", o: [
          { t: "Why: slower growth, more debt or lower returns?", ok: true, why: "Right. A discount can be deserved." },
          { t: "Nothing: buy it", why: "Cheap can be cheap for a reason." },
          { t: "Whether its peers have more shares", why: "Share count doesn't explain a P/E discount." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"An average P/E always describes a typical company.\"", ok: true, why: "Right. One outlier can wreck it." },
          { t: "\"The median ignores outliers.\"", why: "That's true." },
          { t: "\"Peers should be similar businesses.\"", why: "That's true." } ] }
      ]
    },

    // ---------- Branch 4: What makes a business good (D58). Sources: Porter, "The Five Competitive Forces That Shape
    // Strategy", HBR January 2008; Damodaran January 2026 U.S. industry data (margins, % of money-losing firms). ----------
    {
      id: "4.1",
      title: "Supply and demand",
      needs: ["0.1"],
      hook: {
        q: "On a sunny day a street vendor sells umbrellas for $5. When a sudden storm hits, the price jumps to $15. Why?",
        o: ["The vendor is just greedy", "Many more people want umbrellas right now, and there are only so many to sell", "The city set a new price"],
        ans: 1,
        reveal: "Prices move when demand or supply shifts. When buyers suddenly want more than sellers have, the price rises until the two balance again."
      },
      cards: [
        {
          title: "Demand and supply set the price",
          body: "Demand is how much buyers want to buy at each price: at higher prices they usually buy less. Supply is how much sellers offer at each price: at higher prices they usually offer more. The market price settles where the two meet, at the price where the amount buyers want equals the amount sellers offer. No single seller decides it; it comes out of everyone's buying and selling.",
          scenario: "Concert tickets: if 10,000 fans want seats and only 5,000 seats exist, resale prices climb until enough fans drop out."
        },
        {
          title: "When demand or supply shifts",
          body: "If demand rises (more buyers, or buyers wanting more), the price tends to rise; if supply rises (more sellers, or cheaper production), the price tends to fall. And the other way round. High prices and profits also attract new sellers, which adds supply and pulls prices back down, unless something keeps the newcomers out. That's why a business earning high profits needs protection from competition, which the next lessons explore.",
          scenario: "A sneaker drop sells out and resale prices jump. When the brand restocks, supply rises and resale prices fall back."
        }
      ],
      practice: [
        { q: "A frost destroys half the orange crop. What happens to orange prices, all else equal?", o: [
          { t: "They rise: supply has fallen", ok: true, why: "Right. Fewer oranges for the same buyers." },
          { t: "They fall", why: "Less supply pushes prices up." },
          { t: "Nothing: prices are fixed", why: "Prices move with supply and demand." } ] },
        { q: "A study shows oranges are very healthy, and demand jumps. What happens to prices?", o: [
          { t: "They rise", ok: true, why: "Right. More buyers want the same oranges." },
          { t: "They fall", why: "More demand pushes prices up." },
          { t: "They can't change", why: "They move with demand." } ] },
        { q: "Why do high profits in an industry tend not to last if nothing keeps rivals out?", o: [
          { t: "New sellers enter, adding supply and pushing prices down", ok: true, why: "Right. Profit attracts competition." },
          { t: "The government always caps profits", why: "It usually doesn't." },
          { t: "Customers refuse to pay for profitable products", why: "Competition, not customers' views on profit, erodes it." } ] }
      ],
      explain: {
        prompt: "Explain how supply and demand set a price, and what happens when demand suddenly rises.",
        model: "The price settles where the amount buyers want to buy equals the amount sellers want to sell. If demand suddenly rises, buyers want more than sellers have at the old price, so the price goes up until enough buyers drop out or sellers bring more to market. It isn't set by one greedy seller; it comes out of everyone's buying and selling.",
        checklist: ["Price settles where demand meets supply", "More demand pushes the price up", "More supply pushes it down", "Not set by one greedy seller"]
      },
      mastery: [
        { q: "A new factory doubles the supply of a phone chip while demand stays the same. What happens to the chip's price?", o: [
          { t: "It tends to fall", ok: true, why: "Right. More supply, same demand." },
          { t: "It tends to rise", why: "More supply pushes prices down." },
          { t: "Nothing changes", why: "Supply changed, so the price moves." } ] },
        { q: "Umbrellas jump from $5 to $15 in a storm. What best explains it?", o: [
          { t: "Demand rose sharply while supply stayed the same", ok: true, why: "Right. Everyone wants one at once." },
          { t: "The vendor suddenly became greedy", why: "The vendor could ask $15 on a sunny day, but nobody would pay it." },
          { t: "Umbrellas cost more to make that day", why: "Costs didn't change; demand did." } ] },
        { q: "An industry earns very high profits and nothing stops new firms from joining. What usually happens over time?", o: [
          { t: "New firms join, supply rises and profits shrink", ok: true, why: "Right. Competition erodes unprotected profits." },
          { t: "Profits keep rising forever", why: "Newcomers compete them away." },
          { t: "Prices are frozen by law", why: "Usually they aren't." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Prices are set by whoever is greediest.\"", ok: true, why: "Right. Supply and demand set them." },
          { t: "\"More supply tends to lower prices.\"", why: "That's true." },
          { t: "\"More demand tends to raise prices.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "4.2",
      title: "Elasticity and pricing power",
      needs: ["4.1"],
      hook: {
        q: "A campus coffee shop raises its prices 10% and sells 4% fewer cups. What happens to its revenue?",
        o: ["It falls 4%", "It rises about 5.6%", "It rises 10%"],
        ans: 1,
        reveal: "1.10 × 0.96 = 1.056. Customers barely cut back, so the higher price more than made up for the lost cups. That's pricing power."
      },
      cards: [
        {
          title: "Price elasticity",
          body: "Price elasticity of demand measures how strongly buyers react to a price change: the % change in the amount bought ÷ the % change in price. If buyers cut back by a smaller percentage than the price rose, demand is inelastic, and raising the price raises revenue. If they cut back by a bigger percentage, demand is elastic, and raising the price loses revenue. Necessities and products with few substitutes tend to be inelastic; products with many close substitutes tend to be elastic.",
          scenario: "The coffee shop: price +10%, cups −4%. Elasticity is about −0.4, so demand is inelastic, and revenue rises 5.6%."
        },
        {
          title: "Pricing power",
          body: "Pricing power is the ability to raise prices without losing many customers. It comes from whatever makes customers stick: a strong brand, few substitutes, high switching costs, or a product people need. It shows up in margins: companies that can pass rising costs on to customers protect their margins during inflation, while those that can't get squeezed. In January 2026 data, U.S. tobacco companies earned an average pre-tax operating margin of about 44%; grocery chains earned about 2%.",
          scenario: "Analysts read earnings reports for \"price\" versus \"volume\". A company that raised prices 6% and sold only 1% less has pricing power that's working."
        }
      ],
      practice: [
        { q: "A price rises 10% and the amount sold falls 20%. Demand is…", o: [
          { t: "Elastic: revenue falls", ok: true, why: "Right. Buyers cut back more than the price rose." },
          { t: "Inelastic: revenue rises", why: "A 20% drop is bigger than the 10% rise." },
          { t: "Impossible to tell", why: "Compare the two percentages." } ] },
        { q: "Which product probably has the most pricing power?", o: [
          { t: "A medicine with no alternative", ok: true, why: "Right. No substitutes, and people need it." },
          { t: "A store-brand bottle of water", why: "Many close substitutes." },
          { t: "A plain white T-shirt", why: "Many close substitutes." } ] },
        { q: "If demand is inelastic and a company raises its price, its revenue…", o: [
          { t: "Rises", ok: true, why: "Right. Buyers cut back less than the price rose." },
          { t: "Falls", why: "That's elastic demand." },
          { t: "Must stay exactly the same", why: "It rises when demand is inelastic." } ] }
      ],
      explain: {
        prompt: "Explain price elasticity and pricing power, and why raising prices doesn't always lose revenue.",
        model: "Price elasticity measures how much buyers cut back when the price rises. If they cut back by a smaller percentage than the price went up, demand is inelastic and revenue rises; if they cut back by more, demand is elastic and revenue falls. Pricing power is the ability to raise prices without losing many customers, which comes from things like strong brands, few substitutes or switching costs.",
        checklist: ["Elasticity: how much buyers react to a price change", "Inelastic: revenue rises with price", "Elastic: revenue falls", "Pricing power comes from brands, few substitutes, switching costs"]
      },
      mastery: [
        { q: "A streaming service raises its price 20% and loses 5% of its subscribers. About how does its revenue change?", o: [
          { t: "Up about 14%", ok: true, why: "Right. 1.20 × 0.95 = 1.14." },
          { t: "Down 5%", why: "The higher price more than makes up for the lost subscribers." },
          { t: "Up 20%", why: "It lost some subscribers." } ] },
        { q: "Gas prices jump, but people still drive to work. In the short run, demand for gas is…", o: [
          { t: "Inelastic", ok: true, why: "Right. People can't easily cut back." },
          { t: "Elastic", why: "They barely cut back." },
          { t: "Unrelated to price", why: "It responds a little, just not much." } ] },
        { q: "During inflation, which company is likeliest to protect its margins?", o: [
          { t: "One that can raise prices without losing many customers", ok: true, why: "Right. Pricing power passes costs on." },
          { t: "One selling a product with many cheap substitutes", why: "Its customers would switch." },
          { t: "Whichever has the most revenue", why: "Size isn't pricing power." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Raising prices always loses revenue.\"", ok: true, why: "Right. Not when demand is inelastic." },
          { t: "\"Products with few substitutes tend to have pricing power.\"", why: "That's true." },
          { t: "\"With elastic demand, buyers react strongly to price.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "4.3",
      title: "Market structures",
      needs: ["4.2"],
      hook: {
        q: "A few big airlines carry most U.S. passengers. Does having so few competitors guarantee them big profits?",
        o: ["Yes: few competitors means big profits", "No: in January 2026 data, about 61% of U.S.-listed air transport companies had lost money over the year", "Airlines aren't allowed to make profits"],
        ans: 1,
        reveal: "Few rivals isn't enough. Airlines sell nearly identical seats, carry huge fixed costs and fight fare wars, so profits stay thin."
      },
      cards: [
        {
          title: "Four market structures",
          body: "Perfect competition: many sellers of an identical product and easy entry, so nobody can charge more than the market price, and long-run profits are competed away. Monopolistic competition: many sellers with slightly different products, so each has a little pricing power. Oligopoly: a few big firms that watch and react to each other's moves. Monopoly: one seller with no close substitutes, often regulated so it can't overcharge.",
          scenario: "Tomatoes at a farmers' market, the pizza places near campus, the two or three airlines at a hub airport, and the only bridge into town."
        },
        {
          title: "Few rivals isn't enough",
          body: "Fewer, better-protected competitors usually means more profit can survive, but not always. When rivals sell nearly identical products, carry high fixed costs and fight over price, profits stay thin even with only a few players. If one cuts its price, the others usually match, so everyone keeps the same share and earns less: a price war. Agreeing with rivals to fix prices is illegal.",
          scenario: "In January 2026 data, about 61% of U.S.-listed air transport companies had lost money over the previous year, and the industry's average operating margin was under 5%."
        }
      ],
      practice: [
        { q: "Many farmers sell identical wheat, and anyone can start farming. Which market structure is that?", o: [
          { t: "Perfect competition", ok: true, why: "Right. Many sellers, identical product, easy entry." },
          { t: "Monopoly", why: "That's one seller." },
          { t: "Oligopoly", why: "That's a few big firms." } ] },
        { q: "Three big carriers serve most of a country's mobile phone customers. Which structure is that?", o: [
          { t: "Oligopoly", ok: true, why: "Right. A few big firms." },
          { t: "Perfect competition", why: "That needs many small sellers." },
          { t: "Monopoly", why: "There are three, not one." } ] },
        { q: "Why is a monopoly, like a local water company, often regulated?", o: [
          { t: "With no competitors, it could charge too much", ok: true, why: "Right. Regulators cap its prices or profits." },
          { t: "Monopolies always lose money", why: "Unregulated, they could earn a lot." },
          { t: "To make it compete with itself", why: "Regulation limits its pricing." } ] }
      ],
      explain: {
        prompt: "Explain the main market structures and why having few competitors doesn't guarantee profits.",
        model: "Markets range from perfect competition, with many sellers of identical products where profits get competed away, through monopolistic competition and oligopoly, with a few big rivals, to monopoly, with one seller. Fewer protected rivals usually means more profit, but not always: if the few sell identical products, carry high fixed costs and start price wars, as airlines do, profits stay thin.",
        checklist: ["Perfect competition: many sellers, identical products", "Oligopoly: a few big rivals", "Monopoly: one seller", "Few rivals isn't enough: identical products and price wars keep profits thin"]
      },
      mastery: [
        { q: "A city has hundreds of restaurants, each with a slightly different menu. Which structure is that?", o: [
          { t: "Monopolistic competition", ok: true, why: "Right. Many sellers, each a little different." },
          { t: "Monopoly", why: "That's one seller." },
          { t: "Perfect competition", why: "Their products aren't identical." } ] },
        { q: "In perfect competition, what happens to profits above the normal return in the long run?", o: [
          { t: "They're competed away", ok: true, why: "Right. New sellers keep entering until they're gone." },
          { t: "They grow forever", why: "Easy entry erodes them." },
          { t: "The government sets them", why: "Competition does." } ] },
        { q: "Two gas stations face each other at a crossing. One cuts its price by 10 cents. What usually happens?", o: [
          { t: "The other matches, and both earn less", ok: true, why: "Right. A price war." },
          { t: "The one that cut wins every customer forever", why: "The rival matches." },
          { t: "Nothing changes", why: "The rival reacts." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Few competitors guarantees profit.\"", ok: true, why: "Right. Airlines show it doesn't." },
          { t: "\"Price wars shrink margins.\"", why: "That's true." },
          { t: "\"Monopolies are often regulated.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "4.4",
      title: "Porter's five forces",
      needs: ["4.3"],
      hook: {
        q: "Ride-hailing grew enormously for a decade, yet the biggest companies lost money for most of that time. What's the best explanation?",
        o: ["Growth always brings profit, so the accounts must be wrong", "Riders and drivers switch apps easily and rivals compete on price, so growth didn't protect profits", "Cars are free to run"],
        ans: 1,
        reveal: "Michael Porter's five forces explain it: an industry's structure, not how fast it grows, decides how much profit it keeps."
      },
      cards: [
        {
          title: "Five forces",
          body: "Michael Porter of Harvard Business School argued that five forces decide how much profit an industry keeps: rivalry among existing competitors, the threat of new entrants, the threat of substitutes (other ways to meet the same need), the bargaining power of buyers, and the bargaining power of suppliers. The stronger the forces, the more profit leaks away to rivals, newcomers, customers and suppliers.",
          scenario: "A campus pizza shop: new shops open easily (entrants), there's only one cheese supplier nearby (suppliers), students compare prices on apps (buyers), instant noodles are cheap (substitutes), and three shops share the block (rivalry). Expect thin margins.",
          source: "Michael E. Porter, \"The Five Competitive Forces That Shape Strategy\", Harvard Business Review, January 2008 (updating his 1979 article)"
        },
        {
          title: "Structure beats growth",
          body: "Porter argued that industry structure, not growth or short-term factors, sets long-run profitability. A fast-growing industry can still be a poor one if customers switch easily, newcomers keep arriving and rivals cut prices. A slow-growing industry can be very profitable if the forces are weak: loyal customers, few substitutes, high barriers to entry and suppliers with little power.",
          scenario: "Ride-hailing: many riders and drivers use more than one app and switch on price, and new rivals can launch city by city, so years of fast growth didn't bring steady profits."
        }
      ],
      practice: [
        { q: "Which is one of Porter's five forces?", o: [
          { t: "The threat of substitutes", ok: true, why: "Right. Other ways to meet the same need." },
          { t: "The CEO's salary", why: "That isn't a competitive force." },
          { t: "The share price", why: "That isn't a competitive force." } ] },
        { q: "Students compare pizza prices on an app and switch shops to save a dollar. Which force is strong?", o: [
          { t: "The bargaining power of buyers", ok: true, why: "Right. Customers can easily take their business elsewhere." },
          { t: "The bargaining power of suppliers", why: "This is about customers." },
          { t: "The threat of new entrants", why: "This is about existing customers switching." } ] },
        { q: "An industry where anyone can start up with little money faces…", o: [
          { t: "A high threat of new entrants", ok: true, why: "Right. Low barriers to entry." },
          { t: "A low threat of new entrants", why: "Easy entry means a high threat." },
          { t: "No rivalry at all", why: "Easy entry usually means more rivals." } ] }
      ],
      explain: {
        prompt: "Explain Porter's five forces and why a fast-growing industry isn't always a profitable one.",
        model: "Porter's five forces are rivalry among competitors, the threat of new entrants, the threat of substitutes, and the bargaining power of buyers and of suppliers. The stronger they are, the more profit leaks away. Industry structure, not growth, sets long-run profitability, so a fast-growing industry where customers switch easily and newcomers keep arriving, like ride-hailing, can still struggle to make money.",
        checklist: ["Rivalry", "New entrants", "Substitutes", "Buyer and supplier power", "Structure, not growth, sets profitability"]
      },
      mastery: [
        { q: "Only one company makes a key part that every carmaker needs. Which force is strong for the carmakers?", o: [
          { t: "The bargaining power of suppliers", ok: true, why: "Right. The supplier can name its price." },
          { t: "The bargaining power of buyers", why: "The carmakers are the buyers here, and they're weak." },
          { t: "The threat of substitutes", why: "There's no substitute part, which is the problem." } ] },
        { q: "Video calls let companies skip many business trips. For airlines, that's…", o: [
          { t: "A threat of substitutes", ok: true, why: "Right. Another way to meet the same need." },
          { t: "The bargaining power of suppliers", why: "Video-call firms don't supply airlines." },
          { t: "A new entrant into flying", why: "They don't fly planes; they replace the trip." } ] },
        { q: "Which industry is likely to keep the most profit?", o: [
          { t: "Loyal customers, few substitutes, high barriers to entry and weak suppliers", ok: true, why: "Right. Weak forces everywhere." },
          { t: "Easy entry, many substitutes and price-shopping customers", why: "Strong forces leak profit." },
          { t: "Any industry that's growing fast", why: "Growth doesn't fix a bad structure." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Growth is what makes an industry profitable.\"", ok: true, why: "Right. Structure does." },
          { t: "\"Easy entry tends to compete profits away.\"", why: "That's true." },
          { t: "\"Powerful suppliers can squeeze an industry's margins.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "4.5",
      title: "Moats: lasting advantages",
      needs: ["4.4"],
      hook: {
        q: "A new phone has a better camera than the market leader's. Why don't most of the leader's users switch?",
        o: ["They haven't heard of it", "Their photos, apps, messages and accessories are tied to the phone they have: switching is a hassle", "Better products always win straight away"],
        ans: 1,
        reveal: "A great product can be copied or beaten. What protects a company's profits is a moat: something that keeps customers from leaving or rivals from catching up."
      },
      cards: [
        {
          title: "Five sources of a moat",
          body: "A moat is a lasting advantage that protects a company's profits from competitors, like the water around a castle. Morningstar, an investment research firm, names five sources: intangible assets (brands, patents, licences), switching costs (leaving is costly, risky or a hassle), network effects (the product gets more valuable as more people use it), cost advantage (making things more cheaply than rivals), and efficient scale (a market only big enough for one or two firms, so a newcomer couldn't earn enough).",
          scenario: "A drug patent (intangible asset), years of photos and apps on your phone (switching costs), a marketplace buyers use because the sellers are there (network effect), a giant retailer buying more cheaply than anyone (cost advantage), a single pipeline serving a region (efficient scale).",
          source: "Morningstar, economic moat methodology (five moat sources; wide moat 20+ years, narrow 10+ years)"
        },
        {
          title: "A great product isn't a moat",
          body: "Products can be copied or beaten; a moat is what stops the copying or keeps customers from leaving. Moats also wear out: patents expire, technology changes and brands fade. Morningstar calls an advantage expected to last 20 years or more a wide moat, and one expected to last at least 10 years a narrow moat. Investors pay more for companies with wide moats, because their profits are likelier to last.",
          scenario: "When a big drug's patent expires, cheap copies (generics) arrive and the original's sales often fall sharply soon after: the moat is gone."
        }
      ],
      practice: [
        { q: "All your friends use one messaging app, so you stay on it too. Which moat source is that?", o: [
          { t: "A network effect", ok: true, why: "Right. It's worth more because everyone's on it." },
          { t: "A cost advantage", why: "That's about making things more cheaply." },
          { t: "Efficient scale", why: "That's about a market too small for newcomers." } ] },
        { q: "Which of these is a moat source?", o: [
          { t: "Switching costs", ok: true, why: "Right. Leaving is costly or a hassle." },
          { t: "A new advertising campaign", why: "Rivals can advertise too." },
          { t: "One popular product launch", why: "A product can be copied." } ] },
        { q: "Why isn't a great product, on its own, a moat?", o: [
          { t: "Rivals can copy or beat it", ok: true, why: "Right. A moat stops that." },
          { t: "Great products never sell", why: "They sell; they just don't stay protected." },
          { t: "Moats only come from size", why: "There are five sources." } ] }
      ],
      explain: {
        prompt: "Explain what a moat is, name its sources, and why a great product alone isn't one.",
        model: "A moat is a lasting advantage that protects a company's profits from competitors. Its sources are intangible assets like brands and patents, switching costs, network effects, cost advantages and efficient scale. A great product alone isn't a moat, because rivals can copy or beat it; a moat is what stops the copying or keeps customers from leaving.",
        checklist: ["A lasting advantage that protects profits", "Brands, patents, licences", "Switching costs or network effects", "Cost advantage or efficient scale", "A product alone can be copied"]
      },
      mastery: [
        { q: "A company's accounting software is costly and risky for its clients to replace. Which moat source is that?", o: [
          { t: "Switching costs", ok: true, why: "Right. Leaving is a costly hassle." },
          { t: "A network effect", why: "Its value doesn't rise as others join." },
          { t: "Efficient scale", why: "That's about market size." } ] },
        { q: "A huge retailer buys so much that suppliers give it the lowest prices, so it can undercut rivals. Which moat source is that?", o: [
          { t: "A cost advantage", ok: true, why: "Right. It's cheaper to supply." },
          { t: "A network effect", why: "Shoppers don't gain from each other." },
          { t: "An intangible asset", why: "That's brands, patents and licences." } ] },
        { q: "What usually happens when a big drug's patent expires?", o: [
          { t: "Cheap copies arrive and the original's sales and prices fall", ok: true, why: "Right. The moat has gone." },
          { t: "Its sales rise", why: "Substitutes take sales away." },
          { t: "Nothing changes", why: "Copies arrive quickly." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"A great product is a moat.\"", ok: true, why: "Right. Products can be copied." },
          { t: "\"A patent can be a moat until it expires.\"", why: "That's true." },
          { t: "\"A network effect grows stronger with more users.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "4.6",
      title: "Fixed costs and operating leverage",
      needs: ["4.5", "2.3"],
      hook: {
        q: "A gym's costs are almost all fixed: $80,000 a month for rent, staff and equipment. Revenue is $100,000 a month. If revenue falls 10%, by how much does profit fall?",
        o: ["10%", "50%: from $20,000 to $10,000", "It doesn't change"],
        ans: 1,
        reveal: "Fixed costs don't shrink when sales do, so a small drop in sales takes a big bite out of profit. That's operating leverage."
      },
      cards: [
        {
          title: "Fixed and variable costs",
          body: "Fixed costs stay the same whatever you sell, at least for a while: rent, salaries, equipment. Variable costs rise and fall with each sale: ingredients, packaging, delivery. Each sale's contribution is its price minus its variable cost, and contributions go first to covering the fixed costs; whatever's left is profit. The sales level where contributions exactly cover the fixed costs is the break-even point.",
          scenario: "Sunny Cup: each coffee sells for $4, and the beans, milk and cup cost $1.20, so each cup contributes $2.80 toward rent and wages."
        },
        {
          title: "Operating leverage",
          body: "When most costs are fixed, profit swings much more than sales, in both directions: that's operating leverage. The degree of operating leverage is the % change in operating profit ÷ the % change in sales; it's roughly the total contribution ÷ operating profit. Airlines, chipmakers and gyms have high operating leverage, booming in good years and losing money in bad ones. Businesses whose costs are mostly variable have steadier profits.",
          scenario: "The gym: contribution of about $100,000 (almost no variable costs) ÷ profit of $20,000 = operating leverage of 5. Sales +10% → profit +50%; sales −10% → profit −50%."
        }
      ],
      practice: [
        { q: "Which is a fixed cost for a coffee shop?", o: [
          { t: "Rent", ok: true, why: "Right. It's the same whatever it sells." },
          { t: "Coffee beans", why: "That rises with each cup." },
          { t: "Paper cups", why: "That rises with each cup." } ] },
        { q: "An item sells for $10 and its variable cost is $4. What's its contribution?", o: [
          { t: "$6", ok: true, why: "Right. $10 − $4 goes toward fixed costs and profit." },
          { t: "$14", why: "Subtract the variable cost." },
          { t: "$4", why: "That's the variable cost." } ] },
        { q: "Fixed costs are $60,000 and each item contributes $6. How many items to break even?", o: [
          { t: "10,000", ok: true, why: "Right. $60,000 ÷ $6." },
          { t: "6,000", why: "Divide the fixed costs by the contribution: $60,000 ÷ $6." },
          { t: "360,000", why: "Divide, don't multiply." } ] }
      ],
      explain: {
        prompt: "Explain fixed and variable costs, and why a 10% drop in sales can cut profit by much more than 10%.",
        model: "Fixed costs, like rent and salaries, stay the same whatever you sell; variable costs, like ingredients, rise and fall with each sale. When most costs are fixed, a drop in sales doesn't reduce costs much, so profit falls by far more than sales: that's operating leverage. A gym with $80,000 of fixed costs and $100,000 of revenue sees its profit halve when sales fall 10%.",
        checklist: ["Fixed costs stay the same", "Variable costs move with sales", "Fixed costs don't shrink when sales fall", "Profit swings more than sales: operating leverage"]
      },
      mastery: [
        { q: "A business has fixed costs of $50,000, revenue of $100,000 and no variable costs. Revenue rises 10%. What happens to profit?", o: [
          { t: "It rises from $50,000 to $60,000: +20%", ok: true, why: "Right. The extra $10,000 of revenue is all profit." },
          { t: "It rises 10%", why: "Costs didn't rise, so profit rises faster." },
          { t: "It rises 50%", why: "Recompute: $60,000 vs $50,000." } ] },
        { q: "Which business probably has the highest operating leverage?", o: [
          { t: "A software company: big costs to build, almost nothing per extra copy", ok: true, why: "Right. Costs are mostly fixed." },
          { t: "A consultancy paying staff by the hour for each project", why: "Its costs move with its work." },
          { t: "A reseller that buys each item just before selling it", why: "Its costs are mostly variable." } ] },
        { q: "Why do airline profits swing so much?", o: [
          { t: "Most costs (planes, crews, airports) are fixed, so small changes in passengers move profit a lot", ok: true, why: "Right. High operating leverage." },
          { t: "Fuel is free", why: "Fuel is a big cost." },
          { t: "Airlines have no fixed costs", why: "They have huge fixed costs." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"A 10% sales drop means a 10% profit drop.\"", ok: true, why: "Right. Fixed costs make profit fall further." },
          { t: "\"Fixed costs don't shrink when sales fall.\"", why: "That's true." },
          { t: "\"Operating leverage works in both directions.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "4.7",
      title: "Unit economics: is each customer worth it?",
      needs: ["4.6"],
      hook: {
        q: "A streaming app wins a million new subscribers. Each costs $80 in advertising to win and brings in $50 of profit before cancelling. Is that growth good?",
        o: ["Yes: more customers always means more profit", "No: each new customer loses $30", "It makes no difference"],
        ans: 1,
        reveal: "Unit economics asks whether each customer brings in more than they cost to win and serve. If not, faster growth just makes the losses bigger."
      },
      cards: [
        {
          title: "Contribution, churn and lifetime value",
          body: "Unit economics looks at one customer. Monthly contribution = what a customer pays each month × the gross margin. Churn is the share of customers who leave each month; on average a customer stays about 1 ÷ churn months. Customer lifetime value (LTV) ≈ monthly contribution ÷ monthly churn: the total profit a typical customer brings before leaving.",
          scenario: "A streaming service charges $15 a month at a 40% gross margin: $6 a month of contribution. With 3% monthly churn, customers stay about 33 months, so LTV ≈ $6 ÷ 0.03 = $200."
        },
        {
          title: "Compare with the cost to win them",
          body: "Customer acquisition cost (CAC) is what it costs, mostly in sales and marketing, to win one new customer. If LTV is well above CAC, each new customer adds value and growth pays off; if CAC is above LTV, every new customer loses money, and faster growth means bigger losses. Many investors use a rough rule of thumb that LTV should be about three times CAC or more, and they watch the payback period: how many months of contribution it takes to earn back the CAC.",
          scenario: "The streaming service spends $60 to win each customer: LTV ÷ CAC = $200 ÷ $60 ≈ 3.3, and payback takes $60 ÷ $6 = 10 months."
        }
      ],
      practice: [
        { q: "A customer pays $20 a month at a 50% gross margin. What's the monthly contribution?", o: [
          { t: "$10", ok: true, why: "Right. $20 × 50%." },
          { t: "$20", why: "That's the price; apply the margin." },
          { t: "$40", why: "Multiply by the margin, don't divide." } ] },
        { q: "Monthly churn is 5%. About how long does a typical customer stay?", o: [
          { t: "20 months", ok: true, why: "Right. 1 ÷ 0.05." },
          { t: "5 months", why: "That's the churn rate as a number." },
          { t: "95 months", why: "That's 100 − 5." } ] },
        { q: "LTV is $150 and CAC is $200. What happens as the company grows?", o: [
          { t: "Each new customer loses about $50, so losses grow", ok: true, why: "Right. Growth deepens losses." },
          { t: "Profits grow", why: "Each customer costs more than it brings in." },
          { t: "Nothing changes", why: "Every new customer adds a loss." } ] }
      ],
      explain: {
        prompt: "Explain lifetime value and acquisition cost, and why more customers doesn't always mean more profit.",
        model: "Lifetime value is the profit a typical customer brings before leaving: roughly monthly contribution divided by monthly churn. Acquisition cost is what it costs to win that customer. If the acquisition cost is higher than the lifetime value, each new customer loses money, so growing faster makes the losses bigger. More customers only means more profit when each one is worth more than it costs to win.",
        checklist: ["LTV ≈ monthly contribution ÷ churn", "CAC = cost to win a customer", "Compare LTV with CAC", "If CAC is above LTV, growth deepens losses"]
      },
      mastery: [
        { q: "Monthly contribution is $6 and monthly churn is 3%. About what's lifetime value?", o: [
          { t: "$200", ok: true, why: "Right. $6 ÷ 0.03." },
          { t: "$18", why: "Divide by the churn, don't multiply by 3." },
          { t: "$6", why: "That's one month." } ] },
        { q: "Monthly churn rises from 2% to 4%. What happens to lifetime value?", o: [
          { t: "It roughly halves", ok: true, why: "Right. Customers stay half as long." },
          { t: "It doubles", why: "Faster churn shortens their stay." },
          { t: "It doesn't change", why: "Churn sets how long they stay." } ] },
        { q: "CAC is $60 and monthly contribution is $6. What's the payback period?", o: [
          { t: "10 months", ok: true, why: "Right. $60 ÷ $6." },
          { t: "6 months", why: "Divide CAC by the monthly contribution." },
          { t: "360 months", why: "Divide, don't multiply." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"More customers always means more profit.\"", ok: true, why: "Right. Not if each costs more than it brings in." },
          { t: "\"Higher churn lowers lifetime value.\"", why: "That's true." },
          { t: "\"Lifetime value should be well above acquisition cost.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "4.8",
      title: "When a business creates value",
      needs: ["4.7", "3.5"],
      hook: {
        q: "A lemonade stand earns 2% a year on the money put into it. That money could earn 9% elsewhere, at similar risk. The stand reports a profit. Is it creating value?",
        o: ["Yes: it's profitable", "No: it earns less than its money could earn elsewhere", "That can't be judged"],
        ans: 1,
        reveal: "Profit isn't enough. A business creates value only when its return on capital beats the cost of that capital."
      },
      cards: [
        {
          title: "Return vs the cost of capital",
          body: "Lenders and owners expect a return on the money they put in: the cost of capital (often a weighted average of the cost of debt and of equity, called the WACC). A business creates value when its return on invested capital (ROIC, lesson 3.5) is higher than that cost. Economic profit = (ROIC − cost of capital) × invested capital. A company can report an accounting profit and still destroy value if its ROIC is below its cost of capital.",
          scenario: "In January 2026 data, U.S. software companies earned an ROIC of about 29% against a cost of capital of about 9%. Carmakers earned about 2% against about 9%."
        },
        {
          title: "Growth only helps above the line",
          body: "Growth adds value only when the new money invested earns more than the cost of capital. If ROIC is above it, growing faster creates more value; if ROIC is below it, growing faster destroys value faster. Moats (lesson 4.5) matter because they let a company keep its ROIC above its cost of capital for longer, which is why investors pay more for them.",
          scenario: "Invest $100 that earns $15 a year after tax (ROIC 15%) when investors require 8%, and you create about $7 a year of economic profit. Earning 6% instead would lose about $2 a year of value."
        }
      ],
      practice: [
        { q: "ROIC is 12%, the cost of capital is 8%, and invested capital is $1 million. What's the economic profit?", o: [
          { t: "$40,000", ok: true, why: "Right. (12% − 8%) × $1 million." },
          { t: "$120,000", why: "That's the operating profit, before charging for capital." },
          { t: "$80,000", why: "That's the charge for capital." } ] },
        { q: "When does growth add value?", o: [
          { t: "When the new investment earns more than its cost of capital", ok: true, why: "Right. Above the line." },
          { t: "Always", why: "Not when returns are below the cost of capital." },
          { t: "Never", why: "It does when returns beat the cost of capital." } ] },
        { q: "A company reports a profit, but its ROIC is 4% and its cost of capital is 9%. It's…", o: [
          { t: "Destroying value", ok: true, why: "Right. It earns less than its money costs." },
          { t: "Creating value", why: "Profit isn't enough." },
          { t: "Impossible to judge", why: "Compare ROIC with the cost of capital." } ] }
      ],
      explain: {
        prompt: "Explain when a business creates value, and why being profitable isn't enough.",
        model: "A business creates value only when its return on invested capital is higher than its cost of capital, the return its lenders and owners require. A company can report a profit while earning less than its money costs, which destroys value. Growth only helps when the new investment earns more than the cost of capital, and moats help keep returns above it for longer.",
        checklist: ["ROIC vs cost of capital", "Economic profit = (ROIC − cost) × capital", "Profitable can still destroy value", "Growth adds value only above the line"]
      },
      mastery: [
        { q: "Company X: ROIC 20%, cost of capital 9%. Company Y: ROIC 7%, cost of capital 9%. Both plan to double their investment. Which creates value by growing?", o: [
          { t: "Company X", ok: true, why: "Right. Its returns beat its cost of capital." },
          { t: "Company Y", why: "It earns less than its money costs." },
          { t: "Both", why: "Only X earns above its cost of capital." } ] },
        { q: "Invested capital is $500 million, ROIC is 6% and the cost of capital is 10%. What's the economic profit?", o: [
          { t: "−$20 million", ok: true, why: "Right. (6% − 10%) × $500 million." },
          { t: "+$30 million", why: "That's the operating profit, before charging for capital." },
          { t: "+$50 million", why: "That's the charge for capital." } ] },
        { q: "Why do investors pay more for companies with wide moats?", o: [
          { t: "Moats keep ROIC above the cost of capital for longer", ok: true, why: "Right. Value creation lasts." },
          { t: "Moats guarantee fast growth", why: "They protect returns, not growth." },
          { t: "Moats remove all risk", why: "Moats can erode." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Profitable means value-creating.\"", ok: true, why: "Right. Returns must beat the cost of capital." },
          { t: "\"Growth below the cost of capital destroys value.\"", why: "That's true." },
          { t: "\"Moats help keep returns high.\"", why: "That's true." } ] }
      ]
    },

    // ---------- Branch 5: Valuation and what makes a stock attractive (D60). Sources: Damodaran (implied equity risk
    // premium 4.41% and T-bond rate 4.94% on 1 November 2026; variable definitions); standard Gordon and justified-P/E
    // algebra, worked in the research report (r 9%, g 4%: ROE 15% → 14.7×, 9% → 11.1×, 8% → 10×). ----------
    {
      id: "5.1",
      title: "Money now vs money later",
      needs: ["0.5"],
      hook: {
        q: "Which would you rather have: $100 today, or $100 in 15 years?",
        o: ["Either: $100 is $100", "$100 today: it can be invested, and later money is less certain", "$100 in 15 years"],
        ans: 1,
        reveal: "Money today can earn a return. Invested at 5% a year, $100 grows to about $208 in 15 years, so $100 arriving in 15 years is worth only about $48 today."
      },
      cards: [
        {
          title: "Money grows: future value",
          body: "A dollar today is worth more than a dollar later, because today's dollar can be invested to earn a return, and money promised later might not arrive. Future value = today's amount × (1 + rate) for each year. The growth compounds: each year you earn a return on earlier returns too, so money grows faster and faster.",
          scenario: "$100 at 5% a year: $105 after one year, $110.25 after two, and about $208 after 15."
        },
        {
          title: "Discounting: present value",
          body: "Discounting runs the other way: it asks what money arriving later is worth today. Present value = the future amount ÷ (1 + rate) for each year. The further away the money and the higher the rate, the less it's worth today. Every valuation from here on is built on this: a bond, a stock or a whole business is worth its future cash, discounted back to today.",
          scenario: "$100 arriving in 15 years is worth about $48 today at 5% a year, and only about $24 at 10%."
        }
      ],
      practice: [
        { q: "You invest $100 at 10% a year. What do you have after one year?", o: [
          { t: "$110", ok: true, why: "Right. $100 × 1.10." },
          { t: "$100", why: "It earned 10%." },
          { t: "$90", why: "It grows; it doesn't shrink." } ] },
        { q: "Why is $100 today worth more than $100 in a year?", o: [
          { t: "Today's $100 can be invested to earn a return", ok: true, why: "Right. And later money is less certain." },
          { t: "Because prices always double each year", why: "That isn't the reason." },
          { t: "It isn't: they're worth the same", why: "Today's money can grow." } ] },
        { q: "You'll receive $110 in one year, and the rate is 10%. What's that worth today?", o: [
          { t: "$100", ok: true, why: "Right. $110 ÷ 1.10." },
          { t: "$110", why: "Discount it back a year." },
          { t: "$121", why: "That grows it forward instead." } ] }
      ],
      explain: {
        prompt: "Explain why money today is worth more than the same amount later, and what discounting does.",
        model: "Money today can be invested to earn a return, so it grows over time, and money promised later might not arrive. Discounting works backwards: it divides money arriving later by (1 + the rate) for each year, to find what it's worth today. The further away the money and the higher the rate, the less it's worth now.",
        checklist: ["Money today can earn a return", "Later money is less certain", "Discounting finds today's value of later money", "Further away or a higher rate: worth less today"]
      },
      mastery: [
        { q: "$1,000 is invested at 5% a year for 2 years. About how much does it become?", o: [
          { t: "$1,102.50", ok: true, why: "Right. $1,000 × 1.05 × 1.05: the second year earns on the first year's interest too." },
          { t: "$1,100", why: "Close, but returns compound: year two earns on $1,050." },
          { t: "$1,050", why: "That's one year." } ] },
        { q: "Option A: $450 today. Option B: $500 in 3 years. The rate is 5% a year. Which is worth more today?", o: [
          { t: "Option A: $500 in 3 years is worth only about $432 today", ok: true, why: "Right. $500 ÷ 1.05³ ≈ $432." },
          { t: "Option B: $500 is more than $450", why: "Discount it to today first." },
          { t: "They're worth exactly the same", why: "$500 in 3 years is worth about $432 today." } ] },
        { q: "What happens to the present value of a future payment when the rate rises?", o: [
          { t: "It falls", ok: true, why: "Right. You divide by a bigger number." },
          { t: "It rises", why: "A higher rate shrinks present values." },
          { t: "Nothing", why: "The rate is in the calculation." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"$100 later is worth $100 now.\"", ok: true, why: "Right. Money now can grow, and later money is less certain." },
          { t: "\"Compounding earns returns on earlier returns.\"", why: "That's true." },
          { t: "\"Higher rates shrink present values.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "5.2",
      title: "The discount rate: what investors require",
      needs: ["5.1", "0.7"],
      hook: {
        q: "A friend's risky start-up and a government savings bond both promise to pay you back in five years. Which has to offer the higher return to get your money?",
        o: ["The start-up: it might fail, so it has to offer more", "The savings bond: governments must pay more", "Neither: risk doesn't change the return people want"],
        ans: 0,
        reveal: "The return investors require rises with risk. That required return is the discount rate used to value anything that pays out in the future."
      },
      cards: [
        {
          title: "The required return",
          body: "The discount rate is the return investors require for waiting and for taking risk. It starts from the risk-free rate, roughly what safe government bonds pay, and adds a risk premium: extra return for the chance of losing money. For a stock, a common estimate is the risk-free rate + beta × the equity risk premium, where beta measures how much the stock swings with the whole market.",
          scenario: "In November 2026 the 10-year U.S. Treasury paid about 4.9%, and a widely followed estimate of the equity risk premium was about 4.4%: investors expected roughly 9% a year from U.S. stocks as a whole.",
          source: "Aswath Damodaran, implied equity risk premium, 1 November 2026 (4.41%, T-bond rate 4.94%)"
        },
        {
          title: "Higher rates, lower values",
          body: "Because value is future cash divided by (1 + the discount rate) for each year, a higher discount rate means a lower value today. The discount rate rises when a business gets riskier, and when interest rates rise: safe bonds then pay more, so stocks must offer more to compete. That's why stock prices often fall when interest rates jump, even if nothing about the companies has changed.",
          scenario: "$100 due in 10 years is worth about $68 today at a 4% discount rate, but only about $39 at 10%."
        }
      ],
      practice: [
        { q: "Which investment should have the highest discount rate?", o: [
          { t: "Shares in a brand-new biotech company", ok: true, why: "Right. Its future cash is very uncertain." },
          { t: "A U.S. government bond", why: "That's close to risk-free." },
          { t: "A bank savings account", why: "Very low risk." } ] },
        { q: "Interest rates on safe government bonds rise. What happens to the discount rate investors use for stocks?", o: [
          { t: "It rises", ok: true, why: "Right. Stocks must offer more than the safer bonds." },
          { t: "It falls", why: "Higher safe rates push required returns up." },
          { t: "It's unaffected", why: "The risk-free rate is its starting point." } ] },
        { q: "A higher discount rate makes the value of future cash today…", o: [
          { t: "Lower", ok: true, why: "Right. You divide by a bigger number." },
          { t: "Higher", why: "A higher rate shrinks present values." },
          { t: "Unchanged", why: "The rate is in the calculation." } ] }
      ],
      explain: {
        prompt: "Explain what a discount rate is and why it rises with risk and with interest rates.",
        model: "The discount rate is the return investors require for waiting and taking risk: a safe rate, like a government bond's, plus a risk premium. Riskier businesses need a higher rate because investors want more for the chance of losing money, and when interest rates rise, safe bonds pay more, so stocks must offer more too. A higher discount rate means future cash is worth less today.",
        checklist: ["The return investors require", "A safe rate plus a risk premium", "Rises with risk", "Rises with interest rates; a higher rate means a lower value"]
      },
      mastery: [
        { q: "The risk-free rate is 4%, a stock's beta is 1.5 and the equity risk premium is 4%. What's its required return?", o: [
          { t: "10%", ok: true, why: "Right. 4% + 1.5 × 4%." },
          { t: "8%", why: "Multiply the premium by the beta first." },
          { t: "6%", why: "Add the risk-free rate to 1.5 × 4%." } ] },
        { q: "Interest rates rise sharply, but a company's expected cash flows don't change. What usually happens to its value?", o: [
          { t: "It falls, because the discount rate rose", ok: true, why: "Right. The same cash is worth less today." },
          { t: "It rises", why: "Higher rates lower present values." },
          { t: "Nothing: only cash flows matter", why: "The discount rate matters too." } ] },
        { q: "Why does a start-up have a higher discount rate than a water utility?", o: [
          { t: "Its future cash is far less certain", ok: true, why: "Right. More risk, higher required return." },
          { t: "Start-ups are bigger", why: "Size isn't the reason." },
          { t: "Utilities have no investors", why: "They do." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"A stock's value doesn't depend on interest rates.\"", ok: true, why: "Right. Rates feed into the discount rate." },
          { t: "\"Riskier investments need higher returns.\"", why: "That's true." },
          { t: "\"The discount rate starts from a safe rate.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "5.3",
      title: "A stock is worth its future cash",
      needs: ["5.2"],
      hook: {
        q: "A lemonade stand will hand you $10 next year, and that grows 2% a year forever. You want a 7% return. What's the most you should pay for it?",
        o: ["$10", "$200: $10 ÷ (7% − 2%)", "Whatever people feel like paying"],
        ans: 1,
        reveal: "A stock, or a stand, is worth the cash it will hand you, discounted to today. For cash growing steadily forever, that's next year's payment ÷ (required return − growth)."
      },
      cards: [
        {
          title: "Worth its future cash",
          body: "A share is worth the cash it will pay its owners in the future, discounted back to today. That's the anchor for its price. Prices still swing with buyers and sellers (lesson 0.1), but over time they're pulled toward what the future cash is worth. If the cash grows at a steady rate forever, the sum has a short form, the Gordon growth model: value = next year's dividend ÷ (required return − growth rate).",
          scenario: "A stand paying $10 next year, growing 2% a year, with a 7% required return: $10 ÷ (0.07 − 0.02) = $200."
        },
        {
          title: "What moves the value",
          body: "The formula shows the three drivers: more cash next year raises the value, faster growth raises it, and a higher required return lowers it. It only works when the required return is above the growth rate, and it suits steady dividend payers, like utilities, far better than young companies that pay nothing yet. Turned around, it says a stock's expected return ≈ its dividend yield + its growth.",
          scenario: "If rates rise and the stand's required return goes from 7% to 8%, its value falls from $200 to $10 ÷ 0.06 ≈ $167: about 17% lower, with the stand itself unchanged."
        }
      ],
      practice: [
        { q: "Next year's dividend is $2, the required return is 10% and growth is 5%. What's the value?", o: [
          { t: "$40", ok: true, why: "Right. $2 ÷ (0.10 − 0.05)." },
          { t: "$20", why: "That divides by 10% only; subtract the growth first." },
          { t: "$13.33", why: "Subtract the growth, don't add it." } ] },
        { q: "In the Gordon growth model, which change raises the value?", o: [
          { t: "Faster growth", ok: true, why: "Right. It shrinks (required return − growth)." },
          { t: "A higher required return", why: "That lowers the value." },
          { t: "A smaller dividend", why: "That lowers the value." } ] },
        { q: "When does the Gordon growth model break down?", o: [
          { t: "When growth is as high as, or higher than, the required return", ok: true, why: "Right. The formula needs required return > growth." },
          { t: "Whenever a dividend is paid", why: "That's what it values." },
          { t: "When the required return is above growth", why: "That's when it works." } ] }
      ],
      explain: {
        prompt: "Explain what anchors a stock's value, and how the Gordon growth model works.",
        model: "A stock is worth the cash it will pay its owners in the future, discounted back to today, so its price is anchored to that cash rather than to mood alone. If the dividend grows steadily forever, value = next year's dividend ÷ (required return − growth rate): more cash or faster growth raise the value, and a higher required return lowers it.",
        checklist: ["Worth its future cash, discounted to today", "Value = next dividend ÷ (required return − growth)", "Faster growth raises the value", "A higher required return lowers it"]
      },
      mastery: [
        { q: "A utility will pay $3 next year, growing 2% a year. The required return is 8%. What's it worth?", o: [
          { t: "$50", ok: true, why: "Right. $3 ÷ (0.08 − 0.02)." },
          { t: "$37.50", why: "That divides by 8% only; subtract the growth." },
          { t: "$150", why: "That divides by the growth rate alone; divide by (8% − 2%)." } ] },
        { q: "A stock trades at $50, will pay a $2 dividend next year, and is expected to grow 4% a year. Roughly what return does that price imply?", o: [
          { t: "8%: a 4% dividend yield plus 4% growth", ok: true, why: "Right. Expected return ≈ yield + growth." },
          { t: "4%", why: "Add the growth to the yield." },
          { t: "2%", why: "That's the dividend in dollars." } ] },
        { q: "A stock pays $1 next year, growing 3%. Its required return rises from 8% to 9%. What happens to its value?", o: [
          { t: "It falls from $20 to about $16.67", ok: true, why: "Right. $1 ÷ 0.05, then $1 ÷ 0.06." },
          { t: "It rises", why: "A higher required return lowers the value." },
          { t: "It stays at $20", why: "The required return changed." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"A stock's price has no anchor: it's whatever people feel like paying.\"", ok: true, why: "Right. Future cash anchors it." },
          { t: "\"A higher required return lowers the value.\"", why: "That's true." },
          { t: "\"The Gordon model needs growth below the required return.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "5.4",
      title: "When growth deserves a higher price",
      needs: ["5.3", "4.8"],
      hook: {
        q: "Two companies both grow profits 4% a year, and investors require 9%. One earns 15% on the money it reinvests; the other earns 8%. Should they trade at the same P/E?",
        o: ["Yes: same growth, same P/E", "No: the 15% one deserves a higher P/E, because its growth creates value", "No: the 8% one deserves a higher P/E"],
        ans: 1,
        reveal: "Growth is only worth paying for when the reinvested money earns more than investors require. Here the fair P/Es are about 14.7 and 10."
      },
      cards: [
        {
          title: "Growth costs money",
          body: "To grow, a company must reinvest part of its profit instead of paying it out. Growth ≈ the share of profit reinvested × the return earned on it (ROE). So growth isn't free: it's bought with profit the owners could have had in cash. Whether that's a good trade depends on whether the reinvested money earns more than the return investors require.",
          scenario: "To grow 4% a year, a company earning 15% on its equity reinvests about 27% of its profit (4 ÷ 15). One earning 8% must reinvest half (4 ÷ 8)."
        },
        {
          title: "Fair P/E: growth helps only above the line",
          body: "Putting this together with the Gordon model gives a fair, or justified, P/E: (1 − growth ÷ ROE) ÷ (required return − growth). If ROE is above the required return, faster growth raises the fair P/E. If ROE equals it, growth adds nothing: the fair P/E is 1 ÷ the required return, whatever the growth. If ROE is below it, growth lowers the fair P/E. So faster growth doesn't always deserve a higher price.",
          scenario: "Required return 9%, growth 4%: ROE 15% → fair P/E about 14.7; ROE 9% → 11.1, the same as with no growth at all; ROE 8% → 10."
        }
      ],
      practice: [
        { q: "A company reinvests 40% of its profit and earns an ROE of 10%. Roughly how fast can it grow?", o: [
          { t: "4% a year", ok: true, why: "Right. 40% × 10%." },
          { t: "10% a year", why: "Only the reinvested 40% grows the business." },
          { t: "40% a year", why: "Multiply by the ROE." } ] },
        { q: "When does faster growth raise a company's fair P/E?", o: [
          { t: "When its ROE is above the return investors require", ok: true, why: "Right. Then reinvesting creates value." },
          { t: "Always", why: "Not when ROE is at or below the required return." },
          { t: "When its ROE is below the required return", why: "Then growth lowers the fair P/E." } ] },
        { q: "If ROE equals the required return, what does faster growth do to the fair P/E?", o: [
          { t: "Nothing: it stays at 1 ÷ the required return", ok: true, why: "Right. Reinvesting just breaks even." },
          { t: "Raises it a lot", why: "Growth adds value only above the line." },
          { t: "Drops it to zero", why: "It stays at 1 ÷ the required return." } ] }
      ],
      explain: {
        prompt: "Explain why faster growth doesn't always deserve a higher P/E.",
        model: "Growth costs money: a company has to reinvest profit to grow, and that only helps the owners if the reinvested money earns more than the return investors require. If ROE is above the required return, faster growth raises the fair P/E; if it's equal, growth adds nothing; and if it's below, growth actually lowers the fair P/E. So the price should reward profitable growth, not growth itself.",
        checklist: ["Growth needs reinvested profit", "ROE above the required return: growth adds value", "ROE equal: growth adds nothing", "ROE below: growth lowers the fair P/E"]
      },
      mastery: [
        { q: "Required return 10%, growth 5%, ROE 20%. Using fair P/E = (1 − growth ÷ ROE) ÷ (required return − growth), what's the fair P/E?", o: [
          { t: "15", ok: true, why: "Right. (1 − 0.25) ÷ 0.05." },
          { t: "10", why: "That's 1 ÷ the required return, the no-growth P/E." },
          { t: "20", why: "That leaves out the profit reinvested: (1 − 5 ÷ 20) first." } ] },
        { q: "Two companies grow equally fast. A's ROE is 25%; B's is 6%. Investors require 9% from both. Which deserves the higher P/E?", o: [
          { t: "Company A", ok: true, why: "Right. Its growth creates value; B's destroys it." },
          { t: "Company B", why: "Its reinvestment earns less than investors require." },
          { t: "They deserve the same P/E: same growth", why: "ROE decides whether the growth is worth paying for." } ] },
        { q: "A company speeds up its growth by investing in projects that earn 5% when investors require 9%. What happens to its fair value?", o: [
          { t: "It falls", ok: true, why: "Right. Growth below the line destroys value." },
          { t: "It rises because it's growing faster", why: "Growth that earns too little lowers value." },
          { t: "Nothing changes", why: "The projects earn less than they cost." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Faster growth always deserves a higher price.\"", ok: true, why: "Right. Only profitable growth does." },
          { t: "\"Growth needs reinvested profit.\"", why: "That's true." },
          { t: "\"With ROE equal to the required return, growth adds nothing.\"", why: "That's true." } ] }
      ]
    },

    // ---------- Branch 5 continued (D61): 5.5 rates and long-duration stocks, 5.6 DCF in words, 5.7 comps, 5.8 the core idea.
    // Sources: research_notes/.../micro_valuation_stock_attractiveness.md, section 4 (worked Cash Cow / Rocket and DCF examples,
    // standard formulas), Damodaran U.S. industry data January 2026 (software and utility forward P/E, growth, ROIC, cost of
    // equity), FINRA Rule 2241(c)(1)(B), Morningstar moat definitions. 5.8's "years priced in" uses standard economic-profit
    // valuation: value = capital + present value of profit above the cost of capital (10% rate: 10 years ≈ $161, 20 ≈ $185). ----------
    {
      id: "5.5",
      title: "Why rising rates hit fast growers hardest",
      needs: ["5.3"],
      hook: {
        q: "Interest rates rise by one point. Whose stock should fall further: a mature company paying out its cash now, or a young one whose big profits are years away?",
        o: ["The mature payer: it has more cash to lose", "The young grower: its cash is further away, so it's discounted over more years", "Both fall by the same amount"],
        ans: 1,
        reveal: "Cash that arrives far in the future is discounted over many years, so a rate rise shrinks its value today much more. Investors call these long-duration stocks."
      },
      cards: [
        {
          title: "Long-duration stocks",
          body: "Duration asks when, on average, an investment's cash arrives. A mature company paying out most of its cash now is short-duration. A fast grower whose big profits are years away is long-duration: most of its value sits far in the future. Because distant cash is discounted over many years (lesson 5.1), a rise in the discount rate cuts its value today far more.",
          scenario: "Cash Cow Co. pays $5 a year with no growth: worth $5 ÷ 8% = $62.50, or $55.56 at 9% (11% less). Rocket Co. pays $1 next year, growing 6% a year: worth $1 ÷ (8% − 6%) = $50, or $33.33 at 9% (33% less)."
        },
        {
          title: "Rates and the market",
          body: "That's why, when bond yields jump, fast-growing tech stocks often fall hardest and their P/Es shrink, as happened in 2022 when interest rates rose quickly. Stocks bought mainly for steady payouts, like utilities, are rate-sensitive for another reason: they compete with bonds for income-seeking buyers. But rates up doesn't always mean stocks down: if growth forecasts rise, or investors accept a smaller risk premium, prices can hold up.",
          scenario: "A desk note before a Fed meeting: \"Long-duration names are most exposed if yields jump; utilities trade as bond proxies.\" In plain words: the stocks with most of their value far away, and the ones bought for steady income, react most to rates."
        }
      ],
      practice: [
        { q: "Which stock is long-duration?", o: [
          { t: "A young software company expected to earn most of its profit 10 or more years from now", ok: true, why: "Right. Most of its value sits far in the future." },
          { t: "A utility paying out most of its profit as dividends today", why: "Its cash comes sooner: shorter duration." },
          { t: "A grocery chain with steady profits this year", why: "Its cash comes soon." } ] },
        { q: "The discount rate rises one point. Whose value falls more?", o: [
          { t: "The fast grower's", ok: true, why: "Right. Its cash is further away." },
          { t: "The no-growth payer's", why: "Its cash comes sooner, so it falls less." },
          { t: "Neither changes", why: "A higher rate lowers both." } ] },
        { q: "Why does a rate rise hit distant cash harder?", o: [
          { t: "It's discounted over more years, so the effect compounds", ok: true, why: "Right. Lesson 5.1." },
          { t: "Distant cash is taxed more", why: "Tax isn't the reason." },
          { t: "It doesn't: all cash is hit equally", why: "Distant cash is hit harder." } ] }
      ],
      explain: {
        prompt: "Explain why rising interest rates hurt fast-growing, long-duration stocks more than mature ones.",
        model: "A fast grower's value comes mostly from cash it expects far in the future, so it's a long-duration stock. Rising rates raise the discount rate, and distant cash is discounted over more years, so its value today falls much more than that of a mature company that pays out its cash soon. That's why growth stocks' P/Es often shrink when yields jump.",
        checklist: ["Its value comes mostly from distant cash", "Rising rates raise the discount rate", "Distant cash is discounted over more years, so it falls more", "Mature payers' cash comes sooner, so they fall less"]
      },
      mastery: [
        { q: "A no-growth stock pays $6 a year. Its required return rises from 10% to 11%. Roughly how much does its value fall?", o: [
          { t: "About 9%", ok: true, why: "Right. From $60 to about $54.55." },
          { t: "About 1%", why: "The value falls far more than the rate's 1 point." },
          { t: "About 50%", why: "Recompute: $6 ÷ 10%, then $6 ÷ 11%." } ] },
        { q: "A growth stock will pay $2 next year, growing 7% a year. Its required return rises from 10% to 11%. Roughly how much does its value fall?", o: [
          { t: "About 25%", ok: true, why: "Right. From $2 ÷ 3% ≈ $66.67 to $2 ÷ 4% = $50." },
          { t: "About 9%", why: "That's what a no-growth stock loses; the grower falls far more." },
          { t: "About 1%", why: "The gap (r − g) changes by a third." } ] },
        { q: "Which stock is most sensitive to a rise in interest rates?", o: [
          { t: "A fast-growing company expected to earn most of its profit a decade from now", ok: true, why: "Right. Long duration." },
          { t: "A mature company paying out most of its profit now", why: "Its cash comes sooner." },
          { t: "A grocery chain with steady near-term profits", why: "Its cash comes sooner." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Interest rates don't affect my growth stock.\"", ok: true, why: "Right. Growth stocks are often the most rate-sensitive." },
          { t: "\"Distant cash is discounted over more years.\"", why: "That's true." },
          { t: "\"Rate rises hit long-duration stocks hardest.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "5.6",
      title: "A DCF model in plain words",
      needs: ["5.3"],
      hook: {
        q: "Two analysts value the same company with the same kind of model. One gets $167 a share, the other $200. What's the most likely reason?",
        o: ["One of them made an arithmetic mistake", "They assumed slightly different long-run growth: small input changes swing the answer a lot", "The company has two share prices"],
        ans: 1,
        reveal: "With $10 of free cash flow next year and an 8% cost of capital, long-run growth of 2% gives about $167 and 3% gives $200. A valuation model is only as good as its assumptions."
      },
      cards: [
        {
          title: "How a DCF works",
          body: "A discounted cash flow model, or DCF, values a business the way lesson 5.3 valued a stock, in more detail. First, forecast the free cash flow the business will produce for the next 5 to 10 years. Second, add a terminal value for all the years after that, usually with the growth formula. Third, discount everything back to today at the cost of capital. Subtract net debt and divide by the number of shares to get a value per share.",
          scenario: "A vending machine that pays out $1,000 a year for 10 years is worth about $6,710 today at 8% a year: each year's $1,000, discounted back and added up."
        },
        {
          title: "Small inputs, big swings",
          body: "A DCF looks precise, but it rests on guesses. The terminal value is often most of the total, so the long-run growth rate and the cost of capital matter enormously: a one-point change can move the answer by a fifth. That's why analysts show bull, base and bear cases, and why U.S. rules require a price target in research to explain its valuation method and its risks. Use a DCF to see what you'd have to believe, not as the true value.",
          scenario: "Free cash flow of $10 next year, cost of capital 8%: long-run growth of 2% gives $10 ÷ 6% ≈ $167, and 3% gives $10 ÷ 5% = $200, 20% more. At a 9% cost of capital and 2% growth, it's about $143.",
          source: "FINRA Rule 2241(c)(1)(B): a research price target needs a reasonable basis, an explanation of the valuation method used and a fair presentation of the risks"
        }
      ],
      practice: [
        { q: "In a DCF, what is the terminal value?", o: [
          { t: "The value of all the cash flows after the forecast years", ok: true, why: "Right. Often most of the total." },
          { t: "The company's value on its last day of trading", why: "It's about the years beyond the forecast." },
          { t: "The cash in the bank today", why: "That's part of net debt." } ] },
        { q: "Free cash flow next year is $10, the cost of capital 8% and growth forever 2%. What's the value?", o: [
          { t: "About $167", ok: true, why: "Right. $10 ÷ 6%." },
          { t: "$125", why: "That's $10 ÷ 8%: subtract the growth first." },
          { t: "$500", why: "That divides by the growth rate alone." } ] },
        { q: "Why do analysts show bull, base and bear cases?", o: [
          { t: "Small changes in the inputs swing the value a lot", ok: true, why: "Right. A range is more honest than one number." },
          { t: "Rules require exactly three prices", why: "Rules require the method and risks to be explained." },
          { t: "Each case uses a different company", why: "Same company, different assumptions." } ] }
      ],
      explain: {
        prompt: "Explain how a DCF model works and why small changes in its inputs swing the answer.",
        model: "A DCF forecasts the free cash flow a business will produce, adds a terminal value for the years after the forecast, and discounts it all back to today at the cost of capital, then divides by the shares. Because the terminal value is often most of the total, small changes in the long-run growth rate or the discount rate can move the value a lot, so a DCF shows what you'd have to believe rather than a true value.",
        checklist: ["Forecast future free cash flow", "Add a terminal value for later years", "Discount it all back at the cost of capital", "Small changes in growth or the rate swing the value"]
      },
      mastery: [
        { q: "A DCF has forecast the cash, added a terminal value and discounted it all to today. What's left to get a value per share?", o: [
          { t: "Subtract net debt, then divide by the number of shares", ok: true, why: "Right. The owners get what's left after lenders." },
          { t: "Add today's share price", why: "The DCF is meant to be compared with the price, not added to it." },
          { t: "Multiply by the P/E", why: "That's a different method." } ] },
        { q: "Free cash flow next year is $5, the cost of capital 9% and long-run growth 4%. What's the value?", o: [
          { t: "$100", ok: true, why: "Right. $5 ÷ (9% − 4%)." },
          { t: "About $55.56", why: "That's $5 ÷ 9%: subtract the growth." },
          { t: "$125", why: "That divides by the growth rate alone." } ] },
        { q: "Long-run growth moves from 2% to 3% at an 8% cost of capital. Roughly how does the value change?", o: [
          { t: "Up about 20%", ok: true, why: "Right. Dividing by 5% instead of 6%." },
          { t: "Up about 1%", why: "The gap (r − g) shrinks by a sixth, so value jumps far more." },
          { t: "Down about 20%", why: "Higher growth raises the value." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"A DCF gives a company's true value.\"", ok: true, why: "Right. It's only as good as its assumptions." },
          { t: "\"The terminal value is often most of a DCF.\"", why: "That's true." },
          { t: "\"Small input changes can swing a DCF a lot.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "5.7",
      title: "Valuing a company off its peers",
      needs: ["3.10", "5.4"],
      hook: {
        q: "Every house on a street sold for about $500,000, so a similar house there is listed at $500,000. What could still make that a bad price?",
        o: ["Nothing: the street sets the price", "The whole street could be overpriced, or this house could be worse than the others", "Houses can't be compared"],
        ans: 1,
        reveal: "Pricing off the neighbours is quick and useful, but it only says how something compares with its peers, not whether the peers themselves are priced sensibly."
      },
      cards: [
        {
          title: "Comps: pricing off the neighbours",
          body: "Valuing with comparable companies, or comps, is the most common shortcut on a desk. Pick peers that look like the company: a similar business, growth, risk and return on capital. Find their multiples, such as P/E or EV/EBITDA (lessons 3.2 and 3.3), take the middle one, the median (lesson 3.10), and apply it to the company's own numbers. It's quick, and it shows what the market is paying right now.",
          scenario: "Five peers trade at 15, 18, 20, 22 and 25 times earnings. The median is 20. A company earning $3 a share would be worth about 20 × $3 = $60 a share on comps."
        },
        {
          title: "When comps mislead",
          body: "Comps tell you whether a stock is cheap compared with its peers, not whether it's cheap. A stock below its peers may deserve the discount because of slower growth, more risk or lower returns on capital (lesson 5.4); buying it anyway can be a value trap. And the whole group can be mispriced, like a street where every house is overpriced. Peers should match on growth, risk and returns, which is why software and utilities aren't compared directly.",
          scenario: "January 2026, U.S.: software traded at about 34 times forward earnings, with expected growth near 23% and returns on capital near 29%. Utilities traded at about 18 times, with growth near 7% and returns near 6%, but a much lower cost of equity, about 5%.",
          source: "Aswath Damodaran, U.S. industry data, January 2026 (forward P/E, expected growth, return on capital, cost of equity)"
        }
      ],
      practice: [
        { q: "Peers trade at a median P/E of 18. A company earns $2 a share. What's its value on comps?", o: [
          { t: "$36", ok: true, why: "Right. 18 × $2." },
          { t: "$20", why: "Multiply 18 by $2." },
          { t: "$9", why: "Multiply, don't divide." } ] },
        { q: "A stock trades at a lower P/E than its peers. What's the honest conclusion?", o: [
          { t: "It may be cheap, or it may deserve the discount: check growth, risk and returns", ok: true, why: "Right. Cheaper than peers isn't the same as cheap." },
          { t: "It's definitely undervalued", why: "The discount may be deserved." },
          { t: "It's definitely a bad company", why: "It might be a bargain; check why." } ] },
        { q: "Why use the peers' median multiple rather than their average?", o: [
          { t: "One extreme peer can't drag it far", ok: true, why: "Right. Lesson 3.10." },
          { t: "The median is always higher", why: "Not always; it's just less swayed by outliers." },
          { t: "Rules require the median", why: "It's a choice, not a rule." } ] }
      ],
      explain: {
        prompt: "Explain how to value a company using its peers, and when that can mislead.",
        model: "You pick comparable companies with similar growth, risk and returns, take their typical multiple, like the median P/E, and apply it to the company's own earnings. It can mislead because it only shows whether a stock is cheap compared with its peers: a lower multiple may be deserved because of slower growth or more risk, and the whole peer group can be overpriced.",
        checklist: ["Pick similar peers", "Apply their typical multiple to the company's numbers", "Cheaper than peers may be deserved", "The whole group can be mispriced"]
      },
      mastery: [
        { q: "Peers' P/Es are 12, 14, 16, 18 and 40. Which multiple should you apply?", o: [
          { t: "16, the median", ok: true, why: "Right. The 40 is an outlier." },
          { t: "20, the average", why: "The outlier drags the average up." },
          { t: "40, the highest", why: "One extreme peer isn't typical." } ] },
        { q: "Peers trade at 10 times EBITDA. A company's EBITDA is $50 million. What's its enterprise value on comps?", o: [
          { t: "$500 million", ok: true, why: "Right. 10 × $50 million." },
          { t: "$5 million", why: "Multiply, don't divide." },
          { t: "$60 million", why: "Multiply, don't add." } ] },
        { q: "A bank trades at half its peers' P/E, but its loans are much riskier. What's the best reading?", o: [
          { t: "The discount may be deserved: more risk calls for a lower multiple", ok: true, why: "Right. A possible value trap." },
          { t: "It's a bargain: buy it", why: "Cheaper than peers isn't the same as cheap." },
          { t: "Its peers must be overpriced", why: "Possible, but the risk explains the gap first." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"If it's cheaper than its peers, it's cheap.\"", ok: true, why: "Right. The discount may be deserved, or the whole group may be overpriced." },
          { t: "\"Peers should match on growth, risk and returns.\"", why: "That's true." },
          { t: "\"A whole peer group can be overpriced.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "5.8",
      title: "When a great company is a good stock",
      needs: ["5.4", "4.5"],
      hook: {
        q: "A famous restaurant is packed every night and will be for years. Is its stock automatically a good buy?",
        o: ["Yes: a great business is a great investment", "Only if the price doesn't already assume all those years of packed tables, and more", "No: great businesses are always bad investments"],
        ans: 1,
        reveal: "Everyone can see the restaurant is great, so the price already reflects it. The stock only does better than expected if the business stays great for longer than the price assumes."
      },
      cards: [
        {
          title: "Good company, good stock?",
          body: "A great company and a great stock aren't the same thing, because the price already reflects what investors expect. A stock is attractive when the business earns more than its cost of capital (lessons 4.8 and 5.4) for longer, or by more, than today's price assumes. A brilliant business at a price that assumes even more brilliance can be a poor investment; an ordinary one at a low enough price can be a good one.",
          scenario: "A celebrated software firm is priced for 25 more years of high returns; a dull packaging maker is priced as if its returns will soon fade. If the software firm's edge lasts only 15 years and the packaging maker simply keeps going, the dull stock can be the better buy."
        },
        {
          title: "How many good years is the price assuming?",
          body: "You can turn a price into an assumption. Take a business with $100 of capital that earns 20% when investors require 10%: $10 a year of extra profit. It's worth its capital plus today's value of that extra profit, which is worth more the longer it lasts, so each price implies a number of good years. Moats (lesson 4.5) decide how long good years last: Morningstar's wide moat means an advantage expected to last 20 years or more. Ask: will the advantage outlast what the price assumes?",
          scenario: "$100 of capital plus the extra $10 a year, discounted at 10%: about $161 if it lasts 10 years, $185 if 20, $200 if forever. At a price of $185, the market is assuming about 20 good years."
        }
      ],
      practice: [
        { q: "Which statement is the core idea?", o: [
          { t: "A stock is attractive when the business beats its cost of capital for longer than the price assumes", ok: true, why: "Right. Price versus what the business will really do." },
          { t: "Buy the best company you can find, at any price", why: "The price may already assume too much." },
          { t: "Buy the cheapest stock you can find", why: "It may be cheap for a reason." } ] },
        { q: "A business has $100 of capital and makes $10 a year of extra profit above a 10% cost of capital, forever. What's it worth?", o: [
          { t: "$200", ok: true, why: "Right. $100 + $10 ÷ 10%." },
          { t: "$110", why: "The extra profit lasts every year, not just one." },
          { t: "$100", why: "That's the capital alone, with no extra profit." } ] },
        { q: "A wonderful company's price already assumes 30 years of high returns. What would make the stock disappoint?", o: [
          { t: "Its advantage fading after 15 years", ok: true, why: "Right. Fewer good years than the price assumed." },
          { t: "Its advantage lasting 40 years", why: "That would beat the price's assumption." },
          { t: "Nothing: wonderful companies never disappoint", why: "Their stocks can, if expectations were too high." } ] }
      ],
      explain: {
        prompt: "Explain why a great company isn't automatically a great stock.",
        model: "The price already reflects what investors expect from the business. A stock is attractive only when the company earns more than its cost of capital for longer, or by more, than today's price assumes. If the price already assumes decades of high returns, even a great company can be a poor investment, while an ordinary company at a low enough price can be a good one.",
        checklist: ["The price already reflects expectations", "It must beat its cost of capital for longer than the price assumes", "A great company can be priced too high", "An ordinary company at a low price can be a good buy"]
      },
      mastery: [
        { q: "At its core, what makes a stock attractive?", o: [
          { t: "The business beating its cost of capital for longer, or by more, than its price assumes", ok: true, why: "Right. The core idea of this unit." },
          { t: "The company having famous products", why: "Fame is usually already in the price." },
          { t: "The share price having risen recently", why: "Past moves don't make it attractive." } ] },
        { q: "$100 of capital, $10 a year of extra profit above a 10% cost of capital. It's worth about $161 if the extra profit lasts 10 years and $200 if it lasts forever. The stock trades at $160. What is the market assuming?", o: [
          { t: "The advantage fades after about 10 years", ok: true, why: "Right. $160 matches about 10 good years." },
          { t: "The advantage lasts forever", why: "That would be worth $200." },
          { t: "The business never beats its cost of capital", why: "That would be worth $100." } ] },
        { q: "Company A is excellent, but its price assumes 40 years of high returns. Company B is average and priced as if it will destroy value. Which may be the better stock?", o: [
          { t: "B, if it simply stays average", ok: true, why: "Right. It beats a gloomy price; A must beat a glowing one." },
          { t: "A, because it's excellent", why: "Its price already assumes a lot." },
          { t: "Neither can be judged", why: "Compare each with what its price assumes." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"A good company is always a good stock.\"", ok: true, why: "Right. It depends on what the price already assumes." },
          { t: "\"The price already reflects expectations.\"", why: "That's true." },
          { t: "\"Moats decide how long the good years last.\"", why: "That's true." } ] }
      ]
    },

    // ---------- Branch 5 completed (D62): 5.9 earnings surprises, 5.10 analyst ratings, 5.11 fading signals, 5.12 the pitch.
    // Sources: reports/Gamified sales and trading education.md (FactSet Earnings Insight 6 and 13 Nov 2026: Q3 2026, 84% beat with
    // 88% reported, five-year average 78%, beats +0.9% and misses −3.1% around the report; seven reasons a stock falls on a beat;
    // signal table: Fama & French 2021 value premium, Daniel & Moskowitz momentum crashes, Martineau 2022 post-earnings drift,
    // Greenwood & Sammon 2025 index inclusion 7.4% to under 1%, Hou, Xue & Zhang NBER w23394 64% of 447); research_notes
    // .../financial_statements_basics.md (Sunny Cup beat-but-falls example) and micro_valuation_stock_attractiveness.md (Womack
    // 1996, FINRA Rule 2241). Checked 2026-12-02: FactSet September 2026 S&P 500 ratings 59.9% Buy, 35.5% Hold, 4.7% Sell;
    // McLean & Pontiff, Journal of Finance 2016 (97 predictors: returns 26% lower out-of-sample, 58% lower after publication);
    // SEC press release 2003-54 (ten firms, about $1.4 billion). The 5.12 pitch structure follows the skill map (idea, view vs
    // consensus, catalyst, valuation, risks, what would prove it wrong) and FINRA Rule 2241(c)(1)(B). ----------
    {
      id: "5.9",
      title: "Why a stock can fall on an earnings beat",
      needs: ["5.8", "2.10"],
      hook: {
        q: "A company reports profit 4% above what analysts forecast, and its stock drops 9%. What's the most likely reason?",
        o: ["The market made a mistake", "Investors dislike good news", "Investors expected even more, or the outlook for next quarter disappointed"],
        ans: 2,
        reveal: "Prices move on the gap between results and what was already expected, and on the outlook. A good number can still be a disappointment."
      },
      cards: [
        {
          title: "Beats, misses and the consensus",
          body: "Before each quarterly report, analysts publish earnings forecasts; their average is the consensus. A result above it is a beat, below it a miss. Forecasts often drift down before the report, so beating is normal: with 88% of S&P 500 companies reported for the third quarter of 2026, 84% had beaten their estimates, against a five-year average of 78%. Because the price already reflects what's expected (lesson 5.8), it moves on the surprise: the gap between the result and expectations.",
          scenario: "Your parents expect an A and you bring home an A−. It's a good grade, but it's below what they expected, so they're disappointed. A stock reacts the same way to results that are good but below expectations.",
          source: "FactSet, Earnings Insight, 6 and 13 November 2026 (third-quarter 2026 figures with 88–91% of S&P 500 companies reported)"
        },
        {
          title: "Why a beat can sink a stock",
          body: "Common reasons: guidance for the next quarter below the consensus; a low-quality beat that came from a lower tax rate or buybacks, not the business; revenue or a key measure, like same-store sales, missing; shrinking margins; a whisper number, the higher figure investors privately expected; a big run-up before the report; and cash flow falling while earnings rise. The reward is lopsided too: over five years, S&P 500 beats gained about 0.9% around the report, while misses lost about 3.1%.",
          scenario: "Sunny Cup's consensus is $0.50 a share and it reports $0.52, a 4% beat. But investors' whisper was $0.55, next quarter's guidance of $0.48–0.50 is below the $0.53 consensus, and same-store sales grew 2% against 4% expected. The stock falls 9%."
        }
      ],
      practice: [
        { q: "The consensus is $1.00 a share and the company reports $1.05. What is this?", o: [
          { t: "A 5% beat", ok: true, why: "Right. $1.05 ÷ $1.00 − 1 = 5%." },
          { t: "A 5% miss", why: "It came in above the consensus." },
          { t: "In line", why: "It's 5 cents above." } ] },
        { q: "Why can a beat still send a stock down?", o: [
          { t: "Investors expected even more, or the outlook disappointed", ok: true, why: "Right. The price already reflected the expected beat." },
          { t: "Beats are always bad news", why: "A beat that tops expectations usually helps." },
          { t: "Exchanges penalize beats", why: "No such rule." } ] },
        { q: "Which beat is low quality?", o: [
          { t: "One that came from a lower tax rate, not the business", ok: true, why: "Right. It won't repeat." },
          { t: "One from higher sales and wider margins", why: "That's a high-quality beat." },
          { t: "One with cash flow growing faster than earnings", why: "That's a good sign." } ] }
      ],
      explain: {
        prompt: "Explain why a company's stock can fall even when it beats earnings estimates.",
        model: "The price already reflects what investors expect, so the stock moves on the surprise against expectations, not on whether the results look good. A beat can disappoint if investors expected even more than the consensus, if guidance for the next quarter comes in below forecasts, or if the beat is low quality, such as a lower tax rate while revenue or margins miss. Since beating is normal, a small beat with a weak outlook can send the stock down.",
        checklist: ["The price already reflects expectations", "Investors may have expected more than the consensus", "Weak guidance for the next quarter", "A low-quality beat, or a miss elsewhere"]
      },
      mastery: [
        { q: "The consensus is $2.00 a share, the whisper number is $2.20, and the company reports $2.10. How did it do against what investors really expected?", o: [
          { t: "It fell $0.10 short of the whisper", ok: true, why: "Right. A beat on paper, a miss against real expectations." },
          { t: "It beat by 5%, so the stock should rise", why: "That's only against the published consensus." },
          { t: "It was exactly in line", why: "It was above the consensus and below the whisper." } ] },
        { q: "A company beats earnings by 3% but guides next year below the consensus. The most likely reaction?", o: [
          { t: "The stock falls: the outlook matters more than the last quarter", ok: true, why: "Right. Value comes from future cash." },
          { t: "The stock rises: it beat", why: "The weak outlook outweighs a small beat." },
          { t: "No reaction: guidance doesn't matter", why: "Guidance often matters most." } ] },
        { q: "Over the five years to November 2026, how did S&P 500 stocks typically move around their reports?", o: [
          { t: "Beats gained about 0.9%; misses lost about 3.1%", ok: true, why: "Right. Misses are punished more than beats are rewarded." },
          { t: "Beats gained about 3.1%; misses lost about 0.9%", why: "It's the other way round." },
          { t: "Beats and misses moved by the same amount", why: "Misses are punished more." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"Beat earnings, stock goes up.\"", ok: true, why: "Right. It depends on expectations and the outlook." },
          { t: "\"The price already reflects the expected result.\"", why: "That's true." },
          { t: "\"Guidance can matter more than the last quarter.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "5.10",
      title: "Reading analyst ratings and price targets",
      needs: ["5.7", "5.8"],
      hook: {
        q: "A restaurant critic gives a five-star review, then you learn the critic owns part of the restaurant. How should you treat the review?",
        o: ["With care: check the reasoning yourself, because the critic gains if you believe it", "Trust it fully: critics are experts", "Ignore it: every review is fake"],
        ans: 0,
        reveal: "Stock analysts can face similar pulls. Their ratings and targets are useful inputs, but read them knowing the incentives, and check the reasoning."
      },
      cards: [
        {
          title: "Ratings and price targets",
          body: "Sell-side analysts at banks and brokers publish research on companies: a rating, usually Buy, Hold or Sell (sometimes Outperform, Neutral or Underperform), and a 12-month price target, usually a multiple times forecast earnings (lesson 5.7) or a DCF (lesson 5.6). U.S. rules require a target to have a reasonable basis, with its valuation method and risks explained. Ratings lean heavily to Buy: in September 2026, about 60% of ratings on S&P 500 stocks were Buy, 35% Hold and only about 5% Sell.",
          scenario: "A note says: \"Buy, price target $60 (20 times our 2027 earnings estimate of $3.00); the stock is at $50.\" That's 20% upside ($60 ÷ $50 − 1). The two inputs to check: will earnings really reach $3.00, and does the stock deserve 20 times?",
          source: "FactSet, Earnings Insight, September 2026 (59.9% Buy, 35.5% Hold, 4.7% Sell on S&P 500 stocks); FINRA Rule 2241(c)(1)(B)"
        },
        {
          title: "Why read them critically",
          body: "Conflicts are built in. The same banks earn fees advising and raising money for the companies they cover, and companies give more access to friendly analysts. In 2003, ten big firms paid about $1.4 billion to settle charges over research tilted to win banking business. Rules now bar paying analysts for specific banking deals, require analysts to certify the views are their own, and require reports to disclose the firm's mix of ratings and its banking ties. With so few Sells, a Hold is often read as a polite warning, and downgrades have tended to move prices more than upgrades.",
          scenario: "Two notes on the same $50 stock: Bank A says Buy, target $65, and helped the company sell bonds last year; Bank B says Hold, target $48. Read both disclosures, compare their earnings forecasts and multiples, and decide which assumptions you believe.",
          source: "SEC press release 2003-54 (Global Research Analyst Settlement); FINRA Rule 2241; SEC Regulation AC (analyst certification)"
        }
      ],
      practice: [
        { q: "A stock trades at $40 and an analyst's target is $50. What upside does the target imply?", o: [
          { t: "25%", ok: true, why: "Right. $50 ÷ $40 − 1 = 25%." },
          { t: "20%", why: "Divide by today's price, $40, not by the target." },
          { t: "10%", why: "$10 is the dollar gap; as a percentage of $40 it's 25%." } ] },
        { q: "About what share of analyst ratings on S&P 500 stocks were Sell in September 2026?", o: [
          { t: "About 5%", ok: true, why: "Right. About 60% Buy, 35% Hold, 5% Sell." },
          { t: "About a third", why: "Ratings aren't split evenly." },
          { t: "About 60%", why: "That's the share of Buys." } ] },
        { q: "Why check who wrote a Buy rating?", o: [
          { t: "The analyst's firm may earn fees from the company it rates", ok: true, why: "Right. Read the disclosures." },
          { t: "Analysts aren't allowed to say Buy", why: "They can, and most ratings are Buys." },
          { t: "Ratings are chosen at random", why: "They're opinions with incentives." } ] }
      ],
      explain: {
        prompt: "Explain why you should read an analyst's Buy rating and price target critically.",
        model: "Ratings lean heavily toward Buy, partly because of conflicts: the analyst's firm may earn banking fees from the company, and companies give more access to friendly analysts. A price target is only the analyst's assumptions, a forecast of earnings times a chosen multiple, so check whether you believe those inputs and read the disclosures. And the price may already reflect the good news, so a Buy isn't automatically a reason to buy.",
        checklist: ["Ratings lean heavily toward Buy", "Conflicts: banking fees or access", "A target rests on assumptions you should check", "Read the reasoning and disclosures, not just the label"]
      },
      mastery: [
        { q: "An analyst values a stock at 18 times forecast earnings of $2.50 a share. What's the price target?", o: [
          { t: "$45", ok: true, why: "Right. 18 × $2.50 = $45." },
          { t: "$7.20", why: "Multiply, don't divide." },
          { t: "$20.50", why: "Multiply the multiple by earnings." } ] },
        { q: "Which rule applies to U.S. research analysts?", o: [
          { t: "Their pay can't be tied to specific investment-banking deals", ok: true, why: "Right. FINRA Rule 2241." },
          { t: "They must rate a third of stocks Sell", why: "No quota exists." },
          { t: "They may not publish price targets", why: "They may, with a basis and risks explained." } ] },
        { q: "A stock trades at $80. The analyst's target is $72 and the rating is Hold. What does the target imply?", o: [
          { t: "About 10% downside", ok: true, why: "Right. $72 ÷ $80 − 1 = −10%." },
          { t: "About 10% upside", why: "The target is below the price." },
          { t: "About 11% downside", why: "Divide by today's price, $80." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"An analyst's Buy means I should buy.\"", ok: true, why: "Right. Check the assumptions, the conflicts and what's priced in." },
          { t: "\"A price target rests on forecasts and a chosen multiple.\"", why: "That's true." },
          { t: "\"An analyst's firm may earn fees from the company it covers.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "5.11",
      title: "When famous stock signals stop working",
      needs: ["5.8"],
      hook: {
        q: "A trading \"cheat code\" beat the market for decades. Then it was published in a famous study. What usually happens next?",
        o: ["It keeps working just as well forever", "It works less well: investors pile in and trade the edge away", "It starts losing money every single year"],
        ans: 1,
        reveal: "A study of 97 published signals found their returns fell by more than half after publication. Once everyone uses a cheat code, prices adjust."
      },
      cards: [
        {
          title: "Why signals fade",
          body: "Researchers have found patterns that once predicted returns: cheap stocks (value), recent winners (momentum), stocks just added to the S&P 500, and stocks that kept drifting after an earnings surprise. A study of 97 of them found returns 26% lower outside the years first studied, a sign some were partly luck in the data, and 58% lower after publication, as investors traded on them. Another found 64% of 447 published patterns weren't statistically significant once tiny, hard-to-trade stocks were handled properly.",
          scenario: "Index inclusion: in the 1990s, a stock added to the S&P 500 jumped about 7.4% on the news. Additions became predictable, traders bought ahead, and the pop shrank to under 1%.",
          source: "McLean & Pontiff, Journal of Finance, 2016; Hou, Xue & Zhang, NBER working paper 23394; Greenwood & Sammon, Journal of Finance, 2025"
        },
        {
          title: "Droughts and crashes",
          body: "Even signals that still work can fail for long stretches. Among large U.S. stocks, the value premium fell from about 0.36% a month in 1963–1991 to about 0.05% in 1991–2019. Momentum can crash when beaten-down stocks rebound sharply after a panic, as in spring 2009. Post-earnings drift had largely vanished outside the smallest stocks by about 2006: prices now react on the day. So treat a signal as a historical tendency with costs, crowding and crashes, not free money.",
          scenario: "A video promises: \"Buy every stock with a low P/E and you'll beat the market.\" Ask three questions. Is it cheap for a reason, a value trap (lesson 5.7)? Did the signal fade once it became famous? How badly did it do in its worst years?",
          source: "Fama & French, Review of Asset Pricing Studies, 2021; Daniel & Moskowitz, momentum crashes (NBER working paper 20439); Martineau, 2022"
        }
      ],
      practice: [
        { q: "What does momentum mean as a stock signal?", o: [
          { t: "Recent winners tend to keep winning for a while", ok: true, why: "Right. Trends persist, then reverse." },
          { t: "Cheap stocks beat expensive ones", why: "That's value." },
          { t: "Stocks always return to their average price", why: "That's not momentum." } ] },
        { q: "After a signal is published, its returns typically…", o: [
          { t: "Fall, as investors trade on it", ok: true, why: "Right. About 58% lower in one large study." },
          { t: "Rise, because more people know about it", why: "Crowding shrinks the edge." },
          { t: "Stay exactly the same", why: "They usually shrink." } ] },
        { q: "When does momentum tend to crash?", o: [
          { t: "When beaten-down stocks rebound sharply after a panic", ok: true, why: "Right. As in spring 2009." },
          { t: "In calm, steady markets", why: "Crashes come in sharp reversals." },
          { t: "Never: it's risk-free", why: "No signal is risk-free." } ] }
      ],
      explain: {
        prompt: "Explain why a famous stock-picking signal can stop working or let you down.",
        model: "Some signals were partly luck in the data to begin with. Once a pattern is published, investors trade on it and the edge shrinks, as with the S&P 500 inclusion pop, which fell from about 7% to under 1%. And signals that still work can go through long droughts or sudden crashes, like momentum in 2009, so a signal is a historical tendency with risks, not a guarantee.",
        checklist: ["Some patterns were partly luck in the data", "Once known, investors trade the edge away", "Even working signals have droughts or crashes", "A signal is a tendency, not a guarantee"]
      },
      mastery: [
        { q: "In the 1990s, stocks added to the S&P 500 jumped about 7.4% on the news. By recent years, the jump was…", o: [
          { t: "Under 1%", ok: true, why: "Right. Additions became predictable." },
          { t: "About 15%", why: "It shrank." },
          { t: "Still about 7.4%", why: "It shrank to under 1%." } ] },
        { q: "A study of 97 published signals found that, after publication, their returns were…", o: [
          { t: "About 58% lower", ok: true, why: "Right. Investors traded the edge away." },
          { t: "About 58% higher", why: "Publicity shrinks an edge." },
          { t: "Unchanged", why: "They fell." } ] },
        { q: "Why did the S&P 500 inclusion jump shrink?", o: [
          { t: "Additions became predictable, so traders bought ahead of them", ok: true, why: "Right. The edge was traded away." },
          { t: "The S&P 500 stopped adding stocks", why: "It still adds stocks." },
          { t: "Index funds stopped buying added stocks", why: "They still buy." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"This signal beat the market for 50 years, so it always will.\"", ok: true, why: "Right. Signals fade, go through droughts and crash." },
          { t: "\"Published signals tend to weaken.\"", why: "That's true." },
          { t: "\"Momentum can crash in sharp rebounds.\"", why: "That's true." } ] }
      ]
    },

    {
      id: "5.12",
      title: "Pitching a stock in 90 seconds",
      needs: ["5.9", "5.10", "5.11"],
      hook: {
        q: "A friend pitches a stock: \"I love their app and everyone uses it.\" What's missing?",
        o: ["Nothing: loving the product is enough", "A more confident voice", "What the price already assumes, why now, the risks and what would prove them wrong"],
        ans: 2,
        reveal: "A pitch is an argument, not an opinion: where you differ from what's priced in, what will prove it, and how you could be wrong."
      },
      cards: [
        {
          title: "The six parts of a pitch",
          body: "A desk pitch runs 60 to 90 seconds and answers six questions. The idea: buy or sell which stock, in one line. Your view versus the consensus: what does the price assume (lesson 5.8), and where do you differ? The catalyst: what dated event, like an earnings report (lesson 5.9), will show the market it's wrong? The valuation: your target and how you got it (lessons 5.6 and 5.7). The risks: what could go against you. And what would prove you wrong: the fact or price at which you'd get out.",
          scenario: "\"Buy Sunny Cup. The price assumes 3% sales growth; its new stores should deliver 8%. The catalyst is March's investor day, when new-store sales come out. At 20 times my $3 earnings estimate, it's worth $60 versus $48 today. The main risk is coffee costs. If same-store sales growth drops below 2%, I'm wrong and I'd sell.\"",
          source: "Skill map, branch 5 (pitch structure); FINRA Rule 2241(c)(1)(B): a research price target needs a reasonable basis, its valuation method and its risks"
        },
        {
          title: "What makes a pitch convincing",
          body: "\"Great company\" isn't a pitch: the market already knows (lesson 5.8). A convincing pitch names a specific disagreement with the consensus, backed by evidence, and a catalyst that will settle it. It shows the valuation so others can check the inputs, and it states the risks and the exit point up front: listeners trust someone who says how they could be wrong. Keep it plain and never promise a result. And check that your edge isn't just a famous signal that everyone already trades (lesson 5.11).",
          scenario: "A skeptical client asks: \"Why hasn't everyone already bought it?\" A strong answer: \"The consensus is modeling 3% growth from the old stores; the new stores' numbers come out in March.\" A weak answer: \"Because it's a great company.\""
        }
      ],
      practice: [
        { q: "Which part of a pitch answers \"why now?\"", o: [
          { t: "The catalyst", ok: true, why: "Right. A dated event that can prove the view." },
          { t: "The risks", why: "Risks say what could go wrong." },
          { t: "The company's history", why: "History doesn't say why now." } ] },
        { q: "Which line states a view versus the consensus?", o: [
          { t: "\"Analysts expect 3% growth; I expect 8% because of the new stores.\"", ok: true, why: "Right. A specific disagreement, with a reason." },
          { t: "\"I really like this company.\"", why: "That's an opinion, not a view versus the price." },
          { t: "\"The stock has gone up a lot this year.\"", why: "That's history, not a view." } ] },
        { q: "Why say what would prove you wrong?", o: [
          { t: "It sets an exit point and shows you've thought about risk", ok: true, why: "Right. It builds trust and limits losses." },
          { t: "It guarantees you won't lose money", why: "Nothing guarantees that." },
          { t: "Listeners don't care about risk", why: "They care a lot." } ] }
      ],
      explain: {
        prompt: "Explain what a good stock pitch needs, beyond \"it's a great company\".",
        model: "A good pitch says where you differ from what the price already assumes, backed by evidence, and names a catalyst, a dated event that will show who's right. It gives a valuation, a target and how you got it, so others can check the inputs. And it states the main risks and what would prove you wrong, the point where you'd get out, because \"great company\" alone is already priced in.",
        checklist: ["Your view versus what's priced in", "A catalyst: why now", "A valuation or target, with its method", "The risks and what would prove you wrong"]
      },
      mastery: [
        { q: "A stock trades at $48. Your target is 20 times your $3 earnings estimate. What upside are you pitching?", o: [
          { t: "25%", ok: true, why: "Right. 20 × $3 = $60, and $60 ÷ $48 − 1 = 25%." },
          { t: "20%", why: "Divide by today's price, $48." },
          { t: "12%", why: "$12 is the dollar gap; as a percentage of $48 it's 25%." } ] },
        { q: "Which line in a pitch is a catalyst?", o: [
          { t: "\"The company reports new-store sales on 12 March.\"", ok: true, why: "Right. A dated event." },
          { t: "\"The CEO is very smart.\"", why: "That's an opinion, not an event." },
          { t: "\"The stock is down 30% this year.\"", why: "That's history, not a catalyst." } ] },
        { q: "A pitch says: \"Buy: great brand, everyone loves it, target $100.\" What's most clearly missing?", o: [
          { t: "How the target was reached, the risks and what's already priced in", ok: true, why: "Right. It's an opinion, not a case." },
          { t: "Nothing", why: "It has no valuation method, risks or view versus the price." },
          { t: "A longer history of the company", why: "History isn't the gap." } ] },
        { q: "Which is the misconception?", o: [
          { t: "\"A pitch is just my opinion of the company.\"", ok: true, why: "Right. It's a case others can check and test." },
          { t: "\"A pitch should say what would prove it wrong.\"", why: "That's true." },
          { t: "\"A target should show its valuation method.\"", why: "That's true." } ] }
      ]
    }
  ],

  // The order the path shows, and the stall game that unlocks after skill 1.4.
  pathOrder: ["0.1", "0.2", "0.3", "0.4", "0.5", "0.6", "0.7", "1.1", "1.2", "1.3", "1.4", "stall", "1.5", "1.6", "1.7", "1.8", "1.9", "1.10", "2.1", "2.2", "2.3", "2.4", "2.5", "2.6", "2.7", "2.8", "2.9", "2.10", "2.11", "2.12", "2.13", "3.1", "3.2", "3.3", "3.4", "3.5", "3.6", "3.7", "3.8", "3.9", "3.10", "4.1", "4.2", "4.3", "4.4", "4.5", "4.6", "4.7", "4.8", "5.1", "5.2", "5.3", "5.4", "5.5", "5.6", "5.7", "5.8", "5.9", "5.10", "5.11", "5.12"]
};
