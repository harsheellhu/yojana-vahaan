export interface Policy {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDetails: string;
  eligibility: string[];
  benefits: string[];
  image: string;
}

export const POLICIES: Policy[] = [

  {
    "id": "pm-kisan", "title": "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)", "category": "Agriculture",
    "shortDescription": "Income support of ₹6,000 per year in three equal installments to all landholding farmer families.",
    "fullDetails": "PM-KISAN is a Central Sector scheme with 100% funding from Government of India. Under the scheme, an income support of ₹6,000 per year is provided to all farmer families across the country in three equal installments of ₹2,000 each every four months. The fund is directly transferred to the bank accounts of the beneficiaries.",
    "eligibility": ["All landholding farmers' families in the country", "Family is defined as husband, wife and minor children", "Must have cultivable land holding in their names", "Institutional landholders and high economic status individuals are excluded"],
    "benefits": ["Direct Benefit Transfer (DBT) of ₹6000 per annum", "Financial stability for procuring agricultural inputs", "Reduces reliance on local moneylenders for crop seasons"],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "pmjay", "title": "Ayushman Bharat (PMJAY)", "category": "Healthcare",
    "shortDescription": "World's largest health assurance scheme providing a health cover of Rs. 5 lakhs per family per year.",
    "fullDetails": "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB-PMJAY) provides a cover of up to ₹5 lakhs per family per year, for secondary and tertiary care hospitalization to over 12 crore poor and vulnerable families.",
    "eligibility": ["Families listed in the SECC 2011 database", "No cap on family size, age, or gender", "Pre-existing conditions are covered from day one"],
    "benefits": ["Up to ₹5,00,000 health cover per family per year", "Cashless hospitalization at empanelled public and private hospitals", "Covers up to 3 days of pre-hospitalization & 15 days post-hospitalization expenses"],
    "image": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "pmay", "title": "Pradhan Mantri Awas Yojana (PMAY)", "category": "Housing",
    "shortDescription": "Affordable housing initiative providing pukka houses with basic amenities to urban/rural poor.",
    "fullDetails": "PMAY was launched with the objective of providing 'Housing for All'. It comprises two components: PMAY-Urban and PMAY-Gramin. The scheme provides central assistance to implementing agencies through States/Union Territories for providing houses to all eligible families.",
    "eligibility": ["Beneficiary family should not own a pucca house anywhere in India", "Must belong to EWS / LIG / MIG income groups", "Female ownership or co-ownership of the house is mandatory for certain tiers"],
    "benefits": ["Credit Linked Subsidy for housing loans", "Financial assistance up to ₹2.67 Lakhs", "Houses provided with basic amenities like water supply, sanitation, and electricity"],
    "image": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "mgnrega", "title": "Mahatma Gandhi National Rural Employment Guarantee Act", "category": "Employment",
    "shortDescription": "Guarantees at least 100 days of wage employment in a financial year to rural households.",
    "fullDetails": "MGNREGA is an Indian labour law and social security measure that aims to guarantee the 'right to work'. It aims to enhance livelihood security in rural areas by providing at least 100 days of wage employment in a financial year to at least one member of every rural household whose adult members volunteer to do unskilled manual work.",
    "eligibility": ["Must be a citizen of India residing in a rural area", "Must be 18 years of age or older", "Must volunteer for unskilled manual work"],
    "benefits": ["Guaranteed 100 days of wage employment", "Unemployment allowance paid if work is not provided within 15 days", "Equal wages for men and women"],
    "image": "https://images.unsplash.com/photo-1621526848074-ce444d9f7ac2?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "pmuy", "title": "Pradhan Mantri Ujjwala Yojana (PMUY)", "category": "Social Welfare",
    "shortDescription": "Provides LPG connections to women from BPL households to replace polluting cooking fuels.",
    "fullDetails": "PMUY was launched to safeguard the health of women and children by providing them with clean cooking fuel (LPG), so they don't have to compromise their health in smoky kitchens or wander in unsafe areas collecting firewood. It empowers women and protects them from respiratory disorders.",
    "eligibility": ["Applicant must be an adult woman belonging to a BPL family", "No existing LPG connection in the given household", "Must be included in SECC 2011 list or specific priority categories"],
    "benefits": ["Financial support of ₹1,600 for each LPG connection", "First refill and hotplate provided free of cost (under Ujjwala 2.0)", "Protects families from severe respiratory issues"],
    "image": "https://images.unsplash.com/photo-1582215241031-1521d96bd958?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "pmmy", "title": "Pradhan Mantri Mudra Yojana (PMMY)", "category": "Finance",
    "shortDescription": "Provides formal credit up to ₹10 Lakhs to micro and small enterprises.",
    "fullDetails": "MUDRA (Micro Units Development & Refinance Agency Ltd.) scheme aims to support non-corporate, non-farm sector income-generating activities. Interventions are named 'Shishu', 'Kishore', and 'Tarun' to signify the stage of growth and funding needs of the beneficiary micro unit.",
    "eligibility": ["Any Indian Citizen with a business plan for a non-farm income-generating activity", "Loan requirement up to ₹10 Lakhs", "Must not be a defaulter to any bank or financial institution"],
    "benefits": ["Collateral-free loans up to ₹10 Lakhs", "Categorized funding (Shishu: <50k, Kishore: 50k-5L, Tarun: 5L-10L)", "Promotes entrepreneurship at the grassroots level"],
    "image": "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "apy", "title": "Atal Pension Yojana (APY)", "category": "Social Security",
    "shortDescription": "A universal social security initiative targeting unorganized sector workers.",
    "fullDetails": "APY addresses the longevity risks among workers in the unorganized sector and encourages them to voluntarily save for their retirement. The scheme is administered by the PFRDA through the NPS architecture. Subscribers receive a guaranteed minimum monthly pension ranging from ₹1,000 to ₹5,000 after 60 years of age.",
    "eligibility": ["Must be a citizen of India", "Age of joining: 18 to 40 years", "Must have a savings bank account"],
    "benefits": ["Guaranteed minimum pension of ₹1000 to ₹5000 per month after age 60", "Spouse gets continuous pension after the death of the subscriber", "Return of pension corpus to the nominee after the death of both subscriber and spouse"],
    "image": "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "pm-svanidhi", "title": "PM Street Vendor's AtmaNirbhar Nidhi", "category": "Finance",
    "shortDescription": "Special micro-credit facility to provide affordable capital loans to street vendors.",
    "fullDetails": "PM SVANidhi was launched to empower street vendors by providing them with completely collateral-free working capital loans to resume their businesses, which were adversely impacted by the COVID-19 pandemic. Regular repayment offers higher loan limits and cashback incentives.",
    "eligibility": ["Street vendors vending in urban areas", "Must possess a Certificate of Vending / Identity Card issued by Urban Local Bodies", "Vendors from surrounding development / rural areas vending in geographical limits of ULBs"],
    "benefits": ["Working capital loan up to ₹10,000 (initially), increasing in subsequent cycles", "7% Interest subsidy on timely/early repayment", "Cashback incentives for undertaking digital transactions"],
    "image": "https://images.unsplash.com/photo-1626359367332-90141ccceaa9?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "standup-india", "title": "Stand-Up India Scheme", "category": "Enterprise",
    "shortDescription": "Facilitates bank loans for SC/ST and women entrepreneurs for greenfield enterprises.",
    "fullDetails": "Stand Up India aims to promote entrepreneurship among Women and SC & ST categories by facilitating bank loans ranging from ₹10 Lakhs to ₹1 Crore. It applies specifically to greenfield (new) enterprises in manufacturing, services, or trading sectors.",
    "eligibility": ["SC/ST and/or women entrepreneurs above 18 years of age", "Loans available only for greenfield projects", "Must not be in default to any bank / financial institution"],
    "benefits": ["Loans ranging from ₹10 Lakhs to ₹100 Lakhs", "Covers up to 85% of the project cost inclusive of term loan and working capital", "Creates massive scale structural upliftment for marginalized communities"],
    "image": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800"
  },
  {
    "id": "bbbp", "title": "Beti Bachao Beti Padhao (BBBP)", "category": "Education",
    "shortDescription": "A campaign to generate awareness and improve welfare services efficiency for girls.",
    "fullDetails": "BBBP was launched to address the issue of the declining Child Sex Ratio (CSR) and is a national initiative jointly run by the Ministries of Women and Child Development, Health and Family Welfare, and Human Resource Development. It focuses on enforcing laws, driving systemic change, and empowering the girl child via education.",
    "eligibility": ["Targets the entire nation with a focus on districts with critical CSR deficits", "Girl children and their families (especially pregnant women/mothers)", "Schools and local health workers who implement tracking and child support"],
    "benefits": ["Protection of the girl child from female foeticide/infanticide", "Ensures survival, protection, and equitable societal standing", "High emphasis on enrolling technical degrees and primary education for rural girls"],
    "image": "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=800"
  }
,
  {
    "id": "pmjdy",
    "title": "Pradhan Mantri Jan Dhan Yojana",
    "category": "Finance",
    "shortDescription": "National mission for financial inclusion to ensure access to financial services.",
    "fullDetails": "Pradhan Mantri Jan Dhan Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Finance sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. National mission for financial inclusion to ensure access to financial services.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Finance",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive finance sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmsby",
    "title": "Pradhan Mantri Suraksha Bima Yojana",
    "category": "Insurance",
    "shortDescription": "Accident insurance scheme offering accidental death and disability cover.",
    "fullDetails": "Pradhan Mantri Suraksha Bima Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Insurance sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Accident insurance scheme offering accidental death and disability cover.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Insurance",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive insurance sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmjjby",
    "title": "Pradhan Mantri Jeevan Jyoti Bima Yojana",
    "category": "Insurance",
    "shortDescription": "Life insurance scheme offering coverage for death due to any reason.",
    "fullDetails": "Pradhan Mantri Jeevan Jyoti Bima Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Insurance sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Life insurance scheme offering coverage for death due to any reason.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Insurance",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive insurance sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "ssa",
    "title": "Sukanya Samriddhi Yojana",
    "category": "Finance",
    "shortDescription": "Small deposit scheme for the girl child under 'Beti Bachao Beti Padhao'.",
    "fullDetails": "Sukanya Samriddhi Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Finance sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Small deposit scheme for the girl child under 'Beti Bachao Beti Padhao'.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Finance",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive finance sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "kvp",
    "title": "Kisan Vikas Patra",
    "category": "Finance",
    "shortDescription": "Savings certificate scheme ensuring long term wealth growth.",
    "fullDetails": "Kisan Vikas Patra is a specialized Indian Government scheme aimed at advancing citizens in the Finance sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Savings certificate scheme ensuring long term wealth growth.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Finance",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive finance sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "scss",
    "title": "Senior Citizen Savings Scheme",
    "category": "Finance",
    "shortDescription": "High yield government-backed savings scheme for senior citizens.",
    "fullDetails": "Senior Citizen Savings Scheme is a specialized Indian Government scheme aimed at advancing citizens in the Finance sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. High yield government-backed savings scheme for senior citizens.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Finance",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive finance sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "ppf",
    "title": "Public Provident Fund",
    "category": "Finance",
    "shortDescription": "Tax-free savings avenue ensuring retirement security.",
    "fullDetails": "Public Provident Fund is a specialized Indian Government scheme aimed at advancing citizens in the Finance sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Tax-free savings avenue ensuring retirement security.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Finance",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive finance sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "eclgs",
    "title": "Emergency Credit Line Guarantee Scheme",
    "category": "Finance",
    "shortDescription": "Collateral-free liquidity to MSMEs across diverse sectors.",
    "fullDetails": "Emergency Credit Line Guarantee Scheme is a specialized Indian Government scheme aimed at advancing citizens in the Finance sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Collateral-free liquidity to MSMEs across diverse sectors.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Finance",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive finance sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "sgb",
    "title": "Sovereign Gold Bonds",
    "category": "Finance",
    "shortDescription": "Government securities denominated in grams of gold.",
    "fullDetails": "Sovereign Gold Bonds is a specialized Indian Government scheme aimed at advancing citizens in the Finance sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Government securities denominated in grams of gold.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Finance",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive finance sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "nsc",
    "title": "National Savings Certificate",
    "category": "Finance",
    "shortDescription": "Fixed income investment scheme providing tax benefits.",
    "fullDetails": "National Savings Certificate is a specialized Indian Government scheme aimed at advancing citizens in the Finance sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Fixed income investment scheme providing tax benefits.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Finance",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive finance sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmfby",
    "title": "Pradhan Mantri Fasal Bima Yojana",
    "category": "Agriculture",
    "shortDescription": "Yield-based crop insurance scheme against natural calamities.",
    "fullDetails": "Pradhan Mantri Fasal Bima Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Agriculture sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Yield-based crop insurance scheme against natural calamities.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Agriculture",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive agriculture sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "enam",
    "title": "National Agriculture Market",
    "category": "Agriculture",
    "shortDescription": "Pan-India electronic trading portal networking APMC mandis.",
    "fullDetails": "National Agriculture Market is a specialized Indian Government scheme aimed at advancing citizens in the Agriculture sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Pan-India electronic trading portal networking APMC mandis.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Agriculture",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive agriculture sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pkvy",
    "title": "Paramparagat Krishi Vikas Yojana",
    "category": "Agriculture",
    "shortDescription": "Promotes organic farming and reducing reliance on chemicals.",
    "fullDetails": "Paramparagat Krishi Vikas Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Agriculture sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Promotes organic farming and reducing reliance on chemicals.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Agriculture",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive agriculture sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "kcc",
    "title": "Kisan Credit Card Scheme",
    "category": "Agriculture",
    "shortDescription": "Ensures timely credit support to farmers for cultivation and needs.",
    "fullDetails": "Kisan Credit Card Scheme is a specialized Indian Government scheme aimed at advancing citizens in the Agriculture sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Ensures timely credit support to farmers for cultivation and needs.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Agriculture",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive agriculture sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmksy",
    "title": "Pradhan Mantri Krishi Sinchayee Yojana",
    "category": "Agriculture",
    "shortDescription": "Ensures access to protective irrigation for all agricultural farms.",
    "fullDetails": "Pradhan Mantri Krishi Sinchayee Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Agriculture sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Ensures access to protective irrigation for all agricultural farms.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Agriculture",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive agriculture sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmaasha",
    "title": "PM Annadata Aay SanraksHan Abhiyan",
    "category": "Agriculture",
    "shortDescription": "Umbrella scheme to ensure remunerative prices to the farmers.",
    "fullDetails": "PM Annadata Aay SanraksHan Abhiyan is a specialized Indian Government scheme aimed at advancing citizens in the Agriculture sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Umbrella scheme to ensure remunerative prices to the farmers.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Agriculture",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive agriculture sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "rkvy",
    "title": "Rashtriya Krishi Vikas Yojana",
    "category": "Agriculture",
    "shortDescription": "Umbrella scheme for ensuring holistic development of agriculture.",
    "fullDetails": "Rashtriya Krishi Vikas Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Agriculture sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Umbrella scheme for ensuring holistic development of agriculture.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Agriculture",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive agriculture sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "ddugky",
    "title": "Deen Dayal Upadhyaya Grameen Kaushalya Yojana",
    "category": "Employment",
    "shortDescription": "Ensuring placement-linked skill development for rural poor youth.",
    "fullDetails": "Deen Dayal Upadhyaya Grameen Kaushalya Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Employment sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Ensuring placement-linked skill development for rural poor youth.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Employment",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive employment sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "nrlm",
    "title": "National Rural Livelihood Mission",
    "category": "Employment",
    "shortDescription": "Alleviates poverty by organizing poor into SHGs.",
    "fullDetails": "National Rural Livelihood Mission is a specialized Indian Government scheme aimed at advancing citizens in the Employment sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Alleviates poverty by organizing poor into SHGs.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Employment",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive employment sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmgsy",
    "title": "Pradhan Mantri Gram Sadak Yojana",
    "category": "Infrastructure",
    "shortDescription": "Provides all-weather road connectivity to unconnected villages.",
    "fullDetails": "Pradhan Mantri Gram Sadak Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Infrastructure sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Provides all-weather road connectivity to unconnected villages.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Infrastructure",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive infrastructure sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "nhm",
    "title": "National Health Mission",
    "category": "Healthcare",
    "shortDescription": "Integrated mission ensuring equitable and affordable healthcare.",
    "fullDetails": "National Health Mission is a specialized Indian Government scheme aimed at advancing citizens in the Healthcare sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Integrated mission ensuring equitable and affordable healthcare.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Healthcare",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive healthcare sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmssy",
    "title": "Pradhan Mantri Swasthya Suraksha Yojana",
    "category": "Healthcare",
    "shortDescription": "Corrects regional imbalances in the availability of tertiary healthcare.",
    "fullDetails": "Pradhan Mantri Swasthya Suraksha Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Healthcare sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Corrects regional imbalances in the availability of tertiary healthcare.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Healthcare",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive healthcare sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmbjp",
    "title": "Pradhan Mantri Bhartiya Janaushadhi Pariyojana",
    "category": "Healthcare",
    "shortDescription": "Makes quality generic medicines available at affordable prices.",
    "fullDetails": "Pradhan Mantri Bhartiya Janaushadhi Pariyojana is a specialized Indian Government scheme aimed at advancing citizens in the Healthcare sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Makes quality generic medicines available at affordable prices.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Healthcare",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive healthcare sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmmvy",
    "title": "Pradhan Mantri Matru Vandana Yojana",
    "category": "Social Welfare",
    "shortDescription": "Maternity benefit programme providing conditional cash transfer.",
    "fullDetails": "Pradhan Mantri Matru Vandana Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Social Welfare sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Maternity benefit programme providing conditional cash transfer.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Social Welfare",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive social welfare sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pa",
    "title": "Poshan Abhiyaan",
    "category": "Healthcare",
    "shortDescription": "Overarching scheme to improve nutritional outcomes for children, pregnant women.",
    "fullDetails": "Poshan Abhiyaan is a specialized Indian Government scheme aimed at advancing citizens in the Healthcare sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Overarching scheme to improve nutritional outcomes for children, pregnant women.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Healthcare",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive healthcare sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "icds",
    "title": "Integrated Child Development Services",
    "category": "Social Welfare",
    "shortDescription": "Provides food, preschool education, and primary healthcare to children.",
    "fullDetails": "Integrated Child Development Services is a specialized Indian Government scheme aimed at advancing citizens in the Social Welfare sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Provides food, preschool education, and primary healthcare to children.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Social Welfare",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive social welfare sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "nstfdc",
    "title": "National Scheduled Tribes Finance Corp",
    "category": "Social Security",
    "shortDescription": "Provides financial assistance for the economic empowerment of STs.",
    "fullDetails": "National Scheduled Tribes Finance Corp is a specialized Indian Government scheme aimed at advancing citizens in the Social Security sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Provides financial assistance for the economic empowerment of STs.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Social Security",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive social security sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmdaksh",
    "title": "PM-DAKSH Yojana",
    "category": "Employment",
    "shortDescription": "National action plan for skill development of marginalized persons.",
    "fullDetails": "PM-DAKSH Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Employment sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. National action plan for skill development of marginalized persons.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Employment",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive employment sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "nairoshni",
    "title": "Nai Roshni Scheme",
    "category": "Social Welfare",
    "shortDescription": "Leadership development of minority women.",
    "fullDetails": "Nai Roshni Scheme is a specialized Indian Government scheme aimed at advancing citizens in the Social Welfare sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Leadership development of minority women.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Social Welfare",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive social welfare sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "smile",
    "title": "SMILE Scheme",
    "category": "Social Welfare",
    "shortDescription": "Support for Marginalized Individuals for Livelihood and Enterprise.",
    "fullDetails": "SMILE Scheme is a specialized Indian Government scheme aimed at advancing citizens in the Social Welfare sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Support for Marginalized Individuals for Livelihood and Enterprise.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Social Welfare",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive social welfare sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "sba",
    "title": "Samagra Shiksha Abhiyan",
    "category": "Education",
    "shortDescription": "Integrated scheme for school education from preschool to class 12.",
    "fullDetails": "Samagra Shiksha Abhiyan is a specialized Indian Government scheme aimed at advancing citizens in the Education sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Integrated scheme for school education from preschool to class 12.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Education",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive education sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "mdm",
    "title": "PM POSHAN (Mid Day Meal)",
    "category": "Education",
    "shortDescription": "Provides hot cooked meals to children in primary and upper primary classes.",
    "fullDetails": "PM POSHAN (Mid Day Meal) is a specialized Indian Government scheme aimed at advancing citizens in the Education sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Provides hot cooked meals to children in primary and upper primary classes.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Education",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive education sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "rte",
    "title": "Right to Education Act",
    "category": "Education",
    "shortDescription": "Mandates free and compulsory education for children aged 6 to 14.",
    "fullDetails": "Right to Education Act is a specialized Indian Government scheme aimed at advancing citizens in the Education sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Mandates free and compulsory education for children aged 6 to 14.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Education",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive education sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "nmmss",
    "title": "National Means-cum-Merit Scholarship",
    "category": "Education",
    "shortDescription": "Awards scholarships to meritorious students of economically weaker sections.",
    "fullDetails": "National Means-cum-Merit Scholarship is a specialized Indian Government scheme aimed at advancing citizens in the Education sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Awards scholarships to meritorious students of economically weaker sections.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Education",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive education sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "swayam",
    "title": "SWAYAM Portal",
    "category": "Education",
    "shortDescription": "Online education platform providing massive open online courses (MOOCs).",
    "fullDetails": "SWAYAM Portal is a specialized Indian Government scheme aimed at advancing citizens in the Education sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Online education platform providing massive open online courses (MOOCs).",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Education",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive education sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pmkvy",
    "title": "Pradhan Mantri Kaushal Vikas Yojana",
    "category": "Education",
    "shortDescription": "Flagship scheme for imparting employable skills to the youth.",
    "fullDetails": "Pradhan Mantri Kaushal Vikas Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Education sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Flagship scheme for imparting employable skills to the youth.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Education",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive education sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "naps",
    "title": "National Apprenticeship Promotion Scheme",
    "category": "Education",
    "shortDescription": "Promotes apprenticeship training across the country.",
    "fullDetails": "National Apprenticeship Promotion Scheme is a specialized Indian Government scheme aimed at advancing citizens in the Education sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Promotes apprenticeship training across the country.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Education",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive education sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "udaan",
    "title": "Udaan Scheme (J&K)",
    "category": "Education",
    "shortDescription": "Special industry initiative providing skills and employability to youth of J&K.",
    "fullDetails": "Udaan Scheme (J&K) is a specialized Indian Government scheme aimed at advancing citizens in the Education sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Special industry initiative providing skills and employability to youth of J&K.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Education",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive education sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "shreyas",
    "title": "SHREYAS Scheme",
    "category": "Education",
    "shortDescription": "Scheme for Higher Education Youth in Apprenticeship and Skills.",
    "fullDetails": "SHREYAS Scheme is a specialized Indian Government scheme aimed at advancing citizens in the Education sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Scheme for Higher Education Youth in Apprenticeship and Skills.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Education",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive education sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "niti",
    "title": "Atal Innovation Mission",
    "category": "Education",
    "shortDescription": "Promotes a culture of innovation and entrepreneurship among school students.",
    "fullDetails": "Atal Innovation Mission is a specialized Indian Government scheme aimed at advancing citizens in the Education sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Promotes a culture of innovation and entrepreneurship among school students.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Education",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive education sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "di",
    "title": "Digital India",
    "category": "Technology",
    "shortDescription": "Ensures government services are made available to citizens electronically.",
    "fullDetails": "Digital India is a specialized Indian Government scheme aimed at advancing citizens in the Technology sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Ensures government services are made available to citizens electronically.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Technology",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive technology sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "bharatnet",
    "title": "BharatNet Project",
    "category": "Technology",
    "shortDescription": "Provides broadband connectivity to all Gram Panchayats.",
    "fullDetails": "BharatNet Project is a specialized Indian Government scheme aimed at advancing citizens in the Technology sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Provides broadband connectivity to all Gram Panchayats.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Technology",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive technology sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "sbm",
    "title": "Swachh Bharat Mission",
    "category": "Infrastructure",
    "shortDescription": "Aims to achieve an open-defecation free (ODF) and clean India.",
    "fullDetails": "Swachh Bharat Mission is a specialized Indian Government scheme aimed at advancing citizens in the Infrastructure sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Aims to achieve an open-defecation free (ODF) and clean India.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Infrastructure",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive infrastructure sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "smartcities",
    "title": "Smart Cities Mission",
    "category": "Infrastructure",
    "shortDescription": "Develops cities that provide core infrastructure and a decent quality of life.",
    "fullDetails": "Smart Cities Mission is a specialized Indian Government scheme aimed at advancing citizens in the Infrastructure sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Develops cities that provide core infrastructure and a decent quality of life.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Infrastructure",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive infrastructure sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "amrut",
    "title": "AMRUT Yojana",
    "category": "Infrastructure",
    "shortDescription": "Provides basic civic amenities like water supply, sewerage, and urban transport.",
    "fullDetails": "AMRUT Yojana is a specialized Indian Government scheme aimed at advancing citizens in the Infrastructure sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Provides basic civic amenities like water supply, sewerage, and urban transport.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Infrastructure",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive infrastructure sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "jjm",
    "title": "Jal Jeevan Mission",
    "category": "Infrastructure",
    "shortDescription": "Aims to provide safe and adequate drinking water through individual household tap connections by 2024.",
    "fullDetails": "Jal Jeevan Mission is a specialized Indian Government scheme aimed at advancing citizens in the Infrastructure sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Aims to provide safe and adequate drinking water through individual household tap connections by 2024.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Infrastructure",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive infrastructure sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "hriday",
    "title": "HRIDAY Scheme",
    "category": "Infrastructure",
    "shortDescription": "National heritage city development and augmentation yojana.",
    "fullDetails": "HRIDAY Scheme is a specialized Indian Government scheme aimed at advancing citizens in the Infrastructure sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. National heritage city development and augmentation yojana.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Infrastructure",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive infrastructure sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "makeinindia",
    "title": "Make In India",
    "category": "Enterprise",
    "shortDescription": "Facilitates investment, fosters innovation, and builds best-in-class manufacturing.",
    "fullDetails": "Make In India is a specialized Indian Government scheme aimed at advancing citizens in the Enterprise sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Facilitates investment, fosters innovation, and builds best-in-class manufacturing.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Enterprise",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive enterprise sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "pli",
    "title": "Production Linked Incentive",
    "category": "Enterprise",
    "shortDescription": "Provides financial incentives to boost domestic manufacturing across key sectors.",
    "fullDetails": "Production Linked Incentive is a specialized Indian Government scheme aimed at advancing citizens in the Enterprise sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Provides financial incentives to boost domestic manufacturing across key sectors.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Enterprise",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive enterprise sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },  {
    "id": "zed",
    "title": "ZED Certification Scheme",
    "category": "Enterprise",
    "shortDescription": "Ensures Zero Defect Zero Effect in MSME manufacturing processes.",
    "fullDetails": "ZED Certification Scheme is a specialized Indian Government scheme aimed at advancing citizens in the Enterprise sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. Ensures Zero Defect Zero Effect in MSME manufacturing processes.",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for Enterprise",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive enterprise sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  }
];
