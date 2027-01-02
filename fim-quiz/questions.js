// FIM Fastest Finger – question banks, one per session.
// a = index of the correct option (0 = A, 1 = B, 2 = C, 3 = D).
window.BANK = [
  {
    id: 0,
    title: 'Session 0 – Warm-up',
    qs: [
      { q: 'What does UPI stand for?', o: ['Universal Payment Interface', 'Unified Payments Interface', 'United Payments of India', 'Unified Pay Instrument'], a: 1, why: 'Unified Payments Interface, run by NPCI.' },
      { q: 'Which institution is India’s central bank?', o: ['State Bank of India', 'Reserve Bank of India', 'SEBI', 'Ministry of Finance'], a: 1, why: 'The RBI – India’s central bank.' },
      { q: 'Which regulator oversees India’s stock markets?', o: ['RBI', 'IRDAI', 'SEBI', 'PFRDA'], a: 2, why: 'Securities and Exchange Board of India.' },
      { q: 'The Sensex is the benchmark index of which exchange?', o: ['NSE', 'BSE', 'MCX', 'NASDAQ'], a: 1, why: 'BSE, Asia’s oldest stock exchange.' },
      { q: 'The Nifty 50 belongs to which exchange?', o: ['NSE', 'BSE', 'MCX', 'NYSE'], a: 0, why: 'National Stock Exchange of India.' },
      { q: 'In which year was the RBI established?', o: ['1935', '1947', '1950', '1969'], a: 0, why: '1 April 1935, under the RBI Act, 1934.' },
      { q: 'Where is the RBI’s central office?', o: ['New Delhi', 'Kolkata', 'Mumbai', 'Chennai'], a: 2, why: 'Mumbai – it moved from Kolkata in 1937.' },
      { q: 'A “bull market” is one where prices are…', o: ['Falling', 'Rising', 'Flat', 'Frozen by the regulator'], a: 1, why: 'Bulls charge upward; bears swipe down.' },
      { q: 'Which of these is NOT a bank?', o: ['SBI', 'HDFC Bank', 'LIC', 'ICICI Bank'], a: 2, why: 'LIC is a life insurer.' },
      { q: 'Whose signature is on Indian currency notes (other than ₹1)?', o: ['Prime Minister', 'Finance Minister', 'RBI Governor', 'President'], a: 2, why: 'The RBI Governor – ₹1 notes carry the Finance Secretary’s signature.' }
    ]
  },
  {
    id: 1,
    title: 'Session 1 – Why a Financial System?',
    qs: [
      { q: 'In July 1991, RBI pledged about how much gold to raise emergency dollars?', o: ['4.7 tonnes', '46.91 tonnes', '200 tonnes', '880 tonnes'], a: 1, why: '46.91 tonnes with the Bank of England and the Bank of Japan, raising about US$405 million.' },
      { q: 'Which of these is NOT one of the five components of the financial system?', o: ['Financial institutions', 'Financial markets', 'Trade unions', 'Regulators'], a: 2, why: 'Institutions, markets, instruments, services and regulators.' },
      { q: 'In India, the biggest group of surplus units (savers) is…', o: ['Households', 'Public sector companies', 'State governments', 'Foreign banks'], a: 0, why: 'Households supply most of the economy’s savings.' },
      { q: 'You buy shares directly from a company in its IPO. This is…', o: ['Indirect transfer', 'Direct transfer', 'Maturity intermediation', 'Denomination intermediation'], a: 1, why: 'Savers hold the firm’s own claims – no intermediary owns them in between.' },
      { q: 'Why do small savers avoid lending directly to firms?', o: ['High monitoring costs', 'Interest is illegal', 'Firms refuse small savers', 'RBI bans it'], a: 0, why: 'Monitoring, liquidity and price risk make direct lending unattractive.' },
      { q: 'A bank funds 20-year home loans with savings deposits. This shows…', o: ['Price discovery', 'Maturity transformation', 'Risk pooling', 'Payment services'], a: 1, why: 'The FI bears the mismatch between short-term liabilities and long-term assets.' },
      { q: 'The Sensex falls 2% after bad news. Which function is at work?', o: ['Payment system', 'Savings mobilisation', 'Price discovery', 'Credit creation'], a: 2, why: 'Markets turn new information into new prices.' },
      { q: 'Which regulator oversees life and general insurers in India?', o: ['SEBI', 'PFRDA', 'IRDAI', 'IFSCA'], a: 2, why: 'Insurance Regulatory and Development Authority of India.' },
      { q: 'What was the real cause of the 1991 crisis, in one word?', o: ['Gold', 'Trust', 'Inflation', 'Tax'], a: 1, why: 'Lenders stopped trusting India to repay – reserves ran dry.' },
      { q: 'India’s forex reserves in December 2026 were roughly…', o: ['$7 billion', '$70 billion', '$700 billion', '$7 trillion'], a: 2, why: 'About $700.9 billion in the week ended 18 December 2026 (RBI).' }
    ]
  },
  {
    id: 2,
    title: "Session 2 – Functions of the Financial System",
    qs: [
      { q: "A bank checking borrowers on behalf of thousands of savers is acting as a…", o: ["Market maker", "Delegated monitor", "Broker", "Regulator"], a: 1, why: "FIs monitor borrowers for many small savers." },
      { q: "A ₹500 SIP buying a slice of 50 companies shows…", o: ["Maturity intermediation", "Denomination intermediation", "Credit creation", "Price discovery"], a: 1, why: "Small amounts access large-denomination assets." },
      { q: "Borrowing short and lending long is called…", o: ["Maturity intermediation", "Diversification", "Securitisation", "Arbitrage"], a: 0, why: "FIs bear the maturity mismatch." },
      { q: "Buying shares in an IPO is an example of…", o: ["Indirect finance", "Direct finance", "Money market finance", "Microfinance"], a: 1, why: "Savers hold the firm’s own securities." },
      { q: "Which is a service FIs provide to the whole economy?", o: ["Lower monitoring costs", "Money supply transmission", "Denomination intermediation", "Liquidity for savers"], a: 1, why: "Banks pass policy rate changes to the economy." },
      { q: "Who regulates mutual funds in India?", o: ["RBI", "IRDAI", "SEBI", "PFRDA"], a: 2, why: "Securities and Exchange Board of India." },
      { q: "Roughly how many PMJDY accounts existed in August 2026?", o: ["5.9 crore", "59 crore", "590 crore", "9 crore"], a: 1, why: "59.09 crore accounts (PIB, Aug 2026)." },
      { q: "Life insurers and pension funds help with…", o: ["Intergenerational wealth transfer", "Payment services", "Price discovery", "Credit creation"], a: 0, why: "They move savings across decades." },
      { q: "The 2010 microfinance crisis was centred in…", o: ["Punjab", "Andhra Pradesh", "Kerala", "Gujarat"], a: 1, why: "Andhra Pradesh issued an ordinance in Oct 2010." },
      { q: "Why do small savers avoid lending directly to firms?", o: ["High monitoring costs", "Taxes are higher", "It is illegal", "Firms refuse"], a: 0, why: "Monitoring, liquidity and price risk." }
    ]
  },
  {
    id: 3,
    title: "Session 3 – Development of the Indian Financial System",
    qs: [
      { q: "In which year were 14 major banks nationalised?", o: ["1955", "1969", "1980", "1991"], a: 1, why: "19 July 1969." },
      { q: "How many more banks were nationalised in 1980?", o: ["4", "6", "10", "14"], a: 1, why: "Six more banks in 1980." },
      { q: "Which was India’s first development financial institution?", o: ["ICICI", "IDBI", "IFCI", "NABARD"], a: 2, why: "IFCI, 1948." },
      { q: "SBI was formed in 1955 from the…", o: ["Imperial Bank of India", "Bank of Bombay", "Punjab National Bank", "Reserve Bank"], a: 0, why: "The Imperial Bank became SBI." },
      { q: "LIC was formed in…", o: ["1947", "1956", "1969", "1973"], a: 1, why: "Life insurance nationalised in 1956." },
      { q: "SLR before the 1991 reforms was…", o: ["18%", "25%", "38.5%", "50%"], a: 2, why: "38.5% on domestic liabilities." },
      { q: "Below-market rates plus directed credit is called…", o: ["Financial repression", "Financial inclusion", "Deregulation", "Securitisation"], a: 0, why: "Typical of 1969–1991." },
      { q: "Regional rural banks were created in…", o: ["1969", "1975", "1982", "1991"], a: 1, why: "1975." },
      { q: "NABARD was set up in…", o: ["1964", "1975", "1982", "1990"], a: 2, why: "July 1982." },
      { q: "Before 1992, who decided share issue prices?", o: ["SEBI", "Controller of Capital Issues", "BSE", "RBI"], a: 1, why: "Capital Issues (Control) Act, 1947." }
    ]
  },
  {
    id: 4,
    title: "Session 4 – Financial Markets",
    qs: [
      { q: "A company selling new shares to the public uses the…", o: ["Secondary market", "Primary market", "Money market", "Forex market"], a: 1, why: "New issues = primary market." },
      { q: "Money market instruments mature within…", o: ["1 month", "1 year", "5 years", "10 years"], a: 1, why: "Up to one year." },
      { q: "Which is a capital market instrument?", o: ["Treasury bill", "Call money", "10-year government bond", "Commercial paper"], a: 2, why: "Over one year." },
      { q: "BSE’s forerunner association was formed in…", o: ["1850", "1875", "1947", "1992"], a: 1, why: "9 July 1875." },
      { q: "NSE began screen-based trading in…", o: ["1985", "1994", "2000", "2008"], a: 1, why: "1994." },
      { q: "Secondary market money flows…", o: ["To the issuing company", "Between investors", "To RBI", "To SEBI"], a: 1, why: "The issuer gets nothing." },
      { q: "A contract whose value depends on another asset is a…", o: ["Bond", "Derivative", "Deposit", "Share"], a: 1, why: "Futures and options are derivatives." },
      { q: "Who regulates commodity derivatives in India today?", o: ["RBI", "SEBI", "Forward Markets Commission", "IRDAI"], a: 1, why: "FMC merged into SEBI in 2015." },
      { q: "The NSEL payment default (2013) was about…", o: ["₹56 crore", "₹560 crore", "₹5,600 crore", "₹56,000 crore"], a: 2, why: "About ₹5,600 crore to 13,000 investors." },
      { q: "Prices revealing what investors think assets are worth is…", o: ["Price discovery", "Liquidity", "Arbitrage", "Hedging"], a: 0, why: "A key market function." }
    ]
  },
  {
    id: 5,
    title: "Session 5 – Organisation of Financial Markets",
    qs: [
      { q: "Which holds shares in electronic form?", o: ["Stock exchange", "Depository", "Clearing corporation", "Broker"], a: 1, why: "NSDL and CDSL." },
      { q: "Which guarantees that both sides of a trade settle?", o: ["Depository", "Clearing corporation", "Merchant banker", "Registrar"], a: 1, why: "It stands between buyer and seller." },
      { q: "India’s two depositories are…", o: ["NSE and BSE", "NSDL and CDSL", "CCIL and MCX", "SBI and RBI"], a: 1, why: "NSDL (1996) and CDSL (1999)." },
      { q: "A neighbourhood chit fund is regulated by…", o: ["SEBI", "RBI", "State government", "IRDAI"], a: 2, why: "Chit Funds Act, 1982, run by states." },
      { q: "The National Pension System is regulated by…", o: ["PFRDA", "SEBI", "IRDAI", "RBI"], a: 0, why: "Pension Fund Regulatory and Development Authority." },
      { q: "A gold ETF on NSE is regulated by…", o: ["RBI", "SEBI", "IRDAI", "State government"], a: 1, why: "It is a mutual fund product." },
      { q: "The Depositories Act was passed in…", o: ["1992", "1996", "1999", "2002"], a: 1, why: "1996." },
      { q: "Which body coordinates all financial regulators?", o: ["FSDC", "NITI Aayog", "CBI", "IBA"], a: 0, why: "Chaired by the Finance Minister." },
      { q: "India’s equity settlement cycle today is…", o: ["T+5", "T+3", "T+2", "T+1"], a: 3, why: "T+1 since January 2023." },
      { q: "Saradha firms raised about…", o: ["₹246 crore", "₹2,459 crore", "₹24,590 crore", "₹2.4 lakh crore"], a: 1, why: "Per the Government of India." }
    ]
  },
  {
    id: 6,
    title: "Session 6 – The Reserve Bank of India",
    qs: [
      { q: "RBI started operations in…", o: ["1934", "1935", "1947", "1949"], a: 1, why: "1 April 1935." },
      { q: "RBI was nationalised in…", o: ["1935", "1947", "1949", "1969"], a: 2, why: "1 January 1949." },
      { q: "Who issues ₹1 notes?", o: ["RBI", "Government of India", "SBI", "Security Printing Press"], a: 1, why: "The government issues ₹1 notes." },
      { q: "Lending to a solvent bank in a panic is RBI’s role as…", o: ["Banker to government", "Lender of last resort", "Debt manager", "Currency issuer"], a: 1, why: "Bagehot’s rule." },
      { q: "Deposit insurance covers up to…", o: ["₹1 lakh", "₹5 lakh", "₹10 lakh", "₹50 lakh"], a: 1, why: "DICGC, per depositor per bank." },
      { q: "Global Trust Bank was merged into…", o: ["SBI", "Oriental Bank of Commerce", "HDFC Bank", "Canara Bank"], a: 1, why: "Effective 14 August 2004." },
      { q: "During GTB’s moratorium, withdrawals were capped at…", o: ["₹1,000", "₹10,000", "₹50,000", "₹1 lakh"], a: 1, why: "₹10,000." },
      { q: "RBI’s repo rate after December 2026 is…", o: ["5.25%", "5.50%", "6.00%", "6.50%"], a: 2, why: "Raised 50 bps on 4 Dec 2026." },
      { q: "The MPC has how many members?", o: ["3", "5", "6", "9"], a: 2, why: "Three from RBI, three external." },
      { q: "A bank with assets worth less than its debts has a…", o: ["Liquidity problem", "Solvency problem", "Payment problem", "Currency problem"], a: 1, why: "Insolvency – not a lender-of-last-resort case." }
    ]
  },
  {
    id: 7,
    title: "Session 7 – Monetary Policy Tools",
    qs: [
      { q: "RBI’s CPI inflation target is…", o: ["2%", "4%", "6%", "8%"], a: 1, why: "4%, with a band of 2–6%." },
      { q: "The floor of the policy corridor is the…", o: ["MSF", "Repo", "SDF", "Bank Rate"], a: 2, why: "Standing deposit facility." },
      { q: "The ceiling of the corridor is the…", o: ["MSF", "SDF", "Reverse repo", "CRR"], a: 0, why: "Marginal standing facility." },
      { q: "After Dec 2026, the SDF rate is…", o: ["5.50%", "5.75%", "6.00%", "6.25%"], a: 1, why: "Repo 6.00% minus 25 bps." },
      { q: "Cash banks must keep with RBI is the…", o: ["SLR", "CRR", "LCR", "NSFR"], a: 1, why: "Cash reserve ratio, now 3%." },
      { q: "RBI buying government bonds…", o: ["Drains liquidity", "Adds liquidity", "Raises CRR", "Has no effect"], a: 1, why: "It pays cash into the system." },
      { q: "In March 2020 RBI cut the repo rate to…", o: ["5.15%", "4.40%", "4.00%", "3.35%"], a: 1, why: "A 75 bps cut on 27 March 2020." },
      { q: "One basis point equals…", o: ["1%", "0.1%", "0.01%", "0.001%"], a: 2, why: "100 bps = 1%." },
      { q: "The repo rate peaked in February 2023 at…", o: ["5.50%", "6.00%", "6.50%", "7.00%"], a: 2, why: "After 250 bps of hikes." },
      { q: "SLR today is…", o: ["3%", "18%", "25%", "38.5%"], a: 1, why: "Statutory liquidity ratio, 18%." }
    ]
  },
  {
    id: 8,
    title: "Session 8 – Commercial Banks and DFIs",
    qs: [
      { q: "ICICI merged into ICICI Bank in…", o: ["1994", "2002", "2004", "2010"], a: 1, why: "2002." },
      { q: "IDBI became a commercial bank in…", o: ["1964", "1994", "2004", "2019"], a: 2, why: "2004." },
      { q: "Which bank type cannot lend?", o: ["Small finance bank", "Payments bank", "RRB", "Co-operative bank"], a: 1, why: "Payments banks only take limited deposits." },
      { q: "The biggest item on a bank’s asset side is usually…", o: ["Cash", "Loans and advances", "Fixed assets", "Capital"], a: 1, why: "Loans and advances." },
      { q: "India’s new infrastructure DFI set up in 2021 is…", o: ["IFCI", "NaBFID", "SIDBI", "EXIM Bank"], a: 1, why: "National Bank for Financing Infrastructure and Development." },
      { q: "SIDBI focuses on…", o: ["Exports", "Housing", "Small and medium enterprises", "Agriculture"], a: 2, why: "Small Industries Development Bank of India." },
      { q: "Why did DFIs decline after 1991?", o: ["Cheap government funding ended", "They were banned", "RBI closed them", "They merged with SEBI"], a: 0, why: "They had to borrow at market rates." },
      { q: "How many public sector banks are there after the 2020 mergers?", o: ["8", "12", "19", "27"], a: 1, why: "Twelve." },
      { q: "Who took majority control of IDBI Bank in 2019?", o: ["SBI", "LIC", "RBI", "Fairfax"], a: 1, why: "Life Insurance Corporation." },
      { q: "Earning more on loans than paid on deposits is the…", o: ["Net interest margin", "CRR", "Repo rate", "Spread ratio"], a: 0, why: "The core bank business model." }
    ]
  },
  {
    id: 9,
    title: "Session 9 – NBFCs and Scale-Based Regulation",
    qs: [
      { q: "NBFCs cannot accept…", o: ["Bank loans", "Demand deposits", "Bonds", "Equity"], a: 1, why: "No savings or current accounts." },
      { q: "Deposits with NBFCs are covered by DICGC insurance.", o: ["True", "False", "Only up to ₹1 lakh", "Only for HFCs"], a: 1, why: "NBFC deposits are not insured." },
      { q: "Under SBR, all deposit-taking NBFCs are in the…", o: ["Base layer", "Middle layer", "Upper layer", "Top layer"], a: 1, why: "Regardless of size." },
      { q: "Which layer should ideally stay empty?", o: ["Base", "Middle", "Upper", "Top"], a: 3, why: "Only for very high systemic risk." },
      { q: "The top ten NBFCs by size always sit in the…", o: ["Base layer", "Middle layer", "Upper layer", "Top layer"], a: 2, why: "Per the 2021 framework." },
      { q: "IL&FS group debt was about…", o: ["₹9,100 crore", "₹91,000 crore", "₹9.1 lakh crore", "₹910 crore"], a: 1, why: "About ₹91,000 crore." },
      { q: "Who was named IL&FS chairman in October 2018?", o: ["Raghuram Rajan", "Uday Kotak", "Deepak Parekh", "N. Chandrasekaran"], a: 1, why: "The board was superseded." },
      { q: "First financial firm resolved under IBC:", o: ["IL&FS", "DHFL", "Yes Bank", "PMC Bank"], a: 1, why: "Bought by the Piramal group in 2021." },
      { q: "Borrowing short to lend long creates…", o: ["Asset–liability mismatch", "Credit creation", "Diversification", "Arbitrage"], a: 0, why: "The classic NBFC weakness." },
      { q: "SBR became effective on…", o: ["1 Oct 2018", "22 Oct 2021", "1 Oct 2022", "1 Apr 2024"], a: 2, why: "Announced Oct 2021, effective Oct 2022." }
    ]
  },
  {
    id: 10,
    title: "Session 10 – Financial Sector Reforms",
    qs: [
      { q: "The reform budget was presented on…", o: ["1 July 1991", "24 July 1991", "1 Feb 1992", "24 July 1992"], a: 1, why: "By Manmohan Singh." },
      { q: "The 1991 banking reform committee was chaired by…", o: ["M. Narasimham", "C. Rangarajan", "Y.V. Reddy", "Raghuram Rajan"], a: 0, why: "Narasimham Committee I." },
      { q: "Today a loan becomes an NPA when overdue for more than…", o: ["30 days", "60 days", "90 days", "180 days"], a: 2, why: "90 days." },
      { q: "SEBI got statutory powers in…", o: ["1988", "1992", "1996", "2000"], a: 1, why: "SEBI Act, 1992." },
      { q: "FEMA replaced…", o: ["FERA", "SARFAESI", "IBC", "SCRA"], a: 0, why: "Foreign Exchange Regulation Act, 1973." },
      { q: "The IRDA Act was passed in…", o: ["1991", "1999", "2004", "2013"], a: 1, why: "Private insurers entered from 2000." },
      { q: "Which law lets banks enforce security without going to court?", o: ["IBC", "SARFAESI Act", "DRT Act", "FEMA"], a: 1, why: "2002." },
      { q: "Capital adequacy recommended by Narasimham I was…", o: ["4%", "8%", "12%", "15%"], a: 1, why: "8% of risk-weighted assets." },
      { q: "Foreign institutional investors were allowed in…", o: ["1985", "1992", "2000", "2008"], a: 1, why: "1992." },
      { q: "Who exposed the 1992 securities scam?", o: ["RBI", "A journalist’s report", "SEBI", "CBI"], a: 1, why: "Sucheta Dalal’s April 1992 report." }
    ]
  }
];
