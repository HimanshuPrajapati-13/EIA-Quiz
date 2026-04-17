const quizData = [

    // EIA Assignment 1 – Environmental Impact Assessment (Week 1)
    {
        question: "Transported dust is not directly responsible for which of the following:",
        options: ["Human Respiratory Ailments", "Fertilization of Distant Forests", "Damaging Infrastructure", "Global Warming"],
        correct: 3
    },
    {
        question: "State True or False: As per the IPCC-2014, human activities have caused climate change and impacted ecosystems. They have transformed the earth's natural system exceeding its capacity and disrupting their self-regulatory mechanism, with irreversible consequences for global humanity.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: The normal extinction of species rate is assumed to be between 0.1 and 1 species per 10,000 species per 100 years. This is known as a background rate of extinction.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: Biomes are defined as a major ecological community of organisms adapted to a particular climatic or environmental condition across a large geographical area.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State true or false. India is the third-largest fish-producing and second-largest aquaculture fish-producing country in the world as per the 2024 edition of the FAO's The State of World Fisheries and Aquaculture (SOFIA) report.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "The process through which methyl mercury is passed along the food chain is called:",
        options: ["Bio accumulation", "Bio magnification", "Bio conservation", "Bio acceleration"],
        correct: 1
    },
    {
        question: "What are the key drivers of the Land Change? (Select all that apply)",
        options: ["Urbanization", "Climate Change", "Economic Development", "Technology and Innovation"],
        correct: [0, 1, 2, 3]
    },
    {
        question: "State True or False. As per the Desertification and Land Degradation Atlas of India, prepared by the Space Applications Centre for the period 2011-2013, approximately 30% of the Total Geographical Area of India is undergoing the process of desertification/land degradation.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False. The term Economic Water Scarcity is used where storage, treatment, and conveyance infrastructure are Lacking.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "Match Group A with Group B",
        matchData: {
            headers: ["Group A", "Group B"],
            rows: [
                { keyA: "P", valueA: "Eutrophication", keyB: "I", valueB: "Microbial decomposition of liquid manure/sewage depletes oxygen in water bodies" },
                { keyA: "Q", valueA: "Organic pollutants", keyB: "II", valueB: "Increase in dissolved minerals in freshwater from land-use changes/irrigation/seawater intrusion" },
                { keyA: "R", valueA: "Salinity", keyB: "III", valueB: "Natural ageing process of lakes enriched with nutrients and sediments becoming more biologically productive" }
            ]
        },
        options: ["P-II, Q-I, R-III", "P-II, Q-II, R-I", "P-III, Q-I, R-II"],
        correct: 2
    },
    // EIA Course - Week 2: Assignment 2
    {
        question: "The Brundtland Report (Our Common Future) was released by which body?",
        options: ["United Nations Environment Programme (UNEP)", "Intergovernmental Panel on Climate Change (IPCC)", "World Commission on Environment and Development (WCED)", "World Bank"],
        correct: 2
    },
    {
        question: "As per the Government of India EIA Notification, 2006, 'Oil & gas transportation pipelines (crude and refinery/petrochemical products), passing through national parks/sanctuaries/coral reefs/ecologically sensitive areas including LNG Terminal' falls under which category?",
        options: ["Category A", "Category B", "Category B1", "Category B2"],
        correct: 0
    },
    {
        question: "State True or False: Statement: A project or activity specified in Category A will be treated as Category B, if located wholly or partly within 10 km from the boundary of: (i) Protected Areas, (ii) Critically Polluted Areas, (iii) Notified Eco-sensitive Areas, (iv) Inter-State boundaries and International boundaries.",
        options: ["True", "False"],
        correct: 1
    },
    {
        question: "State True or False: Statement: 'Tourism and Area Development projects covering an area ≤ 50 hectares and/or built-up area ≤ 1,50,000 sq. m fall under Category A as per EIA Notification, 2006.'",
        options: ["True", "False"],
        correct: 1
    },
    {
        question: "What is the correct sequence of the EIA process?",
        options: [
            "Project screening → Prediction of impacts → Evaluation & significance assessment → Review of Environmental Impact Statement (EIS) → Decision-making",
            "Project screening → Evaluation & significance assessment → Prediction of impacts → Review of EIS → Decision-making",
            "Project screening → Project screening → Evaluation & significance assessment → Prediction → Review of EIS → Decision-making",
            "Project screening → Prediction & study → Review of EIS → Evaluation & significance assessment → Decision-making"
        ],
        correct: 0
    },
    {
        question: "Match List I with List II and choose the correct option",
        matchData: {
            headers: ["List I", "List II"],
            rows: [
                { keyA: "", valueA: "Nature", keyB: "", valueB: "Direct or Indirect/Cumulative etc." },
                { keyA: "", valueA: "Magnitude/Severity", keyB: "", valueB: "High/Moderate/Low" },
                { keyA: "", valueA: "Extent", keyB: "", valueB: "Local/Regional/Transboundary/Global" },
                { keyA: "", valueA: "Duration", keyB: "", valueB: "Temporary/Permanent" }
            ]
        },
        options: [
            "Nature-Direct/Indirect cumulative etc.; Magnitude/Severity-High/Moderate/Low; Extent-Local/Regional/Transboundary/Global; Duration-Temporary/Permanent",
            "Nature-High/Moderate/Low; Magnitude/Severity-Direct/Indirect cumulative etc.; Extent-Local/Regional/Transboundary/Global; Duration-Temporary/Permanent",
            "Nature-Direct/Indirect cumulative etc.; Magnitude/Severity-Local/Regional/Transboundary/Global; Extent-High/Moderate/Low; Duration-Temporary/Permanent",
            "Nature-Temporary/Permanent; Magnitude/Severity-High/Moderate/Low; Extent-Direct/Indirect cumulative etc.; Duration-Local/Regional/Transboundary/Global"
        ],
        correct: 0
    },
    {
        question: "Match List I with List II and choose the correct option",
        matchData: {
            headers: ["List I", "List II"],
            rows: [
                { keyA: "", valueA: "Timing", keyB: "", valueB: "Immediate/Long-term" },
                { keyA: "", valueA: "Uncertainty", keyB: "", valueB: "Low likelihood/High probability" },
                { keyA: "", valueA: "Reversibility", keyB: "", valueB: "Reversible/Irreversible" },
                { keyA: "", valueA: "Significance", keyB: "", valueB: "Unimportant/Important" }
            ]
        },
        options: [
            "Timing-Immediate/Long-term; Uncertainty-Low likelihood/High probability; Reversibility-Reversible/Irreversible; Significance-Unimportant/Important",
            "Timing-Low likelihood/High probability; Uncertainty-Immediate/Long-term; Reversibility-Unimportant/Important; Significance-Reversible/Irreversible",
            "Timing-Reversible/Irreversible; Uncertainty-Immediate/Long-term; Reversibility-Low likelihood/High probability; Significance-Unimportant/Important",
            "Timing-Unimportant/Important; Uncertainty-Low likelihood/High probability; Reversibility-Immediate/Long-term; Significance-Reversible/Irreversible"
        ],
        correct: 0
    },
    {
        question: "The concept of 'equality and deprivation' in environmental/social impact assessment emphasises that:",
        options: [
            "Development benefits are distributed equally among all community members",
            "If a project creates overall economic growth, nobody experiences loss",
            "Development impacts are uneven — some groups may benefit while others may face losses or increased deprivation",
            "Impacts can be assessed only by measuring total benefits, not who receives them"
        ],
        correct: 2
    },
    {
        question: "In the UK, a legal framework like the Equality Act primarily requires that impact reviews:",
        options: [
            "Consider only environmental impacts, not social impacts",
            "Treat everyone exactly the same in all situations",
            "Consider the needs of persons with disabilities and prevent discrimination, including making reasonable adjustments where required",
            "Apply only to private companies, not public authorities"
        ],
        correct: 2
    },
    {
        question: "State True or False: Under New Zealand guidance used in Resource Management Act (RMA) processes, a Cultural Impact Assessment (CIA) documents Māori cultural values and associations with an area/resource and assesses potential impacts of a proposed activity, supporting informed decision-making and meaningful Māori participation.",
        options: ["True", "False"],
        correct: 0
    },

    // EIA Course - Week 3: Assignment 3
    {
        question: "The UNCLOS (which started in 1973 in New York) is most closely associated with which outcome and coverage?",
        options: [
            "A treaty focused mainly on aviation safety and airspace rights",
            "A comprehensive legal regime for the ocean—covering maritime zones, navigation, deep seabed resources, marine environmental protection, and dispute settlement",
            "A global agreement to ban nuclear power stations in coastal states",
            "A treaty limited to fisheries only, without navigation or seabed provisions"
        ],
        correct: 1
    },
    {
        question: "The United States enacted the Endangered Species Act (ESA) in 1973 in order to:",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: In 2005, the United Nations General Assembly (UNGA) adopted Resolution A/RES/57/254 on the United Nations Decade of Education for Sustainable Development (2005–2014), designating UNESCO as the lead agency—signaling a shift from general sustainability awareness toward education, knowledge-sharing, and partnership for sustainable development.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "Select ALL statements that are correct about the Nagoya Protocol (2010):",
        options: [
            "It was adopted on 29 October 2010 in Nagoya, Japan, as a protocol to the Convention on Biological Diversity (CBD)",
            "Its core purpose is 'Access and Benefit-Sharing (ABS)' — ensuring fair and equitable sharing of benefits arising from the utilisation of genetic resources",
            "It sets out access/acquisition measures for access to genetic resources, benefit-sharing, and compliance",
            "It entered into force in 2010 immediately after adoption"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Select ALL elements that belong to the legal framework for an effective EIA system:",
        options: [
            "Broad definition of the environment and 'effects'",
            "Duty to avoid, mitigate, or remedy adverse effects arising from an activity",
            "Requirement for an EIA report to specify mitigation measures the proponent intends to apply",
            "Procedural guidance on compliance and good practice in applying EIA arrangements"
        ],
        correct: [0, 2, 3]
    },
    {
        question: "The Rio Declaration on Environment and Development (1992) is a non-binding soft law instrument, while the Espoo Convention on Environmental Impact Assessment is a Transboundary Context (1991) is a binding international treaty relevant to EIA.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "Policy instruments can be aimed at various mechanisms. Select ALL that apply:",
        options: [
            "Available alternatives can be amended",
            "Between decisions within locations",
            "Impacts of alternatives can be changed",
            "Evaluation of outcomes can be influenced",
            "Policy instruments can only be used after a project is completed"
        ],
        correct: [0, 2, 3]
    },
    {
        question: "State True or False: A cluster of policies refers to one single policy instrument aimed at achieving multiple unrelated goals.",
        options: ["True", "False"],
        correct: 1
    },
    {
        question: "Select ALL governance approaches and policy instruments that can help mitigate Air Pollution:",
        options: [
            "Technology or emissions standards ('command and control')",
            "Planning regimes",
            "Market instruments",
            "Cooperative forums, including international agreements"
        ],
        correct: [0, 1, 2, 3]
    },
    {
        question: "Which of the following is an Advisory Air Quality Standard?",
        options: ["WHO Guideline Values", "US Standards", "EU Limit Values", "National Ambient Air Quality Standards under the Air (Prevention and Control of Pollution) Act, 1981"],
        correct: 0
    },

    // EIA Course - Week 4: Assignment 4
    {
        question: "Presence of E. coli in drinking water is a sign of:",
        options: ["Industrial contamination", "Pesticide contamination", "Faecal contamination and serious health risk", "High hardness"],
        correct: 2
    },
    {
        question: "State (True or False) Statement: The Water (Prevention and Control of Pollution) Act, 1974 is intended to provide for the Boards for prevention and control of water pollution and assigning them powers and functions for related matters.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "Under the Bonn Convention (CMS), which statement best reflects how EIA should be used to support conservation of migratory species?",
        options: [
            "EIA is used only after a project begins to document wildlife mortality",
            "EIA is irrelevant because CMS focuses only on listing species in appendices",
            "EIA should identify likely project impacts on migratory species, their key habitats, and migration routes/corridors, and propose mitigation alternatives",
            "EIA applies only to terrestrial species and not marine or avian migrants"
        ],
        correct: 2
    },
    {
        question: "Which Ramsar instrument most directly supports using EIA and SEA to anticipate and manage development impacts on wetlands?",
        options: [
            "Only the Ramsar 'history' page",
            "Pact Assessment Handbook / guidance on biodiversity-inclusive EIA & SEA",
            "A treaty rule that bans all development near wetlands",
            "None — Ramsar does not address impact assessment"
        ],
        correct: 1
    },
    {
        question: "Which statement best matches the EU Commission description of the MSFD's role for marine biodiversity?",
        options: [
            "It is mainly a fisheries quota law",
            "It is a voluntary guidance note with no legal force",
            "It is the first EU legislative instrument explicitly related to protecting marine biodiversity 'in its entirety'",
            "It applies only to rivers and lakes"
        ],
        correct: 2
    },
    {
        question: "State (True or False) Statement: Marine Protected Areas (MPAs) is a space in the ocean/coastal zone where human activities are more strictly regulated than surrounding waters for conservation purposes.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "The Noise Pollution (Regulation and Control) Rules, 2000 were issued under which parent law:",
        options: [
            "Water (Prevention and Control of Pollution) Act, 1974",
            "Air (Prevention and Control of Pollution) Act, 1981",
            "Environment (Protection) Act, 1986 (EPA)",
            "Wildlife (Protection) Act, 1972"
        ],
        correct: 2
    },
    {
        question: "State (True or False) Statement: The Rules of Environment (Protection) Act, 1986 were last amended in 2000.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State (True or False) Statement: Gross Ecosystem Product (GEP) includes ecosystem contributions such as provisioning goods and services, and commonly also regulating and non-material services (depending on the accounting framework).",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "Which law is commonly described as India's 'Umbrella' environmental legislation enabling wide rule-making for pollution control and environmental standards?",
        options: [
            "Forest (Conservation) Act, 1980",
            "Wild Life (Protection) Act, 1972",
            "Environment (Protection) Act, 1986 (EPA)",
            "Indian Forest Act, 1927"
        ],
        correct: 2
    },

    // EIA Course - Week 5: Assignment 5 (Score 0 - not submitted)
    {
        question: "In a Bank-financed Road project, national law allows construction after a simple approval, but the Environmental Assessment (EA) identifies high risk to sacred natural features and community cultural values. Under the World Bank Environmental and Social Framework (ESF) framing, the borrower should:",
        options: [
            "Follow national law only; Bank requirements do not apply if national law approves",
            "Align actions with national law and also meet Bank requirements for cultural heritage risk management (avoid/minimize/mitigate; stakeholder engagement; relevant plans/procedures)",
            "Ignore EA findings because the heritage is 'intangible'",
            "Move forward but keep findings confidential to avoid controversy"
        ],
        correct: 1
    },
    {
        question: "State (True or False) Statement: If a cultural site is not on an official national list/register, EA should automatically treat the area as 'no-risk.'",
        options: ["True", "False"],
        correct: 1
    },
    {
        question: "'Eminent domain' most accurately means:",
        options: [
            "Government power to regulate private property use without compensation",
            "Government power to take private property for public use with just compensation",
            "Private company power to buy any land at any price",
            "A court order to seize property only for criminal cases"
        ],
        correct: 1
    },
    {
        question: "State (True or False) Statement: If a household signs a compensation receipt, the impact cannot be considered economic displacement.",
        options: ["True", "False"],
        correct: 1
    },
    {
        question: "In Environmental Impact Assessment (EIA) and Environmental and Social Impact Assessment (ESIA) 'resettlement' most accurately refers to:",
        options: [
            "Any voluntary movement of people to a new city for jobs",
            "Temporary migration during construction works",
            "Physical relocation, loss of assets, or loss of access to livelihood and resources that results from project-related land acquisition",
            "Only rebuilding houses after a natural disaster"
        ],
        correct: 2
    },
    {
        question: "State (True or False) Statement: The Right to Fair Compensation and Transparency in Land Acquisition, Rehabilitation and Resettlement (RFCTLARR) Act, 2013 contains a special provision to safeguard food security that restricts acquisition of irrigated multi-cropped land.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "Under RFCTLARR Act, 2013, what is the purpose of the public hearing during Social Impact Assessment (SIA)?",
        options: [
            "To finalize compensation amounts",
            "To approve the technical design of the project",
            "To ascertain the views of affected families, which are recorded and included in the SIA report",
            "To issue the final land acquisition award"
        ],
        correct: 2
    },
    {
        question: "International Association for Impact Assessment (IAIA) 2015, Social Impact Assessment (SIA) guidance is mainly intended to help stakeholders:",
        options: [
            "Calculate air dispersion modelling in EIA",
            "Assess and manage the social impacts of projects as good practice SIA",
            "Set national land acquisition compensation rates",
            "Certify companies under ISO standards"
        ],
        correct: 1
    },
    {
        question: "According to the World Bank's Social Analysis Sourcebook, 'social risks' may include:",
        options: [
            "Only financial cost overruns",
            "Only impacts on air and water quality",
            "The possibility that a project may create, reinforce, or deepen inequality and social conflict",
            "Only natural disasters"
        ],
        correct: 2
    },
    {
        question: "Which source is an example of a professional advice note specifically about photography and photomontage for Landscape and Visual Impact Assessment (LVIA)?",
        options: [
            "Hong Kong EIAO Technical Memorandum Annex 10",
            "Hong Kong EIAO Technical Memorandum Annex 18",
            "The Landscape Institute's Technical Guidance Note (TGN) 06/19, 'Visual Representation of Development Proposals in LVIA'",
            "Hong Kong EPD EIAO Guidance Note No. 8"
        ],
        correct: 2
    },

    // EIA Course - Week 6: Assignment 6
    {
        question: "State (True or False) Statement: Ethical EIA is mainly required when technical impacts dominate, and ethical concerns are secondary.",
        options: ["True", "False"],
        correct: 1
    },
    {
        question: "What is the main purpose of EIA screening?",
        options: [
            "To prepare the final EIA report",
            "To decide whether an EIA is required, and sometimes what level of assessment is needed",
            "To approve the project automatically",
            "To replace public consultation"
        ],
        correct: 1
    },
    {
        question: "Which statement best describes the case-by-case approach to screening?",
        options: [
            "It relies only on fixed-size thresholds and standard lists",
            "It allows common sense and professional judgment to be applied",
            "It removes the need for decision-making discretion",
            "It is always faster and more predictable than threshold screening"
        ],
        correct: 1
    },
    {
        question: "Which action best improves transparency when uncertainty exists in impact prediction?",
        options: [
            "Avoid reporting uncertain results",
            "State key assumptions used in the prediction",
            "Present only a single 'most likely' value",
            "Replace predictions with opinions"
        ],
        correct: 1
    },
    {
        question: "Which description best defines a photomontage used in an environmental or visual impact assessment?",
        options: [
            "A hand-drawn sketch made without photographs",
            "A superimposed image of a proposed structure placed onto a real photograph to show how it may look in the landscape",
            "A satellite map used to calculate project cost",
            "A table that lists mitigation measures only"
        ],
        correct: 1
    },
    {
        question: "Threshold-based screening tends to increase consistency in which of the following?",
        options: [
            "Between locations",
            "Between decisions within locations",
            "Between project types"
        ],
        correct: 1
    },
    {
        question: "Which option best represents a non-acceptable environmental impact in an acceptability framework used in EIA?",
        options: [
            "Impacts that stay within an area's carrying capacity",
            "'Wise use' of natural resources",
            "Degradation of essential life-support systems and loss of biodiversity",
            "Reasonable sharing of costs and benefits among community groups"
        ],
        correct: 2
    },
    {
        question: "Which factor most directly supports a significance judgment based on measurable and verifiable information?",
        options: ["Political expectations", "Scientific evidence", "Public perception", "Past perceptions"],
        correct: 1
    },
    {
        question: "Cost-Benefit Analysis (CBA) can help judge whether a project or policy provides a net economic benefit or net economic cost to society.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "Which statement best describes a 'causal network' used in Environmental Impact Assessment (EIA)?",
        options: [
            "A list of environmental parameters without showing relationships",
            "A diagram that represents cause-and-effect relationships among project actions, environmental components, and impacts using nodes and links",
            "A financial model used to estimate project profitability",
            "A legal checklist used to approve projects"
        ],
        correct: 1
    },
    {
        question: "Which statement is most consistent with World Bank ESF language on cultural heritage?",
        options: [
            "Natural areas cannot be cultural heritage",
            "Natural areas with cultural and/or spiritual value (e.g., sacred groves, waterways, mountains) can fall within cultural heritage considerations",
            "Only monuments and museums count",
            "Cultural heritage is relevant only in urban projects"
        ],
        correct: 1
    },
    {
        question: "Which obligation most directly reflects the Convention's 'respect' principle during hostilities?",
        options: [
            "Mandatory relocation of all movable heritage to a third country",
            "Refraining from using cultural property for purposes likely to expose it to destruction/damage, and avoiding hostile acts against it (subject to narrow military necessity)",
            "Allowing attacks on cultural sites if they are privately owned",
            "Applying the rules only to World Heritage sites"
        ],
        correct: 1
    },
    {
        question: "Which statement best describes how a Biosphere Reserve is organized (relevant for EIA baseline and impact zoning)?",
        options: [
            "One uniform zone with a total ban on human activity",
            "Two zones: protected zone and industrial zone",
            "Three zones: core (strict protection), buffer (compatible activities), transition (sustainable livelihoods/economic activities)",
            "Only a protected 'core' exists; buffer/transition are not part of the reserve"
        ],
        correct: 2
    },
    {
        question: "What is the main purpose of those donor requirements in the context of FIA?",
        options: [
            "To speed up approvals by skipping baseline studies",
            "To focus only on financial viability",
            "To identify, avoid/minimize, and manage environmental impacts before funding/implementation decisions",
            "To apply only after a project is completed"
        ],
        correct: 2
    },
    {
        question: "Which statement best reflects how the Charter treats risk from tourism?",
        options: [
            "Tourism impacts are always positive for heritage",
            "Only built heritage is vulnerable to tourism",
            "Poorly managed or excessive tourism can threaten heritage integrity and can degrade host community culture/lifestyles",
            "Tourism risk is limited to visitor dissatisfaction"
        ],
        correct: 2
    },
    {
        question: "Which is an indicator often used to help identify a cultural keystone species in a community?",
        options: [
            "Highest chlorophyll content",
            "Strong presence in language, ceremonies, traditions, and everyday uses",
            "Fastest reproduction rate",
            "Largest geographic range"
        ],
        correct: 1
    },
    {
        question: "Local procurement most accurately refers to:",
        options: [
            "Buying only from the cheapest international suppliers",
            "Government-only purchasing of goods and works",
            "Government-only purchasing of goods and works"
        ],
        correct: 2
    },
    {
        question: "International Association for Impact Assessment (IAIA) Social Impact Assessment (SIA) guidance is a government law that legally mandates project approval decisions.",
        options: ["True", "False"],
        correct: 1
    },
    {
        question: "As per the IFC Performance Standard 6(PS6) the Impact assessment should include:",
        options: ["Direct Impacts", "Indirect Impacts", "Residual Impacts", "Cumulative Impacts"],
        correct: [0, 1, 2, 3]
    },
    {
        question: "The Equator Principles are best described as:",
        options: [
            "A government law that mandates EIA approval for every project",
            "A technical engineering standard for highway design",
            "A common baseline and risk management framework for financial institutions to manage environmental and social risks in project financing",
            "A UN treaty that all countries must follow"
        ],
        correct: 2
    },

    // EIA Course - Week 7: Assignment 7
    {
        question: "State True or False: Priority ecosystems are those for which changes due to a project are most likely to affect the well-being of the beneficiaries because they depend on them to a great extent and have limited alternatives.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: InVEST (Integrated Valuation of Environmental Services and Tradeoffs) is a suite model used to map and value natural goods and services that sustain and fulfill human life. It helps explore how changes in ecosystems can lead to changes in the flow of many different benefits to people.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "The important material information required for EIA purposes are:",
        options: [
            "Geology of the coastal zones (offshore as well as onshore including rock and other)",
            "Topography and bathymetry (underwater topography), and the type (mud, sand, gravel)",
            "Distribution of mobile and non-mobile sediments",
            "All of the above"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Seismic (benthic) habitat communities exhibit appreciable variations due to:",
        options: [
            "Substrate type",
            "Variation in water movement",
            "Differences in salinity and turbidity and Social Impact Assessment",
            "Temperature and water clarity",
            "Geothermal activity"
        ],
        correct: [0, 1, 2, 3, 4]
    },
    {
        question: "The Impacts of Urban Development are:",
        options: [
            "Run-Off",
            "Soil Erosion",
            "Nutrients and toxic pollutant loadings in estuaries and marine water (bioaccumulation, eutrophication)"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Impacts associated with dredging and disposal of dredged material include:",
        options: [
            "Increase in turbidity during works-acute physiological responses in some organisms",
            "Possible release of toxins and nutrients-Toxicity or eutrophication problems",
            "Physical damage to the dredged/disposal site, and associated habitat loss or disruption",
            "Problems with released material",
            "Deepening of inshore water-risk of shoreline erosion"
        ],
        correct: [0, 1, 2, 3, 4]
    },
    {
        question: "Match the following",
        matchData: {
            headers: ["Group A", "Group B"],
            rows: [
                { keyA: "P", valueA: "Noise", keyB: "I", valueB: "Revolves around the notion of quantifying and objectifying people's personal and subjective experience" },
                { keyA: "Q", valueA: "Noise Impact Assessment", keyB: "II", valueB: "Refers to how quickly the air vibrates" },
                { keyA: "R", valueA: "Sound Frequency", keyB: "III", valueB: "The lowest frequency audible to humans is essentially an unwanted sound" },
                { keyA: "S", valueA: "Audible Frequencies", keyB: "IV", valueB: "Is essentially an unwanted sound" }
            ]
        },
        options: ["P-I, Q-II, R-III, S-IV", "P-II, Q-I, R-IV, S-I", "P-IV, Q-I, R-II, S-I", "P-IV, Q-II, R-I, S-III"],
        correct: 3
    },
    {
        question: "Factors influencing Noise Impacts are:",
        options: [
            "Level of Sound",
            "Context of Location",
            "Distance from a sound Source",
            "Presence of Obstructions — example: building and trees"
        ],
        correct: [0, 1, 2, 3]
    },
    {
        question: "On Rail and Tramway networks, the pertinent factors are:",
        options: [
            "Line capacity (single or dual)",
            "Station capacity (Stairwell, platform width, etc.)",
            "Platform length",
            "Rolling stock passenger capacity"
        ],
        correct: [0, 1, 2, 3]
    },
    {
        question: "Considerations for the development of cycling and walking facilities include:",
        options: [
            "Pavement/sidewalk width",
            "Network standards",
            "Destinations",
            "Incorporation of existing routes"
        ],
        correct: [0, 1, 2, 3]
    },

    // EIA Course - Week 8: Assignment 8
    {
        question: "State True or False: As per the European landscape convention landscape is defined as a zone or area as perceived by local people or visitors whose visual features and character are the result of the action of natural and/or cultural (that is human) factors.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "The factors that contribute to the Landscape for Natural Factors are:",
        options: ["Geology", "Landforms", "Hydrology", "Air and Climate"],
        correct: [0, 1, 2, 3]
    },
    {
        question: "Field Survey Techniques: Augering — is most frequently used in river valleys where deposition has covered the land surface.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "Field Survey Techniques: The Test Pitting method is:",
        options: [
            "Hand excavation by creating small pits of planned sizes",
            "Test pits can be of different sizes as per requirements",
            "Machine trenching can also be done"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "The Impact of Urban Development are:",
        options: [
            "Run-Off",
            "Soil Erosion",
            "Nutrients and toxic pollutant loadings in estuaries and marine water (bioaccumulation, eutrophication)"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Steps of Human Health Risk Assessment are:",
        options: [
            "Hazard Identification",
            "Dose-Response Assessment",
            "Dose-Response Assessment",
            "Deepening of inshore water-risk of shoreline erosion"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "State True or False: As per Wolf, 1974 Social Impact Assessment (SIA) is defined as the Estimating and appraising of the consequences of a society organised and changed by the large-scale application of high-technology.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "Methods most frequently used for Measuring wider Economic Impact for the Multiplier Approach are:",
        options: [
            "Economic base Multiplier Model",
            "The Input-Output Model",
            "The Keynesian Multiplier"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "State True or False: Social cohesion refers to people's sense of belonging to a community, their satisfaction with life in the community and whether or not the community is considered a social asset.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "The Significance of Population changes are:",
        options: [
            "The existing population size and structure in the impact area",
            "The geographical distribution of the immigrant population",
            "The timing of the population changes"
        ],
        correct: [0, 1, 2]
    },

    // EIA Course - Week 9: Assignment 9
    {
        question: "State True or False: Primary Zone (Zone of direct impact) — Areas where project activities and facilities are located, including access routes, water and power supply networks, supply chains, and employee accommodation.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "The critical purpose of a comprehensive Baseline is:",
        options: [
            "Environmental and social impacts",
            "Risk and opportunity",
            "Determine eligibility for compensation and resettlement housing",
            "Monitoring environment of RAP",
            "Preparation of environmental and social management plans"
        ],
        correct: [0, 1, 2, 3, 4]
    },
    {
        question: "Life cycle assessment 1st phase impact means:",
        options: [
            "Where and how original materials are produced, processed, and manufactured",
            "How they are packaged and manufactured",
            "How they are used"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "State True or False: The image depicts a General Life cycle flow diagram.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: By Hazardous events, we mean where humans or other species are exposed to a hazard at high levels and harm to humans or the environment in a very quick occurs very quickly.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "Steps for Risk Assessment are:",
        options: [
            "Identify the hazard (Things that could go wrong)",
            "Identify the consequences (if things go wrong hazard is realised)",
            "Determine the likelihood that things will go wrong (including the nature and extent of uncertainties)",
            "Establish acceptability of Risk level (compare to acceptability criteria)"
        ],
        correct: [0, 1, 2, 3]
    },
    {
        question: "State True or False: The Purpose of Cumulative Assessment (TA) is to understand the incremental contribution of the project together with effects from other past, present, and reasonably foreseeable future activities.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: Inter-Project Effects: These effects occur between different environmental topics within the same proposal, as a result of that development's direct effects.",
        options: ["True", "False"],
        correct: 1
    },
    {
        question: "State True or False: As per the World Bank Operational Manual, an Environmental Management Plan (EMP) is the measures to be taken during the implementation and operation of a project to eliminate or offset adverse environmental impacts, or to reduce them to acceptable levels.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: The Equator Principle provides a financial industry benchmark for determining ways to assess and manage social and environmental risk.",
        options: ["True", "False"],
        correct: 0
    },

    // EIA Course - Week 10: Assignment 10
    {
        question: "State True or False: As per Therivel 2010 Strategic Environmental Assessment (SEA) is defined as a process that aims to integrates environmental and sustainability considerations in strategic decision-making.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "The following steps of the Strategic Environmental Assessment (SEA) process are written in random order. Arrange them in the correct order",
        matchData: {
            headers: ["Step", "Description"],
            rows: [
                { keyA: "I", valueA: "Developing and refining alternatives and assessing effects", keyB: "", valueB: "" },
                { keyA: "II", valueA: "Prepare the sustainability appraisal report", keyB: "", valueB: "" },
                { keyA: "III", valueA: "Seek representations on the sustainability appraisal report from consultation bodies and the public", keyB: "", valueB: "" },
                { keyA: "IV", valueA: "Setting the context and objectives, establishing the baseline, and deciding on the scope.", keyB: "", valueB: "" }
            ]
        },
        options: ["I, III, IV", "III, IV, II", "IV, I, III, II", "IV, I, II, III"],
        correct: 2
    },
    {
        question: "Which of the following aspects are considered for EIA review?",
        options: [
            "Compliance with Terms of Reference",
            "Information is correct and technically sound",
            "Account taken of public comments",
            "Complete and satisfactory statement of key findings"
        ],
        correct: [0, 1, 2, 3]
    },
    {
        question: "Match Group I with the description given in Group II",
        matchData: {
            headers: ["Group I", "Group II"],
            rows: [
                { keyA: "P", valueA: "Introduction", keyB: "I", valueB: "Details of Envisaged Environmental impacts, Measures for monitoring and/or offsetting adverse impacts" },
                { keyA: "Q", valueA: "Project Description", keyB: "II", valueB: "Study area, period, components & methodology; Base/domain of baseline for selected environmental components" },
                { keyA: "R", valueA: "Description of the Environment", keyB: "III", valueB: "Purpose of the project, Identification of project proponent, Brief description of nature, size, location of the project" },
                { keyA: "S", valueA: "Anticipated Environmental Impacts & Mitigation Measures", keyB: "IV", valueB: "A condensed description of those aspects of the project that are likely to cause environmental effects" }
            ]
        },
        options: ["P-II, Q-II, R-III, S-IV", "P-I, Q-IV, R-III, S-II", "P-III, Q-IV, R-II, S-I", "P-I, Q-II, R-III, S-IV"],
        correct: 2
    },
    {
        question: "Match Group I with the description given in Group II",
        matchData: {
            headers: ["Group I", "Group II"],
            rows: [
                { keyA: "P", valueA: "Analysis of Alternatives (Technology & Site)", keyB: "I", valueB: "Public Consultation, Risk Assessment, SIA, Action Plans" },
                { keyA: "Q", valueA: "Environmental Monitoring Program", keyB: "II", valueB: "Improvements in the physical infrastructure" },
                { keyA: "R", valueA: "Additional Studies", keyB: "III", valueB: "Technical aspects of monitoring the effectiveness of mitigation measures" },
                { keyA: "S", valueA: "Project Benefits", keyB: "IV", valueB: "Description of each alternative, Summary of adverse impacts of each alternative, Mitigation measures proposed for each alternative, and Selection of alternative" }
            ]
        },
        options: ["P-II, Q-I, R-III, S-IV", "P-I, Q-IV, R-III, S-II", "P-III, Q-IV, R-II, S-I", "P-IV, Q-II, R-I, S-III"],
        correct: 3
    },
    {
        question: "State True or False: Railway projects come under the purview of EIA as per the EIA notification 2006.",
        options: ["True", "False"],
        correct: 1
    },
    {
        question: "State True or False: Since Water Aerodrome is an enterprise area for the purpose of EIA, the Case Study Method was also used in the EIA for the project Development of Water Aerodrome, Andaman & Nicobar.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: Ecosystem services has been covered in the project Development of Water Aerodrome, Andaman & Nicobar.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: Island Coastal Regulation Zone (ICRZ) maps were prepared on a 1:4000 scale for the project Development of Water Aerodrome, Andaman & Nicobar.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "What does IPZ in terms of Environmental Impact Assessment (EIA) stand for?",
        options: ["Industries Project Zone", "Industrial Park Zone", "Island Protection Zone", "Island Place Zone"],
        correct: 2
    },
     {
        question: "State True or False: Primary Cause - (Loss of direct impact) - Waste from project activities and facilities is located, transported and treated to avoid, water and power supply, waste water, supply chains, and employee accommodation.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "The critical purpose of a comprehensive Baseline is:",
        options: [
            "Environmental and social impacts",
            "Risk and opportunity",
            "Preparation of EIA for compensation and resettlement planning",
            "Monitoring environment of RAP",
            "Preparation of environmental and social management plans"
        ],
        correct: [ 0 , 1, 2, 3]
    },
    {
        question: "Life cycle assessment: Upstream impacts include:",
        options: [
            "How and how many materials are produced, processed, and manufactured.",
            "How they are used.",
            "How they are packaged and manufactured."
        ],
        correct: 0
    },
    {
        question: "State True or False: The image depicts a General Life cycle flow diagram.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: By hazardous events, we mean when humans or other species are exposed to a hazard at high levels that may be harmful to the environment or to people and cause severe injury.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: The Purpose of Cumulative Assessment (CIA) is to consider the incremental contribution of the project in combination with other past, present and reasonably foreseeable future actions.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: Basin-Project Effects: These effects occur between different environmental topics within the same region as a result of the development’s direct effects.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: As per the World Bank Operational Manual, an Environmental Management Plan (EMP) is a tool to consider the implementation, and operation of a project to eliminate or offset adverse environmental impacts, or to mitigate them to acceptable levels.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: The Equator Principle provides a financial industry benchmark for determining ways to assess and manage social and environmental risks in project financing.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: As per Thermal 2010 Strategic Environmental Assessment (SEA) is defined as a process that aims to integrate environmental and sustainability considerations in strategic decision-making.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: Railway projects come under the purview of EIA as per the EIA notification 2006.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: Since Water Aerodrome is an eco-sensitive area, for the purpose of the EIA, the Case Study Method was not used in the EIA, for the project Development of Water Aerodrome, Andaman & Nicobar.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: Erosion and siltation have been caused in the project Development of Water Aerodrome, Andaman & Nicobar.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "State True or False: Island Coastal Regulation Zone (ICRZ) maps were prepared on a 1:4000 scale for the project Development of Water Aerodrome, Andaman & Nicobar.",
        options: ["True", "False"],
        correct: 0
    },
    {
        question: "What does IPZ in terms of Environmental Impact Assessment (EIA) stands for?",
        options: [
            "Industries Project Zone.",
            "Industrial Park Zone.",
            "Island Protection Zone",
            "Island Place Zone"
        ],
        correct: 2
    }
];

        let currentQuestion = 0;
        let score = 0;
        let userAnswers = [];
        let answerSubmitted = [];
        let quizQuestions = [];

        function shuffleArray(array) {
            const shuffled = [...array];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            return shuffled;
        }

        function startQuiz(shuffle = false) {
            const shouldShuffleOptions = document.getElementById('shuffleOptionsCheck') && document.getElementById('shuffleOptionsCheck').checked;

            // Deep clone to prevent modifying the original structure
            quizQuestions = JSON.parse(JSON.stringify(quizData));

            if (shuffle) {
                quizQuestions = shuffleArray(quizQuestions);
            }
            
            if (shouldShuffleOptions) {
                quizQuestions.forEach(q => {
                    const isMultiple = Array.isArray(q.correct);
                    let originalCorrectTexts = isMultiple ? q.correct.map(idx => q.options[idx]) : [q.options[q.correct]];
                    q.options = shuffleArray(q.options);
                    if (isMultiple) {
                        q.correct = originalCorrectTexts.map(text => q.options.indexOf(text));
                    } else {
                        q.correct = q.options.indexOf(originalCorrectTexts[0]);
                    }
                });
            }
            
            document.getElementById('startScreen').style.display = 'none';
            document.getElementById('quizScreen').style.display = 'block';
            loadQuestion();
        }

        function loadQuestion() {
            const question = quizQuestions[currentQuestion];
            const questionTextEl = document.getElementById('questionText');
            if (question.matchData) {
                let tableHTML = `<div class="match-question-title">${question.question}</div>`;
                tableHTML += `<table class="match-table">`;
                tableHTML += `<thead><tr><th colspan="2">${question.matchData.headers[0]}</th><th colspan="2">${question.matchData.headers[1]}</th></tr></thead>`;
                tableHTML += `<tbody>`;
                question.matchData.rows.forEach(row => {
                    tableHTML += `<tr>`;
                    if (row.keyA) tableHTML += `<td class="match-key">${row.keyA}</td>`;
                    tableHTML += `<td class="match-value" ${!row.keyA ? 'colspan="2"' : ''}>${row.valueA}</td>`;
                    if (row.keyB) tableHTML += `<td class="match-key">${row.keyB}</td>`;
                    tableHTML += `<td class="match-value" ${!row.keyB ? 'colspan="2"' : ''}>${row.valueB}</td>`;
                    tableHTML += `</tr>`;
                });
                tableHTML += `</tbody></table>`;
                questionTextEl.innerHTML = tableHTML;
            } else {
                questionTextEl.textContent = question.question;
            }
            document.getElementById('questionNumber').textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
            document.getElementById('score').textContent = `Score: ${score}`;
            
            const optionsContainer = document.getElementById('optionsContainer');
            optionsContainer.innerHTML = '';
            
            const isMultiple = Array.isArray(question.correct);
            
            question.options.forEach((option, index) => {
                const optionDiv = document.createElement('div');
                optionDiv.className = 'option';
                optionDiv.textContent = option;
                
                if (answerSubmitted[currentQuestion]) {
                    optionDiv.classList.add('disabled');
                    
                    if (isMultiple) {
                        const isCorrect = question.correct.includes(index);
                        const isSelected = userAnswers[currentQuestion] && userAnswers[currentQuestion].includes(index);
                        if (isCorrect) optionDiv.classList.add('correct');
                        if (isSelected && !isCorrect) optionDiv.classList.add('incorrect');
                    } else {
                        if (index === question.correct) {
                            optionDiv.classList.add('correct');
                        } else if (index === userAnswers[currentQuestion]) {
                            optionDiv.classList.add('incorrect');
                        }
                    }
                } else {
                    optionDiv.onclick = () => selectOption(index);
                    if (isMultiple) {
                        if (userAnswers[currentQuestion] && userAnswers[currentQuestion].includes(index)) {
                            optionDiv.classList.add('selected');
                        }
                    } else {
                        if (userAnswers[currentQuestion] === index) {
                            optionDiv.classList.add('selected');
                        }
                    }
                }
                
                optionsContainer.appendChild(optionDiv);
            });

            if (answerSubmitted[currentQuestion]) {
                showFeedback();
                document.getElementById('submitBtn').style.display = 'none';
                document.getElementById('nextBtn').style.display = 'block';
            } else {
                hideFeedback();
                document.getElementById('submitBtn').style.display = 'block';
                document.getElementById('nextBtn').style.display = 'block';
            }

            updateProgressBar();
            updateNavigationButtons();
        }

        function selectOption(index) {
            if (answerSubmitted[currentQuestion]) return;
            
            const question = quizQuestions[currentQuestion];
            const isMultiple = Array.isArray(question.correct);

            if (isMultiple) {
                if (!userAnswers[currentQuestion]) {
                    userAnswers[currentQuestion] = [];
                }
                const selectedIndex = userAnswers[currentQuestion].indexOf(index);
                if (selectedIndex > -1) {
                    userAnswers[currentQuestion].splice(selectedIndex, 1);
                } else {
                    userAnswers[currentQuestion].push(index);
                }
                
                const options = document.querySelectorAll('.option');
                options.forEach((opt, i) => {
                    if (userAnswers[currentQuestion].includes(i)) {
                        opt.classList.add('selected');
                    } else {
                        opt.classList.remove('selected');
                    }
                });
            } else {
                userAnswers[currentQuestion] = index;
                
                const options = document.querySelectorAll('.option');
                options.forEach((opt, i) => {
                    if (i === index) {
                        opt.classList.add('selected');
                    } else {
                        opt.classList.remove('selected');
                    }
                });
            }
        }
        
        function submitAnswer() {
            const question = quizQuestions[currentQuestion];
            const isMultiple = Array.isArray(question.correct);
            
            if (userAnswers[currentQuestion] === undefined || (isMultiple && userAnswers[currentQuestion].length === 0)) {
                alert('Please select an answer first!');
                return;
            }
            
            answerSubmitted[currentQuestion] = true;
            
            const options = document.querySelectorAll('.option');
            let isAllCorrect = false;
            
            if (isMultiple) {
                const userAnsArr = userAnswers[currentQuestion];
                if (userAnsArr.length === question.correct.length && userAnsArr.every(val => question.correct.includes(val))) {
                    isAllCorrect = true;
                }
            } else {
                if (userAnswers[currentQuestion] === question.correct) {
                    isAllCorrect = true;
                }
            }
            
            options.forEach((opt, i) => {
                opt.classList.remove('selected');
                opt.classList.add('disabled');
                opt.onclick = null;
                
                const isCorrect = isMultiple ? question.correct.includes(i) : (i === question.correct);
                const isSelected = isMultiple ? userAnswers[currentQuestion].includes(i) : (i === userAnswers[currentQuestion]);
                
                if (isCorrect) opt.classList.add('correct');
                if (isSelected && !isCorrect) opt.classList.add('incorrect');
            });
            
            if (isAllCorrect) {
                score++;
                document.getElementById('score').textContent = `Score: ${score}`;
            }
            
            document.getElementById('submitBtn').style.display = 'none';
            document.getElementById('nextBtn').style.display = 'block';
            
            showFeedback();
        }

        function showFeedback() {
            const question = quizQuestions[currentQuestion];
            const isMultiple = Array.isArray(question.correct);
            const feedbackContainer = document.getElementById('feedbackContainer');
            const feedbackMessage = document.getElementById('feedbackMessage');
            const showAnswerBtn = document.getElementById('showAnswerBtn');
            const correctAnswerText = document.getElementById('correctAnswerText');
            
            feedbackContainer.classList.remove('correct-feedback', 'incorrect-feedback');
            feedbackContainer.classList.add('show');
            
            let isAllCorrect = false;
            
            if (isMultiple) {
                const userAnsArr = userAnswers[currentQuestion] || [];
                if (userAnsArr.length === question.correct.length && userAnsArr.every(val => question.correct.includes(val))) {
                    isAllCorrect = true;
                }
            } else {
                if (userAnswers[currentQuestion] === question.correct) {
                    isAllCorrect = true;
                }
            }
            
            if (isAllCorrect) {
                feedbackContainer.classList.add('correct-feedback');
                feedbackMessage.textContent = '✓ Correct! Well done!';
                showAnswerBtn.style.display = 'none';
                correctAnswerText.classList.remove('show');
            } else {
                feedbackContainer.classList.add('incorrect-feedback');
                feedbackMessage.textContent = '✗ Incorrect!';
                showAnswerBtn.style.display = 'block';
                correctAnswerText.classList.remove('show');
            }
        }

        function hideFeedback() {
            const feedbackContainer = document.getElementById('feedbackContainer');
            feedbackContainer.classList.remove('show');
        }

        function showCorrectAnswer() {
            const question = quizQuestions[currentQuestion];
            const isMultiple = Array.isArray(question.correct);
            const correctAnswerText = document.getElementById('correctAnswerText');
            
            if (isMultiple) {
                const correctOptions = question.correct.map(idx => question.options[idx]).join(', ');
                correctAnswerText.textContent = `Correct Answers: ${correctOptions}`;
            } else {
                correctAnswerText.textContent = `Correct Answer: ${question.options[question.correct]}`;
            }
            correctAnswerText.classList.add('show');
        }

        function nextQuestion() {
            if (currentQuestion < quizQuestions.length - 1) {
                currentQuestion++;
                loadQuestion();
            } else {
                showResults();
            }
        }

        function previousQuestion() {
            if (currentQuestion > 0) {
                currentQuestion--;
                loadQuestion();
            }
        }

        function updateProgressBar() {
            const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
            document.getElementById('progressBar').style.width = progress + '%';
        }

        function updateNavigationButtons() {
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            prevBtn.style.visibility = currentQuestion === 0 ? 'hidden' : 'visible';
            nextBtn.textContent = currentQuestion === quizQuestions.length - 1 ? 'Finish' : 'Next';
        }

        function showResults() {
            score = 0;
            userAnswers.forEach((answer, index) => {
                const q = quizQuestions[index];
                const isMultiple = Array.isArray(q.correct);
                if (isMultiple) {
                    if (Array.isArray(answer) && answer.length === q.correct.length && answer.every(val => q.correct.includes(val))) {
                        score++;
                    }
                } else {
                    if (answer === q.correct) {
                        score++;
                    }
                }
            });

            const percentage = (score / quizQuestions.length) * 100;
            const incorrect = quizQuestions.length - score;

            document.getElementById('quizScreen').style.display = 'none';
            document.getElementById('resultsScreen').style.display = 'block';
            document.getElementById('finalScore').textContent = score;
            document.getElementById('correctCount').textContent = score;
            document.getElementById('incorrectCount').textContent = incorrect;
            document.getElementById('percentage').textContent = percentage.toFixed(1);

            let message = '';
            if (percentage >= 90) {
                message = '🌟 Excellent! Outstanding performance!';
            } else if (percentage >= 70) {
                message = '👍 Great job! Well done!';
            } else if (percentage >= 50) {
                message = '👌 Good effort! Keep learning!';
            } else {
                message = '📚 Keep practicing! You can do better!';
            }
            document.getElementById('resultsMessage').textContent = message;
        }

        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            userAnswers = [];
            answerSubmitted = [];
            quizQuestions = [];
            document.getElementById('resultsScreen').style.display = 'none';
            document.getElementById('startScreen').style.display = 'block';
        }

function addCredit() {
    const container = document.createElement('div');
    container.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        z-index: 1000;
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 6px;
    `;

    const popup = document.createElement('div');
    popup.style.cssText = `
        display: flex;
        flex-direction: row;
        gap: 15px;
        background: rgba(255, 255, 255, 0.2);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        padding: 8px 16px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.3);
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        transition: background-color 0.3s, border-color 0.3s;
    `;

    // SVG icons block
    popup.innerHTML = `
        <a href="https://www.instagram.com/this_side_hp/" target="_blank" style="color: #E1306C; text-decoration: none; display: flex; align-items: center; justify-content: center; font-size: 24px;" title="Instagram">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
        </a>
        <a href="https://www.linkedin.com/in/himanshu-prajapati-728aa0201/" target="_blank" style="color: #0077B5; text-decoration: none; display: flex; align-items: center; justify-content: center; font-size: 24px;" title="LinkedIn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
        </a>
    `;

    const creditBtn = document.createElement('div');
    creditBtn.innerHTML = 'Made by Himanshu';
    creditBtn.style.cssText = `
        font-size: 18px;         
        font-weight: 500;
        font-style: italic;
        padding: 8px 16px;
        border-radius: 10px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        cursor: default;
        transition: background-color 0.3s, border-color 0.3s;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    `;

    container.appendChild(popup);
    container.appendChild(creditBtn);
    document.body.appendChild(container);

    // Style overrides for morning theme text
    const updateThemeStyles = () => {
        if (document.body.classList.contains('theme-morning')) {
            creditBtn.style.color = '#333';
            creditBtn.style.backgroundColor = 'rgba(235, 245, 250, 0.9)';
            creditBtn.style.borderColor = 'rgba(255, 255, 255, 0.5)';
            popup.style.background = 'rgba(235, 245, 250, 0.9)';
            popup.style.borderColor = 'rgba(255, 255, 255, 0.5)';
        } else {
            creditBtn.style.color = '#fff';
            creditBtn.style.backgroundColor = 'rgba(0, 0, 0, 0.4)';
            creditBtn.style.borderColor = 'rgba(255, 255, 255, 0.2)';
            popup.style.background = 'rgba(0, 0, 0, 0.3)';
            popup.style.borderColor = 'rgba(255, 255, 255, 0.2)';
        }
    };

    const observer = new MutationObserver(updateThemeStyles);
    observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    
    // Initial check
    updateThemeStyles();
}

restartQuiz();
addCredit();

function toggleTheme() {
    const body = document.body;
    const btn = document.getElementById('theme-toggle');
    body.classList.toggle('theme-morning');
    
    if (body.classList.contains('theme-morning')) {
        btn.textContent = '🌙';
    } else {
        btn.textContent = '🌞';
    }
}