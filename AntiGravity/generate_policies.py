import json

# Original 10 policies
original_policies = """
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
"""

additional_schemes_raw = [
    # Finance & Insurance (10)
    ("PMJDY", "Pradhan Mantri Jan Dhan Yojana", "Finance", "National mission for financial inclusion to ensure access to financial services.", "finance.jpg"),
    ("PMSBY", "Pradhan Mantri Suraksha Bima Yojana", "Insurance", "Accident insurance scheme offering accidental death and disability cover.", "finance.jpg"),
    ("PMJJBY", "Pradhan Mantri Jeevan Jyoti Bima Yojana", "Insurance", "Life insurance scheme offering coverage for death due to any reason.", "finance.jpg"),
    ("SSA", "Sukanya Samriddhi Yojana", "Finance", "Small deposit scheme for the girl child under 'Beti Bachao Beti Padhao'.", "finance.jpg"),
    ("KVP", "Kisan Vikas Patra", "Finance", "Savings certificate scheme ensuring long term wealth growth.", "finance.jpg"),
    ("SCSS", "Senior Citizen Savings Scheme", "Finance", "High yield government-backed savings scheme for senior citizens.", "finance.jpg"),
    ("PPF", "Public Provident Fund", "Finance", "Tax-free savings avenue ensuring retirement security.", "finance.jpg"),
    ("ECLGS", "Emergency Credit Line Guarantee Scheme", "Finance", "Collateral-free liquidity to MSMEs across diverse sectors.", "finance.jpg"),
    ("SGB", "Sovereign Gold Bonds", "Finance", "Government securities denominated in grams of gold.", "finance.jpg"),
    ("NSC", "National Savings Certificate", "Finance", "Fixed income investment scheme providing tax benefits.", "finance.jpg"),

    # Agriculture & Rural (10)
    ("PMFBY", "Pradhan Mantri Fasal Bima Yojana", "Agriculture", "Yield-based crop insurance scheme against natural calamities.", "agri.jpg"),
    ("eNAM", "National Agriculture Market", "Agriculture", "Pan-India electronic trading portal networking APMC mandis.", "agri.jpg"),
    ("PKVY", "Paramparagat Krishi Vikas Yojana", "Agriculture", "Promotes organic farming and reducing reliance on chemicals.", "agri.jpg"),
    ("KCC", "Kisan Credit Card Scheme", "Agriculture", "Ensures timely credit support to farmers for cultivation and needs.", "agri.jpg"),
    ("PMKSY", "Pradhan Mantri Krishi Sinchayee Yojana", "Agriculture", "Ensures access to protective irrigation for all agricultural farms.", "agri.jpg"),
    ("PMAASHA", "PM Annadata Aay SanraksHan Abhiyan", "Agriculture", "Umbrella scheme to ensure remunerative prices to the farmers.", "agri.jpg"),
    ("RKVY", "Rashtriya Krishi Vikas Yojana", "Agriculture", "Umbrella scheme for ensuring holistic development of agriculture.", "agri.jpg"),
    ("DDUGKY", "Deen Dayal Upadhyaya Grameen Kaushalya Yojana", "Employment", "Ensuring placement-linked skill development for rural poor youth.", "agri.jpg"),
    ("NRLM", "National Rural Livelihood Mission", "Employment", "Alleviates poverty by organizing poor into SHGs.", "agri.jpg"),
    ("PMGSY", "Pradhan Mantri Gram Sadak Yojana", "Infrastructure", "Provides all-weather road connectivity to unconnected villages.", "agri.jpg"),

    # Health & Social Welfare (10)
    ("NHM", "National Health Mission", "Healthcare", "Integrated mission ensuring equitable and affordable healthcare.", "health.jpg"),
    ("PMSSY", "Pradhan Mantri Swasthya Suraksha Yojana", "Healthcare", "Corrects regional imbalances in the availability of tertiary healthcare.", "health.jpg"),
    ("PMBJP", "Pradhan Mantri Bhartiya Janaushadhi Pariyojana", "Healthcare", "Makes quality generic medicines available at affordable prices.", "health.jpg"),
    ("PMMVY", "Pradhan Mantri Matru Vandana Yojana", "Social Welfare", "Maternity benefit programme providing conditional cash transfer.", "health.jpg"),
    ("PA", "Poshan Abhiyaan", "Healthcare", "Overarching scheme to improve nutritional outcomes for children, pregnant women.", "health.jpg"),
    ("ICDS", "Integrated Child Development Services", "Social Welfare", "Provides food, preschool education, and primary healthcare to children.", "health.jpg"),
    ("NSTFDC", "National Scheduled Tribes Finance Corp", "Social Security", "Provides financial assistance for the economic empowerment of STs.", "health.jpg"),
    ("PMDAKSH", "PM-DAKSH Yojana", "Employment", "National action plan for skill development of marginalized persons.", "health.jpg"),
    ("NaiRoshni", "Nai Roshni Scheme", "Social Welfare", "Leadership development of minority women.", "health.jpg"),
    ("Smile", "SMILE Scheme", "Social Welfare", "Support for Marginalized Individuals for Livelihood and Enterprise.", "health.jpg"),

    # Education & Skills (10)
    ("SBA", "Samagra Shiksha Abhiyan", "Education", "Integrated scheme for school education from preschool to class 12.", "edu.jpg"),
    ("MDM", "PM POSHAN (Mid Day Meal)", "Education", "Provides hot cooked meals to children in primary and upper primary classes.", "edu.jpg"),
    ("RTE", "Right to Education Act", "Education", "Mandates free and compulsory education for children aged 6 to 14.", "edu.jpg"),
    ("NMMSS", "National Means-cum-Merit Scholarship", "Education", "Awards scholarships to meritorious students of economically weaker sections.", "edu.jpg"),
    ("Swayam", "SWAYAM Portal", "Education", "Online education platform providing massive open online courses (MOOCs).", "edu.jpg"),
    ("PMKVY", "Pradhan Mantri Kaushal Vikas Yojana", "Education", "Flagship scheme for imparting employable skills to the youth.", "edu.jpg"),
    ("NAPS", "National Apprenticeship Promotion Scheme", "Education", "Promotes apprenticeship training across the country.", "edu.jpg"),
    ("Udaan", "Udaan Scheme (J&K)", "Education", "Special industry initiative providing skills and employability to youth of J&K.", "edu.jpg"),
    ("Shreyas", "SHREYAS Scheme", "Education", "Scheme for Higher Education Youth in Apprenticeship and Skills.", "edu.jpg"),
    ("NITI", "Atal Innovation Mission", "Education", "Promotes a culture of innovation and entrepreneurship among school students.", "edu.jpg"),

    # Technology, Urban & Industry (10)
    ("DI", "Digital India", "Technology", "Ensures government services are made available to citizens electronically.", "tech.jpg"),
    ("BharatNet", "BharatNet Project", "Technology", "Provides broadband connectivity to all Gram Panchayats.", "tech.jpg"),
    ("SBM", "Swachh Bharat Mission", "Infrastructure", "Aims to achieve an open-defecation free (ODF) and clean India.", "tech.jpg"),
    ("SmartCities", "Smart Cities Mission", "Infrastructure", "Develops cities that provide core infrastructure and a decent quality of life.", "tech.jpg"),
    ("AMRUT", "AMRUT Yojana", "Infrastructure", "Provides basic civic amenities like water supply, sewerage, and urban transport.", "tech.jpg"),
    ("JJM", "Jal Jeevan Mission", "Infrastructure", "Aims to provide safe and adequate drinking water through individual household tap connections by 2024.", "tech.jpg"),
    ("HRIDAY", "HRIDAY Scheme", "Infrastructure", "National heritage city development and augmentation yojana.", "tech.jpg"),
    ("MakeInIndia", "Make In India", "Enterprise", "Facilitates investment, fosters innovation, and builds best-in-class manufacturing.", "tech.jpg"),
    ("PLI", "Production Linked Incentive", "Enterprise", "Provides financial incentives to boost domestic manufacturing across key sectors.", "tech.jpg"),
    ("ZED", "ZED Certification Scheme", "Enterprise", "Ensures Zero Defect Zero Effect in MSME manufacturing processes.", "tech.jpg")
]

images = {
    "finance.jpg": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800",
    "agri.jpg": "https://images.unsplash.com/photo-1589923188900-85dae5243404?auto=format&fit=crop&q=80&w=800",
    "health.jpg": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800",
    "edu.jpg": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800",
    "tech.jpg": "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
}

outputs = []
for cid, title, category, desc, img in additional_schemes_raw:
    # Build complete realistic mock objects
    obj = f'''  {{
    "id": "{cid.lower()}",
    "title": "{title}",
    "category": "{category}",
    "shortDescription": "{desc}",
    "fullDetails": "{title} is a specialized Indian Government scheme aimed at advancing citizens in the {category} sector. This flagship initiative enables wide-scale development and structural benefits to eligible masses across participating states. {desc}",
    "eligibility": [
      "Must be a registered resident / citizen of India",
      "Must fulfill standard demographic and socio-economic requirements for {category}",
      "Appropriate identification (Aadhaar / PAN) required for verification"
    ],
    "benefits": [
      "Access to comprehensive {category.lower()} sector grants and benefits",
      "Direct integration with central government subsidies",
      "Long-term stability and structured governmental support"
    ],
    "image": "{images[img]}"
  }}'''
    outputs.append(obj)

final_js = f"""export interface Policy {{
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDetails: string;
  eligibility: string[];
  benefits: string[];
  image: string;
}}

export const POLICIES: Policy[] = [
{original_policies},
{','.join(outputs)}
];
"""

with open(r'c:\Users\mehul\Desktop\iar hackathon\AntiGravity\frontend\src\policies.ts', 'w', encoding='utf-8') as f:
    f.write(final_js)

print("Successfully injected 50 additional schemes into frontend/src/policies.ts.")
