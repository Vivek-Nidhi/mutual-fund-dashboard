// Comprehensive Mutual Fund Dataset
// Contains 20 mutual funds across 8 categories with realistic performance, risk, and portfolio details.

window.MUTUAL_FUNDS = [
  {
    id: "sbi-bluechip",
    name: "SBI Bluechip Fund",
    house: "SBI Mutual Fund",
    category: "Large Cap",
    risk: "Very High",
    aum: 43250,
    expenseRatio: 0.82,
    sharpe: 1.15,
    sortino: 1.72,
    beta: 0.95,
    alpha: 3.10,
    stdDev: 13.80,
    rating: 4,
    volatility: "Medium",
    volatilityScore: 42,
    riskScore: 78,
    exitLoad: "1% if redeemed within 1 year, Nil thereafter",
    launchDate: "2006-02-14",
    manager: "Sohini Andani",
    benchmark: "Nifty 100 TRI",
    returns: {
      "1m": 2.45,
      "3m": 6.80,
      "6m": 12.10,
      "1y": 24.50,
      "3y": 18.20,
      "5y": 15.60,
      "inception": 14.80
    },
    portfolio: {
      assetAllocation: { equity: 96.5, debt: 0.0, cash: 3.5 },
      marketCap: { large: 87.2, mid: 10.5, small: 2.3 },
      holdings: [
        { name: "HDFC Bank Ltd", weight: 8.4, sector: "Financial Services", cap: "Large" },
        { name: "ICICI Bank Ltd", weight: 7.9, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 7.2, sector: "Energy", cap: "Large" },
        { name: "Infosys Ltd", weight: 5.8, sector: "Information Technology", cap: "Large" },
        { name: "Larsen & Toubro Ltd", weight: 4.5, sector: "Construction", cap: "Large" },
        { name: "ITC Ltd", weight: 4.1, sector: "Consumer Defensive", cap: "Large" },
        { name: "Tata Consultancy Services Ltd", weight: 3.8, sector: "Information Technology", cap: "Large" },
        { name: "Axis Bank Ltd", weight: 3.5, sector: "Financial Services", cap: "Large" },
        { name: "Bharti Airtel Ltd", weight: 3.2, sector: "Telecommunication", cap: "Large" },
        { name: "State Bank of India", weight: 3.0, sector: "Financial Services", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 32.5 },
        { sector: "Information Technology", weight: 14.2 },
        { sector: "Energy", weight: 10.8 },
        { sector: "Consumer Defensive", weight: 9.5 },
        { sector: "Construction", weight: 7.8 },
        { sector: "Automobile & Auto Components", weight: 6.5 },
        { sector: "Healthcare", weight: 5.2 },
        { sector: "Telecommunication", weight: 4.5 },
        { sector: "Others", weight: 9.0 }
      ],
      industries: [
        { industry: "Banks", weight: 22.8 },
        { industry: "Software", weight: 11.5 },
        { industry: "Petroleum Products", weight: 7.2 },
        { industry: "Diversified FMCG", weight: 5.8 },
        { industry: "Civil Construction", weight: 4.5 }
      ],
      geographic: [
        { country: "India", weight: 96.5 },
        { country: "Cash & Equivalents", weight: 3.5 }
      ]
    }
  },
  {
    id: "icici-pru-bluechip",
    name: "ICICI Prudential Bluechip Fund",
    house: "ICICI Prudential Mutual Fund",
    category: "Large Cap",
    risk: "Very High",
    aum: 48920,
    expenseRatio: 0.78,
    sharpe: 1.20,
    sortino: 1.82,
    beta: 0.93,
    alpha: 3.90,
    stdDev: 13.50,
    rating: 5,
    volatility: "Low",
    volatilityScore: 36,
    riskScore: 76,
    exitLoad: "1% if redeemed within 1 year, Nil thereafter",
    launchDate: "2008-05-23",
    manager: "Anish Tawakley",
    benchmark: "Nifty 100 TRI",
    returns: {
      "1m": 2.60,
      "3m": 7.10,
      "6m": 13.40,
      "1y": 26.80,
      "3y": 19.40,
      "5y": 16.20,
      "inception": 15.30
    },
    portfolio: {
      assetAllocation: { equity: 95.8, debt: 0.0, cash: 4.2 },
      marketCap: { large: 91.0, mid: 7.5, small: 1.5 },
      holdings: [
        { name: "ICICI Bank Ltd", weight: 8.9, sector: "Financial Services", cap: "Large" },
        { name: "HDFC Bank Ltd", weight: 8.1, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 7.8, sector: "Energy", cap: "Large" },
        { name: "Infosys Ltd", weight: 6.2, sector: "Information Technology", cap: "Large" },
        { name: "Larsen & Toubro Ltd", weight: 5.1, sector: "Construction", cap: "Large" },
        { name: "Bharti Airtel Ltd", weight: 4.4, sector: "Telecommunication", cap: "Large" },
        { name: "ITC Ltd", weight: 3.9, sector: "Consumer Defensive", cap: "Large" },
        { name: "Maruti Suzuki India Ltd", weight: 3.2, sector: "Automobile & Auto Components", cap: "Large" },
        { name: "State Bank of India", weight: 3.0, sector: "Financial Services", cap: "Large" },
        { name: "NTPC Ltd", weight: 2.8, sector: "Power", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 31.8 },
        { sector: "Information Technology", weight: 13.5 },
        { sector: "Energy", weight: 11.2 },
        { sector: "Consumer Defensive", weight: 8.8 },
        { sector: "Automobile & Auto Components", weight: 7.2 },
        { sector: "Construction", weight: 6.8 },
        { sector: "Telecommunication", weight: 5.5 },
        { sector: "Power", weight: 4.8 },
        { sector: "Others", weight: 10.4 }
      ],
      industries: [
        { industry: "Banks", weight: 23.2 },
        { industry: "Software", weight: 10.8 },
        { industry: "Petroleum Products", weight: 7.8 },
        { industry: "Telecom - Services", weight: 4.4 },
        { industry: "Electricity", weight: 3.8 }
      ],
      geographic: [
        { country: "India", weight: 95.8 },
        { country: "Cash & Equivalents", weight: 4.2 }
      ]
    }
  },
  {
    id: "axis-bluechip",
    name: "Axis Bluechip Fund",
    house: "Axis Mutual Fund",
    category: "Large Cap",
    risk: "Very High",
    aum: 31200,
    expenseRatio: 0.90,
    sharpe: 0.95,
    sortino: 1.38,
    beta: 0.98,
    alpha: 0.20,
    stdDev: 14.10,
    rating: 3,
    volatility: "Medium",
    volatilityScore: 48,
    riskScore: 79,
    exitLoad: "1% if redeemed within 1 year, Nil thereafter",
    launchDate: "2010-01-05",
    manager: "Shreyash Devalkar",
    benchmark: "Nifty 50 TRI",
    returns: {
      "1m": 1.80,
      "3m": 5.20,
      "6m": 9.80,
      "1y": 20.40,
      "3y": 14.10,
      "5y": 13.80,
      "inception": 13.20
    },
    portfolio: {
      assetAllocation: { equity: 98.1, debt: 0.0, cash: 1.9 },
      marketCap: { large: 94.5, mid: 5.0, small: 0.6 },
      holdings: [
        { name: "HDFC Bank Ltd", weight: 9.5, sector: "Financial Services", cap: "Large" },
        { name: "ICICI Bank Ltd", weight: 8.8, sector: "Financial Services", cap: "Large" },
        { name: "Bajaj Finance Ltd", weight: 7.1, sector: "Financial Services", cap: "Large" },
        { name: "Tata Consultancy Services Ltd", weight: 6.5, sector: "Information Technology", cap: "Large" },
        { name: "Infosys Ltd", weight: 6.0, sector: "Information Technology", cap: "Large" },
        { name: "Avenue Supermarts Ltd", weight: 5.2, sector: "Consumer Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 4.8, sector: "Energy", cap: "Large" },
        { name: "Kotak Mahindra Bank Ltd", weight: 4.2, sector: "Financial Services", cap: "Large" },
        { name: "Nestle India Ltd", weight: 3.8, sector: "Consumer Defensive", cap: "Large" },
        { name: "Larsen & Toubro Ltd", weight: 3.5, sector: "Construction", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 38.2 },
        { sector: "Information Technology", weight: 15.8 },
        { sector: "Consumer Services", weight: 9.2 },
        { sector: "Consumer Defensive", weight: 8.5 },
        { sector: "Energy", weight: 7.1 },
        { sector: "Construction", weight: 4.5 },
        { sector: "Chemicals", weight: 3.2 },
        { sector: "Others", weight: 13.5 }
      ],
      industries: [
        { industry: "Banks", weight: 26.5 },
        { industry: "Software", weight: 14.1 },
        { industry: "Finance", weight: 8.8 },
        { industry: "Retailing", weight: 5.2 },
        { industry: "Petroleum Products", weight: 4.8 }
      ],
      geographic: [
        { country: "India", weight: 98.1 },
        { country: "Cash & Equivalents", weight: 1.9 }
      ]
    }
  },
  {
    id: "absl-frontline-equity",
    name: "Aditya Birla Frontline Equity",
    house: "Aditya Birla Sun Life Mutual Fund",
    category: "Large Cap",
    risk: "Very High",
    aum: 26500,
    expenseRatio: 0.85,
    sharpe: 1.08,
    sortino: 1.62,
    beta: 0.96,
    alpha: 1.80,
    stdDev: 13.90,
    rating: 3,
    volatility: "Medium",
    volatilityScore: 42,
    riskScore: 78,
    exitLoad: "1% if redeemed within 1 year, Nil thereafter",
    launchDate: "2002-08-30",
    manager: "Mahesh Patil",
    benchmark: "Nifty 50 TRI",
    returns: {
      "1m": 2.20,
      "3m": 6.40,
      "6m": 11.80,
      "1y": 23.50,
      "3y": 17.40,
      "5y": 14.80,
      "inception": 18.20
    },
    portfolio: {
      assetAllocation: { equity: 97.5, debt: 0.0, cash: 2.5 },
      marketCap: { large: 88.5, mid: 8.5, small: 0.5 },
      holdings: [
        { name: "HDFC Bank Ltd", weight: 9.1, sector: "Financial Services", cap: "Large" },
        { name: "ICICI Bank Ltd", weight: 8.2, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 7.5, sector: "Energy", cap: "Large" },
        { name: "Infosys Ltd", weight: 6.1, sector: "Information Technology", cap: "Large" },
        { name: "Larsen & Toubro Ltd", weight: 4.8, sector: "Construction", cap: "Large" },
        { name: "ITC Ltd", weight: 4.2, sector: "Consumer Defensive", cap: "Large" },
        { name: "Axis Bank Ltd", weight: 3.5, sector: "Financial Services", cap: "Large" },
        { name: "State Bank of India", weight: 3.2, sector: "Financial Services", cap: "Large" },
        { name: "TCS Ltd", weight: 3.0, sector: "Information Technology", cap: "Large" },
        { name: "Bharti Airtel Ltd", weight: 2.8, sector: "Telecommunication", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 33.2 },
        { sector: "Information Technology", weight: 14.5 },
        { sector: "Energy", weight: 10.2 },
        { sector: "Consumer Defensive", weight: 9.1 },
        { sector: "Construction", weight: 6.8 },
        { sector: "Automobile & Auto Components", weight: 6.2 },
        { sector: "Telecommunication", weight: 3.8 },
        { sector: "Others", weight: 13.7 },
        { sector: "Cash & Equivalents", weight: 2.5 }
      ],
      industries: [
        { industry: "Banks", weight: 24.0 },
        { industry: "Software", weight: 11.2 },
        { industry: "Petroleum Products", weight: 7.5 },
        { industry: "Diversified FMCG", weight: 4.2 },
        { industry: "Civil Construction", weight: 4.8 }
      ],
      geographic: [
        { country: "India", weight: 97.5 },
        { country: "Cash & Equivalents", weight: 2.5 }
      ]
    }
  },
  {
    id: "hdfc-midcap",
    name: "HDFC Mid-Cap Opportunities Fund",
    house: "HDFC Mutual Fund",
    category: "Mid Cap",
    risk: "Very High",
    aum: 65400,
    expenseRatio: 0.76,
    sharpe: 1.45,
    sortino: 2.10,
    beta: 0.90,
    alpha: 7.20,
    stdDev: 16.50,
    rating: 5,
    volatility: "Medium",
    volatilityScore: 54,
    riskScore: 86,
    exitLoad: "1% if redeemed within 1 year, Nil thereafter",
    launchDate: "2007-06-25",
    manager: "Chirag Setalvad",
    benchmark: "Nifty Midcap 150 TRI",
    returns: {
      "1m": 3.80,
      "3m": 9.50,
      "6m": 18.20,
      "1y": 38.40,
      "3y": 26.50,
      "5y": 22.10,
      "inception": 19.80
    },
    portfolio: {
      assetAllocation: { equity: 97.2, debt: 0.0, cash: 2.8 },
      marketCap: { large: 14.2, mid: 72.5, small: 13.3 },
      holdings: [
        { name: "Cholamandalam Investment & Finance", weight: 4.2, sector: "Financial Services", cap: "Mid" },
        { name: "The Federal Bank Ltd", weight: 3.8, sector: "Financial Services", cap: "Mid" },
        { name: "Tata Power Co Ltd", weight: 3.5, sector: "Power", cap: "Mid" },
        { name: "Indian Hotels Co Ltd", weight: 3.1, sector: "Consumer Services", cap: "Mid" },
        { name: "Aurobindo Pharma Ltd", weight: 2.9, sector: "Healthcare", cap: "Mid" },
        { name: "Max Financial Services Ltd", weight: 2.7, sector: "Financial Services", cap: "Mid" },
        { name: "Apollo Tyres Ltd", weight: 2.5, sector: "Automobile & Auto Components", cap: "Mid" },
        { name: "IPCA Laboratories Ltd", weight: 2.4, sector: "Healthcare", cap: "Mid" },
        { name: "Bharat Electronics Ltd", weight: 2.3, sector: "Capital Goods", cap: "Mid" },
        { name: "Coforge Ltd", weight: 2.2, sector: "Information Technology", cap: "Mid" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 19.5 },
        { sector: "Healthcare", weight: 13.2 },
        { sector: "Capital Goods", weight: 12.8 },
        { sector: "Automobile & Auto Components", weight: 10.4 },
        { sector: "Consumer Services", weight: 9.1 },
        { sector: "Information Technology", weight: 8.5 },
        { sector: "Power", weight: 6.2 },
        { sector: "Others", weight: 20.3 }
      ],
      industries: [
        { industry: "Banks", weight: 9.8 },
        { industry: "Finance", weight: 8.5 },
        { industry: "Pharmaceuticals & Biotechnology", weight: 9.2 },
        { industry: "Aerospace & Defense", weight: 5.8 },
        { industry: "Software", weight: 5.2 }
      ],
      geographic: [
        { country: "India", weight: 97.2 },
        { country: "Cash & Equivalents", weight: 2.8 }
      ]
    }
  },
  {
    id: "dsp-midcap",
    name: "DSP Midcap Fund",
    house: "DSP Mutual Fund",
    category: "Mid Cap",
    risk: "Very High",
    aum: 16800,
    expenseRatio: 0.88,
    sharpe: 1.12,
    sortino: 1.60,
    beta: 0.94,
    alpha: 2.80,
    stdDev: 17.20,
    rating: 4,
    volatility: "High",
    volatilityScore: 62,
    riskScore: 84,
    exitLoad: "1% if redeemed within 1 year, Nil thereafter",
    launchDate: "2006-11-14",
    manager: "Vinit Sambre",
    benchmark: "Nifty Midcap 150 TRI",
    returns: {
      "1m": 3.10,
      "3m": 8.20,
      "6m": 15.60,
      "1y": 32.10,
      "3y": 21.40,
      "5y": 18.50,
      "inception": 16.90
    },
    portfolio: {
      assetAllocation: { equity: 95.5, debt: 0.0, cash: 4.5 },
      marketCap: { large: 10.8, mid: 78.4, small: 10.8 },
      holdings: [
        { name: "Supreme Industries Ltd", weight: 4.8, sector: "Capital Goods", cap: "Mid" },
        { name: "IPCA Laboratories Ltd", weight: 4.2, sector: "Healthcare", cap: "Mid" },
        { name: "Alkem Laboratories Ltd", weight: 3.9, sector: "Healthcare", cap: "Mid" },
        { name: "MRF Ltd", weight: 3.5, sector: "Automobile & Auto Components", cap: "Large" },
        { name: "Page Industries Ltd", weight: 3.2, sector: "Textiles", cap: "Mid" },
        { name: "The Federal Bank Ltd", weight: 3.0, sector: "Financial Services", cap: "Mid" },
        { name: "Coromandel International Ltd", weight: 2.8, sector: "Chemicals", cap: "Mid" },
        { name: "Balkrishna Industries Ltd", weight: 2.6, sector: "Automobile & Auto Components", cap: "Mid" },
        { name: "Sundram Fasteners Ltd", weight: 2.4, sector: "Automobile & Auto Components", cap: "Mid" },
        { name: "Voltas Ltd", weight: 2.2, sector: "Consumer Durables", cap: "Mid" }
      ],
      sectors: [
        { sector: "Automobile & Auto Components", weight: 16.8 },
        { sector: "Healthcare", weight: 15.2 },
        { sector: "Capital Goods", weight: 14.5 },
        { sector: "Financial Services", weight: 11.2 },
        { sector: "Chemicals", weight: 8.4 },
        { sector: "Textiles", weight: 6.8 },
        { sector: "Others", weight: 27.1 }
      ],
      industries: [
        { industry: "Auto Components", weight: 10.2 },
        { industry: "Pharmaceuticals & Biotechnology", weight: 12.1 },
        { industry: "Industrial Products", weight: 8.5 },
        { industry: "Banks", weight: 6.8 },
        { industry: "Fertilizers & Agrochem", weight: 4.5 }
      ],
      geographic: [
        { country: "India", weight: 95.5 },
        { country: "Cash & Equivalents", weight: 4.5 }
      ]
    }
  },
  {
    id: "mirae-asset-largemed",
    name: "Mirae Asset Large & Midcap Fund",
    house: "Mirae Asset Mutual Fund",
    category: "Mid Cap",
    risk: "Very High",
    aum: 34500,
    expenseRatio: 0.68,
    sharpe: 1.28,
    sortino: 1.86,
    beta: 0.96,
    alpha: 4.80,
    stdDev: 15.20,
    rating: 4,
    volatility: "Medium",
    volatilityScore: 50,
    riskScore: 84,
    exitLoad: "1% if redeemed within 1 year, Nil thereafter",
    launchDate: "2008-04-04",
    manager: "Neelesh Surana",
    benchmark: "Nifty Large Midcap 250 TRI",
    returns: {
      "1m": 3.10,
      "3m": 8.50,
      "6m": 15.20,
      "1y": 30.80,
      "3y": 22.50,
      "5y": 18.20,
      "inception": 17.60
    },
    portfolio: {
      assetAllocation: { equity: 98.1, debt: 0.0, cash: 1.9 },
      marketCap: { large: 51.5, mid: 44.5, small: 2.1 },
      holdings: [
        { name: "HDFC Bank Ltd", weight: 7.2, sector: "Financial Services", cap: "Large" },
        { name: "ICICI Bank Ltd", weight: 6.5, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 4.8, sector: "Energy", cap: "Large" },
        { name: "Infosys Ltd", weight: 4.2, sector: "Information Technology", cap: "Large" },
        { name: "The Federal Bank Ltd", weight: 2.9, sector: "Financial Services", cap: "Mid" },
        { name: "Larsen & Toubro Ltd", weight: 2.8, sector: "Construction", cap: "Large" },
        { name: "Axis Bank Ltd", weight: 2.6, sector: "Financial Services", cap: "Large" },
        { name: "State Bank of India", weight: 2.5, sector: "Financial Services", cap: "Large" },
        { name: "Tata Power Co Ltd", weight: 2.2, sector: "Power", cap: "Mid" },
        { name: "Aurobindo Pharma Ltd", weight: 2.1, sector: "Healthcare", cap: "Mid" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 28.5 },
        { sector: "Information Technology", weight: 11.2 },
        { sector: "Energy", weight: 8.5 },
        { sector: "Healthcare", weight: 7.8 },
        { sector: "Automobile & Auto Components", weight: 7.2 },
        { sector: "Construction", weight: 5.9 },
        { sector: "Power", weight: 4.5 },
        { sector: "Others", weight: 26.4 }
      ],
      industries: [
        { industry: "Banks", weight: 21.2 },
        { industry: "Software", weight: 8.5 },
        { industry: "Petroleum Products", weight: 4.8 },
        { industry: "Pharmaceuticals & Biotechnology", weight: 5.1 },
        { industry: "Civil Construction", weight: 2.8 }
      ],
      geographic: [
        { country: "India", weight: 98.1 },
        { country: "Cash & Equivalents", weight: 1.9 }
      ]
    }
  },
  {
    id: "canara-robeco-emerging",
    name: "Canara Robeco Emerging Equities",
    house: "Canara Robeco Mutual Fund",
    category: "Mid Cap",
    risk: "Very High",
    aum: 21200,
    expenseRatio: 0.72,
    sharpe: 1.24,
    sortino: 1.80,
    beta: 0.93,
    alpha: 4.10,
    stdDev: 14.90,
    rating: 4,
    volatility: "Medium",
    volatilityScore: 48,
    riskScore: 83,
    exitLoad: "1% if redeemed within 1 year, Nil thereafter",
    launchDate: "2005-03-11",
    manager: "Shridatta Bhandwaldar",
    benchmark: "Nifty Large Midcap 250 TRI",
    returns: {
      "1m": 2.90,
      "3m": 7.90,
      "6m": 14.30,
      "1y": 29.20,
      "3y": 21.10,
      "5y": 17.90,
      "inception": 17.10
    },
    portfolio: {
      assetAllocation: { equity: 97.4, debt: 0.0, cash: 2.6 },
      marketCap: { large: 48.5, mid: 46.0, small: 2.9 },
      holdings: [
        { name: "HDFC Bank Ltd", weight: 6.9, sector: "Financial Services", cap: "Large" },
        { name: "ICICI Bank Ltd", weight: 6.1, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 4.2, sector: "Energy", cap: "Large" },
        { name: "Infosys Ltd", weight: 3.8, sector: "Information Technology", cap: "Large" },
        { name: "State Bank of India", weight: 2.8, sector: "Financial Services", cap: "Large" },
        { name: "Larsen & Toubro Ltd", weight: 2.6, sector: "Construction", cap: "Large" },
        { name: "Bharat Electronics Ltd", weight: 2.3, sector: "Capital Goods", cap: "Mid" },
        { name: "The Federal Bank Ltd", weight: 2.2, sector: "Financial Services", cap: "Mid" },
        { name: "Axis Bank Ltd", weight: 2.1, sector: "Financial Services", cap: "Large" },
        { name: "Tata Power Co Ltd", weight: 2.0, sector: "Power", cap: "Mid" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 27.2 },
        { sector: "Information Technology", weight: 10.8 },
        { sector: "Energy", weight: 8.2 },
        { sector: "Automobile & Auto Components", weight: 7.9 },
        { sector: "Capital Goods", weight: 6.5 },
        { sector: "Healthcare", weight: 6.1 },
        { sector: "Others", weight: 30.7 }
      ],
      industries: [
        { industry: "Banks", weight: 20.0 },
        { industry: "Software", weight: 8.2 },
        { industry: "Petroleum Products", weight: 4.2 },
        { industry: "Aerospace & Defense", weight: 2.3 },
        { industry: "Electricity", weight: 2.0 }
      ],
      geographic: [
        { country: "India", weight: 97.4 },
        { country: "Cash & Equivalents", weight: 2.6 }
      ]
    }
  },
  {
    id: "nippon-smallcap",
    name: "Nippon India Small Cap Fund",
    house: "Nippon India Mutual Fund",
    category: "Small Cap",
    risk: "Very High",
    aum: 51300,
    expenseRatio: 0.70,
    sharpe: 1.72,
    sortino: 2.54,
    beta: 0.88,
    alpha: 11.50,
    stdDev: 18.90,
    rating: 5,
    volatility: "High",
    volatilityScore: 72,
    riskScore: 94,
    exitLoad: "1% if redeemed within 1 month, Nil thereafter",
    launchDate: "2010-09-16",
    manager: "Samir Rachh",
    benchmark: "Nifty Smallcap 250 TRI",
    returns: {
      "1m": 4.50,
      "3m": 12.40,
      "6m": 22.80,
      "1y": 48.50,
      "3y": 34.20,
      "5y": 28.90,
      "inception": 22.40
    },
    portfolio: {
      assetAllocation: { equity: 96.8, debt: 0.0, cash: 3.2 },
      marketCap: { large: 2.1, mid: 22.4, small: 75.5 },
      holdings: [
        { name: "Tube Investments of India Ltd", weight: 3.2, sector: "Automobile & Auto Components", cap: "Mid" },
        { name: "HDFC Bank Ltd", weight: 2.8, sector: "Financial Services", cap: "Large" },
        { name: "Apar Industries Ltd", weight: 2.5, sector: "Capital Goods", cap: "Mid" },
        { name: "KPIT Technologies Ltd", weight: 2.2, sector: "Information Technology", cap: "Mid" },
        { name: "Karur Vysya Bank Ltd", weight: 2.1, sector: "Financial Services", cap: "Small" },
        { name: "Carborundum Universal Ltd", weight: 1.9, sector: "Capital Goods", cap: "Mid" },
        { name: "Multi Commodity Exchange", weight: 1.8, sector: "Financial Services", cap: "Mid" },
        { name: "EIH Ltd", weight: 1.7, sector: "Consumer Services", cap: "Small" },
        { name: "Kirloskar Brothers Ltd", weight: 1.6, sector: "Capital Goods", cap: "Small" },
        { name: "Tejas Networks Ltd", weight: 1.5, sector: "Telecommunication", cap: "Small" }
      ],
      sectors: [
        { sector: "Capital Goods", weight: 22.5 },
        { sector: "Financial Services", weight: 14.8 },
        { sector: "Information Technology", weight: 10.2 },
        { sector: "Automobile & Auto Components", weight: 9.8 },
        { sector: "Consumer Services", weight: 8.5 },
        { sector: "Others", weight: 34.2 }
      ],
      industries: [
        { industry: "Finance", weight: 8.2 },
        { industry: "Industrial Products", weight: 9.5 },
        { industry: "Banks", weight: 6.5 },
        { industry: "Software", weight: 7.1 },
        { industry: "Electrical Equipment", weight: 4.8 }
      ],
      geographic: [
        { country: "India", weight: 96.8 },
        { country: "Cash & Equivalents", weight: 3.2 }
      ]
    }
  },
  {
    id: "tata-smallcap",
    name: "Tata Small Cap Fund",
    house: "Tata Mutual Fund",
    category: "Small Cap",
    risk: "Very High",
    aum: 7200,
    expenseRatio: 0.95,
    sharpe: 1.55,
    sortino: 2.25,
    beta: 0.85,
    alpha: 8.90,
    stdDev: 17.80,
    rating: 4,
    volatility: "High",
    volatilityScore: 68,
    riskScore: 92,
    exitLoad: "1% if redeemed within 1 year, Nil thereafter",
    launchDate: "2018-11-19",
    manager: "Chandraprakash Padiyar",
    benchmark: "Nifty Smallcap 250 TRI",
    returns: {
      "1m": 4.10,
      "3m": 11.20,
      "6m": 20.40,
      "1y": 42.60,
      "3y": 31.80,
      "5y": 26.40,
      "inception": 24.80
    },
    portfolio: {
      assetAllocation: { equity: 95.1, debt: 0.0, cash: 4.9 },
      marketCap: { large: 0.0, mid: 18.5, small: 81.5 },
      holdings: [
        { name: "IDFC Ltd", weight: 3.8, sector: "Financial Services", cap: "Mid" },
        { name: "Radico Khaitan Ltd", weight: 3.4, sector: "Consumer Defensive", cap: "Mid" },
        { name: "Quess Corp Ltd", weight: 2.9, sector: "Services", cap: "Small" },
        { name: "Redington India Ltd", weight: 2.7, sector: "Services", cap: "Small" },
        { name: "Karur Vysya Bank Ltd", weight: 2.5, sector: "Financial Services", cap: "Small" },
        { name: "Raymond Ltd", weight: 2.4, sector: "Textiles", cap: "Small" },
        { name: "Gujarat Pipavav Port Ltd", weight: 2.2, sector: "Services", cap: "Small" },
        { name: "Kirloskar Oil Engines Ltd", weight: 2.1, sector: "Capital Goods", cap: "Small" },
        { name: "Allcargo Logistics Ltd", weight: 2.0, sector: "Services", cap: "Small" },
        { name: "UTI Asset Management Co Ltd", weight: 1.8, sector: "Financial Services", cap: "Small" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 16.5 },
        { sector: "Services", weight: 15.2 },
        { sector: "Capital Goods", weight: 14.1 },
        { sector: "Consumer Defensive", weight: 9.8 },
        { sector: "Others", weight: 44.4 }
      ],
      industries: [
        { industry: "Finance", weight: 9.2 },
        { industry: "Banks", weight: 5.1 },
        { industry: "Transport Services", weight: 6.8 },
        { industry: "Commercial Services", weight: 4.8 },
        { industry: "Beverages", weight: 3.4 }
      ],
      geographic: [
        { country: "India", weight: 95.1 },
        { country: "Cash & Equivalents", weight: 4.9 }
      ]
    }
  },
  {
    id: "quant-smallcap",
    name: "Quant Small Cap Fund",
    house: "Quant Mutual Fund",
    category: "Small Cap",
    risk: "Very High",
    aum: 21500,
    expenseRatio: 0.77,
    sharpe: 1.85,
    sortino: 2.82,
    beta: 1.05,
    alpha: 14.20,
    stdDev: 21.40,
    rating: 5,
    volatility: "High",
    volatilityScore: 85,
    riskScore: 98,
    exitLoad: "1% if redeemed within 15 days, Nil thereafter",
    launchDate: "1996-11-29",
    manager: "Ankit Pande",
    benchmark: "Nifty Smallcap 250 TRI",
    returns: {
      "1m": 5.20,
      "3m": 14.50,
      "6m": 25.40,
      "1y": 58.60,
      "3y": 42.10,
      "5y": 35.80,
      "inception": 18.20
    },
    portfolio: {
      assetAllocation: { equity: 94.2, debt: 2.1, cash: 3.7 },
      marketCap: { large: 12.5, mid: 16.7, small: 70.8 },
      holdings: [
        { name: "Reliance Industries Ltd", weight: 7.5, sector: "Energy", cap: "Large" },
        { name: "Jindal Steel & Power Ltd", weight: 5.8, sector: "Metals & Mining", cap: "Large" },
        { name: "Aurobindo Pharma Ltd", weight: 4.5, sector: "Healthcare", cap: "Mid" },
        { name: "Adani Power Ltd", weight: 4.1, sector: "Power", cap: "Mid" },
        { name: "Balkrishna Industries Ltd", weight: 3.8, sector: "Automobile & Auto Components", cap: "Mid" },
        { name: "IRB Infrastructure Developers", weight: 3.5, sector: "Construction", cap: "Small" },
        { name: "Steel Authority of India Ltd", weight: 3.2, sector: "Metals & Mining", cap: "Mid" },
        { name: "Punjab National Bank", weight: 3.0, sector: "Financial Services", cap: "Large" },
        { name: "HFCL Ltd", weight: 2.8, sector: "Telecommunication", cap: "Small" },
        { name: "Himadri Speciality Chemical Ltd", weight: 2.5, sector: "Chemicals", cap: "Small" }
      ],
      sectors: [
        { sector: "Metals & Mining", weight: 16.5 },
        { sector: "Energy", weight: 12.8 },
        { sector: "Financial Services", weight: 11.4 },
        { sector: "Healthcare", weight: 10.2 },
        { sector: "Others", weight: 39.1 }
      ],
      industries: [
        { industry: "Ferrous Metals", weight: 11.2 },
        { industry: "Petroleum Products", weight: 7.5 },
        { industry: "Pharmaceuticals & Biotechnology", weight: 8.2 },
        { industry: "Power - Generation", weight: 6.1 },
        { industry: "Chemicals - Speciality", weight: 4.5 }
      ],
      geographic: [
        { country: "India", weight: 94.2 },
        { country: "Debt Instruments", weight: 2.1 },
        { country: "Cash & Equivalents", weight: 3.7 }
      ]
    }
  },
  {
    id: "parag-parikh-flexicap",
    name: "Parag Parikh Flexi Cap Fund",
    house: "PPFAS Mutual Fund",
    category: "Flexi Cap",
    risk: "Very High",
    aum: 58600,
    expenseRatio: 0.62,
    sharpe: 1.62,
    sortino: 2.40,
    beta: 0.72,
    alpha: 8.50,
    stdDev: 11.80,
    rating: 5,
    volatility: "Low",
    volatilityScore: 28,
    riskScore: 72,
    exitLoad: "2% if redeemed within 365 days, 1% if between 366-730 days, Nil thereafter",
    launchDate: "2013-05-24",
    manager: "Rajeev Thakkar",
    benchmark: "Nifty 500 TRI",
    returns: {
      "1m": 2.90,
      "3m": 8.10,
      "6m": 14.80,
      "1y": 28.20,
      "3y": 22.40,
      "5y": 21.50,
      "inception": 19.40
    },
    portfolio: {
      assetAllocation: { equity: 84.5, debt: 0.0, cash: 15.5 },
      marketCap: { large: 68.2, mid: 12.3, small: 4.0 },
      holdings: [
        { name: "HDFC Bank Ltd", weight: 8.2, sector: "Financial Services", cap: "Large" },
        { name: "Microsoft Corp (USA)", weight: 6.8, sector: "Information Technology", cap: "Large" },
        { name: "Alphabet Inc (USA)", weight: 6.2, sector: "Information Technology", cap: "Large" },
        { name: "ICICI Bank Ltd", weight: 5.9, sector: "Financial Services", cap: "Large" },
        { name: "ITC Ltd", weight: 5.5, sector: "Consumer Defensive", cap: "Large" },
        { name: "Bajaj Holdings & Investment Ltd", weight: 5.1, sector: "Financial Services", cap: "Large" },
        { name: "Axis Bank Ltd", weight: 4.8, sector: "Financial Services", cap: "Large" },
        { name: "Tata Consultancy Services Ltd", weight: 3.9, sector: "Information Technology", cap: "Large" },
        { name: "Amazon.com Inc (USA)", weight: 3.5, sector: "Consumer Services", cap: "Large" },
        { name: "Coal India Ltd", weight: 2.8, sector: "Energy", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 28.4 },
        { sector: "Information Technology", weight: 22.5 },
        { sector: "Consumer Defensive", weight: 8.2 },
        { sector: "Consumer Services", weight: 6.5 },
        { sector: "Others", weight: 34.4 }
      ],
      industries: [
        { industry: "Banks", weight: 18.9 },
        { industry: "Internet & Software Services", weight: 16.2 },
        { industry: "Diversified FMCG", weight: 5.5 },
        { industry: "Investment Companies", weight: 5.1 },
        { industry: "Coal", weight: 2.8 }
      ],
      geographic: [
        { country: "India", weight: 68.0 },
        { country: "United States", weight: 16.5 },
        { country: "Cash & Equivalents", weight: 15.5 }
      ]
    }
  },
  {
    id: "hdfc-flexicap",
    name: "HDFC Flexi Cap Fund",
    house: "HDFC Mutual Fund",
    category: "Flexi Cap",
    risk: "Very High",
    aum: 49800,
    expenseRatio: 0.80,
    sharpe: 1.35,
    sortino: 1.95,
    beta: 0.96,
    alpha: 5.40,
    stdDev: 14.80,
    rating: 4,
    volatility: "Medium",
    volatilityScore: 46,
    riskScore: 80,
    exitLoad: "1% if redeemed within 1 year, Nil thereafter",
    launchDate: "1995-01-01",
    manager: "Roshi Jain",
    benchmark: "Nifty 500 TRI",
    returns: {
      "1m": 2.65,
      "3m": 7.40,
      "6m": 13.90,
      "1y": 27.50,
      "3y": 20.80,
      "5y": 18.90,
      "inception": 18.50
    },
    portfolio: {
      assetAllocation: { equity: 97.8, debt: 0.0, cash: 2.2 },
      marketCap: { large: 78.5, mid: 14.2, small: 5.1 },
      holdings: [
        { name: "ICICI Bank Ltd", weight: 8.8, sector: "Financial Services", cap: "Large" },
        { name: "HDFC Bank Ltd", weight: 8.2, sector: "Financial Services", cap: "Large" },
        { name: "State Bank of India", weight: 6.5, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 6.1, sector: "Energy", cap: "Large" },
        { name: "Infosys Ltd", weight: 5.2, sector: "Information Technology", cap: "Large" },
        { name: "Larsen & Toubro Ltd", weight: 4.8, sector: "Construction", cap: "Large" },
        { name: "NTPC Ltd", weight: 3.5, sector: "Power", cap: "Large" },
        { name: "Axis Bank Ltd", weight: 3.2, sector: "Financial Services", cap: "Large" },
        { name: "Hindustan Aeronautics Ltd", weight: 2.9, sector: "Capital Goods", cap: "Large" },
        { name: "Bharti Airtel Ltd", weight: 2.7, sector: "Telecommunication", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 32.5 },
        { sector: "Energy", weight: 9.8 },
        { sector: "Information Technology", weight: 9.2 },
        { sector: "Capital Goods", weight: 8.5 },
        { sector: "Others", weight: 20.0 }
      ],
      industries: [
        { industry: "Banks", weight: 26.7 },
        { industry: "Petroleum Products", weight: 6.1 },
        { industry: "Software", weight: 5.2 },
        { industry: "Aerospace & Defense", weight: 4.8 },
        { industry: "Electricity", weight: 3.5 }
      ],
      geographic: [
        { country: "India", weight: 97.8 },
        { country: "Cash & Equivalents", weight: 2.2 }
      ]
    }
  },
  {
    id: "quant-active",
    name: "Quant Active Fund",
    house: "Quant Mutual Fund",
    category: "Flexi Cap",
    risk: "Very High",
    aum: 9800,
    expenseRatio: 0.75,
    sharpe: 1.58,
    sortino: 2.38,
    beta: 1.02,
    alpha: 9.80,
    stdDev: 18.20,
    rating: 5,
    volatility: "High",
    volatilityScore: 75,
    riskScore: 90,
    exitLoad: "1% if redeemed within 15 days, Nil thereafter",
    launchDate: "2001-03-22",
    manager: "Ankit Pande",
    benchmark: "Nifty 500 TRI",
    returns: {
      "1m": 3.90,
      "3m": 10.80,
      "6m": 19.50,
      "1y": 36.80,
      "3y": 25.40,
      "5y": 24.20,
      "inception": 19.20
    },
    portfolio: {
      assetAllocation: { equity: 95.5, debt: 1.5, cash: 3.0 },
      marketCap: { large: 45.2, mid: 30.5, small: 19.8 },
      holdings: [
        { name: "Reliance Industries Ltd", weight: 8.2, sector: "Energy", cap: "Large" },
        { name: "Aurobindo Pharma Ltd", weight: 5.5, sector: "Healthcare", cap: "Mid" },
        { name: "Larsen & Toubro Ltd", weight: 4.9, sector: "Construction", cap: "Large" },
        { name: "State Bank of India", weight: 4.5, sector: "Financial Services", cap: "Large" },
        { name: "Jindal Steel & Power Ltd", weight: 4.2, sector: "Metals & Mining", cap: "Large" },
        { name: "HDFC Bank Ltd", weight: 3.8, sector: "Financial Services", cap: "Large" },
        { name: "Balkrishna Industries Ltd", weight: 3.5, sector: "Automobile & Auto Components", cap: "Mid" },
        { name: "IRB Infrastructure Developers", weight: 3.0, sector: "Construction", cap: "Small" },
        { name: "Sail Ltd", weight: 2.8, sector: "Metals & Mining", cap: "Mid" },
        { name: "Tata Communications Ltd", weight: 2.5, sector: "Telecommunication", cap: "Mid" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 15.8 },
        { sector: "Construction", weight: 12.5 },
        { sector: "Energy", weight: 11.2 },
        { sector: "Healthcare", weight: 9.8 },
        { sector: "Others", weight: 38.7 }
      ],
      industries: [
        { industry: "Banks", weight: 10.5 },
        { industry: "Petroleum Products", weight: 8.2 },
        { industry: "Pharmaceuticals & Biotechnology", weight: 7.8 },
        { industry: "Civil Construction", weight: 4.9 },
        { industry: "Ferrous Metals", weight: 4.2 }
      ],
      geographic: [
        { country: "India", weight: 95.5 },
        { country: "Debt Instruments", weight: 1.5 },
        { country: "Cash & Equivalents", weight: 3.0 }
      ]
    }
  },
  {
    id: "kotak-flexicap",
    name: "Kotak Flexi Cap Fund",
    house: "Kotak Mahindra Mutual Fund",
    category: "Flexi Cap",
    risk: "Very High",
    aum: 44100,
    expenseRatio: 0.82,
    sharpe: 1.18,
    sortino: 1.70,
    beta: 0.94,
    alpha: 3.20,
    stdDev: 14.10,
    rating: 4,
    volatility: "Medium",
    volatilityScore: 44,
    riskScore: 78,
    exitLoad: "1% if redeemed within 1 year for units in excess of 10%, Nil thereafter",
    launchDate: "2009-09-11",
    manager: "Harsha Upadhyaya",
    benchmark: "Nifty 500 TRI",
    returns: {
      "1m": 2.40,
      "3m": 6.90,
      "6m": 12.80,
      "1y": 25.50,
      "3y": 18.90,
      "5y": 16.20,
      "inception": 14.90
    },
    portfolio: {
      assetAllocation: { equity: 98.2, debt: 0.0, cash: 1.8 },
      marketCap: { large: 74.2, mid: 19.5, small: 4.5 },
      holdings: [
        { name: "ICICI Bank Ltd", weight: 8.4, sector: "Financial Services", cap: "Large" },
        { name: "HDFC Bank Ltd", weight: 7.9, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 6.8, sector: "Energy", cap: "Large" },
        { name: "Infosys Ltd", weight: 5.4, sector: "Information Technology", cap: "Large" },
        { name: "Larsen & Toubro Ltd", weight: 4.2, sector: "Construction", cap: "Large" },
        { name: "Axis Bank Ltd", weight: 3.5, sector: "Financial Services", cap: "Large" },
        { name: "ITC Ltd", weight: 3.2, sector: "Consumer Defensive", cap: "Large" },
        { name: "State Bank of India", weight: 3.0, sector: "Financial Services", cap: "Large" },
        { name: "Maruti Suzuki India Ltd", weight: 2.8, sector: "Automobile & Auto Components", cap: "Large" },
        { name: "Bharti Airtel Ltd", weight: 2.6, sector: "Telecommunication", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 30.5 },
        { sector: "Information Technology", weight: 12.8 },
        { sector: "Energy", weight: 9.5 },
        { sector: "Others", weight: 27.2 }
      ],
      industries: [
        { industry: "Banks", weight: 22.8 },
        { industry: "Software", weight: 10.4 },
        { industry: "Petroleum Products", weight: 6.8 },
        { industry: "Diversified FMCG", weight: 3.2 },
        { industry: "Civil Construction", weight: 4.2 }
      ],
      geographic: [
        { country: "India", weight: 98.2 },
        { country: "Cash & Equivalents", weight: 1.8 }
      ]
    }
  },
  {
    id: "mirae-asset-taxsaver",
    name: "Mirae Asset Tax Saver Fund",
    house: "Mirae Asset Mutual Fund",
    category: "ELSS",
    risk: "Very High",
    aum: 22400,
    expenseRatio: 0.65,
    sharpe: 1.30,
    sortino: 1.90,
    beta: 0.94,
    alpha: 5.10,
    stdDev: 14.50,
    rating: 5,
    volatility: "Medium",
    volatilityScore: 45,
    riskScore: 82,
    exitLoad: "Nil (3-year statutory lock-in applies)",
    launchDate: "2015-12-28",
    manager: "Neelesh Surana",
    benchmark: "Nifty 500 TRI",
    returns: {
      "1m": 2.80,
      "3m": 7.80,
      "6m": 14.10,
      "1y": 28.50,
      "3y": 21.20,
      "5y": 18.40,
      "inception": 19.80
    },
    portfolio: {
      assetAllocation: { equity: 98.4, debt: 0.0, cash: 1.6 },
      marketCap: { large: 72.8, mid: 20.4, small: 5.2 },
      holdings: [
        { name: "HDFC Bank Ltd", weight: 8.8, sector: "Financial Services", cap: "Large" },
        { name: "ICICI Bank Ltd", weight: 7.9, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 7.1, sector: "Energy", cap: "Large" },
        { name: "Infosys Ltd", weight: 5.9, sector: "Information Technology", cap: "Large" },
        { name: "Larsen & Toubro Ltd", weight: 4.6, sector: "Construction", cap: "Large" },
        { name: "Axis Bank Ltd", weight: 3.8, sector: "Financial Services", cap: "Large" },
        { name: "State Bank of India", weight: 3.4, sector: "Financial Services", cap: "Large" },
        { name: "TCS Ltd", weight: 3.1, sector: "Information Technology", cap: "Large" },
        { name: "Bharti Airtel Ltd", weight: 2.9, sector: "Telecommunication", cap: "Large" },
        { name: "Maruti Suzuki India Ltd", weight: 2.5, sector: "Automobile & Auto Components", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 31.2 },
        { sector: "Information Technology", weight: 13.5 },
        { sector: "Energy", weight: 9.8 },
        { sector: "Others", weight: 25.5 }
      ],
      industries: [
        { industry: "Banks", weight: 23.9 },
        { industry: "Software", weight: 11.2 },
        { industry: "Petroleum Products", weight: 7.1 },
        { industry: "Civil Construction", weight: 4.6 },
        { industry: "Auto Components", weight: 3.2 }
      ],
      geographic: [
        { country: "India", weight: 98.4 },
        { country: "Cash & Equivalents", weight: 1.6 }
      ]
    }
  },
  {
    id: "uti-nifty-index",
    name: "UTI Nifty 50 Index Fund",
    house: "UTI Mutual Fund",
    category: "Index Fund",
    risk: "Very High",
    aum: 15400,
    expenseRatio: 0.20,
    sharpe: 1.05,
    sortino: 1.55,
    beta: 1.00,
    alpha: -0.05,
    stdDev: 13.40,
    rating: 4,
    volatility: "Medium",
    volatilityScore: 40,
    riskScore: 75,
    exitLoad: "Nil",
    launchDate: "2000-03-06",
    manager: "Sharwan Kumar Goyal",
    benchmark: "Nifty 50 TRI",
    returns: {
      "1m": 2.10,
      "3m": 6.20,
      "6m": 11.50,
      "1y": 23.20,
      "3y": 16.80,
      "5y": 14.50,
      "inception": 12.80
    },
    portfolio: {
      assetAllocation: { equity: 99.8, debt: 0.0, cash: 0.2 },
      marketCap: { large: 100.0, mid: 0.0, small: 0.0 },
      holdings: [
        { name: "HDFC Bank Ltd", weight: 11.2, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 9.5, sector: "Energy", cap: "Large" },
        { name: "ICICI Bank Ltd", weight: 7.8, sector: "Financial Services", cap: "Large" },
        { name: "Infosys Ltd", weight: 5.9, sector: "Information Technology", cap: "Large" },
        { name: "ITC Ltd", weight: 4.5, sector: "Consumer Defensive", cap: "Large" },
        { name: "Larsen & Toubro Ltd", weight: 4.2, sector: "Construction", cap: "Large" },
        { name: "Tata Consultancy Services Ltd", weight: 3.8, sector: "Information Technology", cap: "Large" },
        { name: "Axis Bank Ltd", weight: 3.2, sector: "Financial Services", cap: "Large" },
        { name: "Kotak Mahindra Bank Ltd", weight: 2.9, sector: "Financial Services", cap: "Large" },
        { name: "Bharti Airtel Ltd", weight: 2.8, sector: "Telecommunication", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 34.5 },
        { sector: "Information Technology", weight: 14.8 },
        { sector: "Energy", weight: 12.1 },
        { sector: "Others", weight: 18.6 }
      ],
      industries: [
        { industry: "Banks", weight: 25.1 },
        { industry: "Software", weight: 11.5 },
        { industry: "Petroleum Products", weight: 9.5 },
        { industry: "Diversified FMCG", weight: 4.5 },
        { industry: "Civil Construction", weight: 4.2 }
      ],
      geographic: [
        { country: "India", weight: 99.8 },
        { country: "Cash & Equivalents", weight: 0.2 }
      ]
    }
  },
  {
    id: "hdfc-index-nifty",
    name: "HDFC Index Fund - Nifty 50",
    house: "HDFC Mutual Fund",
    category: "Index Fund",
    risk: "Very High",
    aum: 12100,
    expenseRatio: 0.20,
    sharpe: 1.04,
    sortino: 1.54,
    beta: 1.00,
    alpha: -0.07,
    stdDev: 13.40,
    rating: 4,
    volatility: "Medium",
    volatilityScore: 40,
    riskScore: 75,
    exitLoad: "0.25% if redeemed within 3 days, Nil thereafter",
    launchDate: "2002-07-17",
    manager: "Nirmit Mehta",
    benchmark: "Nifty 50 TRI",
    returns: {
      "1m": 2.08,
      "3m": 6.15,
      "6m": 11.45,
      "1y": 23.10,
      "3y": 16.70,
      "5y": 14.40,
      "inception": 13.10
    },
    portfolio: {
      assetAllocation: { equity: 99.7, debt: 0.0, cash: 0.3 },
      marketCap: { large: 100.0, mid: 0.0, small: 0.0 },
      holdings: [
        { name: "HDFC Bank Ltd", weight: 11.2, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 9.5, sector: "Energy", cap: "Large" },
        { name: "ICICI Bank Ltd", weight: 7.8, sector: "Financial Services", cap: "Large" },
        { name: "Infosys Ltd", weight: 5.9, sector: "Information Technology", cap: "Large" },
        { name: "ITC Ltd", weight: 4.5, sector: "Consumer Defensive", cap: "Large" },
        { name: "Larsen & Toubro Ltd", weight: 4.2, sector: "Construction", cap: "Large" },
        { name: "Tata Consultancy Services Ltd", weight: 3.8, sector: "Information Technology", cap: "Large" },
        { name: "Axis Bank Ltd", weight: 3.2, sector: "Financial Services", cap: "Large" },
        { name: "Kotak Mahindra Bank Ltd", weight: 2.9, sector: "Financial Services", cap: "Large" },
        { name: "Bharti Airtel Ltd", weight: 2.8, sector: "Telecommunication", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 34.5 },
        { sector: "Information Technology", weight: 14.8 },
        { sector: "Energy", weight: 12.1 },
        { sector: "Others", weight: 18.6 }
      ],
      industries: [
        { industry: "Banks", weight: 25.1 },
        { industry: "Software", weight: 11.5 },
        { industry: "Petroleum Products", weight: 9.5 },
        { industry: "Diversified FMCG", weight: 4.5 },
        { industry: "Civil Construction", weight: 4.2 }
      ],
      geographic: [
        { country: "India", weight: 99.7 },
        { country: "Cash & Equivalents", weight: 0.3 }
      ]
    }
  },
  {
    id: "icici-pru-corp-bond",
    name: "ICICI Prudential Corporate Bond Fund",
    house: "ICICI Prudential Mutual Fund",
    category: "Debt Fund",
    risk: "Moderate",
    aum: 24200,
    expenseRatio: 0.35,
    sharpe: 1.85,
    sortino: 2.95,
    beta: 0.45,
    alpha: 2.10,
    stdDev: 2.80,
    rating: 5,
    volatility: "Low",
    volatilityScore: 10,
    riskScore: 28,
    exitLoad: "Nil",
    launchDate: "2009-08-18",
    manager: "Anuj Tagra",
    benchmark: "NIFTY Corporate Bond Index B-III",
    returns: {
      "1m": 0.58,
      "3m": 1.82,
      "6m": 3.75,
      "1y": 7.80,
      "3y": 7.10,
      "5y": 7.40,
      "inception": 8.05
    },
    portfolio: {
      assetAllocation: { equity: 0.0, debt: 95.8, cash: 4.2 },
      marketCap: { large: 0.0, mid: 0.0, small: 0.0 },
      holdings: [
        { name: "7.73% Government of India 2034", weight: 9.8, sector: "Sovereign Debt", cap: "Govt" },
        { name: "HDFC Bank Ltd (NCD)", weight: 6.5, sector: "Financial Services (Corporate)", cap: "NCD" },
        { name: "REC Ltd (NCD)", weight: 5.8, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "National Housing Bank (NCD)", weight: 5.2, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "NABARD (NCD)", weight: 4.9, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "Small Industries Dev Bank (NCD)", weight: 4.5, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "7.18% Government of India 2033", weight: 4.2, sector: "Sovereign Debt", cap: "Govt" },
        { name: "Power Finance Corp Ltd (NCD)", weight: 3.8, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "Larsen & Toubro Ltd (NCD)", weight: 3.2, sector: "Corporate Debt", cap: "NCD" },
        { name: "Reliance Industries Ltd (NCD)", weight: 3.0, sector: "Corporate Debt", cap: "NCD" }
      ],
      sectors: [
        { sector: "Public Sector Debt (AAA)", weight: 45.8 },
        { sector: "Financial Services Corporate (AAA)", weight: 22.4 },
        { sector: "Sovereign/Government Securities", weight: 18.5 },
        { sector: "Private Sector Corporate (AAA)", weight: 9.1 },
        { sector: "Cash & Equivalents", weight: 4.2 }
      ],
      industries: [
        { industry: "Government Securities", weight: 18.5 },
        { industry: "Financial Institutions", weight: 26.5 },
        { industry: "Housing Finance", weight: 9.8 },
        { industry: "Power Generation & Distribution", weight: 7.2 },
        { industry: "Infrastructure", weight: 5.4 }
      ],
      geographic: [
        { country: "India", weight: 95.8 },
        { country: "Cash & Equivalents", weight: 4.2 }
      ]
    }
  },
  {
    id: "sbi-magnum-constant",
    name: "SBI Magnum Constant Maturity Fund",
    house: "SBI Mutual Fund",
    category: "Debt Fund",
    risk: "Moderate",
    aum: 1850,
    expenseRatio: 0.38,
    sharpe: 1.52,
    sortino: 2.30,
    beta: 0.52,
    alpha: 1.60,
    stdDev: 3.20,
    rating: 4,
    volatility: "Low",
    volatilityScore: 15,
    riskScore: 32,
    exitLoad: "Nil",
    launchDate: "2003-12-30",
    manager: "Rajeev Radhakrishnan",
    benchmark: "NIFTY 10 Year Benchmark G-Sec Index",
    returns: {
      "1m": 0.62,
      "3m": 1.95,
      "6m": 4.10,
      "1y": 8.40,
      "3y": 6.80,
      "5y": 7.90,
      "inception": 7.80
    },
    portfolio: {
      assetAllocation: { equity: 0.0, debt: 97.5, cash: 2.5 },
      marketCap: { large: 0.0, mid: 0.0, small: 0.0 },
      holdings: [
        { name: "7.18% Government of India 2033", weight: 42.5, sector: "Sovereign Debt", cap: "Govt" },
        { name: "7.26% Government of India 2032", weight: 28.2, sector: "Sovereign Debt", cap: "Govt" },
        { name: "7.18% Government of India 2037", weight: 15.6, sector: "Sovereign Debt", cap: "Govt" },
        { name: "6.54% Government of India 2032", weight: 8.5, sector: "Sovereign Debt", cap: "Govt" },
        { name: "182 Days Treasury Bill 2026", weight: 2.7, sector: "Sovereign Debt", cap: "Govt" }
      ],
      sectors: [
        { sector: "Sovereign/Government Securities", weight: 97.5 },
        { sector: "Cash & Equivalents", weight: 2.5 }
      ],
      industries: [
        { industry: "Government Securities", weight: 97.5 },
        { industry: "Cash & Equivalents", weight: 2.5 }
      ],
      geographic: [
        { country: "India", weight: 97.5 },
        { country: "Cash & Equivalents", weight: 2.5 }
      ]
    }
  },
  {
    id: "sbi-equity-hybrid",
    name: "SBI Equity Hybrid Fund",
    house: "SBI Mutual Fund",
    category: "Hybrid Fund",
    risk: "Very High",
    aum: 62400,
    expenseRatio: 0.74,
    sharpe: 1.25,
    sortino: 1.88,
    beta: 0.76,
    alpha: 4.20,
    stdDev: 10.20,
    rating: 4,
    volatility: "Low",
    volatilityScore: 32,
    riskScore: 68,
    exitLoad: "1% if redeemed within 1 year for units in excess of 10%, Nil thereafter",
    launchDate: "1995-11-23",
    manager: "R. Srinivasan",
    benchmark: "CRISIL Hybrid 35+65 Aggressive Index",
    returns: {
      "1m": 1.95,
      "3m": 5.40,
      "6m": 10.20,
      "1y": 21.80,
      "3y": 15.20,
      "5y": 14.10,
      "inception": 15.40
    },
    portfolio: {
      assetAllocation: { equity: 72.8, debt: 22.4, cash: 4.8 },
      marketCap: { large: 62.4, mid: 8.2, small: 2.2 },
      holdings: [
        { name: "HDFC Bank Ltd", weight: 6.2, sector: "Financial Services", cap: "Large" },
        { name: "ICICI Bank Ltd", weight: 5.5, sector: "Financial Services", cap: "Large" },
        { name: "7.18% Government of India 2033", weight: 5.2, sector: "Sovereign Debt", cap: "Govt" },
        { name: "Reliance Industries Ltd", weight: 4.8, sector: "Energy", cap: "Large" },
        { name: "Infosys Ltd", weight: 3.9, sector: "Information Technology", cap: "Large" },
        { name: "ITC Ltd", weight: 3.5, sector: "Consumer Defensive", cap: "Large" },
        { name: "NABARD (NCD)", weight: 3.0, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "Larsen & Toubro Ltd", weight: 2.8, sector: "Construction", cap: "Large" },
        { name: "REC Ltd (NCD)", weight: 2.5, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "Bharti Airtel Ltd", weight: 2.4, sector: "Telecommunication", cap: "Large" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 24.5 },
        { sector: "Sovereign/Government Securities", weight: 12.8 },
        { sector: "Information Technology", weight: 10.2 },
        { sector: "Public Sector Debt", weight: 9.6 },
        { sector: "Energy", weight: 7.4 },
        { sector: "Others", weight: 30.7 }
      ],
      industries: [
        { industry: "Banks", weight: 15.2 },
        { industry: "Government Securities", weight: 12.8 },
        { industry: "Software", weight: 8.2 },
        { industry: "Petroleum Products", weight: 4.8 },
        { industry: "Diversified FMCG", weight: 3.5 }
      ],
      geographic: [
        { country: "India", weight: 95.2 },
        { country: "Cash & Equivalents", weight: 4.8 }
      ]
    }
  },
  {
    id: "hdfc-balanced-advantage",
    name: "HDFC Balanced Advantage Fund",
    house: "HDFC Mutual Fund",
    category: "Hybrid Fund",
    risk: "Very High",
    aum: 86200,
    expenseRatio: 0.70,
    sharpe: 1.48,
    sortino: 2.22,
    beta: 0.78,
    alpha: 6.80,
    stdDev: 10.80,
    rating: 5,
    volatility: "Medium",
    volatilityScore: 38,
    riskScore: 70,
    exitLoad: "1% if redeemed within 1 year for units in excess of 15%, Nil thereafter",
    launchDate: "1994-02-01",
    manager: "Gopal Agrawal",
    benchmark: "NIFTY 50 Hybrid Composite debt 65:35 Index",
    returns: {
      "1m": 2.20,
      "3m": 6.10,
      "6m": 11.80,
      "1y": 24.20,
      "3y": 18.50,
      "5y": 16.80,
      "inception": 17.90
    },
    portfolio: {
      assetAllocation: { equity: 68.5, debt: 25.2, cash: 6.3 },
      marketCap: { large: 58.4, mid: 7.8, small: 2.3 },
      holdings: [
        { name: "ICICI Bank Ltd", weight: 6.8, sector: "Financial Services", cap: "Large" },
        { name: "HDFC Bank Ltd", weight: 5.9, sector: "Financial Services", cap: "Large" },
        { name: "7.26% Government of India 2032", weight: 4.8, sector: "Sovereign Debt", cap: "Govt" },
        { name: "Reliance Industries Ltd", weight: 4.5, sector: "Energy", cap: "Large" },
        { name: "State Bank of India", weight: 3.8, sector: "Financial Services", cap: "Large" },
        { name: "Infosys Ltd", weight: 3.5, sector: "Information Technology", cap: "Large" },
        { name: "NABARD (NCD)", weight: 3.2, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "Larsen & Toubro Ltd", weight: 2.6, sector: "Construction", cap: "Large" },
        { name: "NTPC Ltd", weight: 2.4, sector: "Power", cap: "Large" },
        { name: "HDFC Bank Ltd (NCD)", weight: 2.2, sector: "Financial Services (Corporate)", cap: "NCD" }
      ],
      sectors: [
        { sector: "Financial Services", weight: 23.8 },
        { sector: "Sovereign/Government Securities", weight: 14.5 },
        { sector: "Public/Corporate Debt", weight: 10.7 },
        { sector: "Energy", weight: 7.8 },
        { sector: "Others", weight: 36.9 }
      ],
      industries: [
        { industry: "Banks", weight: 16.5 },
        { industry: "Government Securities", weight: 14.5 },
        { industry: "Software", weight: 6.2 },
        { industry: "Petroleum Products", weight: 4.5 },
        { industry: "Financial Institutions", weight: 3.2 }
      ],
      geographic: [
        { country: "India", weight: 93.7 },
        { country: "Cash & Equivalents", weight: 6.3 }
      ]
    }
  },
  {
    id: "kotak-debt-hybrid",
    name: "Kotak Debt Hybrid Fund",
    house: "Kotak Mahindra Mutual Fund",
    category: "Hybrid Fund",
    risk: "Moderately High",
    aum: 2400,
    expenseRatio: 0.45,
    sharpe: 1.65,
    sortino: 2.45,
    beta: 0.35,
    alpha: 2.40,
    stdDev: 4.80,
    rating: 4,
    volatility: "Low",
    volatilityScore: 20,
    riskScore: 45,
    exitLoad: "1% if redeemed within 1 year for units in excess of 10%, Nil thereafter",
    launchDate: "2003-12-02",
    manager: "Abhishek Bisen",
    benchmark: "CRISIL Hybrid 85+15 Conservative Index",
    returns: {
      "1m": 0.85,
      "3m": 2.40,
      "6m": 5.10,
      "1y": 10.80,
      "3y": 9.20,
      "5y": 9.50,
      "inception": 9.80
    },
    portfolio: {
      assetAllocation: { equity: 24.2, debt: 71.5, cash: 4.3 },
      marketCap: { large: 21.0, mid: 2.5, small: 0.7 },
      holdings: [
        { name: "7.18% Government of India 2033", weight: 15.8, sector: "Sovereign Debt", cap: "Govt" },
        { name: "7.26% Government of India 2032", weight: 12.4, sector: "Sovereign Debt", cap: "Govt" },
        { name: "REC Ltd (NCD)", weight: 8.5, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "HDFC Bank Ltd", weight: 3.5, sector: "Financial Services", cap: "Large" },
        { name: "NABARD (NCD)", weight: 3.2, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "ICICI Bank Ltd", weight: 2.8, sector: "Financial Services", cap: "Large" },
        { name: "Reliance Industries Ltd", weight: 2.2, sector: "Energy", cap: "Large" },
        { name: "Small Industries Dev Bank (NCD)", weight: 2.0, sector: "Public Sector (NCD)", cap: "NCD" },
        { name: "Infosys Ltd", weight: 1.5, sector: "Information Technology", cap: "Large" },
        { name: "ITC Ltd", weight: 1.2, sector: "Consumer Defensive", cap: "Large" }
      ],
      sectors: [
        { sector: "Sovereign/Government Securities", weight: 28.2 },
        { sector: "Public/Corporate Debt (AAA)", weight: 43.3 },
        { sector: "Financial Services (Equity)", weight: 8.2 },
        { sector: "Others", weight: 16.0 }
      ],
      industries: [
        { industry: "Government Securities", weight: 28.2 },
        { industry: "Financial Institutions", weight: 13.7 },
        { industry: "Banks", weight: 6.3 },
        { industry: "Petroleum Products", weight: 2.2 },
        { industry: "Software", weight: 1.5 }
      ],
      geographic: [
        { country: "India", weight: 95.7 },
        { country: "Cash & Equivalents", weight: 4.3 }
      ]
    }
  }
];
