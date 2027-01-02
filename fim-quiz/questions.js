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
,{
    id: 11,
    title: "Session 11 – SEBI: Origin, Role and Powers",
    qs: [
      { q: "SEBI was first set up (without statutory powers) in…", o: ["1982", "1988", "1992", "1996"], a: 1, why: "12 April 1988, by government resolution." },
      { q: "SEBI got statutory powers under the SEBI Act of…", o: ["1988", "1991", "1992", "1999"], a: 2, why: "SEBI Act, 1992." },
      { q: "Which body did the SEBI Act's arrival abolish?", o: ["Controller of Capital Issues", "Forward Markets Commission", "UTI", "IDBI"], a: 0, why: "Capital issue controls ended in 1992." },
      { q: "SEBI's orders are first appealed to…", o: ["High Court", "RBI", "Securities Appellate Tribunal", "Finance Ministry"], a: 2, why: "SAT, then the Supreme Court." },
      { q: "SEBI hearing a case and fining a broker uses its… power", o: ["Legislative", "Executive", "Quasi-judicial", "Advisory"], a: 2, why: "It judges breaches of its own rules." },
      { q: "Forcing a wrongdoer to hand back illegal gains is called…", o: ["Debarment", "Disgorgement", "Adjudication", "Attachment"], a: 1, why: "Disgorgement." },
      { q: "The Forward Markets Commission merged into SEBI in…", o: ["2008", "2012", "2015", "2019"], a: 2, why: "Commodity markets moved under SEBI in 2015." },
      { q: "The 1992 scam diverted money from…", o: ["Mutual funds", "Banks", "Insurance companies", "Foreign investors"], a: 1, why: "Through ready forward deals and bank receipts." },
      { q: "The Sensex peaked in April 1992 at about…", o: ["1,000", "2,529", "4,467", "6,000"], a: 2, why: "Then fell to about 2,529 by August." },
      { q: "SEBI's head office is in…", o: ["New Delhi", "Mumbai", "Kolkata", "Chennai"], a: 1, why: "Mumbai." }
    ]
  },
  {
    id: 12,
    title: "Session 12 – Investor Protection",
    qs: [
      { q: "ASBA means IPO money…", o: ["Goes to the company at once", "Stays blocked in your account until allotment", "Is held by SEBI", "Is paid in cash"], a: 1, why: "Application Supported by Blocked Amount." },
      { q: "SEBI's online complaint system is called…", o: ["SCORES", "SMART", "TReDS", "NACH"], a: 0, why: "SEBI Complaints Redress System, 2011." },
      { q: "SEBI's approach to new issues is mainly…", o: ["Merit-based", "Disclosure-based", "Price-fixing", "Lottery-based"], a: 1, why: "Investors judge; SEBI ensures disclosure." },
      { q: "Sahara was ordered to refund about…", o: ["₹2,400 crore", "₹24,029 crore", "₹50,000 crore", "₹5,000 crore"], a: 1, why: "Supreme Court, 31 Aug 2012." },
      { q: "Interest ordered on the Sahara refund was…", o: ["6%", "10%", "15%", "18%"], a: 2, why: "15% a year." },
      { q: "Sahara raised money through…", o: ["Equity shares", "OFCDs", "Fixed deposits", "Mutual funds"], a: 1, why: "Optionally fully convertible debentures." },
      { q: "If your broker goes bankrupt, your shares are safe because they are in…", o: ["The broker's account", "Your demat account", "The exchange's vault", "SEBI's custody"], a: 1, why: "Demat holdings are yours." },
      { q: "Which fund compensates investors when a broker defaults?", o: ["Exchange Investor Protection Fund", "DICGC", "PMJDY", "NPS"], a: 0, why: "Each exchange keeps one." },
      { q: "Unclaimed dividends go to…", o: ["RBI", "IEPF", "SEBI", "The company forever"], a: 1, why: "Investor Education and Protection Fund." },
      { q: "A red flag for a scheme is…", o: ["SEBI registration", "Guaranteed high returns", "Audited accounts", "Online KYC"], a: 1, why: "No real investment guarantees high returns with no risk." }
    ]
  },
  {
    id: 13,
    title: "Session 13 – Listing Requirements",
    qs: [
      { q: "SEBI's regulations for issuing capital are…", o: ["LODR", "ICDR", "PIT", "SAST"], a: 1, why: "Issue of Capital and Disclosure Requirements, 2018." },
      { q: "Obligations of listed companies are in…", o: ["ICDR", "LODR", "FEMA", "SCRA"], a: 1, why: "Listing Obligations and Disclosure Requirements, 2015." },
      { q: "Loss-making companies usually list through the…", o: ["Profitability route", "QIB route", "Rights route", "Bonus route"], a: 1, why: "At least 75% to qualified institutional buyers." },
      { q: "Paytm's IPO price was…", o: ["₹949", "₹1,500", "₹2,150", "₹3,000"], a: 2, why: "Top of its price band." },
      { q: "Paytm closed on listing day about…", o: ["10% up", "Flat", "9% down", "27% down"], a: 3, why: "18 November 2021." },
      { q: "LIC's issue price was…", o: ["₹867", "₹949", "₹1,000", "₹2,150"], a: 1, why: "It listed at about ₹867." },
      { q: "In book building, the price cap can be up to… of the floor", o: ["105%", "110%", "120%", "150%"], a: 2, why: "120%." },
      { q: "Retail share under the profitability route is at least…", o: ["10%", "15%", "35%", "50%"], a: 2, why: "35%." },
      { q: "Material events must be disclosed within…", o: ["24 hours", "7 days", "30 days", "45 days"], a: 0, why: "Under LODR." },
      { q: "Minimum public shareholding is…", o: ["10%", "25%", "35%", "51%"], a: 1, why: "25%." }
    ]
  },
  {
    id: 14,
    title: "Session 14 – The Money Market",
    qs: [
      { q: "Money market instruments mature within…", o: ["1 month", "1 year", "3 years", "5 years"], a: 1, why: "Up to one year." },
      { q: "Treasury bills are issued by…", o: ["Banks", "Companies", "Central government", "SEBI"], a: 2, why: "Through RBI auctions." },
      { q: "Commercial paper is issued by…", o: ["Banks only", "Companies and NBFCs", "Government", "RBI"], a: 1, why: "Unsecured short-term notes." },
      { q: "Certificates of deposit are issued by…", o: ["Banks and FIs", "Companies", "Households", "SEBI"], a: 0, why: "Transferable deposits." },
      { q: "RBI's March 2020 targeted long-term repos totalled…", o: ["₹10,000 crore", "₹50,000 crore", "₹1 lakh crore", "₹5 lakh crore"], a: 2, why: "Announced 27 March 2020." },
      { q: "RBI's special facility for mutual funds in April 2020 was…", o: ["₹25,000 crore", "₹50,000 crore", "₹1 lakh crore", "₹3.74 lakh crore"], a: 1, why: "SLF-MF, 27 April 2020." },
      { q: "TREPS stands for…", o: ["Treasury repo system", "Tri-party repo", "Trade receivables system", "Term repo"], a: 1, why: "Tri-party repo on CCIL." },
      { q: "Which committee (1987) shaped India's money market?", o: ["Narasimham", "Vaghul", "Kotak", "Janakiraman"], a: 1, why: "Vaghul Committee." },
      { q: "The 2018 default that hurt NBFC commercial paper was…", o: ["DHFL", "IL&FS", "Yes Bank", "PMC Bank"], a: 1, why: "IL&FS, September 2018." },
      { q: "The biggest participant in India's money market is…", o: ["SEBI", "RBI", "LIC", "NSE"], a: 1, why: "RBI manages liquidity daily." }
    ]
  },
  {
    id: 15,
    title: "Session 15 – Call Money and Bills Market",
    qs: [
      { q: "Call money is borrowed for…", o: ["Overnight", "2–14 days", "15 days–1 year", "Over 1 year"], a: 0, why: "Notice money is 2–14 days." },
      { q: "Notice money is borrowed for…", o: ["Overnight", "2–14 days", "15–90 days", "1 year"], a: 1, why: "2 to 14 days." },
      { q: "RBI's operating target rate is the…", o: ["Bank rate", "Weighted average call rate", "MCLR", "T-bill yield"], a: 1, why: "WACR." },
      { q: "Which of these can no longer lend in the call market?", o: ["Commercial banks", "Primary dealers", "Mutual funds", "Co-operative banks"], a: 2, why: "Non-banks exited by 2005." },
      { q: "Central government T-bills are issued for…", o: ["30/60/90 days", "91/182/364 days", "1/2/3 years", "7/14/28 days"], a: 1, why: "91, 182 and 364 days." },
      { q: "T-bills pay their return through…", o: ["A coupon", "A discount", "Dividends", "Bonus"], a: 1, why: "Issued below face value." },
      { q: "The co-operative bank that collapsed in March 2001 was…", o: ["PMC", "Madhavpura Mercantile", "Saraswat", "Global Trust"], a: 1, why: "Exposed to broker Ketan Parekh." },
      { q: "A T-bill bought at ₹98.50 and repaid at ₹100 after 91 days yields about…", o: ["1.5%", "4%", "6.1%", "9%"], a: 2, why: "(1.5/98.5)×(365/91)." },
      { q: "The platform for discounting small firms' invoices is…", o: ["TReDS", "SCORES", "NDS-OM", "CCIL"], a: 0, why: "Trade Receivables Discounting System." },
      { q: "Call rates spike on…", o: ["Holidays", "Tax payment dates", "Weekends", "Budget day only"], a: 1, why: "Cash leaves banks for the government." }
    ]
  },
  {
    id: 16,
    title: "Session 16 – CP and CDs",
    qs: [
      { q: "Commercial paper is…", o: ["Secured", "Unsecured", "Government-guaranteed", "A bank deposit"], a: 1, why: "An unsecured promissory note." },
      { q: "CP maturity range is…", o: ["1–7 days", "7 days–1 year", "1–3 years", "Over 3 years"], a: 1, why: "7 days to 1 year." },
      { q: "Minimum CP denomination is…", o: ["₹1 lakh", "₹5 lakh", "₹10 lakh", "₹1 crore"], a: 1, why: "₹5 lakh." },
      { q: "A CD differs from a fixed deposit because it is…", o: ["Longer", "Transferable", "Insured", "Tax-free"], a: 1, why: "It can be sold." },
      { q: "The top short-term credit rating is…", o: ["AAA", "A1+", "P1", "BBB"], a: 1, why: "A1+." },
      { q: "Franklin Templeton wound up six debt schemes on…", o: ["23 April 2020", "27 March 2020", "1 Aug 2023", "18 Nov 2021"], a: 0, why: "About ₹25,000 crore locked in." },
      { q: "By July 2023 Franklin investors got back about…", o: ["50%", "80%", "100%", "107.5%"], a: 3, why: "₹27,109 crore." },
      { q: "SEBI barred Franklin from new debt schemes for…", o: ["6 months", "1 year", "2 years", "5 years"], a: 2, why: "Plus a ₹5 crore penalty." },
      { q: "Making exiting investors bear the cost of selling is called…", o: ["Side pocketing", "Swing pricing", "Exit load", "Gating"], a: 1, why: "Swing pricing." },
      { q: "CP was introduced in India in…", o: ["1980", "1990", "2000", "2010"], a: 1, why: "After the Vaghul Committee." }
    ]
  },
  {
    id: 17,
    title: "Session 17 – The Capital Market",
    qs: [
      { q: "Capital market instruments mature in…", o: ["Under 1 year", "Over 1 year", "Overnight", "Exactly 1 year"], a: 1, why: "Long-term funds." },
      { q: "A rights issue is offered to…", o: ["The public", "Institutions only", "Existing shareholders", "Employees only"], a: 2, why: "In proportion to holdings." },
      { q: "A bonus issue raises…", o: ["New capital", "No new money", "Debt", "Foreign capital"], a: 1, why: "Free shares from reserves." },
      { q: "QIP stands for…", o: ["Qualified institutional placement", "Quick issue plan", "Quoted investment portfolio", "Quarterly issue programme"], a: 0, why: "Fast issue to institutions." },
      { q: "Buying shares on NSE is a… transaction", o: ["Primary market", "Secondary market", "Money market", "OTC bond"], a: 1, why: "Money moves between investors." },
      { q: "Reliance's 1977 IPO was priced at…", o: ["₹1", "₹10", "₹100", "₹949"], a: 1, why: "28.2 lakh shares at ₹10." },
      { q: "About how many investors bought Reliance's 1977 issue?", o: ["5,800", "58,000", "5.8 lakh", "58 lakh"], a: 1, why: "About 58,000." },
      { q: "Jio Platforms' IPO (Oct 2026) was about…", o: ["₹3,021 crore", "₹18,300 crore", "₹30,213 crore", "₹50,000 crore"], a: 2, why: "₹30,213 crore." },
      { q: "An FPO is issued by…", o: ["An unlisted company", "A listed company", "The government only", "RBI"], a: 1, why: "Follow-on public offer." },
      { q: "Government securities are regulated mainly by…", o: ["SEBI", "RBI", "IRDAI", "PFRDA"], a: 1, why: "RBI." }
    ]
  },
  {
    id: 18,
    title: "Session 18 – Stock Exchanges and Indices",
    qs: [
      { q: "The Sensex has how many stocks?", o: ["20", "30", "50", "100"], a: 1, why: "30." },
      { q: "The Nifty 50 base value is…", o: ["100", "1,000", "10,000", "500"], a: 1, why: "1,000 on 3 Nov 1995." },
      { q: "Sensex base year is…", o: ["1875", "1978–79", "1992", "1995"], a: 1, why: "= 100." },
      { q: "Both indices are weighted by…", o: ["Price", "Full market cap", "Free-float market cap", "Equal weight"], a: 2, why: "Sensex moved to free float in 2003." },
      { q: "BSE was founded in…", o: ["1875", "1947", "1992", "1994"], a: 0, why: "Asia's oldest exchange." },
      { q: "NSE began trading in…", o: ["1875", "1988", "1994", "2000"], a: 2, why: "Incorporated 1992." },
      { q: "India's equity settlement cycle is…", o: ["T+0", "T+1", "T+2", "T+5"], a: 1, why: "Since 2023." },
      { q: "The Sensex first crossed 80,000 in…", o: ["2021", "2023", "2024", "2026"], a: 2, why: "3 July 2024." },
      { q: "The Sensex closed 2026 at about…", o: ["72,000", "82,249", "90,000", "100,000"], a: 1, why: "First annual fall since 2015." },
      { q: "Free float excludes…", o: ["Retail holdings", "Promoter holdings", "Mutual fund holdings", "FPI holdings"], a: 1, why: "Locked-in and promoter shares." }
    ]
  },
  {
    id: 19,
    title: "Session 19 – Insider Trading and Disclosure",
    qs: [
      { q: "UPSI stands for…", o: ["Unpublished price sensitive information", "Unlisted public share issue", "Uniform price setting index", "Unaudited profit statement"], a: 0, why: "The core of insider trading law." },
      { q: "India's current insider trading rules are from…", o: ["1992", "2002", "2015", "2020"], a: 2, why: "SEBI (PIT) Regulations, 2015." },
      { q: "When insiders may not trade is called…", o: ["Lock-in", "Trading window closure", "Circuit breaker", "Quiet period"], a: 1, why: "Around results and major events." },
      { q: "Rajat Gupta was convicted in…", o: ["2008", "2010", "2012", "2015"], a: 2, why: "15 June 2012." },
      { q: "Gupta tipped news of Berkshire's investment in…", o: ["Goldman Sachs", "McKinsey", "P&G", "Citigroup"], a: 0, why: "$5 billion, Sept 2008." },
      { q: "In 1996 HLL bought shares of…", o: ["Tata Tea", "Brooke Bond Lipton", "Nestlé", "ITC"], a: 1, why: "Weeks before their merger." },
      { q: "HLL bought those shares from…", o: ["LIC", "UTI", "SBI", "GIC"], a: 1, why: "8 lakh shares at ₹350." },
      { q: "A pre-scheduled, disclosed insider trade is a…", o: ["Trading plan", "Block deal", "Bulk deal", "Buyback"], a: 0, why: "Allowed under the 2015 rules." },
      { q: "Maximum prison term for insider trading is…", o: ["1 year", "3 years", "10 years", "Life"], a: 2, why: "SEBI Act, Section 24." },
      { q: "Companies must record who received UPSI in a…", o: ["Register of members", "Structured digital database", "Minute book", "Annual report"], a: 1, why: "SDD." }
    ]
  },
  {
    id: 20,
    title: "Session 20 – Corporate Governance",
    qs: [
      { q: "Satyam's chairman confessed on…", o: ["16 Dec 2008", "7 Jan 2009", "11 Jan 2009", "9 Apr 2015"], a: 1, why: "\"Like riding a tiger.\"" },
      { q: "Non-existent cash at Satyam was about…", o: ["₹500 crore", "₹1,230 crore", "₹5,040 crore", "₹24,029 crore"], a: 2, why: "Of ₹5,361 crore shown." },
      { q: "Who took over Satyam in 2009?", o: ["Infosys", "TCS", "Tech Mahindra", "Wipro"], a: 2, why: "Government-supervised auction." },
      { q: "Clause 49 came from the committee chaired by…", o: ["Uday Kotak", "Kumar Mangalam Birla", "N.R. Narayana Murthy", "M. Narasimham"], a: 1, why: "1999–2000." },
      { q: "The 2017 governance committee was chaired by…", o: ["Uday Kotak", "Y.V. Reddy", "Raghuram Rajan", "U.K. Sinha"], a: 0, why: "Kotak Committee." },
      { q: "Minimum independent directors on a listed board is…", o: ["One-fifth", "One-third", "Half always", "Two-thirds"], a: 1, why: "Half if the chairman is executive or a promoter." },
      { q: "Related party transactions are first approved by the…", o: ["CEO", "Audit committee", "Auditor", "SEBI"], a: 1, why: "Material ones also need shareholders." },
      { q: "The conflict between owners and managers is the…", o: ["Agency problem", "Free-rider problem", "Moral hazard", "Adverse selection"], a: 0, why: "In India often promoter vs minority." },
      { q: "The Maytas deal was proposed in…", o: ["Dec 2008", "Jan 2009", "Apr 2009", "2015"], a: 0, why: "Reversed within hours." },
      { q: "The auditor regulator set up in 2018 is…", o: ["ICAI", "NFRA", "SFIO", "MCA"], a: 1, why: "National Financial Reporting Authority." }
    ]
  }
];
