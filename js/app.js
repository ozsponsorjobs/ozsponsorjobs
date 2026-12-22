/**
 * OZ Sponsor Jobs - Core JavaScript Application
 * High-performance search, filtering, and responsive controls
 */

// Sample Australian Visa Sponsorship jobs
const JOBS_DATA = [
  {
    "id": "jooble--542720976015698562",
    "title": "Senior Mechanical Design Engineer - Automotive, Machined Parts and GD&T",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$197,600 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "321212",
    "posted": "2026-12-22",
    "slug": "sydney-senior-mechanical-design-engineer-automotive-machined-parts-and-gdt-482-186-sponsorship",
    "url": "jobs/sydney-senior-mechanical-design-engineer-automotive-machined-parts-and-gdt-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-542720976015698562",
    "description": " Automotive design leads with 8+ years at OEMs or Tier 1 suppliers create original CNC part packages for a client project, and no AI experience is required. What makes this version automotive is the background it asks fo..."
  },
  {
    "id": "adzuna-6015970615",
    "title": "Retail Pharmacist / Pharmacist (Intern)",
    "company": "Workforce Partners",
    "logoInitial": "W",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251513",
    "posted": "2026-12-22",
    "slug": "sydney-retail-pharmacist-pharmacist-intern-482-186-sponsorship",
    "url": "jobs/sydney-retail-pharmacist-pharmacist-intern-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6015970615?utm_medium=api&utm_source=13c876f1",
    "description": "Our client is seeking to employ a Pharmacist / Pharmacist Intern to join their team at their pharmacy located in Deception Bay, Queensland 4508. This is a full time position and not suitable for a locum pharmacist. As on..."
  },
  {
    "id": "jooble--6470056902581792841",
    "title": "Content Marketing Manager",
    "company": "Buildkite",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "131112",
    "posted": "2026-12-21",
    "slug": "sydney-content-marketing-manager-482-186-sponsorship",
    "url": "jobs/sydney-content-marketing-manager-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-6470056902581792841",
    "description": " About Buildkite \r\n Buildkite's CI platform is trusted by the world's leading engineering teams, helping ship software used by more than 1 billion people every day. Companies including Canva, Meta, Mistral AI, and NVIDIA..."
  },
  {
    "id": "adzuna-6011913976",
    "title": "Intern - Project Engineer",
    "company": "GE Vernova",
    "logoInitial": "G",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-20",
    "slug": "melbourne-intern-project-engineer-482-186-sponsorship",
    "url": "jobs/melbourne-intern-project-engineer-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6011913976?utm_medium=api&utm_source=13c876f1",
    "description": "Job Description Summary The intern will mainly assist with Wind Farm project engineering coordination, support Civil and Electrical Balance of Plant (BoP) activities, and help with grid testing and commissioning coordina..."
  },
  {
    "id": "jooble-3239226398031033595",
    "title": "Senior Digital Performance Analyst, Digital Platforms",
    "company": "Tesla",
    "logoInitial": "T",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-20",
    "slug": "sydney-senior-digital-performance-analyst-digital-platforms-482-186-sponsorship",
    "url": "jobs/sydney-senior-digital-performance-analyst-digital-platforms-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/3239226398031033595",
    "description": " What To Expect \r\n Data is deeply embedded in the product, engineering, quality, and customer experience culture at Tesla. \r\n This role will collaborate across Demand Generation, Marketing, Web Development, Software, and..."
  },
  {
    "id": "jooble-2192502334746196570",
    "title": "Automotive Design Lead, Machined Parts and GD&T",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$197,600 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-20",
    "slug": "sydney-automotive-design-lead-machined-parts-and-gdt-482-186-sponsorship",
    "url": "jobs/sydney-automotive-design-lead-machined-parts-and-gdt-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/2192502334746196570",
    "description": " Automotive design leads with 8+ years at OEMs or Tier 1 suppliers create original CNC part packages for a client project, and no AI experience is required. What makes this version automotive is the background it asks fo..."
  },
  {
    "id": "jooble-2819153141451547399",
    "title": "Senior Mechanical Design Engineer - Consumer Electronics",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$197,600 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "321212",
    "posted": "2026-12-20",
    "slug": "sydney-senior-mechanical-design-engineer-consumer-electronics-482-186-sponsorship",
    "url": "jobs/sydney-senior-mechanical-design-engineer-consumer-electronics-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/2819153141451547399",
    "description": " Senior mechanical design engineers from the automotive industry create original CNC part packages for a client project, with no AI experience needed. Although the title says consumer electronics, the listing asks for au..."
  },
  {
    "id": "jooble--5488069981486512254",
    "title": "Senior Mechanical Design Engineer, Robotics Machined Components",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$197,600 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "321212",
    "posted": "2026-12-20",
    "slug": "sydney-senior-mechanical-design-engineer-robotics-machined-components-482-186-sponsorship",
    "url": "jobs/sydney-senior-mechanical-design-engineer-robotics-machined-components-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-5488069981486512254",
    "description": " Experienced mechanical engineers from robotics design original CNC part packages for a client's robotics project; AI experience is not required. Every package is a new, difficult machined component supported by a GD&T d..."
  },
  {
    "id": "jooble--6568826386166276825",
    "title": "Aerospace Design Lead - Machined Parts and GD&T",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$197,600 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-20",
    "slug": "sydney-aerospace-design-lead-machined-parts-and-gdt-482-186-sponsorship",
    "url": "jobs/sydney-aerospace-design-lead-machined-parts-and-gdt-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-6568826386166276825",
    "description": " Senior aerospace design engineers create original CNC part packages for micro1's AI client, with no AI background needed. Each package is a new, hard-to-machine part for airframe, engine or space hardware, drawn with fu..."
  },
  {
    "id": "adzuna-6011406988",
    "title": "Intern - Project Engineer",
    "company": "GE Vernova",
    "logoInitial": "G",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-20",
    "slug": "sydney-intern-project-engineer-482-186-sponsorship",
    "url": "jobs/sydney-intern-project-engineer-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6011406988?utm_medium=api&utm_source=13c876f1",
    "description": "Job Description Summary The intern will mainly assist with Wind Farm project engineering coordination, support Civil and Electrical Balance of Plant (BoP) activities, and help with grid testing and commissioning coordina..."
  },
  {
    "id": "adzuna-6011402898",
    "title": "Care Manager / Senior Registered Nurse – Dubbo, NSW",
    "company": "Catholic Healthcare",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-20",
    "slug": "sydney-care-manager-senior-registered-nurse-dubbo-nsw-482-186-sponsorship",
    "url": "jobs/sydney-care-manager-senior-registered-nurse-dubbo-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6011402898?utm_medium=api&utm_source=13c876f1",
    "description": "Position: Care Manager / Senior Registered Nurse Employer: Catholic Healthcare Limited Location: Holy Spirit Dubbo Salary: $65.20 – $69.30 per hour  superannuation (about $128,800 – $137,000 per year, based on 38 hours a..."
  },
  {
    "id": "adzuna-6011293158",
    "title": "Finance Manager | Manufacturing | $150-170kSuper",
    "company": "Macias Consulting Pty Ltd",
    "logoInitial": "M",
    "location": "Perth, WA",
    "state": "WA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$150,000 - $170,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-20",
    "slug": "perth-finance-manager-manufacturing-150-170ksuper-482-494-sponsorship",
    "url": "jobs/perth-finance-manager-manufacturing-150-170ksuper-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6011293158?utm_medium=api&utm_source=13c876f1",
    "description": "Your New Company Mature private manufacturing company with exceptional bespoke capability that has consistently grown for over 2 decades and recently taken on new investors to supercharge expansion within Australia. Inve..."
  },
  {
    "id": "adzuna-6009993628",
    "title": "Senior Associate, Migration Services",
    "company": "BDO",
    "logoInitial": "B",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-19",
    "slug": "melbourne-senior-associate-migration-services-482-186-sponsorship",
    "url": "jobs/melbourne-senior-associate-migration-services-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6009993628?utm_medium=api&utm_source=13c876f1",
    "description": "We’re BDO, a global professional services firm connected to local markets. Our people work together to provide specialist expertise, helping businesses achieve their goals. We inspire others, to go further. We create tog..."
  },
  {
    "id": "adzuna-6009484916",
    "title": "Urgent Care Registrar - New Zealand North Island",
    "company": "Skilled Medical",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-18",
    "slug": "sydney-urgent-care-registrar-new-zealand-north-island-482-186-sponsorship",
    "url": "jobs/sydney-urgent-care-registrar-new-zealand-north-island-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/land/ad/6009484916?se=qvKLnlL88RGfLuwQO5t2CQ&utm_medium=api&utm_source=13c876f1&v=3F3F0050F210691A2F49FA8AF73A53B58ECAE2F4",
    "description": "The Position We are looking for doctors at PGY3 level on commencement to work in an Urgent Care Clinic on the north island of New Zealand. This exciting role in based in a UCC that operates 24/7 in the Greater Wellington..."
  },
  {
    "id": "adzuna-6009085099",
    "title": "Personal Care Worker",
    "company": "Australian Sponsor",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "423111",
    "posted": "2026-12-18",
    "slug": "sydney-personal-care-worker-482-186-sponsorship",
    "url": "jobs/sydney-personal-care-worker-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6009085099?utm_medium=api&utm_source=13c876f1",
    "description": "Personal Care Worker Churches of Christ | Warwick Aged Care Service Permanent Part-Time | Minimum 30 hrs per/fn | Additional shifts available About the Opportunity As a Personal Care Worker at Warwick Aged Care Service, ..."
  },
  {
    "id": "adzuna-6008770670",
    "title": "Speech Pathologist Melbourne, Sydney, Perth, Regional QLD, Regional NSW",
    "company": "Rhian Long",
    "logoInitial": "R",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$95,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-18",
    "slug": "sydney-speech-pathologist-melbourne-sydney-perth-regional-qld-regional-nsw-482-186-sponsorship",
    "url": "jobs/sydney-speech-pathologist-melbourne-sydney-perth-regional-qld-regional-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6008770670?utm_medium=api&utm_source=13c876f1",
    "description": "We are partnering with multiple growing NDIS allied health providers with clinics across Australia. As a Speech Pathologist, you will support NDIS participants across paediatric and adult populations to improve their com..."
  },
  {
    "id": "adzuna-6008442076",
    "title": "Labourers - Townsville",
    "company": "Signature Staff",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-18",
    "slug": "sydney-labourers-townsville-482-186-sponsorship",
    "url": "jobs/sydney-labourers-townsville-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6008442076?utm_medium=api&utm_source=13c876f1",
    "description": "Signature Staff is looking for reliable Labourers, Trade Assistants, and skilled workers for ongoing temporary and casual shifts across Townsville & Surrounding Regions. Work types include: Construction and civil labouri..."
  },
  {
    "id": "adzuna-6008440792",
    "title": "VR GP - DPA, $200/hr guarantee & relocation support",
    "company": "Ensure Health Recruitment",
    "logoInitial": "E",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-12-18",
    "slug": "sydney-vr-gp-dpa-200hr-guarantee-relocation-support-482-186-sponsorship",
    "url": "jobs/sydney-vr-gp-dpa-200hr-guarantee-relocation-support-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6008440792?utm_medium=api&utm_source=13c876f1",
    "description": "Benefits DPA location - suitable for GPs under moratorium 70% of billings with a minimum $200 per hour guarantee for the first three months. Substantial relocation assistance available Flexible full-time or part-time ses..."
  },
  {
    "id": "adzuna-6008355075",
    "title": "Metal Roofer / Roof Plumber",
    "company": "CJ Recruitment Global",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 - $100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "334111",
    "posted": "2026-12-18",
    "slug": "sydney-metal-roofer-roof-plumber-482-186-sponsorship",
    "url": "jobs/sydney-metal-roofer-roof-plumber-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6008355075?utm_medium=api&utm_source=13c876f1",
    "description": "Experienced metal roofer looking at a move to Queensland? CJ-Recruitment Global is sourcing qualified Roofers / Roof Plumbers with strong metal roofing experience for a full-time opportunity on the Sunshine Coast. The ro..."
  },
  {
    "id": "adzuna-6008355067",
    "title": "Metal Roofer / Roof Plumber",
    "company": "CJ Recruitment Global",
    "logoInitial": "C",
    "location": "Perth, WA",
    "state": "WA",
    "category": "trades",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$80,000 - $100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "334111",
    "posted": "2026-12-18",
    "slug": "perth-metal-roofer-roof-plumber-482-494-sponsorship",
    "url": "jobs/perth-metal-roofer-roof-plumber-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6008355067?utm_medium=api&utm_source=13c876f1",
    "description": "CJ-Recruitment Global is looking for experienced Metal Roofers / Roof Plumbers for a growing roofing business in Perth. The company works across residential, commercial and industrial projects and is looking for tradespe..."
  },
  {
    "id": "adzuna-6008168386",
    "title": "Senior CT Radiographer – Cardiac CT / CTCA",
    "company": "Talent Quarter Pty Limited",
    "logoInitial": "T",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251211",
    "posted": "2026-12-17",
    "slug": "brisbane-senior-ct-radiographer-cardiac-ct-ctca-482-494-sponsorship",
    "url": "jobs/brisbane-senior-ct-radiographer-cardiac-ct-ctca-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6008168386?utm_medium=api&utm_source=13c876f1",
    "description": "Senior CT Radiographer – Cardiac CT / CTCA | Brisbane $98,800–$128,440 per annum  superannuation| Permanent Full-Time or Part-Time | Visa Sponsorship Available Specialise in advanced cardiac imaging and CT coronary angio..."
  },
  {
    "id": "adzuna-6006591994",
    "title": "Project Manager - Electrical Contractor",
    "company": "Powerstaff",
    "logoInitial": "P",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$120,000 - $160,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "341111",
    "posted": "2026-12-17",
    "slug": "sydney-project-manager-electrical-contractor-482-186-sponsorship",
    "url": "jobs/sydney-project-manager-electrical-contractor-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6006591994?utm_medium=api&utm_source=13c876f1",
    "description": "Role is office based in Brentwood, CA ABOUT THE COMPANY Powerstaff is partnering with an established commercial electrical contractor that is adding a Project Manager to its Brentwood office. They deliver high-quality el..."
  },
  {
    "id": "adzuna-6006591081",
    "title": "Junior Technical Engineer",
    "company": "Allan Hall HR",
    "logoInitial": "A",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-17",
    "slug": "melbourne-junior-technical-engineer-482-186-sponsorship",
    "url": "jobs/melbourne-junior-technical-engineer-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6006591081?utm_medium=api&utm_source=13c876f1",
    "description": "Marine & Civil Maintenance (MCM) is an established, industry-leading engineering rehabilitation business specialising in the maintenance and remediation of civil and marine infrastructure across Australia and the Pacific..."
  },
  {
    "id": "adzuna-6006590998",
    "title": "Podiatrist - Albany, WA",
    "company": "konnecting",
    "logoInitial": "K",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 - $125,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252611",
    "posted": "2026-12-17",
    "slug": "sydney-podiatrist-albany-wa-482-186-sponsorship",
    "url": "jobs/sydney-podiatrist-albany-wa-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6006590998?utm_medium=api&utm_source=13c876f1",
    "description": "About the Opportunity Konnecting Recruitment is seeking a passionate and dedicated Podiatrist to join a well-established, modern podiatry clinic in Albany, Western Australia. This is an excellent opportunity to advance y..."
  },
  {
    "id": "adzuna-6006590999",
    "title": "Aluminium & Steel Fabricators / Welders",
    "company": "konnecting",
    "logoInitial": "K",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "trades",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "322313",
    "posted": "2026-12-17",
    "slug": "brisbane-aluminium-steel-fabricators-welders-482-494-sponsorship",
    "url": "jobs/brisbane-aluminium-steel-fabricators-welders-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6006590999?utm_medium=api&utm_source=13c876f1",
    "description": "Aluminium & Steel Fabricators / Welders - $40-$55/hr  Bonus Brisbane, QLD | Permanent, Full-Time | Multiple Opportunities Excellent hourly rates  Super  Weekly Skills Bonus Enjoy a four-day working week with Friday overt..."
  },
  {
    "id": "adzuna-6006158500",
    "title": "Staff Solutions Architect",
    "company": "Jobgether",
    "logoInitial": "J",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "technology",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "261313",
    "posted": "2026-12-16",
    "slug": "sydney-staff-solutions-architect-482-186-sponsorship",
    "url": "jobs/sydney-staff-solutions-architect-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6006158500?utm_medium=api&utm_source=13c876f1",
    "description": "This position is listed on behalf of a partner company, which manages all applications and next steps. Our partner is looking for a Staff Solutions Architect based in Australia. We are seeking an experienced, customer-fo..."
  },
  {
    "id": "adzuna-6005855501",
    "title": "Commissioning and Completions Management System (CCMS) Lead Database Administrator",
    "company": "Bechtel Corporation",
    "logoInitial": "B",
    "location": "Perth, WA",
    "state": "WA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-16",
    "slug": "perth-commissioning-and-completions-management-system-ccms-lead-database-administrator-482-494-sponsorship",
    "url": "jobs/perth-commissioning-and-completions-management-system-ccms-lead-database-administrator-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6005855501?utm_medium=api&utm_source=13c876f1",
    "description": "Requisition ID: 300071  Relocation Authorized: National - Camp  Telework Type: Full-Time Office/Project  Work Location: Karratha WA  Extraordinary teams building inspiring projects: Since 1898, we have helped customers c..."
  },
  {
    "id": "adzuna-6005805820",
    "title": "Radiographer",
    "company": "Integral Diagnostics",
    "logoInitial": "I",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$114,400 - $156,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251211",
    "posted": "2026-12-16",
    "slug": "sydney-radiographer-482-186-sponsorship",
    "url": "jobs/sydney-radiographer-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6005805820?utm_medium=api&utm_source=13c876f1",
    "description": "ABOUT THE ROLE We are seeking a motivated and dedicated Radiographer to join our friendly Busselton team on a permanent full-time basis. This is an exciting opportunity to work in a modern diagnostic imaging environment,..."
  },
  {
    "id": "adzuna-6005691915",
    "title": "Physiotherapists - Aged Care",
    "company": "Healthcare Professionals Group",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$85,000 - $100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "423111",
    "posted": "2026-12-16",
    "slug": "sydney-physiotherapists-aged-care-482-186-sponsorship",
    "url": "jobs/sydney-physiotherapists-aged-care-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6005691915?utm_medium=api&utm_source=13c876f1",
    "description": "Physiotherapist – Residential Aged Care | Yamba, Maclean & Grafton Key selling points Attractive salary on offer Monday to Friday – enjoy an excellent work-life balance in Northern NSW Existing 482 visa sponsorship trans..."
  },
  {
    "id": "adzuna-6005382569",
    "title": "Chef De Partie",
    "company": "AccorHotel",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351311",
    "posted": "2026-12-16",
    "slug": "sydney-chef-de-partie-482-186-sponsorship",
    "url": "jobs/sydney-chef-de-partie-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6005382569?utm_medium=api&utm_source=13c876f1",
    "description": "Job Description We are seeking a Full time - Chef De Partie, to join our Sydney International Lounges team immediately and provide efficient, friendly and professional service to all of our lounge guests. We have opportu..."
  },
  {
    "id": "adzuna-6005351529",
    "title": "Registered Midwife & Nurse",
    "company": "Bairnsdale Regional Health Service",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$86,580 - $107,510 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-12-16",
    "slug": "sydney-registered-midwife-nurse-482-186-sponsorship",
    "url": "jobs/sydney-registered-midwife-nurse-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6005351529?utm_medium=api&utm_source=13c876f1",
    "description": "Dual Registered Midwives: Make Your Next Move to East Gippsland $10,000 sign-on and retention incentive Choose a contact that fits your lifestyle Generous Relocation Benefits Package Ready for a career move that delivers..."
  },
  {
    "id": "adzuna-6005253593",
    "title": "Carpenter Landscaper – Childcare Maintenance | NSW",
    "company": "Educore Pty",
    "logoInitial": "E",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "331211",
    "posted": "2026-12-16",
    "slug": "sydney-carpenter-landscaper-childcare-maintenance-nsw-482-186-sponsorship",
    "url": "jobs/sydney-carpenter-landscaper-childcare-maintenance-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6005253593?utm_medium=api&utm_source=13c876f1",
    "description": "Summary: We are seeking a skilled Carpenter Landscaper to join our team in New South Wales. This permanent, full-time role involves maintaining and enhancing childcare facilities through expert carpentry and landscaping ..."
  },
  {
    "id": "adzuna-6004554957",
    "title": "Experienced Physiotherapist",
    "company": "Ellis Physio Pty Ltd",
    "logoInitial": "E",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$83,200 - $104,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252511",
    "posted": "2026-12-15",
    "slug": "sydney-experienced-physiotherapist-482-186-sponsorship",
    "url": "jobs/sydney-experienced-physiotherapist-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6004554957?utm_medium=api&utm_source=13c876f1",
    "description": "Experienced Physiotherapist — Dubbo / Orange NSW Visa sponsorship with PR pathway | Immediate start | Established caseload Ellis Physiotherapy and Allied Health is a mobile practice covering Dubbo, Orange and the Central..."
  },
  {
    "id": "adzuna-6003969994",
    "title": "Mental Health Acute Care Team Clinician",
    "company": "Murrumbidgee Local Health District",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$121,568 - $125,507 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-15",
    "slug": "sydney-mental-health-acute-care-team-clinician-482-186-sponsorship",
    "url": "jobs/sydney-mental-health-acute-care-team-clinician-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6003969994?utm_medium=api&utm_source=13c876f1",
    "description": "Mental Health Acute Care Team Clinician Join Murrumbidgee Local Health District's Acute Care Team and play a vital role in supporting people experiencing mental health crises. This is an exciting opportunity to use your ..."
  },
  {
    "id": "adzuna-6003831357",
    "title": "Dentist | Relocation Help for Your Household's Move | Hobart",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252312",
    "posted": "2026-12-15",
    "slug": "melbourne-dentist-relocation-help-for-your-households-move-hobart-482-186-sponsorship",
    "url": "jobs/melbourne-dentist-relocation-help-for-your-households-move-hobart-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6003831357?utm_medium=api&utm_source=13c876f1",
    "description": "About the Company Bringing a family to a new city takes planning, and real help with the move counts. Our client is a modern five-chair private practice in Hobart with a reputation for being well run, progressive and gen..."
  },
  {
    "id": "adzuna-6003369562",
    "title": "Estate Wine Director | Build English Sparkling Excellence",
    "company": "Wine Network Consulting",
    "logoInitial": "W",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-14",
    "slug": "sydney-estate-wine-director-build-english-sparkling-excellence-482-186-sponsorship",
    "url": "jobs/sydney-estate-wine-director-build-english-sparkling-excellence-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6003369562?utm_medium=api&utm_source=13c876f1",
    "description": "Hambledon Estate is seeking an Estate Wine Director to lead its viticulture, winemaking and production operations in Hampshire. Reporting to the CEO, the role joins the senior leadership team and shapes the wine portfoli..."
  },
  {
    "id": "adzuna-6002245997",
    "title": "Townsville GP | 70% Billings Relocation & Visa Sponsorship",
    "company": "Alecto Australia",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-12-13",
    "slug": "sydney-townsville-gp-70-billings-relocation-visa-sponsorship-482-186-sponsorship",
    "url": "jobs/sydney-townsville-gp-70-billings-relocation-visa-sponsorship-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6002245997?utm_medium=api&utm_source=13c876f1",
    "description": "Alecto Australia Medical Recruitment is seeking a GP to join a well-established mixed billing practice in Townsville, Queensland. The position offers 70% of billings, strong patient demand and the opportunity to build a ..."
  },
  {
    "id": "adzuna-6002244636",
    "title": "Dpa Mm2 Gp Job In Townsville With 70% Of Billings",
    "company": "Alecto Australia",
    "logoInitial": "A",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-12-13",
    "slug": "brisbane-dpa-mm2-gp-job-in-townsville-with-70-of-billings-482-494-sponsorship",
    "url": "jobs/brisbane-dpa-mm2-gp-job-in-townsville-with-70-of-billings-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6002244636?utm_medium=api&utm_source=13c876f1",
    "description": "DPA MM2 GP Job in Townsville with 70% of Billings Alecto Australia Medical Recruitment – Townsville QLD Townsville, QLD | Job ID 21639 70% of billings at a well-established, mixed billing practice Relocation assistance a..."
  },
  {
    "id": "adzuna-6000681472",
    "title": "Butcher - Australia Offshore (Manpower Pooling)",
    "company": "Jobx",
    "logoInitial": "J",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "hospitality",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351211",
    "posted": "2026-12-12",
    "slug": "brisbane-butcher-australia-offshore-manpower-pooling-482-494-sponsorship",
    "url": "jobs/brisbane-butcher-australia-offshore-manpower-pooling-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/6000681472?utm_medium=api&utm_source=13c876f1",
    "description": "We are seeking an experienced and qualified Butcher (ANZSCO 351211) to join our team in Queensland. The successful applicant will be responsible for preparing, trimming, and cutting meat to the highest standards, maintai..."
  },
  {
    "id": "adzuna-5999819445",
    "title": "Dentist | Mentorship, Visiting Specialists, Room to Grow | Hobart",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-12",
    "slug": "hobart-dentist-mentorship-visiting-specialists-room-to-grow-hobart-482-494-sponsorship",
    "url": "jobs/hobart-dentist-mentorship-visiting-specialists-room-to-grow-hobart-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5999819445?utm_medium=api&utm_source=13c876f1",
    "description": "About the Company Our client is a well-run, modern five-chair private practice in Hobart, known for being clinically progressive and genuinely supportive. An external call centre draws on a large patient base, so appoint..."
  },
  {
    "id": "adzuna-5998928431",
    "title": "Cost Engineer",
    "company": "Bechtel",
    "logoInitial": "B",
    "location": "Perth, WA",
    "state": "WA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-11",
    "slug": "perth-cost-engineer-482-494-sponsorship",
    "url": "jobs/perth-cost-engineer-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5998928431?utm_medium=api&utm_source=13c876f1",
    "description": "Requisition ID: 301899 Relocation Authorized: None Telework Type: Part-Time Telework Work Location: Perth, WA Extraordinary teams building inspiring projects: Since 1898, we have helped customers complete more than 25,00..."
  },
  {
    "id": "adzuna-5998839371",
    "title": "Physio",
    "company": "Healthcare Professionals Group",
    "logoInitial": "H",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252511",
    "posted": "2026-12-11",
    "slug": "melbourne-physio-482-186-sponsorship",
    "url": "jobs/melbourne-physio-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5998839371?utm_medium=api&utm_source=13c876f1",
    "description": "Physiotherapist | Private Practice | Regional Victoria Regional VIC Diverse caseload with opportunities to develop specialist clinical interests. Established private practice with a broad range of patient presentations. ..."
  },
  {
    "id": "adzuna-5997268038",
    "title": "Permanent Positions - Registered Nurses (Mental Health) - Tasmania",
    "company": "Skilled Nursing",
    "logoInitial": "S",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-10",
    "slug": "hobart-permanent-positions-registered-nurses-mental-health-tasmania-482-494-sponsorship",
    "url": "jobs/hobart-permanent-positions-registered-nurses-mental-health-tasmania-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/land/ad/5997268038?se=YjjknVL88RGDYYfaVJH30w&utm_medium=api&utm_source=13c876f1&v=3B0EE83540873CBF078B7DFC8C95AA00CCB32C64",
    "description": "Details Seeking expressions of interest from experienced Mental Health nurses for multiple permanent positions across Tasmania. Visa sponsorship and relocation support available for eligible candidates from the UK, Irela..."
  },
  {
    "id": "adzuna-5997268050",
    "title": "Permanent Position - Clinical Nurse (Adult Community Mental Health) - Queensland",
    "company": "Skilled Nursing",
    "logoInitial": "S",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-10",
    "slug": "brisbane-permanent-position-clinical-nurse-adult-community-mental-health-queensland-482-494-sponsorship",
    "url": "jobs/brisbane-permanent-position-clinical-nurse-adult-community-mental-health-queensland-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/land/ad/5997268050?se=qvKLnlL88RGfLuwQO5t2CQ&utm_medium=api&utm_source=13c876f1&v=A5954F13DDAC1A93F128CC32AA4F5E90FD174881",
    "description": "Details Title: Clinical Nurse - Adult Community Mental Health Location: Southern Queensland (Rural) Position Type: Multiple permanent full time positions available Salary: $114,532 - $122,643 per annum  superannuation Vi..."
  },
  {
    "id": "adzuna-5996885415",
    "title": "Physiotherapist -Byron Bay, NSW",
    "company": "Retrain Health",
    "logoInitial": "R",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252511",
    "posted": "2026-12-10",
    "slug": "sydney-physiotherapist-byron-bay-nsw-482-186-sponsorship",
    "url": "jobs/sydney-physiotherapist-byron-bay-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5996885415?utm_medium=api&utm_source=13c876f1",
    "description": "Looking for your next opportunity in Byron Bay? Retrain Health is looking for an AHPRA-registered Physiotherapist to join our allied health team. Our clinic has been caring for the local community since 2011, and we have..."
  },
  {
    "id": "adzuna-5996642425",
    "title": "ECC Specialist (Emergency & Critical Care)",
    "company": "Veterinary Emergency Care Australia Pty",
    "logoInitial": "V",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$200,000 - $350,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-10",
    "slug": "sydney-ecc-specialist-emergency-critical-care-482-186-sponsorship",
    "url": "jobs/sydney-ecc-specialist-emergency-critical-care-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5996642425?utm_medium=api&utm_source=13c876f1",
    "description": "ECC SPECIALIST (EMERGENCY & CRITICAL CARE) Veterinary Emergency Care Australia (VECA) ABOUT VECA Veterinary Emergency Care Australia operates two state-of-the-art 24/7 emergency and specialist veterinary hospitals across..."
  },
  {
    "id": "adzuna-5996253827",
    "title": "Chefs",
    "company": "Compass Group",
    "logoInitial": "C",
    "location": "Gold Coast, QLD",
    "state": "QLD",
    "category": "hospitality",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$62,400 - $70,720 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351311",
    "posted": "2026-12-10",
    "slug": "gold-coast-chefs-482-494-sponsorship",
    "url": "jobs/gold-coast-chefs-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5996253827?utm_medium=api&utm_source=13c876f1",
    "description": "Full-time Chef Runaway Bay Gold Coast, QLD $30-34 p/h depending on experience 12% of superannuation The Benefits 7-day roster, 38 hour working week with a rotation of day and evening shifts Free carparking Uniform provid..."
  },
  {
    "id": "adzuna-5996248949",
    "title": "Specialist Small Animal Surgeon",
    "company": "Veterinary Emergency Care Australia Pty",
    "logoInitial": "V",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-10",
    "slug": "sydney-specialist-small-animal-surgeon-482-186-sponsorship",
    "url": "jobs/sydney-specialist-small-animal-surgeon-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5996248949?utm_medium=api&utm_source=13c876f1",
    "description": "SPECIALIST SMALL ANIMAL SURGEON Veterinary Emergency Care Australia (VECA) ABOUT VECA Veterinary Emergency Care Australia operates two state-of-the-art 24/7 emergency and specialist veterinary hospitals across New South ..."
  },
  {
    "id": "adzuna-5995336462",
    "title": "General Practitioner | Gympie QLD (10004358)",
    "company": "HEALTH WORKFORCE QUEENSLAND",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-12-09",
    "slug": "sydney-general-practitioner-gympie-qld-10004358-482-186-sponsorship",
    "url": "jobs/sydney-general-practitioner-gympie-qld-10004358-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5995336462?utm_medium=api&utm_source=13c876f1",
    "description": "Position Highlights Established, locally owned mixed billing practice with experienced GP, nursing and administration support Flexible full-time or part-time hours with no after-hours requirements Relocation assistance a..."
  },
  {
    "id": "adzuna-5994789356",
    "title": "Anaesthetic Registered Nurse / Anaesthetic Technician - Main Theatre",
    "company": "St John of God Health Care",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$107,328 - $131,019 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-09",
    "slug": "sydney-anaesthetic-registered-nurse-anaesthetic-technician-main-theatre-482-186-sponsorship",
    "url": "jobs/sydney-anaesthetic-registered-nurse-anaesthetic-technician-main-theatre-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5994789356?utm_medium=api&utm_source=13c876f1",
    "description": "St John of God Murdoch Hospital St John of God Murdoch Hospital is one of the leading private health campuses in Western Australia, and major health care hub in the southern region. Offering 507-beds, services include an..."
  },
  {
    "id": "adzuna-5994785891",
    "title": "Associate, Migration Services",
    "company": "BDO",
    "logoInitial": "B",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-09",
    "slug": "melbourne-associate-migration-services-482-186-sponsorship",
    "url": "jobs/melbourne-associate-migration-services-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5994785891?utm_medium=api&utm_source=13c876f1",
    "description": "We’re BDO, a global professional services firm connected to local markets. Our people work together to provide specialist expertise, helping businesses achieve their goals. We inspire others, to go further. We create tog..."
  },
  {
    "id": "adzuna-5994673066",
    "title": "Dentist | Full Books, Implants and Aligners to Grow Into | Hobart",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252312",
    "posted": "2026-12-09",
    "slug": "hobart-dentist-full-books-implants-and-aligners-to-grow-into-hobart-482-494-sponsorship",
    "url": "jobs/hobart-dentist-full-books-implants-and-aligners-to-grow-into-hobart-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5994673066?utm_medium=api&utm_source=13c876f1",
    "description": "About the Company Our client is a thriving, modern five-chair private practice in Hobart with a reputation for being well run, clinically progressive and genuinely supportive. An external call centre draws on a large pat..."
  },
  {
    "id": "adzuna-5994671933",
    "title": "Business Management Graduate Program",
    "company": "Allan Hall HR",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-09",
    "slug": "sydney-business-management-graduate-program-482-186-sponsorship",
    "url": "jobs/sydney-business-management-graduate-program-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5994671933?utm_medium=api&utm_source=13c876f1",
    "description": "Ready to Kickstart an Epic Career? Join the MMEM Business Management Graduate Program! If you’re looking to dive straight into the world of business management and start making an impact from day one, this program is the..."
  },
  {
    "id": "jooble--1421447912724734567",
    "title": "Facilities Manager",
    "company": "Greystar",
    "logoInitial": "G",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-08",
    "slug": "sydney-facilities-manager-482-186-sponsorship",
    "url": "jobs/sydney-facilities-manager-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-1421447912724734567",
    "description": " ABOUT GREYSTAR \r\n Greystar is a leading, fully integrated global real estate platform offering expertise in property management, investment management, development, and construction services in institutional-quality ren..."
  },
  {
    "id": "jooble-3651512386132099400",
    "title": "Sr Staff Site Reliability Engineer",
    "company": "Cribl",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-08",
    "slug": "sydney-sr-staff-site-reliability-engineer-482-186-sponsorship",
    "url": "jobs/sydney-sr-staff-site-reliability-engineer-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/3651512386132099400",
    "description": " Join the company that’s building the telemetry infrastructure for the AI era. At Cribl, we partner with IT and Security teams at many of the world’s biggest enterprises, including half of the Fortune 100, to bridge the ..."
  },
  {
    "id": "adzuna-5994391835",
    "title": "Experienced Artisan Baker",
    "company": "Thoroughbread Pty Ltd",
    "logoInitial": "T",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 - $100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351111",
    "posted": "2026-12-08",
    "slug": "sydney-experienced-artisan-baker-482-186-sponsorship",
    "url": "jobs/sydney-experienced-artisan-baker-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5994391835?utm_medium=api&utm_source=13c876f1",
    "description": "About the Job What we offer Salary of $80,000–$100,000, depending on experience Superannuation on top of salary Car allowance, so you can travel to work in your own vehicle A state-of-the-art bakery with the latest equip..."
  },
  {
    "id": "adzuna-5994075216",
    "title": "Senior Retail All-Rounders – Couple Position",
    "company": "North West Recruitment",
    "logoInitial": "N",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-08",
    "slug": "sydney-senior-retail-all-rounders-couple-position-482-186-sponsorship",
    "url": "jobs/sydney-senior-retail-all-rounders-couple-position-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5994075216?utm_medium=api&utm_source=13c876f1",
    "description": "Heavily subsidised, fully furnished accommodation Live and work together in a beautiful coastal Kimberley community Two full-time incomes – a fantastic opportunity to earn, save and explore! The Company Our client is cur..."
  },
  {
    "id": "jooble--2287620778124460918",
    "title": "Sr. EHS Specialist, Commercial Energy, AU&NZ",
    "company": "Tesla",
    "logoInitial": "T",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-08",
    "slug": "sydney-sr-ehs-specialist-commercial-energy-aunz-482-186-sponsorship",
    "url": "jobs/sydney-sr-ehs-specialist-commercial-energy-aunz-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-2287620778124460918",
    "description": " What To Expect \r\n The Environmental, Health, and Safety (EHS) Specialist, Commercial Energy drives EHS process excellence, ensures regulatory compliance, and minimizes risks across Commercial, Industrial, and Utility En..."
  },
  {
    "id": "adzuna-5993457223",
    "title": "Diagnostic Radiographer - Permanent Full-Time or Part-Time - Bundaberg, QLD",
    "company": "MediRecruit",
    "logoInitial": "M",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$90,000 - $110,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251211",
    "posted": "2026-12-08",
    "slug": "brisbane-diagnostic-radiographer-permanent-full-time-or-part-time-bundaberg-qld-482-494-sponsorship",
    "url": "jobs/brisbane-diagnostic-radiographer-permanent-full-time-or-part-time-bundaberg-qld-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5993457223?utm_medium=api&utm_source=13c876f1",
    "description": "About the Role We are seeking a Diagnostic Radiographer to join our client's growing medical imaging team in Bundaberg, QLD. Our client is a modern, radiologist-owned imaging practice that puts patient care ahead of numb..."
  },
  {
    "id": "adzuna-5993457215",
    "title": "Sonographer - Permanent Full-Time or Part-Time - Bundaberg, QLD",
    "company": "MediRecruit",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$125,000 - $145,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251211",
    "posted": "2026-12-08",
    "slug": "sydney-sonographer-permanent-full-time-or-part-time-bundaberg-qld-482-186-sponsorship",
    "url": "jobs/sydney-sonographer-permanent-full-time-or-part-time-bundaberg-qld-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5993457215?utm_medium=api&utm_source=13c876f1",
    "description": "We are seeking a Sonographer to join our client's growing medical imaging team in Bundaberg! ABOUT THE COMPANY Our client is a modern, radiologist-owned medical imaging practice in Bundaberg, focused on patient care rath..."
  },
  {
    "id": "adzuna-5993456441",
    "title": "General Practitioner (PEP GP) | DPA | MM2 | Level 3 Supervision | Thirlmere NSW",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$300,000 - $500,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-12-08",
    "slug": "sydney-general-practitioner-pep-gp-dpa-mm2-level-3-supervision-thirlmere-nsw-482-186-sponsorship",
    "url": "jobs/sydney-general-practitioner-pep-gp-dpa-mm2-level-3-supervision-thirlmere-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5993456441?utm_medium=api&utm_source=13c876f1",
    "description": "An excellent opportunity awaits PEP General Practitioners seeking a supportive pathway towards Fellowship in Thirlmere NSW This established practice offers DPA/MM2 eligibility, experienced Level 3 off-site supervision an..."
  },
  {
    "id": "adzuna-5992552204",
    "title": "Bondi Junction - Retail Flagship Store Manager (Head Coach)",
    "company": "LSKD People Portal",
    "logoInitial": "L",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-07",
    "slug": "sydney-bondi-junction-retail-flagship-store-manager-head-coach-482-186-sponsorship",
    "url": "jobs/sydney-bondi-junction-retail-flagship-store-manager-head-coach-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5992552204?utm_medium=api&utm_source=13c876f1",
    "description": "Introduction WHAT’S ON OFFER \"1% Better Everyday\" isn't just a slogan; it's how we invest in our people. Premium Reward: A competitive base salary above the standard retail gig, plus a generous bonus program. Unrivalled ..."
  },
  {
    "id": "adzuna-5992473937",
    "title": "Pharmacy Intern",
    "company": "Direct Chemist Outlet",
    "logoInitial": "D",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251513",
    "posted": "2026-12-07",
    "slug": "brisbane-pharmacy-intern-482-494-sponsorship",
    "url": "jobs/brisbane-pharmacy-intern-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5992473937?utm_medium=api&utm_source=13c876f1",
    "description": "2027 Intern Pharmacist – Emerald | 12 Months Accommodation  Scholarship Emerald Pharmacy Services | Emerald, QLD Graduating pharmacy in 2026? We’re looking for an Intern Pharmacist to join our Emerald team in 2027. You’l..."
  },
  {
    "id": "adzuna-5992173772",
    "title": "Senior Specialist Mine Engineering",
    "company": "AngloGold Ashanti Australia Limited",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-06",
    "slug": "sydney-senior-specialist-mine-engineering-482-186-sponsorship",
    "url": "jobs/sydney-senior-specialist-mine-engineering-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5992173772?utm_medium=api&utm_source=13c876f1",
    "description": "The Opportunity At AGA, we value diverse perspectives. If you’re ready to take on challenges and make an impact, we’d love to hear from you – even if you don’t meet every requirement still apply and let’s start the conve..."
  },
  {
    "id": "adzuna-5991318786",
    "title": "HR Manager (Bilingual in Chinese & English)",
    "company": "Sunnycare Group",
    "logoInitial": "S",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$120,000 - $140,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-06",
    "slug": "brisbane-hr-manager-bilingual-in-chinese-english-482-494-sponsorship",
    "url": "jobs/brisbane-hr-manager-bilingual-in-chinese-english-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5991318786?utm_medium=api&utm_source=13c876f1",
    "description": "About Sunnycare Sunnycare Group is a fast-growing and diversified organisation operating across Residential Aged Care, Home Care, NDIS and workforce services, with operations across multiple locations and business divisi..."
  },
  {
    "id": "adzuna-5991155709",
    "title": "Backend Engineer – Node.js / NestJS",
    "company": "The HR Ally",
    "logoInitial": "T",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "technology",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "261313",
    "posted": "2026-12-06",
    "slug": "sydney-backend-engineer-nodejs-nestjs-482-186-sponsorship",
    "url": "jobs/sydney-backend-engineer-nodejs-nestjs-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5991155709?utm_medium=api&utm_source=13c876f1",
    "description": "Location: Sydney, Australia We are seeking an experienced Backend Engineer with strong expertise in Node.js, NestJS and TypeScript to develop scalable, secure and high-performance backend applications. Required Skills: N..."
  },
  {
    "id": "adzuna-5990921976",
    "title": "Senior Specialist Mine Engineering Full Time",
    "company": "AngloGold Ashanti plc",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-05",
    "slug": "sydney-senior-specialist-mine-engineering-full-time-482-186-sponsorship",
    "url": "jobs/sydney-senior-specialist-mine-engineering-full-time-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5990921976?utm_medium=api&utm_source=13c876f1",
    "description": "Senior Specialist Mine Engineering Full Time 1d ago , from Gold Industry Group Careers At AGA, we value diverse perspectives. If you're ready to take on challenges and make an impact, we'd love to hear from you - even if..."
  },
  {
    "id": "jooble-5531901451773799026",
    "title": "Architect",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "engineering",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$59,280 - $98,800 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "232111",
    "posted": "2026-12-05",
    "slug": "sydney-architect-482-186-sponsorship",
    "url": "jobs/sydney-architect-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/5531901451773799026",
    "description": " Architects with a degree and strong hands-on Revit and BIM experience review AI-generated architectural content for a customer's AI training project. They check Revit workflows, drawings, models, details and constructio..."
  },
  {
    "id": "jooble--2589961546079964617",
    "title": "Social Media Specialist",
    "company": "Buildkite",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$120,000 - $136,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-05",
    "slug": "sydney-social-media-specialist-482-186-sponsorship",
    "url": "jobs/sydney-social-media-specialist-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-2589961546079964617",
    "description": " About Buildkite \r\n Buildkite's CI platform is trusted by the world's leading engineering teams, helping ship software used by more than 1 billion people every day. Companies including Canva, Meta, Mistral AI, and NVIDIA..."
  },
  {
    "id": "jooble-2793744513526814693",
    "title": "Director of Developer Marketing",
    "company": "Buildkite",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$195,000 - $230,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "225113",
    "posted": "2026-12-05",
    "slug": "sydney-director-of-developer-marketing-482-186-sponsorship",
    "url": "jobs/sydney-director-of-developer-marketing-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/2793744513526814693",
    "description": " About Buildkite \r\n Buildkite's CI platform is trusted by the world's leading engineering teams, helping ship software used by more than 1 billion people every day. Companies including Canva, Meta, Mistral AI, and NVIDIA..."
  },
  {
    "id": "jooble--2062558591399821400",
    "title": "Customer Marketing Manager",
    "company": "Buildkite",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$150,000 - $170,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "131112",
    "posted": "2026-12-05",
    "slug": "sydney-customer-marketing-manager-482-186-sponsorship",
    "url": "jobs/sydney-customer-marketing-manager-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-2062558591399821400",
    "description": " About Buildkite \r\n Buildkite's CI platform is trusted by the world's leading engineering teams, helping ship software used by more than 1 billion people every day. Companies including Canva, Meta, Mistral AI, and NVIDIA..."
  },
  {
    "id": "adzuna-5990452282",
    "title": "Orthodontist",
    "company": "Zest Business Group",
    "logoInitial": "Z",
    "location": "Gold Coast, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-05",
    "slug": "gold-coast-orthodontist-482-494-sponsorship",
    "url": "jobs/gold-coast-orthodontist-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5990452282?utm_medium=api&utm_source=13c876f1",
    "description": "Specialist Orthodontist Jobs in Gold Coast, Queensland, Australia. Established patient base, excellent earning potential, clinical autonomy and future equity opportunity. Visa sponsorship and relocation support available..."
  },
  {
    "id": "adzuna-5989689578",
    "title": "Speech Pathologist | Relocation & VISA Support Available",
    "company": "National 360",
    "logoInitial": "N",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$83,200 - $103,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-05",
    "slug": "cairns-speech-pathologist-relocation-visa-support-available-482-494-sponsorship",
    "url": "jobs/cairns-speech-pathologist-relocation-visa-support-available-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5989689578?utm_medium=api&utm_source=13c876f1",
    "description": "Looking for a fresh start in 2027? National 360 welcomes Speech Pathologist to join our Cairns team, with relocation support available! Whether you're an Australian / New Zealander Speech Pathologist looking for a change..."
  },
  {
    "id": "adzuna-5989688802",
    "title": "VR GP | $150K-$250K | Sign-On Bonus | Income Guarantee | DPA | Smithfield, SA",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$150,000 - $250,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-12-05",
    "slug": "adelaide-vr-gp-150k-250k-sign-on-bonus-income-guarantee-dpa-smithfield-sa-482-494-sponsorship",
    "url": "jobs/adelaide-vr-gp-150k-250k-sign-on-bonus-income-guarantee-dpa-smithfield-sa-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5989688802?utm_medium=api&utm_source=13c876f1",
    "description": "About the Company Our client is an AGPAL accredited general practice in Adelaide's northern suburbs, approximately 35 minutes from the Adelaide CBD. This purpose-built medical centre provides a wide variety of services i..."
  },
  {
    "id": "adzuna-5989688784",
    "title": "VR GP | % of Billings or Salary | DPA Visa Sponsorship | Ardeer, VIC",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-12-05",
    "slug": "melbourne-vr-gp-of-billings-or-salary-dpa-visa-sponsorship-ardeer-vic-482-186-sponsorship",
    "url": "jobs/melbourne-vr-gp-of-billings-or-salary-dpa-visa-sponsorship-ardeer-vic-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5989688784?utm_medium=api&utm_source=13c876f1",
    "description": "About the Company Our client is a well-established community health organisation providing integrated, multidisciplinary health and wellbeing services across six campuses in Melbourne's west. Their GP practice is well kn..."
  },
  {
    "id": "adzuna-5989626229",
    "title": "Restaurant Manager",
    "company": "Zambrero",
    "logoInitial": "Z",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "hospitality",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "141111",
    "posted": "2026-12-05",
    "slug": "brisbane-restaurant-manager-482-494-sponsorship",
    "url": "jobs/brisbane-restaurant-manager-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5989626229?utm_medium=api&utm_source=13c876f1",
    "description": "Fun, friendly culture Roll with us and make a difference Development opportunities – become the next leader in our team We are on the hunt for a Restaurant Manager to join our Zam Kenmore QLD fam! We’re happy to offer vi..."
  },
  {
    "id": "jooble-1075862286376546461",
    "title": "Materials Science Expert",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$118,560 - $237,120 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-04",
    "slug": "sydney-materials-science-expert-482-186-sponsorship",
    "url": "jobs/sydney-materials-science-expert-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/1075862286376546461",
    "description": " Materials scientists and engineers with strong Python skills create, solve, review and validate computational materials problems for an AI training project. A typical task means building an atomic or material model, set..."
  },
  {
    "id": "adzuna-5989374121",
    "title": "Contracts Administrator",
    "company": "Whittens",
    "logoInitial": "W",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-04",
    "slug": "sydney-contracts-administrator-482-186-sponsorship",
    "url": "jobs/sydney-contracts-administrator-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5989374121?utm_medium=api&utm_source=13c876f1",
    "description": "With over 25 years of experience across Western Australia, New South Wales and Queensland, Whittens is a family-owned national Australian civil construction contractor. We deliver both large-scale and technically complex..."
  },
  {
    "id": "adzuna-5988350885",
    "title": "Registered Midwife - Birthing suite",
    "company": "Healthcare Australia",
    "logoInitial": "H",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$87,360 - $116,480 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-12-04",
    "slug": "brisbane-registered-midwife-birthing-suite-482-494-sponsorship",
    "url": "jobs/brisbane-registered-midwife-birthing-suite-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5988350885?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Midwife - Brisbane Metro | Permanent Opportunities Registered Midwives - Your next opportunity in Brisbane is waiting!  Your expertise. Their first moments. Make a difference that lasts a lifetime! Competitive..."
  },
  {
    "id": "adzuna-5988276979",
    "title": "Aged Care Open Day | Registered Nurses, Nursing Assistants & Housekeeping | Cleveland",
    "company": "Estia Health",
    "logoInitial": "E",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-04",
    "slug": "sydney-aged-care-open-day-registered-nurses-nursing-assistants-housekeeping-cleveland-482-186-sponsorship",
    "url": "jobs/sydney-aged-care-open-day-registered-nurses-nursing-assistants-housekeeping-cleveland-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5988276979?utm_medium=api&utm_source=13c876f1",
    "description": "At Estia Health, we’re more than just a workplace: we’re a community dedicated to enriching lives and making a difference. If you’re passionate about aged care and want to be part of something meaningful, then we want to..."
  },
  {
    "id": "adzuna-5988174791",
    "title": "Vocationally Registered GP | Shellharbour",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-12-04",
    "slug": "sydney-vocationally-registered-gp-shellharbour-482-186-sponsorship",
    "url": "jobs/sydney-vocationally-registered-gp-shellharbour-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5988174791?utm_medium=api&utm_source=13c876f1",
    "description": "A well-established, privately owned practice in Shellharbour is seeking a Vocationally Registered GP to join its busy and supportive team. Enjoy flexible hours, strong patient demand, and a welcoming work environment. Wh..."
  },
  {
    "id": "adzuna-5988156438",
    "title": "Baker",
    "company": "Casuarina Beach Bakery",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351111",
    "posted": "2026-12-04",
    "slug": "sydney-baker-482-186-sponsorship",
    "url": "jobs/sydney-baker-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5988156438?utm_medium=api&utm_source=13c876f1",
    "description": "Casuarina Beach Bakery is now looking for skilled bakery tradespeople to join the team. We are Currently looking for a Qualified Baker for afull timeposition to join the team. The position requires someone who has the fo..."
  },
  {
    "id": "adzuna-5987593547",
    "title": "Senior Anaesthetist Australia: Visa Sponsorship & Growth",
    "company": "Me Medical Recruitment",
    "logoInitial": "M",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-03",
    "slug": "brisbane-senior-anaesthetist-australia-visa-sponsorship-growth-482-494-sponsorship",
    "url": "jobs/brisbane-senior-anaesthetist-australia-visa-sponsorship-growth-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5987593547?utm_medium=api&utm_source=13c876f1",
    "description": "ME Medical Recruitment is recruiting Anaesthetic Consultants for full-time positions across Australia. UK/NZ/AU specialists with CCT or eligible for AHPRA registration are welcome to apply. Visa sponsorship and relocatio..."
  },
  {
    "id": "adzuna-5987434316",
    "title": "Care Manager/Senior Registered Nurse – Forbes NSW",
    "company": "Catholic Health Care",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-03",
    "slug": "sydney-care-managersenior-registered-nurse-forbes-nsw-482-186-sponsorship",
    "url": "jobs/sydney-care-managersenior-registered-nurse-forbes-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5987434316?utm_medium=api&utm_source=13c876f1",
    "description": "Position: Care Manager / Senior Registered Nurse Employer: Catholic Healthcare Limited Location: Jemalong Residential Village, Forbes NSW 2871 Salary: $65.20 – $69.30 per hour  superannuation (about $128,800 – $137,000 p..."
  },
  {
    "id": "jooble--2252308131175869429",
    "title": "Industrial Parts and Quoting Specialist",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$118,560 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-03",
    "slug": "sydney-industrial-parts-and-quoting-specialist-482-186-sponsorship",
    "url": "jobs/sydney-industrial-parts-and-quoting-specialist-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-2252308131175869429",
    "description": " Industrial parts specialists identify replacement parts for an AI project that tests models on real industrial photos, nameplates and records. Working from a picture, a nameplate, a description of a worn part or a catal..."
  },
  {
    "id": "jooble--6130565105236822466",
    "title": "Growth Marketing Manager",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$39,520 - $79,040 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "131112",
    "posted": "2026-12-03",
    "slug": "sydney-growth-marketing-manager-482-186-sponsorship",
    "url": "jobs/sydney-growth-marketing-manager-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-6130565105236822466",
    "description": " Growth and lifecycle marketers write realistic marketing tasks for a micro1 AI training project and grade AI-generated strategies on acquisition, activation, conversion and retention. The work includes reviewing custome..."
  },
  {
    "id": "jooble-7211342990421827122",
    "title": "Marketing Director",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "225113",
    "posted": "2026-12-03",
    "slug": "sydney-marketing-director-482-186-sponsorship",
    "url": "jobs/sydney-marketing-director-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/7211342990421827122",
    "description": " Senior marketing leaders build realistic scenarios for a micro1 AI training project and evaluate AI output on marketing strategy, brand positioning, go-to-market plans, budget allocation, revenue forecasts and growth de..."
  },
  {
    "id": "jooble--8800046821785280831",
    "title": "Marketing Analytics Lead",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$39,520 - $98,800 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "225113",
    "posted": "2026-12-03",
    "slug": "sydney-marketing-analytics-lead-482-186-sponsorship",
    "url": "jobs/sydney-marketing-analytics-lead-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-8800046821785280831",
    "description": " Marketing analysts and performance marketers create realistic analytics tasks for a micro1 AI training project and test how well AI reads performance data, measures campaigns and turns findings into business recommendat..."
  },
  {
    "id": "jooble-9208271809286298807",
    "title": "Product and Commercial Marketing Lead",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$39,520 - $98,800 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "225113",
    "posted": "2026-12-03",
    "slug": "sydney-product-and-commercial-marketing-lead-482-186-sponsorship",
    "url": "jobs/sydney-product-and-commercial-marketing-lead-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/9208271809286298807",
    "description": " Product, commercial and performance marketers create realistic marketing scenarios for a micro1 AI training project and grade AI output on positioning, launches, messaging, competitive analysis, pricing, budgets and rev..."
  },
  {
    "id": "adzuna-5987148746",
    "title": "Physiotherapist",
    "company": "Healthcare Professionals Group",
    "logoInitial": "H",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$85,000 - $120,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252511",
    "posted": "2026-12-03",
    "slug": "cairns-physiotherapist-482-494-sponsorship",
    "url": "jobs/cairns-physiotherapist-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5987148746?utm_medium=api&utm_source=13c876f1",
    "description": "Healthcare Professionals Group is partnering with an established Allied Health organisation based in Cairns, seeking an experienced Physiotherapist with an interest in paediatrics, disability and NDIS services. This is a..."
  },
  {
    "id": "adzuna-5986358914",
    "title": "Branch Assistant",
    "company": "Allan Hall HR",
    "logoInitial": "A",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-03",
    "slug": "brisbane-branch-assistant-482-494-sponsorship",
    "url": "jobs/brisbane-branch-assistant-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5986358914?utm_medium=api&utm_source=13c876f1",
    "description": "Branch Assistant | CDA Eastland Trade Supplies | Underwood, QLD Ready for a fresh start in 2027? Join a great team with plenty of variety! Looking for a hands-on role where you can enjoy variety, work with a great team a..."
  },
  {
    "id": "adzuna-5985807766",
    "title": "Enrolled Nurse - Jemalong Forbes (Sponsorship available)",
    "company": "Catholic Health Care",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-02",
    "slug": "sydney-enrolled-nurse-jemalong-forbes-sponsorship-available-482-186-sponsorship",
    "url": "jobs/sydney-enrolled-nurse-jemalong-forbes-sponsorship-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5985807766?utm_medium=api&utm_source=13c876f1",
    "description": "Location - Jemalong, Forbes Permanent Full-time position Salary Packaging available Visa Sponsorship & pathways to Permanent Residency options Encouraging experienced ENs to apply NSW pay rates $43.40 to $45.40 per hour ..."
  },
  {
    "id": "adzuna-5985610379",
    "title": "Speech Pathologist",
    "company": "Healthcare Professionals Group",
    "logoInitial": "H",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$90,000 - $120,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-02",
    "slug": "cairns-speech-pathologist-482-494-sponsorship",
    "url": "jobs/cairns-speech-pathologist-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5985610379?utm_medium=api&utm_source=13c876f1",
    "description": "Healthcare Professional Group is partnering with an Allied Health organisation that is based in Cairns seeking a Speech Pathologist with a focus on Paediatrics. The clinic prides itself on providing a supportive clinical..."
  },
  {
    "id": "adzuna-5984813983",
    "title": "Registered Migration Agent",
    "company": "Samford International Pty Ltd",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-02",
    "slug": "sydney-registered-migration-agent-482-186-sponsorship",
    "url": "jobs/sydney-registered-migration-agent-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5984813983?utm_medium=api&utm_source=13c876f1",
    "description": "SAMFORD INTERNATIONAL PTY LTD - Sydney CBD NSW We are seeking a qualified Registered Migration Agent to join our team in Sydney NSW 2000. This role offers a unique opportunity to provide specialist migration law services..."
  },
  {
    "id": "adzuna-5984800932",
    "title": "Electrical Estimator x 2 Positions",
    "company": "Powerstaff",
    "logoInitial": "P",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$120,000 - $160,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "341111",
    "posted": "2026-12-02",
    "slug": "sydney-electrical-estimator-x-2-positions-482-186-sponsorship",
    "url": "jobs/sydney-electrical-estimator-x-2-positions-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5984800932?utm_medium=api&utm_source=13c876f1",
    "description": "Sacramento, CA & Brentwood, CA Powerstaff is recruiting for experienced Electrical Estimators on behalf of two well-established electrical contractors located in Northern California - Sacramento and Brentwood. These role..."
  },
  {
    "id": "adzuna-5984800332",
    "title": "Dentist | Woolloongabba",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$250,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252312",
    "posted": "2026-12-02",
    "slug": "brisbane-dentist-woolloongabba-482-494-sponsorship",
    "url": "jobs/brisbane-dentist-woolloongabba-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5984800332?utm_medium=api&utm_source=13c876f1",
    "description": "About the Company Our client runs a growing group of integrated medical centres across Australia, where dental sits beside GPs, pathology, imaging and allied health in the one building. For a dentist, that means a steady..."
  },
  {
    "id": "adzuna-5984800347",
    "title": "Dentist | Northern Suburbs",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$250,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-02",
    "slug": "brisbane-dentist-northern-suburbs-482-494-sponsorship",
    "url": "jobs/brisbane-dentist-northern-suburbs-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5984800347?utm_medium=api&utm_source=13c876f1",
    "description": "About the Company Our client runs a growing group of integrated medical centres across Australia, where dental sits beside GPs, pathology, imaging and allied health in the one building. For a dentist, that means a steady..."
  },
  {
    "id": "adzuna-5984800331",
    "title": "Dentist | Clayton",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$250,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252312",
    "posted": "2026-12-02",
    "slug": "brisbane-dentist-clayton-482-494-sponsorship",
    "url": "jobs/brisbane-dentist-clayton-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5984800331?utm_medium=api&utm_source=13c876f1",
    "description": "About the Company Our client runs a growing group of integrated medical centres across Australia, where dental sits beside GPs, pathology, imaging and allied health in the one building. For a dentist, that means a steady..."
  },
  {
    "id": "adzuna-5984800336",
    "title": "Dentist | Western Suburbs",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$250,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-12-02",
    "slug": "melbourne-dentist-western-suburbs-482-186-sponsorship",
    "url": "jobs/melbourne-dentist-western-suburbs-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5984800336?utm_medium=api&utm_source=13c876f1",
    "description": "Title Dentist, Caroline Springs VIC: Full-Time, 40% of Billings, Sign-On Bonus About the Company Our client runs a growing group of integrated medical centres across Australia, where dental sits beside GPs, pathology, im..."
  },
  {
    "id": "adzuna-5984703485",
    "title": "Billing & Metering Solution Architect",
    "company": "The HR Ally",
    "logoInitial": "T",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-12-02",
    "slug": "melbourne-billing-metering-solution-architect-482-186-sponsorship",
    "url": "jobs/melbourne-billing-metering-solution-architect-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5984703485?utm_medium=api&utm_source=13c876f1",
    "description": "Location: Melbourne, Australia Employment Type: Full-Time | Permanent Only Australian PR or Citizen We are hiring an experienced Billing & Metering Solution Architect with strong expertise in the Australian Retail Energy..."
  },
  {
    "id": "adzuna-5984374322",
    "title": "Year 1 Teacher",
    "company": "HARKE Recruitment",
    "logoInitial": "H",
    "location": "Darwin, NT",
    "state": "NT",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-12-01",
    "slug": "darwin-year-1-teacher-482-494-sponsorship",
    "url": "jobs/darwin-year-1-teacher-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5984374322?utm_medium=api&utm_source=13c876f1",
    "description": "Primary Classroom Teachers – Year 1 - Lower Primary | Darwin, NT Full-time, ongoing opportunities | Commencing Term 1, 2027 | $95,551–$137,031  Super  Relocation Support About the School HARKE Recruitment has partnered w..."
  },
  {
    "id": "adzuna-5984361789",
    "title": "Data & AI Recruitment Consultant - Sydney (Sponsorship Available)",
    "company": "Sorciety",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "223112",
    "posted": "2026-12-01",
    "slug": "sydney-data-ai-recruitment-consultant-sydney-sponsorship-available-482-186-sponsorship",
    "url": "jobs/sydney-data-ai-recruitment-consultant-sydney-sponsorship-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5984361789?utm_medium=api&utm_source=13c876f1",
    "description": "Recruiting tech already? Data and AI is where the momentum is. We're working with a specialist technology recruitment agency in Sydney that's expanding its Data & AI practice. Businesses everywhere are investing in data ..."
  },
  {
    "id": "adzuna-5984361819",
    "title": "Business Support Recruitment Consultant - Perth (Sponsorship Available)",
    "company": "Sorciety",
    "logoInitial": "S",
    "location": "Perth, WA",
    "state": "WA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "223112",
    "posted": "2026-12-01",
    "slug": "perth-business-support-recruitment-consultant-perth-sponsorship-available-482-494-sponsorship",
    "url": "jobs/perth-business-support-recruitment-consultant-perth-sponsorship-available-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5984361819?utm_medium=api&utm_source=13c876f1",
    "description": "Got a year or more of recruitment behind you and ready for your next step, maybe in a new city? Our client is a respected national recruitment agency with a strong reputation across several specialist areas. Their Perth ..."
  },
  {
    "id": "adzuna-5983549124",
    "title": "Heavy Diesel Mechanics",
    "company": "Mechanics Recruitment",
    "logoInitial": "M",
    "location": "Perth, WA",
    "state": "WA",
    "category": "trades",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "321212",
    "posted": "2026-12-01",
    "slug": "perth-heavy-diesel-mechanics-482-494-sponsorship",
    "url": "jobs/perth-heavy-diesel-mechanics-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5983549124?utm_medium=api&utm_source=13c876f1",
    "description": "Multiple Permanent Positions in Kwinana & Kalgoorlie, WA Sponsorship Available | Relocation Support for Kalgoorlie Roles Are you a skilled Heavy Diesel Mechanic looking for your next opportunity? We have multiple permane..."
  },
  {
    "id": "adzuna-5983398090",
    "title": "SPEECH PATHOLOGISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$80,000 - $110,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-01",
    "slug": "brisbane-speech-pathologists-australia-wide-482-494-sponsorship",
    "url": "jobs/brisbane-speech-pathologists-australia-wide-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5983398090?utm_medium=api&utm_source=13c876f1",
    "description": "SPEECH PATHOLOGISTS | AUSTRALIA-WIDE New Graduates & Experienced Clinicians Welcome We are partnered with two highly regarded community-based Allied Health providers, seeking Speech Pathologists to join their growing tea..."
  },
  {
    "id": "adzuna-5983398020",
    "title": "SPEECH PATHOLOGISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 - $110,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-01",
    "slug": "sydney-speech-pathologists-australia-wide-482-186-sponsorship",
    "url": "jobs/sydney-speech-pathologists-australia-wide-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5983398020?utm_medium=api&utm_source=13c876f1",
    "description": "SPEECH PATHOLOGISTS | AUSTRALIA-WIDE New Graduates & Experienced Clinicians Welcome We are partnered with two highly regarded community-based Allied Health providers, seeking Speech Pathologists to join their growing tea..."
  },
  {
    "id": "adzuna-5983397996",
    "title": "SPEECH PATHOLOGISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$80,000 - $110,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-01",
    "slug": "perth-speech-pathologists-australia-wide-482-494-sponsorship",
    "url": "jobs/perth-speech-pathologists-australia-wide-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5983397996?utm_medium=api&utm_source=13c876f1",
    "description": "SPEECH PATHOLOGISTS | AUSTRALIA-WIDE New Graduates & Experienced Clinicians Welcome We are partnered with two highly regarded community-based Allied Health providers, seeking Speech Pathologists to join their growing tea..."
  },
  {
    "id": "adzuna-5983398046",
    "title": "SPEECH PATHOLOGISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Newcastle, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 - $110,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-12-01",
    "slug": "newcastle-speech-pathologists-australia-wide-482-186-sponsorship",
    "url": "jobs/newcastle-speech-pathologists-australia-wide-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5983398046?utm_medium=api&utm_source=13c876f1",
    "description": "SPEECH PATHOLOGISTS | AUSTRALIA-WIDE New Graduates & Experienced Clinicians Welcome We are partnered with two highly regarded community-based Allied Health providers, seeking Speech Pathologists to join their growing tea..."
  },
  {
    "id": "adzuna-5983264983",
    "title": "fleet manager",
    "company": "Dhillon & gill pty ltd",
    "logoInitial": "D",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 - $90,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-30",
    "slug": "sydney-fleet-manager-482-186-sponsorship",
    "url": "jobs/sydney-fleet-manager-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5983264983?utm_medium=api&utm_source=13c876f1",
    "description": "Dhillon&gill pty ltd Plan fleet capacity and vehicle replacement based on utilisation, operating costs and freight demand. Source vehicles and equipment, negotiate purchase and lease terms with suppliers, and coordinate ..."
  },
  {
    "id": "adzuna-5983259798",
    "title": "Toowoomba MM2/DPA GP – High Earning, Regional Role",
    "company": "Alecto Australia Medical Recruitment",
    "logoInitial": "A",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-30",
    "slug": "brisbane-toowoomba-mm2dpa-gp-high-earning-regional-role-482-494-sponsorship",
    "url": "jobs/brisbane-toowoomba-mm2dpa-gp-high-earning-regional-role-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5983259798?utm_medium=api&utm_source=13c876f1",
    "description": "Alecto Australia Medical Recruitment invites you to join a growing regional GP practice in Toowoomba, QLD. The clinic operates in a DPA/MM2 area with a strong patient base and flexible clinical interests. You’ll work wit..."
  },
  {
    "id": "adzuna-5982905133",
    "title": "Cook/chef",
    "company": "Tandoor&Thai",
    "logoInitial": "T",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351311",
    "posted": "2026-11-30",
    "slug": "melbourne-cookchef-482-186-sponsorship",
    "url": "jobs/melbourne-cookchef-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5982905133?utm_medium=api&utm_source=13c876f1",
    "description": "NOW HIRING – COOK (FULL-TIME) TANDOOR & THAI – WHITTLESEA, VIC Employer: IFT FOODWORKS PTY LTD Trading Name: Tandoor & Thai Position: Cook (ANZSCO 351411) Location: Shop 2A, 24 Church Street, Whittlesea VIC 3757 Employme..."
  },
  {
    "id": "adzuna-5982724942",
    "title": "Registered Nurse - Sponsorship Opportunity - Forbes NSW",
    "company": "Catholic Healthcare",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-30",
    "slug": "sydney-registered-nurse-sponsorship-opportunity-forbes-nsw-482-186-sponsorship",
    "url": "jobs/sydney-registered-nurse-sponsorship-opportunity-forbes-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5982724942?utm_medium=api&utm_source=13c876f1",
    "description": "Up to $60.30/hr  penalty rates  super  up to $18,550 in tax-free salary packaging Permanent full time, Jemalong Residential Village, Forbes NSW Employer visa sponsorship for experienced RNs already living in Australia Ar..."
  },
  {
    "id": "jooble-3362760908874373276",
    "title": "Front Desk Agent",
    "company": "Anchor Hotel",
    "logoInitial": "A",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$55,328 - $59,280 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-29",
    "slug": "adelaide-front-desk-agent-482-494-sponsorship",
    "url": "jobs/adelaide-front-desk-agent-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/3362760908874373276",
    "description": "Anchor Hotel, a city hotel in Adelaide, Australia, is hiring a Front Desk Agent (2 openings). You will be the first face our guests see and the person they come to with questions.\n\nWhat you will do:\n- Check guests in and..."
  },
  {
    "id": "jooble-5443890728783683027",
    "title": "Medical Assistant",
    "company": "Clover Medical Center",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$59,280 - $66,196 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-29",
    "slug": "sydney-medical-assistant-482-186-sponsorship",
    "url": "jobs/sydney-medical-assistant-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/5443890728783683027",
    "description": "Clover Medical Center, a family medical clinic in Sydney, Australia, is hiring a Medical Assistant (2 openings). You will help our doctors give great care and keep the clinic running smoothly.\n\nWhat you will do:\n- Prepar..."
  },
  {
    "id": "jooble--521136828627386888",
    "title": "Waiter",
    "company": "Aspen Kitchen & Grill",
    "logoInitial": "A",
    "location": "Perth, WA",
    "state": "WA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$58,292 - $61,256 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-29",
    "slug": "perth-waiter-482-494-sponsorship",
    "url": "jobs/perth-waiter-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-521136828627386888",
    "description": "Aspen Kitchen & Grill, a casual dining restaurant in Perth, Australia, is hiring a Waiter. You will look after our guests from the first hello to the last coffee.\n\nWhat you will do:\n- Greet guests, explain the menu and t..."
  },
  {
    "id": "jooble--6507377884823238225",
    "title": "Receptionist",
    "company": "Copper Contact Center",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$56,316 - $62,244 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "542111",
    "posted": "2026-11-29",
    "slug": "sydney-receptionist-482-186-sponsorship",
    "url": "jobs/sydney-receptionist-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-6507377884823238225",
    "description": "Copper Contact Center, a customer contact center in Sydney, Australia, is hiring a Receptionist (3 openings). You will keep our office running smoothly and welcome every visitor.\n\nWhat you will do:\n- Greet visitors and a..."
  },
  {
    "id": "jooble-3506629167056569095",
    "title": "Mechanical Design Engineer - Semiconductor & Vacuum Hardware",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$177,840 - $306,280 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "321212",
    "posted": "2026-11-29",
    "slug": "sydney-mechanical-design-engineer-semiconductor-vacuum-hardware-482-186-sponsorship",
    "url": "jobs/sydney-mechanical-design-engineer-semiconductor-vacuum-hardware-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/3506629167056569095",
    "description": " Mechanical design engineers from semiconductor equipment and vacuum hardware create original CNC part packages for a client project in that field. Each part is new, hard to machine and production grade, with a full GD&T..."
  },
  {
    "id": "jooble-7134977951949263193",
    "title": "Optomechanical Design Engineer - Precision CNC Parts (Remote)",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$177,840 - $306,280 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "323212",
    "posted": "2026-11-29",
    "slug": "sydney-optomechanical-design-engineer-precision-cnc-parts-remote-482-186-sponsorship",
    "url": "jobs/sydney-optomechanical-design-engineer-precision-cnc-parts-remote-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/7134977951949263193",
    "description": " Optomechanical and mechanical design engineers from precision optics create original CNC part packages for a client project in that field. Each package is a new, difficult machined part, such as a precision mount where ..."
  },
  {
    "id": "jooble--3461891951407815989",
    "title": "Mechanical Design Engineer - Aerospace CNC Parts",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$177,840 - $306,280 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "323212",
    "posted": "2026-11-29",
    "slug": "sydney-mechanical-design-engineer-aerospace-cnc-parts-482-186-sponsorship",
    "url": "jobs/sydney-mechanical-design-engineer-aerospace-cnc-parts-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-3461891951407815989",
    "description": " Senior design engineers from aerospace and space hardware create original CNC part packages for a client, with no AI background needed. Each package is a demanding machined part designed from scratch, of the kind used i..."
  },
  {
    "id": "jooble--7916959747459335905",
    "title": "Mechanical Design Engineer - Robotics CNC Parts (Remote)",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$177,840 - $306,280 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "323212",
    "posted": "2026-11-29",
    "slug": "sydney-mechanical-design-engineer-robotics-cnc-parts-remote-482-186-sponsorship",
    "url": "jobs/sydney-mechanical-design-engineer-robotics-cnc-parts-remote-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-7916959747459335905",
    "description": " Senior mechanical engineers from the robotics industry design original CNC parts for a client project in robotics, with no AI experience needed. Each package is a new, difficult machined robotics part with a GD&T drawin..."
  },
  {
    "id": "jooble-5825397267933586050",
    "title": "Store Manager",
    "company": "Bramble Market",
    "logoInitial": "B",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$61,256 - $75,088 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-29",
    "slug": "adelaide-store-manager-482-494-sponsorship",
    "url": "jobs/adelaide-store-manager-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/5825397267933586050",
    "description": "Bramble Market, a neighborhood supermarket in Adelaide, Australia, is hiring a Store Manager. You will lead the store team, keep shelves full and make every visit a good one.\n\nWhat you will do:\n- Open and close the store..."
  },
  {
    "id": "jooble--3353207312457169215",
    "title": "Product Marketing Manager",
    "company": "Buildkite",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$200,000 - $220,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "131112",
    "posted": "2026-11-29",
    "slug": "sydney-product-marketing-manager-482-186-sponsorship",
    "url": "jobs/sydney-product-marketing-manager-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-3353207312457169215",
    "description": " About Buildkite  Buildkite's CI platform is trusted by the world's leading engineering teams, helping ship software used by more than 1 billion people every day. Companies including Canva, Meta, Mistral AI, and NVIDIA r..."
  },
  {
    "id": "jooble-5352472856448935443",
    "title": "Assistant Restaurant Manager",
    "company": "Delta Restaurant Group",
    "logoInitial": "D",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "hospitality",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$65,208 - $78,052 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "141111",
    "posted": "2026-11-29",
    "slug": "hobart-assistant-restaurant-manager-482-494-sponsorship",
    "url": "jobs/hobart-assistant-restaurant-manager-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/5352472856448935443",
    "description": "Delta Restaurant Group, a restaurant group in Hobart, Australia, is hiring an Assistant Restaurant Manager (3 openings). You will lead the front-of-house team and make sure every guest leaves happy.\n\nWhat you will do:\n- ..."
  },
  {
    "id": "jooble--3086171165989535424",
    "title": "Customer Service Advisor",
    "company": "Arbor Motors",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$59,280 - $64,220 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-29",
    "slug": "sydney-customer-service-advisor-482-186-sponsorship",
    "url": "jobs/sydney-customer-service-advisor-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-3086171165989535424",
    "description": "Arbor Motors, a car repair workshop in Sydney, Australia, is hiring a Customer Service Advisor (2 openings). You will help customers by phone, chat and email in a friendly, supportive team.\n\nWhat you will do:\n- Answer ca..."
  },
  {
    "id": "adzuna-5981276040",
    "title": "Visas and Compliance Team Leader",
    "company": "Australian Sponsor",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-28",
    "slug": "sydney-visas-and-compliance-team-leader-482-186-sponsorship",
    "url": "jobs/sydney-visas-and-compliance-team-leader-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5981276040?utm_medium=api&utm_source=13c876f1",
    "description": "Team Leader – Visas & Compliance People & Culture | Talent & Optimisation Are you an experienced Australian immigration professional with strong employer-sponsored visa and migration expertise? Bring your expertise to a ..."
  },
  {
    "id": "adzuna-5980898711",
    "title": "Assistant General Manager",
    "company": "Harbour Hospitality & Lifestyle",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$85,000 - $90,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "139999",
    "posted": "2026-11-28",
    "slug": "sydney-assistant-general-manager-482-186-sponsorship",
    "url": "jobs/sydney-assistant-general-manager-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980898711?utm_medium=api&utm_source=13c876f1",
    "description": "About the Venue: The Camelia Grove Hotel at 146 Henderson Rd, Alexandria is a much-loved local that is transitioning to more elevated services and offerings — a buzzing public bar, a full-service restaurant, a gaming roo..."
  },
  {
    "id": "jooble--2597799604064261301",
    "title": "Administrative Assistant",
    "company": "Bramble Tutors",
    "logoInitial": "B",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$58,292 - $64,220 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-28",
    "slug": "brisbane-administrative-assistant-482-494-sponsorship",
    "url": "jobs/brisbane-administrative-assistant-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-2597799604064261301",
    "description": "Bramble Tutors, a tutoring center in Brisbane, Australia, is hiring an Administrative Assistant. You will keep our office running smoothly and welcome every visitor.\n\nWhat you will do:\n- Greet visitors and answer calls\n-..."
  },
  {
    "id": "adzuna-5980819636",
    "title": "Occupational Therapist & Speech Pathologist | Busselton & Bunbury Regions",
    "company": "National 360",
    "logoInitial": "N",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$83,200 - $103,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-11-28",
    "slug": "sydney-occupational-therapist-speech-pathologist-busselton-bunbury-regions-482-186-sponsorship",
    "url": "jobs/sydney-occupational-therapist-speech-pathologist-busselton-bunbury-regions-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980819636?utm_medium=api&utm_source=13c876f1",
    "description": "Join National 360's growing team across Busselton and Bunbury ! We're looking for an Occupational Therapist and Speech Pathologist who are passionate about making a meaningful impact in their local community. Whether you..."
  },
  {
    "id": "adzuna-5980819092",
    "title": "Registered Nurses & Midwives - South Sydney | Sponsorship Available",
    "company": "Command Group Pty Ltd",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 - $114,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-28",
    "slug": "sydney-registered-nurses-midwives-south-sydney-sponsorship-available-482-186-sponsorship",
    "url": "jobs/sydney-registered-nurses-midwives-south-sydney-sponsorship-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980819092?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurses & Midwives - South Sydney | Sponsorship Available Build Your Nursing Career in Australia with Command Healthcare Are you an internationally experienced Registered Nurse or Midwife looking to take the ne..."
  },
  {
    "id": "adzuna-5980817862",
    "title": "General Dentist | Northern Beaches NSW | 40% Commission | Long Term Role",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-28",
    "slug": "sydney-general-dentist-northern-beaches-nsw-40-commission-long-term-role-482-186-sponsorship",
    "url": "jobs/sydney-general-dentist-northern-beaches-nsw-40-commission-long-term-role-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980817862?utm_medium=api&utm_source=13c876f1",
    "description": "About the Company Our client is a national group of 16 multidisciplinary medical centres with dental practices on site. About the Position Our client is seeking a General Dentist for a 4-chair practice inside a multidisc..."
  },
  {
    "id": "adzuna-5980594432",
    "title": "Secondary Maths/Science/HPE Teacher",
    "company": "HARKE Recruitment",
    "logoInitial": "H",
    "location": "Darwin, NT",
    "state": "NT",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-11-27",
    "slug": "darwin-secondary-mathssciencehpe-teacher-482-494-sponsorship",
    "url": "jobs/darwin-secondary-mathssciencehpe-teacher-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980594432?utm_medium=api&utm_source=13c876f1",
    "description": "Maths, Science and Health & Physical Education Teacher - Years 9-12 | NT Full-Time | 12-Month Contract | January 2027 Salary increasing to $100,000–$142,000  super from March 2027 $3,000 relocation assistance plus three ..."
  },
  {
    "id": "jooble-3182709845410820494",
    "title": "Waiter",
    "company": "Bluebell Café & Bakery",
    "logoInitial": "B",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$56,316 - $59,280 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "canberra-waiter-482-186-sponsorship",
    "url": "jobs/canberra-waiter-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/3182709845410820494",
    "description": "Bluebell Café & Bakery, a café and bakery in Canberra, Australia, is hiring a Waiter. You will look after our guests from the first hello to the last coffee.\n\nWhat you will do:\n- Greet guests, explain the menu and take o..."
  },
  {
    "id": "jooble-4516853103089370139",
    "title": "Home Care Worker",
    "company": "Saltire Home Care",
    "logoInitial": "S",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$57,304 - $63,232 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "423111",
    "posted": "2026-11-27",
    "slug": "canberra-home-care-worker-482-186-sponsorship",
    "url": "jobs/canberra-home-care-worker-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/4516853103089370139",
    "description": "Saltire Home Care, a home care agency in Canberra, Australia, is hiring a Home Care Worker (3 openings). You will give hands-on personal care to clients at home and work closely with our nurses.\n\nWhat you will do:\n- Help..."
  },
  {
    "id": "jooble-3154425264040626171",
    "title": "Assistant Restaurant Manager",
    "company": "Copper Restaurant Group",
    "logoInitial": "C",
    "location": "Perth, WA",
    "state": "WA",
    "category": "hospitality",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$63,232 - $75,088 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "141111",
    "posted": "2026-11-27",
    "slug": "perth-assistant-restaurant-manager-482-494-sponsorship",
    "url": "jobs/perth-assistant-restaurant-manager-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/3154425264040626171",
    "description": "Copper Restaurant Group, a restaurant group in Perth, Australia, is hiring an Assistant Restaurant Manager (2 openings). You will lead the front-of-house team and make sure every guest leaves happy.\n\nWhat you will do:\n- ..."
  },
  {
    "id": "jooble-8983529371368426474",
    "title": "Waiter",
    "company": "Kingsmere Café & Bakery",
    "logoInitial": "K",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$53,352 - $56,316 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "brisbane-waiter-482-494-sponsorship",
    "url": "jobs/brisbane-waiter-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/8983529371368426474",
    "description": "Kingsmere Café & Bakery, a café and bakery in Brisbane, Australia, is hiring a Waiter (2 openings). You will look after our guests from the first hello to the last coffee.\n\nWhat you will do:\n- Greet guests, explain the m..."
  },
  {
    "id": "adzuna-5705560286",
    "title": "Podiatrist",
    "company": "Mediix",
    "logoInitial": "M",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252611",
    "posted": "2026-11-27",
    "slug": "brisbane-podiatrist-482-494-sponsorship",
    "url": "jobs/brisbane-podiatrist-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5705560286?utm_medium=api&utm_source=13c876f1",
    "description": "A well-established private podiatry clinic in Brisbane's South is seeking a Podiatrist to join their friendly and supportive team . This is a great opportunity to work in a modern clinic with a strong patient base , alon..."
  },
  {
    "id": "adzuna-5813299699",
    "title": "GP role - Bathurst - PEP - DPA- MMM3- high visibility practice",
    "company": "HealthcareLink",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "sydney-gp-role-bathurst-pep-dpa-mmm3-high-visibility-practice-482-186-sponsorship",
    "url": "jobs/sydney-gp-role-bathurst-pep-dpa-mmm3-high-visibility-practice-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5813299699?utm_medium=api&utm_source=13c876f1",
    "description": "Practice Bathurst is the oldest inland settlement in Australia and has a population of over 36,000 and is located just over 2.5 hours to Sydney Our client is a doctor owned family practice and located near very busy shop..."
  },
  {
    "id": "adzuna-5885620003",
    "title": "General Practitioner (VR GP) – South West Melbourne, VIC",
    "company": "HealthcareLink Recruitment Support Partner",
    "logoInitial": "H",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "melbourne-general-practitioner-vr-gp-south-west-melbourne-vic-482-186-sponsorship",
    "url": "jobs/melbourne-general-practitioner-vr-gp-south-west-melbourne-vic-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5885620003?utm_medium=api&utm_source=13c876f1",
    "description": "Job Overview Join a purpose-built women’s health clinic with a large, established patient base and strong demand for GPs Work alongside 13 female GPs and a multidisciplinary team delivering comprehensive care across all ..."
  },
  {
    "id": "adzuna-5918561487",
    "title": "Business Application Support",
    "company": "Hays",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-business-application-support-482-186-sponsorship",
    "url": "jobs/sydney-business-application-support-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5918561487?utm_medium=api&utm_source=13c876f1",
    "description": "Business Application Support | Permanent Role | Hybrid Your New Company Visa Sponsorship Available for Sydney-Based Candidates Join a well-established Australian business operating across a complex infrastructure and ERP..."
  },
  {
    "id": "adzuna-5921228968",
    "title": "General Practitioner & Urgent Care (VR GPs) - Cairns",
    "company": "HealthcareLink Recruitment Support Partner",
    "logoInitial": "H",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "cairns-general-practitioner-urgent-care-vr-gps-cairns-482-494-sponsorship",
    "url": "jobs/cairns-general-practitioner-urgent-care-vr-gps-cairns-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5921228968?utm_medium=api&utm_source=13c876f1",
    "description": "Job Overview We are urgently seeking experienced GPs to join a busy Urgent Care Clinic in Cairns. This opportunity suits GPs looking to join a casual pool, as well as those seeking set, rostered shifts each week, offerin..."
  },
  {
    "id": "adzuna-5924092343",
    "title": "General Practitioners – Relocate to Australia",
    "company": "Medipeople",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "sydney-general-practitioners-relocate-to-australia-482-186-sponsorship",
    "url": "jobs/sydney-general-practitioners-relocate-to-australia-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5924092343?utm_medium=api&utm_source=13c876f1",
    "description": "General Practitioners – Relocate to Australia Earn $350,000 per year | Visa & Sponsorship Support | Premium Locations Near Major Cities Forget the NHS and start fresh in Australia. Medipeople partners with some of the be..."
  },
  {
    "id": "adzuna-5924092990",
    "title": "Nuclear Medicine Technologist – PET-CT",
    "company": "ImagingHQ",
    "logoInitial": "I",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "melbourne-nuclear-medicine-technologist-pet-ct-482-186-sponsorship",
    "url": "jobs/melbourne-nuclear-medicine-technologist-pet-ct-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5924092990?utm_medium=api&utm_source=13c876f1",
    "description": "CT specialist position — high MDCT throughput with strong clinical support Step into a senior leadership position and shape clinical direction Visa sponsorship considered — overseas-trained candidates encouraged to apply..."
  },
  {
    "id": "adzuna-5946687354",
    "title": "Associate Territory Manager",
    "company": "Lexington Medical, Inc.",
    "logoInitial": "L",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "225412",
    "posted": "2026-11-27",
    "slug": "sydney-associate-territory-manager-482-186-sponsorship",
    "url": "jobs/sydney-associate-territory-manager-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/land/ad/5946687354?se=MIt_-Inq8RG9S4jfcVf4Cw&utm_medium=api&utm_source=13c876f1&v=2B77D466CAA377C0408FBF1FD1EAA634B55FD6A4",
    "description": "Lexington Medical, Inc. is a medical device company developing and manufacturing minimally invasive surgical stapling solutions in the Boston area. With the highest standards in design engineering and smart manufacturing..."
  },
  {
    "id": "adzuna-5946912334",
    "title": "Qualified Baker",
    "company": "Building Bridges Patisserie Cafe",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$78,000 - $80,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351111",
    "posted": "2026-11-27",
    "slug": "sydney-qualified-baker-482-186-sponsorship",
    "url": "jobs/sydney-qualified-baker-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5946912334?utm_medium=api&utm_source=13c876f1",
    "description": "We are a family-run Italian-French-style bakery and patisserie, passionate about creating handmade products from scratch using premium ingredients and fresh Tasmanian produce. Our range includes artisan breads, viennoise..."
  },
  {
    "id": "adzuna-5947148458",
    "title": "Automotive Mechanic / Technician",
    "company": "konnecting",
    "logoInitial": "K",
    "location": "Perth, WA",
    "state": "WA",
    "category": "trades",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$79,423 - $82,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "321212",
    "posted": "2026-11-27",
    "slug": "perth-automotive-mechanic-technician-482-494-sponsorship",
    "url": "jobs/perth-automotive-mechanic-technician-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5947148458?utm_medium=api&utm_source=13c876f1",
    "description": "We are currently seeking trade qualified and experienced Light Vehicle Motor Mechanics to join our client's multiple workshops in Australia. This is for a well-established national company, recognised as one of the leadi..."
  },
  {
    "id": "adzuna-5947180254",
    "title": "Occupational Therapist | Relocation & VISA Support Available",
    "company": "National 360",
    "logoInitial": "N",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$83,200 - $103,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-11-27",
    "slug": "cairns-occupational-therapist-relocation-visa-support-available-482-494-sponsorship",
    "url": "jobs/cairns-occupational-therapist-relocation-visa-support-available-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5947180254?utm_medium=api&utm_source=13c876f1",
    "description": "Looking for a fresh start in 2027? National 360 welcomes Occupational Therapists to join our Cairns team, with relocation support available! Whether you're an Australian Occupational Therapist looking for a change of sce..."
  },
  {
    "id": "adzuna-5947180250",
    "title": "Occupational Therapist | Relocation & VISA Support Available",
    "company": "National 360",
    "logoInitial": "N",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$83,200 - $103,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-11-27",
    "slug": "melbourne-occupational-therapist-relocation-visa-support-available-482-186-sponsorship",
    "url": "jobs/melbourne-occupational-therapist-relocation-visa-support-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5947180250?utm_medium=api&utm_source=13c876f1",
    "description": "Looking for a fresh start in 2027? National 360 welcomes Occupational Therapists to join our Perth team, with relocation support available! Whether you're an Australian Occupational Therapist looking for a change of scen..."
  },
  {
    "id": "adzuna-5947731725",
    "title": "Boilermaker Welder",
    "company": "Aston Advantage",
    "logoInitial": "A",
    "location": "Perth, WA",
    "state": "WA",
    "category": "trades",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "322313",
    "posted": "2026-11-27",
    "slug": "perth-boilermaker-welder-482-494-sponsorship",
    "url": "jobs/perth-boilermaker-welder-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5947731725?utm_medium=api&utm_source=13c876f1",
    "description": "Job Description Structural Steel Fabricator / Welder | Maddington | $42 per hour  Super | 482 Sponsorship Available ️ Opportunity: Seeking candidates requiring employer sponsorship. Join a leading structural steel fabric..."
  },
  {
    "id": "adzuna-5950652661",
    "title": "Primary Teacher",
    "company": "Technical Focus Pty Ltd t/as Talent Focus",
    "logoInitial": "T",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$79,589 - $118,063 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-11-27",
    "slug": "melbourne-primary-teacher-482-186-sponsorship",
    "url": "jobs/melbourne-primary-teacher-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5950652661?utm_medium=api&utm_source=13c876f1",
    "description": "Primary Teacher – Term 1, 2027 | Melbourne’s Western Suburbs Passionate Primary Teacher wanted for Term 1, 2027! Join a welcoming Catholic Primary School with a supportive team, excellent leadership and potential for ong..."
  },
  {
    "id": "adzuna-5951137525",
    "title": "Mental Health Nurse",
    "company": "Healthcare Professionals Group",
    "logoInitial": "H",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$90,000 - $120,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "melbourne-mental-health-nurse-482-186-sponsorship",
    "url": "jobs/melbourne-mental-health-nurse-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5951137525?utm_medium=api&utm_source=13c876f1",
    "description": "Mental Health Registered Nurse | Inpatient Private Hospital | Melbourne 482 Visa Sponsorship Available | Full-Time Permanent | Melbourne, VIC Are you an experienced Mental Health Registered Nurse looking to build your ca..."
  },
  {
    "id": "adzuna-5952292971",
    "title": "Theatre Nurse – Anaesthetics & Scrub Scout",
    "company": "Stream Healthcare",
    "logoInitial": "S",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "brisbane-theatre-nurse-anaesthetics-scrub-scout-482-494-sponsorship",
    "url": "jobs/brisbane-theatre-nurse-anaesthetics-scrub-scout-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5952292971?utm_medium=api&utm_source=13c876f1",
    "description": "Theatre Nurse – Anaesthetics & Scrub Scout Location: Brisbane, QLD Employment Type: Full Time or Part Time Salary: $44.90 – $58.90 per hour  Super  Salary Packaging  Exceptional Employee Benefits Join a state-of-the-art ..."
  },
  {
    "id": "adzuna-5952292993",
    "title": "Theatre Nurse – Anaesthetics & Scrub Scout",
    "company": "Stream Healthcare",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "adelaide-theatre-nurse-anaesthetics-scrub-scout-482-494-sponsorship",
    "url": "jobs/adelaide-theatre-nurse-anaesthetics-scrub-scout-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5952292993?utm_medium=api&utm_source=13c876f1",
    "description": "Theatre Nurse – Anaesthetics & Scrub Scout Location: Adelaide, SA Employment Type: Full Time or Part Time Salary: $44.90 – $58.90 per hour  Super  Salary Packaging  Exceptional Employee Benefits Join a state-of-the-art p..."
  },
  {
    "id": "adzuna-5953055830",
    "title": "General Practitioner (VR/Non-VR)",
    "company": "Northbridge IT Recruitment Propr",
    "logoInitial": "N",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$300,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "adelaide-general-practitioner-vrnon-vr-482-494-sponsorship",
    "url": "jobs/adelaide-general-practitioner-vrnon-vr-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5953055830?utm_medium=api&utm_source=13c876f1",
    "description": "General Practitioner (VR GP) | FSP/PEP Registrars| 70% Billings| DPA/MMM3 | Mount Gambier SA VR General Practitioner (FRACGP/FACRRM) or PEP Registrars (Level 3 Supervision) looking to join a long-established GP-owned cli..."
  },
  {
    "id": "adzuna-5953096491",
    "title": "Poultry Collectors",
    "company": "TLH Group",
    "logoInitial": "T",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$54,080 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-poultry-collectors-482-186-sponsorship",
    "url": "jobs/sydney-poultry-collectors-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5953096491?utm_medium=api&utm_source=13c876f1",
    "description": "Looking for hands-on work? Ready to be part of a hardworking team? We’re on the lookout for reliable and physically fit Poultry Collectors to join our client’s team in Papakura! This is an active, hands-on role suited to..."
  },
  {
    "id": "adzuna-5954382205",
    "title": "Secondary Mathematics Teacher - Wide Bay-Burnett region - (Coastal)",
    "company": "Killeen Education Recruitment",
    "logoInitial": "K",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$87,000 - $125,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-11-27",
    "slug": "sydney-secondary-mathematics-teacher-wide-bay-burnett-region-coastal-482-186-sponsorship",
    "url": "jobs/sydney-secondary-mathematics-teacher-wide-bay-burnett-region-coastal-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5954382205?utm_medium=api&utm_source=13c876f1",
    "description": "Looking for a Mathematics teaching role where you can teach senior classes and enjoy life on the Queensland coast? Killeen Education Recruitment is partnering with a co-educational independent school in Queensland’s Wide..."
  },
  {
    "id": "adzuna-5955016777",
    "title": "General Practitioner | Maryborough QLD (10004281)",
    "company": "HEALTH WORKFORCE QUEENSLAND",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "sydney-general-practitioner-maryborough-qld-10004281-482-186-sponsorship",
    "url": "jobs/sydney-general-practitioner-maryborough-qld-10004281-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5955016777?utm_medium=api&utm_source=13c876f1",
    "description": "Position Highlights Flexible, family-friendly working arrangements Diverse clinical scope across general practice, occupational health and skin cancer medicine Fellowship mentoring and professional guidance available Gua..."
  },
  {
    "id": "adzuna-5955016822",
    "title": "General Practitioner | Bundaberg QLD (10004302)",
    "company": "HEALTH WORKFORCE QUEENSLAND",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "sydney-general-practitioner-bundaberg-qld-10004302-482-186-sponsorship",
    "url": "jobs/sydney-general-practitioner-bundaberg-qld-10004302-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5955016822?utm_medium=api&utm_source=13c876f1",
    "description": "Position Highlights Flexible, family-friendly working arrangements Diverse clinical scope across general practice, occupational health and skin cancer medicine Fellowship mentoring and professional guidance available Gua..."
  },
  {
    "id": "adzuna-5955016811",
    "title": "General Practitioner | Hervey Bay QLD (10004303)",
    "company": "HEALTH WORKFORCE QUEENSLAND",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "sydney-general-practitioner-hervey-bay-qld-10004303-482-186-sponsorship",
    "url": "jobs/sydney-general-practitioner-hervey-bay-qld-10004303-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5955016811?utm_medium=api&utm_source=13c876f1",
    "description": "Position Highlights Flexible, family-friendly working arrangements Diverse clinical scope across general practice, occupational health and skin cancer medicine Fellowship mentoring and professional guidance available Gua..."
  },
  {
    "id": "adzuna-5955426943",
    "title": "VR GP Opportunity | DPA | Lake Macquarie, NSW",
    "company": "Ozhealth Australasia",
    "logoInitial": "O",
    "location": "Newcastle, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "newcastle-vr-gp-opportunity-dpa-lake-macquarie-nsw-482-186-sponsorship",
    "url": "jobs/newcastle-vr-gp-opportunity-dpa-lake-macquarie-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5955426943?utm_medium=api&utm_source=13c876f1",
    "description": "⭐ The Opportunity: I’m working with an established general practice in the Lake Macquarie area, just south of Newcastle, looking for a VR GP to join the team. One of the existing GPs is moving on, and there’s already a p..."
  },
  {
    "id": "adzuna-5955476335",
    "title": "Butcher",
    "company": "2coms",
    "logoInitial": "2",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351211",
    "posted": "2026-11-27",
    "slug": "sydney-butcher-482-186-sponsorship",
    "url": "jobs/sydney-butcher-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5955476335?utm_medium=api&utm_source=13c876f1",
    "description": "Job Title: Butcher Location: Queensland, Australia Industry: Food Processing / Retail / Meat Processing Job Description: We are hiring experienced and qualified Butchers (ANZSCO 351211) for an excellent opportunity in Qu..."
  },
  {
    "id": "adzuna-5955786215",
    "title": "Oral Health Therapists & Dental Hygienists - Sponsorship Opportunities",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252312",
    "posted": "2026-11-27",
    "slug": "adelaide-oral-health-therapists-dental-hygienists-sponsorship-opportunities-482-494-sponsorship",
    "url": "jobs/adelaide-oral-health-therapists-dental-hygienists-sponsorship-opportunities-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5955786215?utm_medium=api&utm_source=13c876f1",
    "description": "About the Opportunities Gorilla Jobs is partnering with a number of reputable dental practices across Adelaide, offering exciting opportunities for OHTs and Hygienists looking to develop their careers in Australia. These..."
  },
  {
    "id": "adzuna-5955786716",
    "title": "Speech Pathologist | Relocation & VISA Support Available",
    "company": "National 360",
    "logoInitial": "N",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$83,200 - $103,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-11-27",
    "slug": "sydney-speech-pathologist-relocation-visa-support-available-482-186-sponsorship",
    "url": "jobs/sydney-speech-pathologist-relocation-visa-support-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5955786716?utm_medium=api&utm_source=13c876f1",
    "description": "Looking for a fresh start in 2027? National 360 welcomes Speech Pathologists to join our Perth team, with relocation support available! Whether you're an Australian Speech Pathologist looking for a change of scenery or a..."
  },
  {
    "id": "adzuna-5956234690",
    "title": "Sales Development Representative – B2B Events | Sponsorship Opportunities Available",
    "company": "Business Show Media Ltd",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "225113",
    "posted": "2026-11-27",
    "slug": "sydney-sales-development-representative-b2b-events-sponsorship-opportunities-available-482-186-sponsorship",
    "url": "jobs/sydney-sales-development-representative-b2b-events-sponsorship-opportunities-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5956234690?utm_medium=api&utm_source=13c876f1",
    "description": "Sales Development Representative – B2B Events | Sponsorship Opportunities Available Location: Sydney | Office-Based Hours: Monday – Friday, 8:30am – 5:30pm Salary: $60,000 AUD Basic  Super  Uncapped Commission Realistic ..."
  },
  {
    "id": "adzuna-5956234691",
    "title": "Business Development Executive – B2B Events | Sponsorship Opportunities Available",
    "company": "Business Show Media Ltd",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "225113",
    "posted": "2026-11-27",
    "slug": "sydney-business-development-executive-b2b-events-sponsorship-opportunities-available-482-186-sponsorship",
    "url": "jobs/sydney-business-development-executive-b2b-events-sponsorship-opportunities-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5956234691?utm_medium=api&utm_source=13c876f1",
    "description": "Business Development Executive – B2B Events | Sponsorship Opportunities Available Location: Sydney CBD | Office-Based Hours: Monday – Friday, 8:30am – 5:30pm Salary: $60,000 AUD Basic  Super  Uncapped Commission Realisti..."
  },
  {
    "id": "adzuna-5956300368",
    "title": "MR / HR Truck Drivers",
    "company": "Express Employment Professionals Canberra ACT North",
    "logoInitial": "E",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$81,120 - $87,360 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "canberra-mr-hr-truck-drivers-482-186-sponsorship",
    "url": "jobs/canberra-mr-hr-truck-drivers-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5956300368?utm_medium=api&utm_source=13c876f1",
    "description": "NOW HIRING - DRIVERS, FORKLIFT OPERATORS & WAREHOUSE STAFF Express Employment Professionals Canberra is recruiting reliable, motivated candidates for the busy summer period! We're looking for people who take pride in the..."
  },
  {
    "id": "adzuna-5960400180",
    "title": "English & Humanities Teachers | Locations across Melbourne | 2027",
    "company": "Technical Focus Pty Ltd t/as Talent Focus",
    "logoInitial": "T",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$79,589 - $118,063 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-11-27",
    "slug": "melbourne-english-humanities-teachers-locations-across-melbourne-2027-482-186-sponsorship",
    "url": "jobs/melbourne-english-humanities-teachers-locations-across-melbourne-2027-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5960400180?utm_medium=api&utm_source=13c876f1",
    "description": "English & Humanities Teachers – Melbourne | January 2027 Talent Focus is currently recruiting enthusiastic and dedicated English and Humanities Teachers for a range of opportunities across Melbourne and its outer suburbs..."
  },
  {
    "id": "adzuna-5961107428",
    "title": "Food and Beverage Attendant",
    "company": "Hilton",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "141111",
    "posted": "2026-11-27",
    "slug": "sydney-food-and-beverage-attendant-482-186-sponsorship",
    "url": "jobs/sydney-food-and-beverage-attendant-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5961107428?utm_medium=api&utm_source=13c876f1",
    "description": "Job Identification: 230722 Job Category: Food and Beverage Job Schedule: Part time What We're Looking For  Previous hospitality or service experience preferred  Strong customer service skills and a warm, professional dem..."
  },
  {
    "id": "adzuna-5961427817",
    "title": "Speech Pathologist",
    "company": "Jobsnvisa Anz",
    "logoInitial": "J",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$75,000 - $120,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-11-27",
    "slug": "melbourne-speech-pathologist-482-186-sponsorship",
    "url": "jobs/melbourne-speech-pathologist-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5961427817?utm_medium=api&utm_source=13c876f1",
    "description": "Job Title: Speech Pathologist Location: Australia (Multiple Locations) Employment Type: Full-time / Permanent Visa Sponsorship: Available (SID Subclass 482) Role Overview A Speech Pathologist is responsible for assessing..."
  },
  {
    "id": "adzuna-5961428741",
    "title": "Physiotherapy",
    "company": "Jobsnvisa Anz",
    "logoInitial": "J",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$75,000 - $120,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252511",
    "posted": "2026-11-27",
    "slug": "melbourne-physiotherapy-482-186-sponsorship",
    "url": "jobs/melbourne-physiotherapy-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5961428741?utm_medium=api&utm_source=13c876f1",
    "description": "Job Title: Physiotherapist Location: Australia (Multiple Locations) Employment Type: Full-time / Permanent Visa Sponsorship: Available (Skills in Demand (SID) Visa – Subclass 482) Role Overview We are seeking qualified a..."
  },
  {
    "id": "adzuna-5961429651",
    "title": "Occupational Therapists",
    "company": "Jobsnvisa Anz",
    "logoInitial": "J",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-11-27",
    "slug": "melbourne-occupational-therapists-482-186-sponsorship",
    "url": "jobs/melbourne-occupational-therapists-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5961429651?utm_medium=api&utm_source=13c876f1",
    "description": "Job Title: Occupational Therapist Location: Australia (Multiple Locations) Employment Type: Full-time / Permanent Visa Sponsorship: Available (SID Subclass 482) Role Overview An Occupational Therapist is responsible for ..."
  },
  {
    "id": "adzuna-5962562956",
    "title": "Registered Nurse – Hospital | South East Queensland",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "brisbane-registered-nurse-hospital-south-east-queensland-482-494-sponsorship",
    "url": "jobs/brisbane-registered-nurse-hospital-south-east-queensland-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5962562956?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | South East Queensland – Expressions of Interest Location: Brisbane, Gold Coast, Sunshine Coast, Ipswich and Toowoomba Employment type: Full-time, permanent Setting: Public and private hospit..."
  },
  {
    "id": "adzuna-5962562914",
    "title": "Registered Nurse – Aged Care | Metro Victoria",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "melbourne-registered-nurse-aged-care-metro-victoria-482-186-sponsorship",
    "url": "jobs/melbourne-registered-nurse-aged-care-metro-victoria-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5962562914?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | Metro Victoria – Expressions of Interest Location: Greater Melbourne and Geelong Employment type: Full-time, permanent Setting: Residential aged care, community and home care Registration r..."
  },
  {
    "id": "adzuna-5962562995",
    "title": "Registered Nurse – Aged Care | Regional & Remote Queensland",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "cairns-registered-nurse-aged-care-regional-remote-queensland-482-494-sponsorship",
    "url": "jobs/cairns-registered-nurse-aged-care-regional-remote-queensland-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5962562995?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | Regional & Remote Queensland – Expressions of Interest Location: Regional, rural and remote Queensland (e.g. Wide Bay, Bundaberg, Rockhampton, Mackay, Townsville, Cairns, Far North and Outb..."
  },
  {
    "id": "adzuna-5962567199",
    "title": "Butcher - Australia Onshore (Manpower Pooling)",
    "company": "Jobx",
    "logoInitial": "J",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "hospitality",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351211",
    "posted": "2026-11-27",
    "slug": "brisbane-butcher-australia-onshore-manpower-pooling-482-494-sponsorship",
    "url": "jobs/brisbane-butcher-australia-onshore-manpower-pooling-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5962567199?utm_medium=api&utm_source=13c876f1",
    "description": "We are seeking an experienced and qualified Butcher (ANZSCO 351211) to join our team in Queensland. The successful applicant will be responsible for preparing, trimming, and cutting meat to the highest standards, maintai..."
  },
  {
    "id": "adzuna-5962567476",
    "title": "Registered Nurse – Aged Care | South East Queensland",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "brisbane-registered-nurse-aged-care-south-east-queensland-482-494-sponsorship",
    "url": "jobs/brisbane-registered-nurse-aged-care-south-east-queensland-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5962567476?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | South East Queensland – Expressions of Interest Location: Brisbane, Gold Coast, Sunshine Coast, Ipswich and Toowoomba Employment type: Full-time, permanent Setting: Residential aged care, c..."
  },
  {
    "id": "adzuna-5962567726",
    "title": "Registered Nurse – Aged Care | South Australia & Northern Territory",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "adelaide-registered-nurse-aged-care-south-australia-northern-territory-482-494-sponsorship",
    "url": "jobs/adelaide-registered-nurse-aged-care-south-australia-northern-territory-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5962567726?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | South Australia & Northern Territory – Expressions of Interest Location: Adelaide, regional South Australia (e.g. Riverland, Limestone Coast, Eyre Peninsula, Spencer Gulf), Darwin, Alice Sp..."
  },
  {
    "id": "adzuna-5962568559",
    "title": "Registered Nurse – Hospital | Regional & Remote NSW",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "sydney-registered-nurse-hospital-regional-remote-nsw-482-186-sponsorship",
    "url": "jobs/sydney-registered-nurse-hospital-regional-remote-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5962568559?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Regional & Remote NSW – Expressions of Interest Location: Regional, rural and remote New South Wales (e.g. Hunter, Northern Rivers, Mid North Coast, New England, Central West, Riverina, Far ..."
  },
  {
    "id": "adzuna-5962568743",
    "title": "Registered Nurse – Aged Care | Regional Victoria & Tasmania",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "hobart-registered-nurse-aged-care-regional-victoria-tasmania-482-494-sponsorship",
    "url": "jobs/hobart-registered-nurse-aged-care-regional-victoria-tasmania-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5962568743?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | Regional Victoria & Tasmania – Expressions of Interest Location: Regional and rural Victoria (e.g. Ballarat, Bendigo, Gippsland, Shepparton, Mildura, Warrnambool) and Tasmania (Hobart, Laun..."
  },
  {
    "id": "adzuna-5962568911",
    "title": "Registered Nurse – Hospital | Western Australia",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "perth-registered-nurse-hospital-western-australia-482-494-sponsorship",
    "url": "jobs/perth-registered-nurse-hospital-western-australia-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5962568911?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Western Australia – Expressions of Interest Location: Perth and regional and remote Western Australia (e.g. South West, Great Southern, Wheatbelt, Goldfields, Pilbara, Kimberley) Employment ..."
  },
  {
    "id": "adzuna-5962568954",
    "title": "Registered Nurse – Aged Care | Metro NSW & ACT",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "sydney-registered-nurse-aged-care-metro-nsw-act-482-186-sponsorship",
    "url": "jobs/sydney-registered-nurse-aged-care-metro-nsw-act-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5962568954?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | Metro NSW & ACT – Expressions of Interest Location: Sydney, Newcastle, Wollongong, Central Coast and Canberra Employment type: Full-time, permanent Setting: Residential aged care, community..."
  },
  {
    "id": "adzuna-5964153901",
    "title": "Registered Nurse – Hospital | Regional & Remote Queensland",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "cairns-registered-nurse-hospital-regional-remote-queensland-482-494-sponsorship",
    "url": "jobs/cairns-registered-nurse-hospital-regional-remote-queensland-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964153901?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Regional & Remote Queensland – Expressions of Interest Location: Regional, rural and remote Queensland (e.g. Wide Bay, Bundaberg, Rockhampton, Mackay, Townsville, Cairns, Far North and Outba..."
  },
  {
    "id": "adzuna-5964154073",
    "title": "Registered Nurse – Hospital | Regional Victoria & Tasmania",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "hobart-registered-nurse-hospital-regional-victoria-tasmania-482-494-sponsorship",
    "url": "jobs/hobart-registered-nurse-hospital-regional-victoria-tasmania-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964154073?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Regional Victoria & Tasmania – Expressions of Interest Location: Regional and rural Victoria (e.g. Ballarat, Bendigo, Gippsland, Shepparton, Mildura, Warrnambool) and Tasmania (Hobart, Launc..."
  },
  {
    "id": "adzuna-5964154094",
    "title": "Registered Nurse – Hospital | Metro Victoria",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "melbourne-registered-nurse-hospital-metro-victoria-482-186-sponsorship",
    "url": "jobs/melbourne-registered-nurse-hospital-metro-victoria-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964154094?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Metro Victoria – Expressions of Interest Location: Greater Melbourne and Geelong Employment type: Full-time, permanent Setting: Public and private hospitals – medical, surgical, ICU and crit..."
  },
  {
    "id": "adzuna-5964159421",
    "title": "Registered Nurse – Aged Care | Regional & Remote NSW",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "sydney-registered-nurse-aged-care-regional-remote-nsw-482-186-sponsorship",
    "url": "jobs/sydney-registered-nurse-aged-care-regional-remote-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964159421?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | Regional & Remote NSW – Expressions of Interest Location: Regional, rural and remote New South Wales (e.g. Hunter, Northern Rivers, Mid North Coast, New England, Central West, Riverina, Far..."
  },
  {
    "id": "adzuna-5964159512",
    "title": "Registered Nurse – Hospital | South Australia & Northern Territory",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "adelaide-registered-nurse-hospital-south-australia-northern-territory-482-494-sponsorship",
    "url": "jobs/adelaide-registered-nurse-hospital-south-australia-northern-territory-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964159512?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | South Australia & Northern Territory – Expressions of Interest Location: Adelaide, regional South Australia (e.g. Riverland, Limestone Coast, Eyre Peninsula, Spencer Gulf), Darwin, Alice Spr..."
  },
  {
    "id": "adzuna-5964159617",
    "title": "Registered Nurse – Aged Care | Western Australia",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "perth-registered-nurse-aged-care-western-australia-482-494-sponsorship",
    "url": "jobs/perth-registered-nurse-aged-care-western-australia-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964159617?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | Western Australia – Expressions of Interest Location: Perth and regional and remote Western Australia (e.g. South West, Great Southern, Wheatbelt, Goldfields, Pilbara, Kimberley) Employment..."
  },
  {
    "id": "adzuna-5964159710",
    "title": "Registered Nurse – Hospital | Metro NSW & ACT",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "sydney-registered-nurse-hospital-metro-nsw-act-482-186-sponsorship",
    "url": "jobs/sydney-registered-nurse-hospital-metro-nsw-act-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964159710?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Metro NSW & ACT – Expressions of Interest Location: Sydney, Newcastle, Wollongong, Central Coast and Canberra Employment type: Full-time, permanent Setting: Public and private hospitals – me..."
  },
  {
    "id": "adzuna-5964753040",
    "title": "Physiotherapist - Ballina",
    "company": "Mor. Healthcare",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252511",
    "posted": "2026-11-27",
    "slug": "sydney-physiotherapist-ballina-482-186-sponsorship",
    "url": "jobs/sydney-physiotherapist-ballina-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964753040?utm_medium=api&utm_source=13c876f1",
    "description": "Job Description Physiotherapist | Sponsorship & PR Pathway | Regional VIC & NSW Secure your future in Australia with a clear pathway to Permanent Residency. Are you an onshore Physiotherapist looking for a role that offe..."
  },
  {
    "id": "adzuna-5967601004",
    "title": "Occupational Therapist - Australia",
    "company": "Worldwise Talent",
    "logoInitial": "W",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-11-27",
    "slug": "melbourne-occupational-therapist-australia-482-186-sponsorship",
    "url": "jobs/melbourne-occupational-therapist-australia-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5967601004?utm_medium=api&utm_source=13c876f1",
    "description": "Community and disability Occupational Therapy across Australia About the role Community and disability occupational therapy roles, placed with Australian employers who sponsor qualified therapists. You'll carry an indepe..."
  },
  {
    "id": "adzuna-5967977153",
    "title": "Speech Pathologist - Australia",
    "company": "Worldwise Talent",
    "logoInitial": "W",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-11-27",
    "slug": "perth-speech-pathologist-australia-482-494-sponsorship",
    "url": "jobs/perth-speech-pathologist-australia-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5967977153?utm_medium=api&utm_source=13c876f1",
    "description": "Speech pathology roles in community and disability settings About the role Various speech pathology roles placed with Australian employers who sponsor qualified SLPs. You'll hold a complex, varied caseload spanning paedi..."
  },
  {
    "id": "adzuna-5967978294",
    "title": "Social Worker - Australia",
    "company": "Worldwise Talent",
    "logoInitial": "W",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "272511",
    "posted": "2026-11-27",
    "slug": "perth-social-worker-australia-482-494-sponsorship",
    "url": "jobs/perth-social-worker-australia-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5967978294?utm_medium=api&utm_source=13c876f1",
    "description": " Disability and community social work across Australia  About the role Community and disability social work roles, placed with Australian employers who sponsor qualified social workers. You'll work with clients across di..."
  },
  {
    "id": "adzuna-5967978357",
    "title": "A2 - Timber Labourer",
    "company": "Pinoy Pro Services",
    "logoInitial": "P",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "adelaide-a2-timber-labourer-482-494-sponsorship",
    "url": "jobs/adelaide-a2-timber-labourer-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5967978357?utm_medium=api&utm_source=13c876f1",
    "description": "WERE HIRING: Timber Labourer Location: Kuitpo, SA Pay Rate: $32 - $35 per hour Openings: 5 Positions Start Date: ASAP Benefits: $32 to $35 per hour Stable ongoing hours Fast-tracked hiring process Duties: Handle, load, a..."
  },
  {
    "id": "adzuna-5969093985",
    "title": "Occupational Therapists, Speech Pathologists & Psychologists",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$126,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-11-27",
    "slug": "perth-occupational-therapists-speech-pathologists-psychologists-482-494-sponsorship",
    "url": "jobs/perth-occupational-therapists-speech-pathologists-psychologists-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5969093985?utm_medium=api&utm_source=13c876f1",
    "description": "Allied Health Professionals – Occupational Therapists, Speech Pathologists & Psychologists - Sponsorship Available  New Grads encouraged to apply! Perth, WA | Multiple Locations | Full-Time & Part-Time Opportunities | Vi..."
  },
  {
    "id": "adzuna-5969158735",
    "title": "Midwife – Hospital & Maternity | South East Queensland",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-11-27",
    "slug": "brisbane-midwife-hospital-maternity-south-east-queensland-482-494-sponsorship",
    "url": "jobs/brisbane-midwife-hospital-maternity-south-east-queensland-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5969158735?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | South East Queensland – Expressions of Interest Location: Brisbane, Gold Coast, Sunshine Coast, Ipswich and Toowoomba Employment type: Full-time, permanent Setting: Public and pr..."
  },
  {
    "id": "adzuna-5969934663",
    "title": "Pharmacist | Relocation Assistance & Sponsorship Available | Toowoomba QLD",
    "company": "Green Life Clinics",
    "logoInitial": "G",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251513",
    "posted": "2026-11-27",
    "slug": "melbourne-pharmacist-relocation-assistance-sponsorship-available-toowoomba-qld-482-186-sponsorship",
    "url": "jobs/melbourne-pharmacist-relocation-assistance-sponsorship-available-toowoomba-qld-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5969934663?utm_medium=api&utm_source=13c876f1",
    "description": "Pharmacist – Relocation & Sponsorship Available | Toowoomba | Permanent Full-Time Looking for a rewarding pharmacy career in regional Queensland? We are seeking a dedicated Pharmacist to join a well-established community..."
  },
  {
    "id": "adzuna-5969935265",
    "title": "Pharmacist | Relocation Assistance & Sponsorship Available | Toowoomba",
    "company": "Green Life Clinics",
    "logoInitial": "G",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251513",
    "posted": "2026-11-27",
    "slug": "brisbane-pharmacist-relocation-assistance-sponsorship-available-toowoomba-482-494-sponsorship",
    "url": "jobs/brisbane-pharmacist-relocation-assistance-sponsorship-available-toowoomba-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5969935265?utm_medium=api&utm_source=13c876f1",
    "description": "Pharmacist – Relocation & Sponsorship Available | Toowoomba | Permanent Full-Time Looking for a rewarding pharmacy career in regional Queensland? We are seeking a dedicated Pharmacist to join a well-established community..."
  },
  {
    "id": "adzuna-5969936549",
    "title": "LAME B1 Q400 or Cat 5",
    "company": "Sigma Aerospace",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "adelaide-lame-b1-q400-or-cat-5-482-494-sponsorship",
    "url": "jobs/adelaide-lame-b1-q400-or-cat-5-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5969936549?utm_medium=api&utm_source=13c876f1",
    "description": "02nd November, 2026 Quick Overview Role: B1 Licensed Aircraft Maintenance Engineer City/Airport: Adelaide, SA Aircraft: De Havilland Canada Dash 8 Q400 family Shift: Monday to Friday Work Type: Permanent, Full Time Terms..."
  },
  {
    "id": "adzuna-5970374466",
    "title": "Senior CT Radiographer (CTCA) - $58-$64/hr - Brisbane, QLD",
    "company": "MediRecruit",
    "logoInitial": "M",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$120,640 - $133,120 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251211",
    "posted": "2026-11-27",
    "slug": "brisbane-senior-ct-radiographer-ctca-58-64hr-brisbane-qld-482-494-sponsorship",
    "url": "jobs/brisbane-senior-ct-radiographer-ctca-58-64hr-brisbane-qld-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5970374466?utm_medium=api&utm_source=13c876f1",
    "description": "About the Role: We are seeking an experienced Senior CT Radiographer with independent CTCA experience to join a private diagnostic imaging clinic in Brisbane, QLD. This is a full-time, permanent position, and locum cover..."
  },
  {
    "id": "adzuna-5971295712",
    "title": "Pool - Mental Health Nurses",
    "company": "Javiera Ski",
    "logoInitial": "J",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$90,000 - $115,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "melbourne-pool-mental-health-nurses-482-186-sponsorship",
    "url": "jobs/melbourne-pool-mental-health-nurses-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5971295712?utm_medium=api&utm_source=13c876f1",
    "description": "Job Description Mental Health Pool Nurse, Melbourne’s West VIC Permanent Full Time | $90,000 to $115,000  Super | Public Health Sponsorship Available | 482 Visa Sponsorship | Pathway to PR MOR. Healthcare is recruiting M..."
  },
  {
    "id": "adzuna-5971511230",
    "title": "VR General Practitioner",
    "company": "Nunawading Medical Centre",
    "logoInitial": "N",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "sydney-vr-general-practitioner-482-186-sponsorship",
    "url": "jobs/sydney-vr-general-practitioner-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5971511230?utm_medium=api&utm_source=13c876f1",
    "description": "About the Business Nunawading Medical Centre is a GP-owned, high-traffic medical centre located off Springvale Road. We bulk-bill to all valid Medicare card holders. This job opening is suitable for practitioner(s) who a..."
  },
  {
    "id": "adzuna-5973065421",
    "title": "Automotive Mechanic / Technician (Orange NSW)",
    "company": "konnecting",
    "logoInitial": "K",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$75,000 - $85,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "321212",
    "posted": "2026-11-27",
    "slug": "sydney-automotive-mechanic-technician-orange-nsw-482-186-sponsorship",
    "url": "jobs/sydney-automotive-mechanic-technician-orange-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5973065421?utm_medium=api&utm_source=13c876f1",
    "description": "We are currently seeking trade qualified and experienced Light Vehicle Motor Mechanics to join our client's multiple workshops in Australia. This is for a well-established national company, recognised as one of the leadi..."
  },
  {
    "id": "adzuna-5973089679",
    "title": "Registered Nurse - Bupa Banora Point",
    "company": "Bupa Anz",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$86,028 - $109,553 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "sydney-registered-nurse-bupa-banora-point-482-186-sponsorship",
    "url": "jobs/sydney-registered-nurse-bupa-banora-point-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5973089679?utm_medium=api&utm_source=13c876f1",
    "description": "General information Name Registered Nurse - Bupa Banora Point Ref  67021 Date Thursday, November 19, 2026 Full / Part Time Full Time Employment Type Permanent Description & Requirements Join Bupa Aged Care and be at the ..."
  },
  {
    "id": "adzuna-5973500302",
    "title": "Orthodontist",
    "company": "Zest Business Group",
    "logoInitial": "Z",
    "location": "Perth, WA",
    "state": "WA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$200,000 - $300,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "perth-orthodontist-482-494-sponsorship",
    "url": "jobs/perth-orthodontist-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5973500302?utm_medium=api&utm_source=13c876f1",
    "description": "Orthodontist Job in Perth, WA, Australia. High earnings, visa sponsorship, high patient demand in a specialist clinic, partnership opportunity. ZEST Dental Recruitment, in partnership with an established specialist ortho..."
  },
  {
    "id": "adzuna-5974771335",
    "title": "Data Centre Methods Manager — Relocation & Visa Sponsorship",
    "company": "Navartis Ltd",
    "logoInitial": "N",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-data-centre-methods-manager-relocation-visa-sponsorship-482-186-sponsorship",
    "url": "jobs/sydney-data-centre-methods-manager-relocation-visa-sponsorship-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5974771335?utm_medium=api&utm_source=13c876f1",
    "description": "Navartis Ltd. is seeking a seasoned Methods Manager to lead construction methodologies and sequencing for a major data centre project in Sydney. You will work with design, engineering, and site teams to optimise build st..."
  },
  {
    "id": "adzuna-5975854759",
    "title": "PEP GPs Urgently Required – Picton, NSW | MM2 | DPA Area",
    "company": "HealthcareLink",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "sydney-pep-gps-urgently-required-picton-nsw-mm2-dpa-area-482-186-sponsorship",
    "url": "jobs/sydney-pep-gps-urgently-required-picton-nsw-mm2-dpa-area-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5975854759?utm_medium=api&utm_source=13c876f1",
    "description": "An urgent, full-time opportunity is now available for General Practitioners enrolled in, or eligible for, the Practice Experience Program (PEP) to join an established and welcoming medical practice in Picton, New South W..."
  },
  {
    "id": "adzuna-5975999996",
    "title": "General Hospitality Staff - Roadhouse Opportunities | Regional Western Australia",
    "company": "Lorg Talent",
    "logoInitial": "L",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "sydney-general-hospitality-staff-roadhouse-opportunities-regional-western-australia-482-186-sponsorship",
    "url": "jobs/sydney-general-hospitality-staff-roadhouse-opportunities-regional-western-australia-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5975999996?utm_medium=api&utm_source=13c876f1",
    "description": "General Hospitality Staff - Roadhouse Opportunities | Regional Western Australia Location: Broome, Kimberley & Pilbara, Western Australia Employment Type: Permanent, Full-Time Positions Available: Multiple Vacancies Visa..."
  },
  {
    "id": "adzuna-5976165236",
    "title": "Cardiac Sonographer | Regional WA | Permanent | Sponsorship Available",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251211",
    "posted": "2026-11-27",
    "slug": "sydney-cardiac-sonographer-regional-wa-permanent-sponsorship-available-482-186-sponsorship",
    "url": "jobs/sydney-cardiac-sonographer-regional-wa-permanent-sponsorship-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5976165236?utm_medium=api&utm_source=13c876f1",
    "description": "About the Company Our client is an established cardiology practice delivering a full range of cardiac testing to inpatients and outpatients across regional Western Australia. You will join our client's team in a practice..."
  },
  {
    "id": "adzuna-5977099472",
    "title": "Registered Nurse - ICU",
    "company": "Talent Quarter Pty Limited",
    "logoInitial": "T",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-27",
    "slug": "adelaide-registered-nurse-icu-482-494-sponsorship",
    "url": "jobs/adelaide-registered-nurse-icu-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5977099472?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurses - Intensive Care Unit (ICU) | South Australia | 482 Sponsorship Available South Australia | Experienced ICU Nurses | International Applicants Welcome About the Opportunity: Are you an experienced Intens..."
  },
  {
    "id": "adzuna-5978242200",
    "title": "General Practitioner (VR GP & Skin Clinic) – Byron Bay, NSW (DPA position)",
    "company": "HealthcareLink Recruitment Support Partner",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "sydney-general-practitioner-vr-gp-skin-clinic-byron-bay-nsw-dpa-position-482-186-sponsorship",
    "url": "jobs/sydney-general-practitioner-vr-gp-skin-clinic-byron-bay-nsw-dpa-position-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5978242200?utm_medium=api&utm_source=13c876f1",
    "description": "Job Overview Make world-famous Byron Bay your new home - Take advantage of a DPA position & visa sponsorship available at wo well-established private-billing clinics with a high-quality approach to care in Byron Bay! Abo..."
  },
  {
    "id": "adzuna-5978947509",
    "title": "Legal Secretary (Migration)",
    "company": "Aurelia Legal Pty Ltd",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$75,000 - $85,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "521211",
    "posted": "2026-11-27",
    "slug": "sydney-legal-secretary-migration-482-186-sponsorship",
    "url": "jobs/sydney-legal-secretary-migration-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5978947509?utm_medium=api&utm_source=13c876f1",
    "description": "Company: Aurelia Legal Pty Ltd Position: Legal Secretary (Migration) Salary: $70,000 – $80,000 plus Superannuation Term: Permanent, Full-time Location: Victoria About Us We are a boutique migration law firm based in Vict..."
  },
  {
    "id": "adzuna-5979759057",
    "title": "Audit and Assurance Analyst",
    "company": "konnecting",
    "logoInitial": "K",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "finance",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$70,000 - $90,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "221111",
    "posted": "2026-11-27",
    "slug": "sydney-audit-and-assurance-analyst-482-186-sponsorship",
    "url": "jobs/sydney-audit-and-assurance-analyst-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5979759057?utm_medium=api&utm_source=13c876f1",
    "description": "Primary Role Statement An Audit Analyst is primarily responsible for coordinating staff members below them to coordinate the audit and deliver an audit file that addresses all key risks identified in conjunction with the..."
  },
  {
    "id": "jooble-4174104429517019557",
    "title": "Pet Care Assistant",
    "company": "Beacon Pet Spa",
    "logoInitial": "B",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$56,316 - $58,292 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "hobart-pet-care-assistant-482-494-sponsorship",
    "url": "jobs/hobart-pet-care-assistant-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/4174104429517019557",
    "description": "Beacon Pet Spa, a pet grooming salon in Hobart, Australia, is hiring a Pet Care Assistant (3 openings). You will care for pets while their families are away.\n\nWhat you will do:\n- Feed pets and give medicines as directed\n..."
  },
  {
    "id": "jooble--7119880552054051432",
    "title": "Customer Service Advisor",
    "company": "Clover Plumbing & Heating",
    "logoInitial": "C",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$56,316 - $61,256 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "adelaide-customer-service-advisor-482-494-sponsorship",
    "url": "jobs/adelaide-customer-service-advisor-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-7119880552054051432",
    "description": "Clover Plumbing & Heating, a plumbing and heating company in Adelaide, Australia, is hiring a Customer Service Advisor (2 openings). You will help customers by phone, chat and email in a friendly, supportive team.\n\nWhat ..."
  },
  {
    "id": "jooble-2533488580333537778",
    "title": "Warehouse Operative",
    "company": "Birch Logistics",
    "logoInitial": "B",
    "location": "Gold Coast, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$54,340 - $59,280 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "gold-coast-warehouse-operative-482-494-sponsorship",
    "url": "jobs/gold-coast-warehouse-operative-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/2533488580333537778",
    "description": "Birch Logistics, a logistics and warehousing company in Gold Coast, Australia, is hiring a Warehouse Operative. No experience needed. We train you from day one.\n\nWhat you will do:\n- Pick, pack and dispatch orders accurat..."
  },
  {
    "id": "jooble--599246196931369342",
    "title": "Senior Advanced NDT and Imaging Specialist",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-11-27",
    "slug": "sydney-senior-advanced-ndt-and-imaging-specialist-482-186-sponsorship",
    "url": "jobs/sydney-senior-advanced-ndt-and-imaging-specialist-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-599246196931369342",
    "description": " Senior NDT specialists interpret inspection data such as industrial CT volumes, X-ray images, ultrasonic scans, shearography and fiber optic records, then write dispositions explaining each call. They also comment on im..."
  },
  {
    "id": "jooble-1629582604049040606",
    "title": "Procurement Manager, Energy & Charging Construction, APAC",
    "company": "Tesla",
    "logoInitial": "T",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-procurement-manager-energy-charging-construction-apac-482-186-sponsorship",
    "url": "jobs/sydney-procurement-manager-energy-charging-construction-apac-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/1629582604049040606",
    "description": " What To Expect \r\n Tesla's Energy Deployment team is seeking candidates with construction procurement and outsourced labor services experience. This role will primarily involve identifying suppliers and negotiating agree..."
  },
  {
    "id": "jooble-8718268386735092593",
    "title": "Art and Photography Curators",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$108,680 - $197,600 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-art-and-photography-curators-482-186-sponsorship",
    "url": "jobs/sydney-art-and-photography-curators-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/8718268386735092593",
    "description": " Curators, collection specialists, gallery and auction specialists and photo archivists review artworks and photographs, judging attribution, date, medium, edition and how each work should be shown and described. They fl..."
  },
  {
    "id": "jooble-7018858800853040759",
    "title": "Senior Metallurgist / Welding Inspector",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$79,040 - $118,560 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "322313",
    "posted": "2026-11-27",
    "slug": "sydney-senior-metallurgist-welding-inspector-482-186-sponsorship",
    "url": "jobs/sydney-senior-metallurgist-welding-inspector-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/7018858800853040759",
    "description": " Metallurgists and welding inspectors decide whether micrographs, heat-treated parts, coatings, weldments and laser powder bed fusion builds meet the relevant standards, for a client in advanced manufacturing and materia..."
  },
  {
    "id": "jooble-5375962238101322380",
    "title": "Project Engineer/Senior Project Engineer ( MEP - Data Center Construction)",
    "company": "Turner & Townsend",
    "logoInitial": "T",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "engineering",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "233999",
    "posted": "2026-11-27",
    "slug": "sydney-project-engineersenior-project-engineer-mep-data-center-construction-482-186-sponsorship",
    "url": "jobs/sydney-project-engineersenior-project-engineer-mep-data-center-construction-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/5375962238101322380",
    "description": " Company Description \r\n Who is Turner & Townsend?\r\n All over the world people are using buildings, infrastructure, and assets we helped to deliver. It could be the hospital they work in, the railway they travel on every ..."
  },
  {
    "id": "jooble--3819733934910291935",
    "title": "Store Manager",
    "company": "Anchor Fashion",
    "logoInitial": "A",
    "location": "Perth, WA",
    "state": "WA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$58,292 - $72,124 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "perth-store-manager-482-494-sponsorship",
    "url": "jobs/perth-store-manager-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-3819733934910291935",
    "description": "Anchor Fashion, a clothing store in Perth, Australia, is hiring a Store Manager. You will lead the store team, keep shelves full and make every visit a good one.\n\nWhat you will do:\n- Open and close the store and manage c..."
  },
  {
    "id": "jooble--1914673060308957286",
    "title": "Technical Program Manager, Residential Energy Service Engineering APAC",
    "company": "Tesla",
    "logoInitial": "T",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-technical-program-manager-residential-energy-service-engineering-apac-482-186-sponsorship",
    "url": "jobs/sydney-technical-program-manager-residential-energy-service-engineering-apac-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-1914673060308957286",
    "description": " What To Expect \r\n The Service Engineering team is responsible for the health and performance of every residential energy storage product deployed in the field. We ensure our new energy products are serviceable before th..."
  },
  {
    "id": "jooble--9144725602643530958",
    "title": "Caregiver",
    "company": "Dawn Home Care",
    "logoInitial": "D",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$55,328 - $60,268 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "423111",
    "posted": "2026-11-27",
    "slug": "hobart-caregiver-482-494-sponsorship",
    "url": "jobs/hobart-caregiver-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-9144725602643530958",
    "description": "Dawn Home Care, a home care agency in Hobart, Australia, is hiring a Caregiver (3 openings). You will help older people stay safe, comfortable and independent in their own homes.\n\nWhat you will do:\n- Keep clients company..."
  },
  {
    "id": "jooble--9131807199203909175",
    "title": "Assistant Project Manager/Project Coordinator - Data Center",
    "company": "Turner & Townsend",
    "logoInitial": "T",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "511112",
    "posted": "2026-11-27",
    "slug": "sydney-assistant-project-managerproject-coordinator-data-center-482-186-sponsorship",
    "url": "jobs/sydney-assistant-project-managerproject-coordinator-data-center-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-9131807199203909175",
    "description": " Company Description \r\n Who is Turner & Townsend?\r\n All over the world people are using buildings, infrastructure, and assets we helped to deliver. It could be the hospital they work in, the railway they travel on every ..."
  },
  {
    "id": "jooble--6994881783455246129",
    "title": "Regional Fleet Manager",
    "company": "BYD",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-regional-fleet-manager-482-186-sponsorship",
    "url": "jobs/sydney-regional-fleet-manager-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-6994881783455246129",
    "description": " About BYD \r\n BYD is a high-tech company devoted to technological innovations for a better life. BYD is dedicated to providing zero-emission energy solutions. \r\n As a leading battery-electric zero-emission vehicle (ZEV) ..."
  },
  {
    "id": "jooble-5157743466844943286",
    "title": "Clinic Assistant",
    "company": "Saltire Medical Center",
    "logoInitial": "S",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$58,292 - $65,208 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "canberra-clinic-assistant-482-186-sponsorship",
    "url": "jobs/canberra-clinic-assistant-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/5157743466844943286",
    "description": "Saltire Medical Center, a family medical clinic in Canberra, Australia, is hiring a Clinic Assistant (2 openings). You will help our doctors give great care and keep the clinic running smoothly.\n\nWhat you will do:\n- Prep..."
  },
  {
    "id": "jooble--1231112863261655923",
    "title": "Senior Electronics Quality Engineer",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$79,040 - $118,560 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-senior-electronics-quality-engineer-482-186-sponsorship",
    "url": "jobs/sydney-senior-electronics-quality-engineer-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-1231112863261655923",
    "description": " Electronics quality engineers share inspection know-how for a project on advanced assembly and inspection. You review PCB CAM and Gerber data for manufacturability, carry out IPC 610 and 620 visual inspections, analyze ..."
  },
  {
    "id": "jooble-1434293682542887327",
    "title": "Home Support Worker",
    "company": "Bramble Home Care",
    "logoInitial": "B",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$59,280 - $65,208 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "423111",
    "posted": "2026-11-27",
    "slug": "canberra-home-support-worker-482-186-sponsorship",
    "url": "jobs/canberra-home-support-worker-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/1434293682542887327",
    "description": "Bramble Home Care, a home care agency in Canberra, Australia, is hiring a Home Support Worker (3 openings). You will give hands-on personal care to clients at home and work closely with our nurses.\n\nWhat you will do:\n- H..."
  },
  {
    "id": "jooble-2243966420575310298",
    "title": "Research Evaluation Specialist (PhD or Masters / Researcher / Professor)",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-11-27",
    "slug": "sydney-research-evaluation-specialist-phd-or-masters-researcher-professor-482-186-sponsorship",
    "url": "jobs/sydney-research-evaluation-specialist-phd-or-masters-researcher-professor-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/2243966420575310298",
    "description": " Researchers and academics write very hard original questions and verified answers to stress-test advanced AI models. Each item needs citations to primary sources, must resist shortcuts, and is tried on AI systems then m..."
  },
  {
    "id": "jooble-5234810371972850881",
    "title": "Mechanical Engineering Expert",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$118,560 - $237,120 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "321212",
    "posted": "2026-11-27",
    "slug": "sydney-mechanical-engineering-expert-482-186-sponsorship",
    "url": "jobs/sydney-mechanical-engineering-expert-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/5234810371972850881",
    "description": " Coding-heavy work for mechanical engineers. Contributors build, solve and check engineering problems spanning structural, thermal, mechanical and multiphysics work, such as converting real-world physical needs into comp..."
  },
  {
    "id": "jooble--4890202404212340972",
    "title": "Senior Electrical Engineer",
    "company": "CIMIC",
    "logoInitial": "C",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "engineering",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "233311",
    "posted": "2026-11-27",
    "slug": "sydney-senior-electrical-engineer-482-186-sponsorship",
    "url": "jobs/sydney-senior-electrical-engineer-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-4890202404212340972",
    "description": " Sedgman Pty Limited is a market leader in the design, construction and operation of mineral processing plants for the global resources sector. Our specialised technical expertise, proven track record in Engineering, Pro..."
  },
  {
    "id": "jooble-2968283362019797628",
    "title": "Project Engineer",
    "company": "Invictus People",
    "logoInitial": "I",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "engineering",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$120,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "233999",
    "posted": "2026-11-27",
    "slug": "adelaide-project-engineer-482-494-sponsorship",
    "url": "jobs/adelaide-project-engineer-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/2968283362019797628",
    "description": " The opportunity  An established Adelaide manufacturer is hiring a Project Engineer into its Innovation and Product Development team. \r\n This is not a deskbound design job. You’ll own projects from problem definition to ..."
  },
  {
    "id": "jooble--9220857802715632472",
    "title": "Assistant Manager, Go-To-Market (GTM)",
    "company": "Zeekr International",
    "logoInitial": "Z",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-assistant-manager-go-to-market-gtm-482-186-sponsorship",
    "url": "jobs/sydney-assistant-manager-go-to-market-gtm-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-9220857802715632472",
    "description": " About the Role:  We are looking for a commercially minded, analytical and proactive  Assistant Manager, Go-To-Market (GTM) to join our growing Business Operations team. \r\n\r\n This role plays a key part in supporting the ..."
  },
  {
    "id": "jooble-2415524315314435769",
    "title": "Care Assistant",
    "company": "Saltire Care Home",
    "logoInitial": "S",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$55,328 - $60,268 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "canberra-care-assistant-482-186-sponsorship",
    "url": "jobs/canberra-care-assistant-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/2415524315314435769",
    "description": "Saltire Care Home, a residential care home in Canberra, Australia, is hiring a Care Assistant (2 openings). You will help our residents with daily care and make each day a little brighter. We train you.\n\nWhat you will do..."
  },
  {
    "id": "jooble--6994797363589410215",
    "title": "Pet Care Assistant",
    "company": "Arbor Pet Care",
    "logoInitial": "A",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$55,328 - $57,304 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "brisbane-pet-care-assistant-482-494-sponsorship",
    "url": "jobs/brisbane-pet-care-assistant-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-6994797363589410215",
    "description": "Arbor Pet Care, a dog daycare and boarding center in Brisbane, Australia, is hiring a Pet Care Assistant (3 openings). You will care for pets while their families are away.\n\nWhat you will do:\n- Feed pets and give medicin..."
  },
  {
    "id": "jooble--914472131655928550",
    "title": "Early Years Educator",
    "company": "Bramble Early Learning",
    "logoInitial": "B",
    "location": "Perth, WA",
    "state": "WA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$57,304 - $61,256 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-11-27",
    "slug": "perth-early-years-educator-482-494-sponsorship",
    "url": "jobs/perth-early-years-educator-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-914472131655928550",
    "description": "Bramble Early Learning, a childcare center in Perth, Australia, is hiring an Early Years Educator (3 openings). You will lead fun, hands-on learning for toddlers and preschoolers in a warm, caring setting.\n\nWhat you will..."
  },
  {
    "id": "jooble-5200375090507926070",
    "title": "Grill Cook",
    "company": "Kingsmere Bar & Kitchen",
    "logoInitial": "K",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "hospitality",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$59,280 - $67,184 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351411",
    "posted": "2026-11-27",
    "slug": "brisbane-grill-cook-482-494-sponsorship",
    "url": "jobs/brisbane-grill-cook-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/5200375090507926070",
    "description": "Kingsmere Bar & Kitchen, a bar and restaurant in Brisbane, Australia, is hiring a Grill Cook (2 openings). You will cook fresh food to a high standard on a busy line with a supportive team.\n\nWhat you will do:\n- Prepare a..."
  },
  {
    "id": "jooble--5803760823313581369",
    "title": "Rust Architect / Backend Developer",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "engineering",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$98,800 - $138,320 AUD",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "232111",
    "posted": "2026-11-27",
    "slug": "sydney-rust-architect-backend-developer-482-186-sponsorship",
    "url": "jobs/sydney-rust-architect-backend-developer-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-5803760823313581369",
    "description": " Contract work on an AI-training project that draws on production Rust. The expert solves and checks backend problems covering APIs, persistence, concurrency, and reliability, then judges whether systems are correct and ..."
  },
  {
    "id": "jooble-3937822254272588467",
    "title": "Waiter",
    "company": "Delta Café & Bakery",
    "logoInitial": "D",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$56,316 - $59,280 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-waiter-482-186-sponsorship",
    "url": "jobs/sydney-waiter-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/3937822254272588467",
    "description": "Delta Café & Bakery, a café and bakery in Sydney, Australia, is hiring a Waiter (2 openings). You will look after our guests from the first hello to the last coffee.\n\nWhat you will do:\n- Greet guests, explain the menu an..."
  },
  {
    "id": "jooble-8107185981753166290",
    "title": "Warehouse Operative",
    "company": "Saltire Fulfillment",
    "logoInitial": "S",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$59,280 - $64,220 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "canberra-warehouse-operative-482-186-sponsorship",
    "url": "jobs/canberra-warehouse-operative-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/8107185981753166290",
    "description": "Saltire Fulfillment, an online order fulfillment center in Canberra, Australia, is hiring a Warehouse Operative. No experience needed. We train you from day one.\n\nWhat you will do:\n- Pick, pack and dispatch orders accura..."
  },
  {
    "id": "jooble-5054748076190338640",
    "title": "Quality Manager",
    "company": "Invictus People",
    "logoInitial": "I",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "adelaide-quality-manager-482-494-sponsorship",
    "url": "jobs/adelaide-quality-manager-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/5054748076190338640",
    "description": " Quality Manager  Invictus People is proud to be partnering with Century Engineering in the search for an experienced Quality Manager to join their business in Adelaide. \r\n With a strong focus on Defence and mining proje..."
  },
  {
    "id": "jooble-5561780832783882069",
    "title": "Assistant Restaurant Manager",
    "company": "Kingsmere Restaurant Group",
    "logoInitial": "K",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "hospitality",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$65,208 - $78,052 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "141111",
    "posted": "2026-11-27",
    "slug": "brisbane-assistant-restaurant-manager-482-494-sponsorship",
    "url": "jobs/brisbane-assistant-restaurant-manager-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/5561780832783882069",
    "description": "Kingsmere Restaurant Group, a restaurant group in Brisbane, Australia, is hiring an Assistant Restaurant Manager. You will lead the front-of-house team and make sure every guest leaves happy.\n\nWhat you will do:\n- Run shi..."
  },
  {
    "id": "jooble--3343375295908327080",
    "title": "Housekeeper",
    "company": "Private household, Adelaide",
    "logoInitial": "P",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "trades",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$64,220 - $72,124 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "811211",
    "posted": "2026-11-27",
    "slug": "adelaide-housekeeper-482-494-sponsorship",
    "url": "jobs/adelaide-housekeeper-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-3343375295908327080",
    "description": "We are a family in Adelaide, Australia, hiring a Housekeeper. We are looking for a trustworthy, careful housekeeper to come every week.\n\nWhat you will do:\n- Clean the kitchen and bathrooms top to bottom\n- Dust, vacuum an..."
  },
  {
    "id": "jooble-3783662077497603452",
    "title": "Medical Assistant",
    "company": "Cedar Medical Center",
    "logoInitial": "C",
    "location": "Gold Coast, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$58,292 - $65,208 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "gold-coast-medical-assistant-482-494-sponsorship",
    "url": "jobs/gold-coast-medical-assistant-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/3783662077497603452",
    "description": "Cedar Medical Center, a family medical clinic in Gold Coast, Australia, is hiring a Medical Assistant (2 openings). You will help our doctors give great care and keep the clinic running smoothly.\n\nWhat you will do:\n- Pre..."
  },
  {
    "id": "jooble--7077826902607309904",
    "title": "Customer Service Advisor",
    "company": "Bluebell Motors",
    "logoInitial": "B",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$54,340 - $59,280 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "canberra-customer-service-advisor-482-186-sponsorship",
    "url": "jobs/canberra-customer-service-advisor-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-7077826902607309904",
    "description": "Bluebell Motors, a car repair workshop in Canberra, Australia, is hiring a Customer Service Advisor (3 openings). You will help customers by phone, chat and email in a friendly, supportive team.\n\nWhat you will do:\n- Answ..."
  },
  {
    "id": "jooble--7523698635005045944",
    "title": "Senior Industrial Trades and Maintenance Expert",
    "company": "micro1",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Temporary",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "sydney-senior-industrial-trades-and-maintenance-expert-482-186-sponsorship",
    "url": "jobs/sydney-senior-industrial-trades-and-maintenance-expert-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-7523698635005045944",
    "description": " Seasoned tradespeople review project documents from their specialty, such as mechanical installation drawings, millwright records, field diagrams, pest control layouts, textile schematics and stage lighting plots. They ..."
  },
  {
    "id": "jooble-6214121330267526258",
    "title": "Companion Carer",
    "company": "Saltire Home Care",
    "logoInitial": "S",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$57,304 - $62,244 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "423111",
    "posted": "2026-11-27",
    "slug": "canberra-companion-carer-482-186-sponsorship",
    "url": "jobs/canberra-companion-carer-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/6214121330267526258",
    "description": "Saltire Home Care, a home care agency in Canberra, Australia, is hiring a Companion Carer (2 openings). You will help older people stay safe, comfortable and independent in their own homes.\n\nWhat you will do:\n- Keep clie..."
  },
  {
    "id": "jooble-3032181500216126030",
    "title": "Home Tutor",
    "company": "Private household, Sydney",
    "logoInitial": "P",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$66,196 - $78,052 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-11-27",
    "slug": "sydney-home-tutor-482-186-sponsorship",
    "url": "jobs/sydney-home-tutor-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/3032181500216126030",
    "description": "We are a family in Sydney, Australia, hiring a Home Tutor. We are looking for a patient tutor to help our children with maths and reading at home.\n\nWhat you will do:\n- Help with homework and review what was taught at sch..."
  },
  {
    "id": "jooble--6375687248214231767",
    "title": "Tutor",
    "company": "Saltire Tutors",
    "logoInitial": "S",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$60,268 - $75,088 AUD",
    "type": "Part-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-11-27",
    "slug": "canberra-tutor-482-186-sponsorship",
    "url": "jobs/canberra-tutor-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-6375687248214231767",
    "description": "Saltire Tutors, a tutoring center in Canberra, Australia, is hiring a Tutor (3 openings). You will help students catch up, keep up and get ahead in small groups and one-to-one.\n\nWhat you will do:\n- Tutor students one-to-..."
  },
  {
    "id": "jooble--4037379439224379314",
    "title": "Senior Account Executive - ANZ",
    "company": "Dropbox",
    "logoInitial": "D",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "225412",
    "posted": "2026-11-27",
    "slug": "sydney-senior-account-executive-anz-482-186-sponsorship",
    "url": "jobs/sydney-senior-account-executive-anz-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-4037379439224379314",
    "description": " Role Description As an Senior Account Executive in A NZ , you will grow customer relationships and revenue with Dropbox Core as your primary product. You will be developing existing accounts, and also creating and closi..."
  },
  {
    "id": "jooble--5572479416143564040",
    "title": "Front Desk Agent",
    "company": "Copper Hotel",
    "logoInitial": "C",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$57,304 - $61,256 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "brisbane-front-desk-agent-482-494-sponsorship",
    "url": "jobs/brisbane-front-desk-agent-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-5572479416143564040",
    "description": "Copper Hotel, a city hotel in Brisbane, Australia, is hiring a Front Desk Agent (2 openings). You will be the first face our guests see and the person they come to with questions.\n\nWhat you will do:\n- Check guests in and..."
  },
  {
    "id": "jooble--5810061321241004735",
    "title": "Administrative Assistant",
    "company": "Beacon Tutors",
    "logoInitial": "B",
    "location": "Gold Coast, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$54,340 - $60,268 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "gold-coast-administrative-assistant-482-494-sponsorship",
    "url": "jobs/gold-coast-administrative-assistant-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-5810061321241004735",
    "description": "Beacon Tutors, a tutoring center in Gold Coast, Australia, is hiring an Administrative Assistant. You will keep our office running smoothly and welcome every visitor.\n\nWhat you will do:\n- Greet visitors and answer calls\n..."
  },
  {
    "id": "jooble-2969398887756210708",
    "title": "Administrative Assistant",
    "company": "Saltire Medical Center",
    "logoInitial": "S",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$59,280 - $65,208 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "canberra-administrative-assistant-482-186-sponsorship",
    "url": "jobs/canberra-administrative-assistant-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/2969398887756210708",
    "description": "Saltire Medical Center, a family medical clinic in Canberra, Australia, is hiring an Administrative Assistant. You will keep our office running smoothly and welcome every visitor.\n\nWhat you will do:\n- Greet visitors and ..."
  },
  {
    "id": "jooble--559895640415503822",
    "title": "Receptionist",
    "company": "Saltire Tutors",
    "logoInitial": "S",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$57,304 - $63,232 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "542111",
    "posted": "2026-11-27",
    "slug": "canberra-receptionist-482-186-sponsorship",
    "url": "jobs/canberra-receptionist-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/-559895640415503822",
    "description": "Saltire Tutors, a tutoring center in Canberra, Australia, is hiring a Receptionist (3 openings). You will keep our office running smoothly and welcome every visitor.\n\nWhat you will do:\n- Greet visitors and answer calls\n-..."
  },
  {
    "id": "adzuna-5980440494",
    "title": "General Practitioner (VR GP) - Northern Adelaide, SA (DPA position)",
    "company": "HealthcareLink Recruitment Support Partner",
    "logoInitial": "H",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "adelaide-general-practitioner-vr-gp-northern-adelaide-sa-dpa-position-482-494-sponsorship",
    "url": "jobs/adelaide-general-practitioner-vr-gp-northern-adelaide-sa-dpa-position-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980440494?utm_medium=api&utm_source=13c876f1",
    "description": "Job Overview This friendly, modern GP practice just north of Adelaide is offering earning potential of over $400,000pa as well as DPA and visa sponsorship! Step into a fully established patient base Ultra-modern and purp..."
  },
  {
    "id": "adzuna-5980612269",
    "title": "General Practitioner (VR GP) - South West Brisbane, QLD (DPA position)",
    "company": "HealthcareLink Recruitment Support Partner",
    "logoInitial": "H",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "brisbane-general-practitioner-vr-gp-south-west-brisbane-qld-dpa-position-482-494-sponsorship",
    "url": "jobs/brisbane-general-practitioner-vr-gp-south-west-brisbane-qld-dpa-position-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980612269?utm_medium=api&utm_source=13c876f1",
    "description": "Job Overview Half an hour from central Brisbane city centre and an hour from the Gold Coast, with DPA and visa sponsorship available, this practice in an ideal location! High patient demand – you will be fully booked in ..."
  },
  {
    "id": "adzuna-5980612280",
    "title": "General Practitioner (VR GP) – North of Brisbane/ near Sunshine Coast, QLD (DPA)",
    "company": "HealthcareLink Recruitment Support Partner",
    "logoInitial": "H",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "brisbane-general-practitioner-vr-gp-north-of-brisbane-near-sunshine-coast-qld-dpa-482-494-sponsorship",
    "url": "jobs/brisbane-general-practitioner-vr-gp-north-of-brisbane-near-sunshine-coast-qld-dpa-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980612280?utm_medium=api&utm_source=13c876f1",
    "description": "Job Overview Embrace the wonderful QLD lifestyle between Brisbane and the Sunshine coast and work as a GP at an established private billing practice that is experiencing growth in patient demand Purpose-built practice wi..."
  },
  {
    "id": "adzuna-5980818529",
    "title": "General Practitioner - After Hours & Weekends | DPA | Carrum Downs Doctors",
    "company": "Partnered Health",
    "logoInitial": "P",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$300,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-11-27",
    "slug": "melbourne-general-practitioner-after-hours-weekends-dpa-carrum-downs-doctors-482-186-sponsorship",
    "url": "jobs/melbourne-general-practitioner-after-hours-weekends-dpa-carrum-downs-doctors-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980818529?utm_medium=api&utm_source=13c876f1",
    "description": "Carrum Downs Doctors is looking for FRACGP, RACGP PEP Specialist Pathway or Expedited Specialist Pathway GPs for after-hours and weekend sessions. Located within one of Melbourne’s fastest-growing residential corridors, ..."
  },
  {
    "id": "adzuna-5980819753",
    "title": "Associate Dentist - Bunbury",
    "company": "Bridge Crown Consulting Pty Ltd",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252312",
    "posted": "2026-11-27",
    "slug": "sydney-associate-dentist-bunbury-482-186-sponsorship",
    "url": "jobs/sydney-associate-dentist-bunbury-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980819753?utm_medium=api&utm_source=13c876f1",
    "description": "Location Bunbury is the South West’s regional hub, a coastal city where the working week can end with a walk along the Koombana Bay foreshore, where wild dolphins are known to visit. Weekends bring the farmers’ markets, ..."
  },
  {
    "id": "adzuna-5980909718",
    "title": "Pool - Midwives",
    "company": "Mor. Healthcare",
    "logoInitial": "M",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-27",
    "slug": "melbourne-pool-midwives-482-186-sponsorship",
    "url": "jobs/melbourne-pool-midwives-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5980909718?utm_medium=api&utm_source=13c876f1",
    "description": "Job Description Job title: Registered Midwife – Midwifery Pool | Melbourne, Victoria | Visa Sponsorship Available Location: Melbourne (western suburbs), Victoria Work type: Permanent, full-time or part-time Summary (for ..."
  },
  {
    "id": "adzuna-5979760626",
    "title": "EOI 2027 Primary & Secondary Teachers - Regional & Rural Locations",
    "company": "Killeen Education Recruitment",
    "logoInitial": "K",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$90,000 - $135,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-11-27",
    "slug": "sydney-eoi-2027-primary-secondary-teachers-regional-rural-locations-482-186-sponsorship",
    "url": "jobs/sydney-eoi-2027-primary-secondary-teachers-regional-rural-locations-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5979760626?utm_medium=api&utm_source=13c876f1",
    "description": "Ready for a rewarding teaching opportunity and a change of scenery? Killeen Education Recruitment is seeking expressions of interest from primary and secondary teachers interested in permanent and fixed-term opportunitie..."
  },
  {
    "id": "adzuna-5979007760",
    "title": "MSK Physiotherapist",
    "company": "HealthcareLink Support",
    "logoInitial": "H",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252511",
    "posted": "2026-11-26",
    "slug": "adelaide-msk-physiotherapist-482-494-sponsorship",
    "url": "jobs/adelaide-msk-physiotherapist-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5979007760?utm_medium=api&utm_source=13c876f1",
    "description": "Job title: MSK Physiotherapist - Visa Sponsorship/Relocation Assist - Regional NSW Working Hours: FT 38 hours/week Salary: Up to $100K per annum plus super  travel allowance  relocation assistance Location: Regional SA R..."
  },
  {
    "id": "adzuna-5978985334",
    "title": "Advanced Child Protection Practitioner, After Hours Service",
    "company": "Victorian Government",
    "logoInitial": "V",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "272511",
    "posted": "2026-11-26",
    "slug": "sydney-advanced-child-protection-practitioner-after-hours-service-482-186-sponsorship",
    "url": "jobs/sydney-advanced-child-protection-practitioner-after-hours-service-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5978985334?utm_medium=api&utm_source=13c876f1",
    "description": "The Department of Families, Fairness and Housing are seeking dedicated and qualified professionals to join their Child Protection After Hours Program as Advanced (CPP4 level) Practitioners. If you are passionate about ma..."
  },
  {
    "id": "adzuna-5978119128",
    "title": "HVAC Chiller Technician - Australia",
    "company": "You Solved",
    "logoInitial": "Y",
    "location": "Perth, WA",
    "state": "WA",
    "category": "trades",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$90,000 - $120,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "342111",
    "posted": "2026-11-25",
    "slug": "perth-hvac-chiller-technician-australia-482-494-sponsorship",
    "url": "jobs/perth-hvac-chiller-technician-australia-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5978119128?utm_medium=api&utm_source=13c876f1",
    "description": "Introduction Experienced Chiller Technician? Take your specialist skills to Australia. You Solved is an Australian recruitment and migration company connecting experienced international tradespeople with Australian emplo..."
  },
  {
    "id": "adzuna-5977737534",
    "title": "Mental Health Occupational Therapist",
    "company": "Healthcare Professionals Group",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$90,000 - $110,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-11-25",
    "slug": "sydney-mental-health-occupational-therapist-482-186-sponsorship",
    "url": "jobs/sydney-mental-health-occupational-therapist-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5977737534?utm_medium=api&utm_source=13c876f1",
    "description": "Are you an Occupational Therapist passionate about mental health and helping people achieve greater independence, confidence and wellbeing? We are recruiting for a Mental Health Occupational Therapist to join a supportiv..."
  },
  {
    "id": "adzuna-5977265371",
    "title": "Senior Corporate Tax Accountant | Tax & CFO Advisory",
    "company": "Beckway Professionals",
    "logoInitial": "B",
    "location": "Perth, WA",
    "state": "WA",
    "category": "finance",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$120,000 - $150,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "221111",
    "posted": "2026-11-25",
    "slug": "perth-senior-corporate-tax-accountant-tax-cfo-advisory-482-494-sponsorship",
    "url": "jobs/perth-senior-corporate-tax-accountant-tax-cfo-advisory-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5977265371?utm_medium=api&utm_source=13c876f1",
    "description": "Senior Corporate Tax Accountant | Tax & CFO Advisory Perth CBD | $120,000–$150,000 Package Including Super | Listed & Corporate Clients Are you an experienced Corporate Tax Accountant who enjoys complex technical work, r..."
  },
  {
    "id": "adzuna-5976050220",
    "title": "MLHD - Staff Specialist Paediatrician - Griffith (Apply via eCredential)",
    "company": "Murrumbidgee Local Health District",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-11-23",
    "slug": "sydney-mlhd-staff-specialist-paediatrician-griffith-apply-via-ecredential-482-186-sponsorship",
    "url": "jobs/sydney-mlhd-staff-specialist-paediatrician-griffith-apply-via-ecredential-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5976050220?utm_medium=api&utm_source=13c876f1",
    "description": "Employment Type: Permanent Full Time or Part Time, Fixed Term Contracts Available Position Classification: Staff Specialist/Senior Staff Specialist Remuneration: $252,285 to $340,845 award rate with private practice allo..."
  },
  {
    "id": "adzuna-5976049676",
    "title": "Registered Nurse ED / Acute / Aged Care",
    "company": "Murrumbidgee Local Health District",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-23",
    "slug": "sydney-registered-nurse-ed-acute-aged-care-482-186-sponsorship",
    "url": "jobs/sydney-registered-nurse-ed-acute-aged-care-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5976049676?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse - Registered Nurse ED / Acute / Aged Care Join our close-knit team in Lockhart, where no two days are the same and your skills make a genuine difference to the lives of rural patients and communities. As..."
  },
  {
    "id": "adzuna-5973098852",
    "title": "Residential Aged Care - Physiotherapist - Barossa - Yorke - Mid North",
    "company": "Zenitas",
    "logoInitial": "Z",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "423111",
    "posted": "2026-11-21",
    "slug": "adelaide-residential-aged-care-physiotherapist-barossa-yorke-mid-north-482-494-sponsorship",
    "url": "jobs/adelaide-residential-aged-care-physiotherapist-barossa-yorke-mid-north-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5973098852?utm_medium=api&utm_source=13c876f1",
    "description": "Physiotherapist | Yorke Peninsula, SA | Coastal Lifestyle & Sponsorship Opportunities Ready for a sea change? Build a rewarding Physiotherapy career in one of South Australia's beautiful coastal regions! Imagine swapping..."
  },
  {
    "id": "adzuna-5970524310",
    "title": "Registered Nurse",
    "company": "Unite Recruitment",
    "logoInitial": "U",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-19",
    "slug": "perth-registered-nurse-482-494-sponsorship",
    "url": "jobs/perth-registered-nurse-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5970524310?utm_medium=api&utm_source=13c876f1",
    "description": "REGISTERED NURSE: JOIN A CARING TEAM SUPPORTING AGED CARE RESIDENTS IN SOUTH WEST WA Our client, a well-regarded aged care provider, is seeking a compassionate and dedicated Registered Nurse to join their team in South W..."
  },
  {
    "id": "adzuna-5968895621",
    "title": "Lower Primary Teacher",
    "company": "HARKE Recruitment",
    "logoInitial": "H",
    "location": "Darwin, NT",
    "state": "NT",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-11-17",
    "slug": "darwin-lower-primary-teacher-482-494-sponsorship",
    "url": "jobs/darwin-lower-primary-teacher-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5968895621?utm_medium=api&utm_source=13c876f1",
    "description": "Lower Primary Teacher | Darwin, NT Full-time, ongoing opportunities | Commencing Term 1, 2027 | $95,551–$137,031  Super  Relocation Support About the School HARKE Recruitment has partnered with a well-established indepen..."
  },
  {
    "id": "adzuna-5968532990",
    "title": "Physiotherapist",
    "company": "Juniper",
    "logoInitial": "J",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252511",
    "posted": "2026-11-17",
    "slug": "sydney-physiotherapist-482-186-sponsorship",
    "url": "jobs/sydney-physiotherapist-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5968532990?utm_medium=api&utm_source=13c876f1",
    "description": "About Juniper: At Juniper, Best Care and Services is at the heart of everything we do. It’s about putting people first, recognising individuality, supporting safety and wellbeing, building meaningful connections and deli..."
  },
  {
    "id": "adzuna-5967976865",
    "title": "Psychologist - Australia",
    "company": "Worldwise Talent",
    "logoInitial": "W",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "272311",
    "posted": "2026-11-17",
    "slug": "perth-psychologist-australia-482-494-sponsorship",
    "url": "jobs/perth-psychologist-australia-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5967976865?utm_medium=api&utm_source=13c876f1",
    "description": "Assessment and disability Psychology across Australia About the role Community and disability psychology roles, placed with Australian employers who sponsor qualified psychologists. The primary focus is psychological ass..."
  },
  {
    "id": "adzuna-5967836590",
    "title": "Professional Chef / Cook (Contract) - Warrnambool VIC",
    "company": "Austcorp Executive",
    "logoInitial": "A",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$88,920 - $98,800 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351311",
    "posted": "2026-11-17",
    "slug": "melbourne-professional-chef-cook-contract-warrnambool-vic-482-186-sponsorship",
    "url": "jobs/melbourne-professional-chef-cook-contract-warrnambool-vic-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5967836590?utm_medium=api&utm_source=13c876f1",
    "description": "Are you a Chef or Cook based in Warrnambool, VIC? AustCorp HealthCare is currently looking for a Cook or Chef to work with our trusted aged care client in Warrnambool in regional Victoria for 2 months, morning & Afternoo..."
  },
  {
    "id": "adzuna-5966696312",
    "title": "Associate Nurse Unit Manager (RN3) Mental Health",
    "company": "Sentio Recruit",
    "logoInitial": "S",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$120,000 - $125,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-15",
    "slug": "brisbane-associate-nurse-unit-manager-rn3-mental-health-482-494-sponsorship",
    "url": "jobs/brisbane-associate-nurse-unit-manager-rn3-mental-health-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5966696312?utm_medium=api&utm_source=13c876f1",
    "description": "Associate Nurse Unit Manager - Mental Health About the Opportunity Are you a values‑driven Registered Psychiatric Nurse looking to deepen your expertise and contribute to a service undergoing significant growth? With mul..."
  },
  {
    "id": "adzuna-5966093901",
    "title": "Locum Radiographer",
    "company": "I-Med Radiology Network",
    "logoInitial": "I",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "251211",
    "posted": "2026-11-15",
    "slug": "sydney-locum-radiographer-482-186-sponsorship",
    "url": "jobs/sydney-locum-radiographer-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5966093901?utm_medium=api&utm_source=13c876f1",
    "description": "Description If you're seeking the opportunity to gain new experiences whilst exploring the country and are passionate about the delivery of excellence in medical imaging services to patients, referrers and the community,..."
  },
  {
    "id": "adzuna-5965488619",
    "title": "Registered Mental Health Nurse",
    "company": "Sentio Recruit",
    "logoInitial": "S",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$86,000 - $107,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-14",
    "slug": "melbourne-registered-mental-health-nurse-482-186-sponsorship",
    "url": "jobs/melbourne-registered-mental-health-nurse-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5965488619?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Mental Health Nurse (RPN2/3) - Melbourne, Victoria About the Opportunity Are you a values-driven Registered Mental Health Nurse ready to build upon your post-registration nursing experience? With several oppor..."
  },
  {
    "id": "adzuna-5964771981",
    "title": "Associate Nurse Unit Manager (RN3) Mental Health",
    "company": "Sentio Recruit",
    "logoInitial": "S",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$120,000 - $125,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-14",
    "slug": "hobart-associate-nurse-unit-manager-rn3-mental-health-482-494-sponsorship",
    "url": "jobs/hobart-associate-nurse-unit-manager-rn3-mental-health-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964771981?utm_medium=api&utm_source=13c876f1",
    "description": "Associate Nurse Unit Manager - Mental Health About the Opportunity Are you a values‑driven Registered Psychiatric Nurse looking to deepen your expertise and contribute to a service undergoing significant growth? With mul..."
  },
  {
    "id": "adzuna-5964770330",
    "title": "Associate Nurse Unit Manager (RN3) Mental Health",
    "company": "Sentio Recruit",
    "logoInitial": "S",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$120,000 - $125,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-14",
    "slug": "perth-associate-nurse-unit-manager-rn3-mental-health-482-494-sponsorship",
    "url": "jobs/perth-associate-nurse-unit-manager-rn3-mental-health-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964770330?utm_medium=api&utm_source=13c876f1",
    "description": "Associate Nurse Unit Manager - Mental Health About the Opportunity Are you a values‑driven Registered Psychiatric Nurse looking to deepen your expertise and contribute to a service undergoing significant growth? With mul..."
  },
  {
    "id": "adzuna-5964767175",
    "title": "Associate Nurse Unit Manager (RN3) Mental Health",
    "company": "Sentio Recruit",
    "logoInitial": "S",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$120,000 - $125,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-14",
    "slug": "canberra-associate-nurse-unit-manager-rn3-mental-health-482-186-sponsorship",
    "url": "jobs/canberra-associate-nurse-unit-manager-rn3-mental-health-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964767175?utm_medium=api&utm_source=13c876f1",
    "description": "Associate Nurse Unit Manager - Mental Health About the Opportunity Are you a values‑driven Registered Psychiatric Nurse looking to deepen your expertise and contribute to a service undergoing significant growth? With mul..."
  },
  {
    "id": "adzuna-5964763229",
    "title": "Associate Nurse Unit Manager (RN3) Mental Health",
    "company": "Sentio Recruit",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$120,000 - $125,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-14",
    "slug": "adelaide-associate-nurse-unit-manager-rn3-mental-health-482-494-sponsorship",
    "url": "jobs/adelaide-associate-nurse-unit-manager-rn3-mental-health-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964763229?utm_medium=api&utm_source=13c876f1",
    "description": "Associate Nurse Unit Manager - Mental Health About the Opportunity Are you a values‑driven Registered Psychiatric Nurse looking to deepen your expertise and contribute to a service undergoing significant growth? With mul..."
  },
  {
    "id": "adzuna-5964763053",
    "title": "Technical Leader",
    "company": "Electrolux",
    "logoInitial": "E",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-14",
    "slug": "sydney-technical-leader-482-186-sponsorship",
    "url": "jobs/sydney-technical-leader-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964763053?utm_medium=api&utm_source=13c876f1",
    "description": "Job Description At the Electrolux Group, a leading global appliance company, we strive every day to shape living for the better for our consumers, our people, and our planet. We share ideas and collaborate so that togeth..."
  },
  {
    "id": "adzuna-5964752718",
    "title": "Associate Nurse Unit Manager (RN3) Mental Health",
    "company": "Sentio Recruit",
    "logoInitial": "S",
    "location": "Darwin, NT",
    "state": "NT",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$120,000 - $125,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-14",
    "slug": "darwin-associate-nurse-unit-manager-rn3-mental-health-482-494-sponsorship",
    "url": "jobs/darwin-associate-nurse-unit-manager-rn3-mental-health-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964752718?utm_medium=api&utm_source=13c876f1",
    "description": "Associate Nurse Unit Manager - Mental Health About the Opportunity Are you a values‑driven Registered Psychiatric Nurse looking to deepen your expertise and contribute to a service undergoing significant growth? With mul..."
  },
  {
    "id": "adzuna-5964159637",
    "title": "Physiotherapist - Ballina",
    "company": "Javiera Ski",
    "logoInitial": "J",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252511",
    "posted": "2026-11-13",
    "slug": "melbourne-physiotherapist-ballina-482-186-sponsorship",
    "url": "jobs/melbourne-physiotherapist-ballina-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5964159637?utm_medium=api&utm_source=13c876f1",
    "description": "Job Description Physiotherapist | Sponsorship & PR Pathway | Regional VIC & NSW Secure your future in Australia with a clear pathway to Permanent Residency. Are you an onshore Physiotherapist looking for a role that offe..."
  },
  {
    "id": "adzuna-5961935139",
    "title": "Duty Manager, $80KS, Pub Gaming Leader, Sponsorship, Canberra",
    "company": "Placed Recruitment",
    "logoInitial": "P",
    "location": "Canberra, ACT",
    "state": "ACT",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "141111",
    "posted": "2026-11-12",
    "slug": "canberra-duty-manager-80ks-pub-gaming-leader-sponsorship-canberra-482-186-sponsorship",
    "url": "jobs/canberra-duty-manager-80ks-pub-gaming-leader-sponsorship-canberra-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5961935139?utm_medium=api&utm_source=13c876f1",
    "description": "About the Opportunity An established, family-owned hospitality group is seeking experienced Duty Managers who have already worked extensively in pub gaming environments for high-performing venues within the broader Canbe..."
  },
  {
    "id": "adzuna-5961871661",
    "title": "Sheet Metal Fabricator",
    "company": "You Solved",
    "logoInitial": "Y",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 - $100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "322313",
    "posted": "2026-11-12",
    "slug": "sydney-sheet-metal-fabricator-482-186-sponsorship",
    "url": "jobs/sydney-sheet-metal-fabricator-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5961871661?utm_medium=api&utm_source=13c876f1",
    "description": "Introduction Sheet Metal Fabricator – Visa Sponsorship Opportunity (Australia) Are you an experienced Sheet Metal Fabricator looking for an opportunity to work and build your career in Australia? We are currently recruit..."
  },
  {
    "id": "adzuna-5961707717",
    "title": "Head Chef, Sous Chef & Chef de Partie - Sponsorship Available",
    "company": "Australia Chef Migration",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$75,000 - $90,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351311",
    "posted": "2026-11-12",
    "slug": "sydney-head-chef-sous-chef-chef-de-partie-sponsorship-available-482-186-sponsorship",
    "url": "jobs/sydney-head-chef-sous-chef-chef-de-partie-sponsorship-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5961707717?utm_medium=api&utm_source=13c876f1",
    "description": "Are you an experienced Chef looking for your next career move? Do you want to work with an employer who will sponsor you through to the 186 visa? Are you currently on a 485 Graduate Visa or a 482 Skills in Demand Visa? A..."
  },
  {
    "id": "adzuna-5961423434",
    "title": "Registered Nurses & Enrolled Nurses - Aged Care NT",
    "company": "National Health Recruitment",
    "logoInitial": "N",
    "location": "Darwin, NT",
    "state": "NT",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-11-11",
    "slug": "darwin-registered-nurses-enrolled-nurses-aged-care-nt-482-494-sponsorship",
    "url": "jobs/darwin-registered-nurses-enrolled-nurses-aged-care-nt-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5961423434?utm_medium=api&utm_source=13c876f1",
    "description": "10th November, 2026 NHR Staffing Group is seeking experienced Registered Nurses and Enrolled Nurses for flexible casual agency opportunities across aged care services in the Northern Territory. Roles Registered Nurses (R..."
  },
  {
    "id": "adzuna-5961423431",
    "title": "Project Manager - Powerlines",
    "company": "RSGx",
    "logoInitial": "R",
    "location": "Perth, WA",
    "state": "WA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-11",
    "slug": "perth-project-manager-powerlines-482-494-sponsorship",
    "url": "jobs/perth-project-manager-powerlines-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5961423431?utm_medium=api&utm_source=13c876f1",
    "description": "09th November, 2026 Who We Are: RSGx is a provider of innovative, multidisciplinary and integrated mechanical and electrical solutions in the transport infrastructure, oil and gas, resource and minerals, renewables, tran..."
  },
  {
    "id": "adzuna-5960519309",
    "title": "Learning & Development Manager",
    "company": "Marriott Hotels Resorts",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-11",
    "slug": "sydney-learning-development-manager-482-186-sponsorship",
    "url": "jobs/sydney-learning-development-manager-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5960519309?utm_medium=api&utm_source=13c876f1",
    "description": "Description Position Summary At Emirates Wolgan Valley, a Ritz-Carlton Lodge , the Learning & Development Manager is responsible for fostering a culture of continuous learning, leadership excellence, and service distinct..."
  },
  {
    "id": "adzuna-5960406383",
    "title": "Roofers & Roofing Trade Assistants | WHV Welcome | Adelaide",
    "company": "IM Partners",
    "logoInitial": "I",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "trades",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$79,040 - $89,440 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "333311",
    "posted": "2026-11-11",
    "slug": "adelaide-roofers-roofing-trade-assistants-whv-welcome-adelaide-482-494-sponsorship",
    "url": "jobs/adelaide-roofers-roofing-trade-assistants-whv-welcome-adelaide-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5960406383?utm_medium=api&utm_source=13c876f1",
    "description": "IM Partners is recruiting on behalf of Roofers of Adelaide for experienced Roofers and Roofing Trade Assistants to join its growing residential roofing teams. We've got plenty of work happening across Adelaide and are lo..."
  },
  {
    "id": "adzuna-5960175121",
    "title": "Learning & Development Manager _ Emirates Wolgan Valley, a Ritz-Carlton Lodge",
    "company": "Marriott International",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-11-10",
    "slug": "sydney-learning-development-manager-emirates-wolgan-valley-a-ritz-carlton-lodge-482-186-sponsorship",
    "url": "jobs/sydney-learning-development-manager-emirates-wolgan-valley-a-ritz-carlton-lodge-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5960175121?utm_medium=api&utm_source=13c876f1",
    "description": "Description Position Summary At Emirates Wolgan Valley, a Ritz-Carlton Lodge , the Learning & Development Manager is responsible for fostering a culture of continuous learning, leadership excellence, and service distinct..."
  },
  {
    "id": "adzuna-5956527430",
    "title": "Mobile Podiatrist | Melbourne",
    "company": "HealthcareLink Support",
    "logoInitial": "H",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$100,000 - $115,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252611",
    "posted": "2026-11-07",
    "slug": "melbourne-mobile-podiatrist-melbourne-482-186-sponsorship",
    "url": "jobs/melbourne-mobile-podiatrist-melbourne-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5956527430?utm_medium=api&utm_source=13c876f1",
    "description": "Job title: Mobile Podiatrist Job type: Full time or part time Job setting: Community and home visits Salary offer: $100,000 – $115,000  super (pro-rata for part-time) Location: Melbourne About the company: Our client is ..."
  },
  {
    "id": "adzuna-5956234732",
    "title": "Business Development Associate – Entry Level | Full Sales Training Provided",
    "company": "Business Show Media Ltd",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "225113",
    "posted": "2026-11-07",
    "slug": "sydney-business-development-associate-entry-level-full-sales-training-provided-482-186-sponsorship",
    "url": "jobs/sydney-business-development-associate-entry-level-full-sales-training-provided-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5956234732?utm_medium=api&utm_source=13c876f1",
    "description": "Business Development Associate – Entry Level | Full Sales Training Provided Location: Sydney | Office-Based Hours: Monday – Friday, 8:30am – 5:30pm Salary: Competitive Basic  Super  Uncapped Commission Realistic Year 1 O..."
  },
  {
    "id": "adzuna-5956234704",
    "title": "Sales Executive – B2B Events | Progression to Event Director",
    "company": "Business Show Media Ltd",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "225412",
    "posted": "2026-11-07",
    "slug": "sydney-sales-executive-b2b-events-progression-to-event-director-482-186-sponsorship",
    "url": "jobs/sydney-sales-executive-b2b-events-progression-to-event-director-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5956234704?utm_medium=api&utm_source=13c876f1",
    "description": "Sales Executive – B2B Events | Progression to Event Director Location: Sydney CBD | Office-Based Hours: Monday – Friday, 8:30am – 5:30pm Salary: $60,000 AUD Basic  Super  Uncapped Commission Realistic Year 1 OTE: $140,00..."
  },
  {
    "id": "adzuna-5947070228",
    "title": "Mining Consultant",
    "company": "Weir",
    "logoInitial": "W",
    "location": "Perth, WA",
    "state": "WA",
    "category": "engineering",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "233611",
    "posted": "2026-10-31",
    "slug": "perth-mining-consultant-482-494-sponsorship",
    "url": "jobs/perth-mining-consultant-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5947070228?utm_medium=api&utm_source=13c876f1",
    "description": "Division: Software Solutions Role: Mining Consultant Location: Perth, Western Australia Work Arrangement: Hybrid Visa Sponsorship: Available for exceptional international candidates Job Summary Kick-start or accelerate y..."
  },
  {
    "id": "adzuna-5946736579",
    "title": "Year 1 Primary Teacher",
    "company": "HARKE Recruitment",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-10-30",
    "slug": "sydney-year-1-primary-teacher-482-186-sponsorship",
    "url": "jobs/sydney-year-1-primary-teacher-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5946736579?utm_medium=api&utm_source=13c876f1",
    "description": "Year 1 Primary Teacher | Northern Territory | 2027 Full-Time | 12-Month Contract | Commencing January 2027 Earn $100,000–$142,000  super from March 2027 $3,000 relocation support plus three days' accommodation upon arriv..."
  },
  {
    "id": "adzuna-5946574130",
    "title": "Education Support",
    "company": "Government schools",
    "logoInitial": "G",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-10-30",
    "slug": "melbourne-education-support-482-186-sponsorship",
    "url": "jobs/melbourne-education-support-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5946574130?utm_medium=api&utm_source=13c876f1",
    "description": "Location Profile Nganboo Borron School is located at 2 Frome Cr, Werribee, and supports students with mild to profound intellectual disabilities in the Wyndham area. Students access specialised education services and hig..."
  },
  {
    "id": "adzuna-5945873202",
    "title": "Associate Nurse Unit Manager (RN3) Mental Health",
    "company": "Sentio Recruit",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$120,000 - $125,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-30",
    "slug": "sydney-associate-nurse-unit-manager-rn3-mental-health-482-186-sponsorship",
    "url": "jobs/sydney-associate-nurse-unit-manager-rn3-mental-health-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945873202?utm_medium=api&utm_source=13c876f1",
    "description": "Associate Nurse Unit Manager - Mental Health About the Opportunity Are you a values‑driven Registered Psychiatric Nurse looking to deepen your expertise and contribute to a service undergoing significant growth? With mul..."
  },
  {
    "id": "jooble-6602566445014611949",
    "title": "Electrical Engineer",
    "company": "Entura",
    "logoInitial": "E",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "engineering",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$118,850 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "233311",
    "posted": "2026-10-30",
    "slug": "sydney-electrical-engineer-482-186-sponsorship",
    "url": "jobs/sydney-electrical-engineer-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/6602566445014611949",
    "description": " Help shape sustainable water and renewable energy solutions through innovative projects with a leading specialist consultancy. \r\n Actively contribute to effective and experienced team \r\n Further develop your skills and ..."
  },
  {
    "id": "jooble-4753273206233396639",
    "title": "Procurement Category Manager, Data Center Sourcing and Procurement (DCSP)",
    "company": "Amazon",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-10-30",
    "slug": "sydney-procurement-category-manager-data-center-sourcing-and-procurement-dcsp-482-186-sponsorship",
    "url": "jobs/sydney-procurement-category-manager-data-center-sourcing-and-procurement-dcsp-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/4753273206233396639",
    "description": "AWS Infrastructure Services owns the design, planning, delivery, and operation of all AWS global infrastructure. In other words, we’re the people who keep the cloud running. We support all AWS data centers and all of the..."
  },
  {
    "id": "adzuna-5945811511",
    "title": "OCCUPATIONAL THERAPISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-10-30",
    "slug": "melbourne-occupational-therapists-australia-wide-482-186-sponsorship",
    "url": "jobs/melbourne-occupational-therapists-australia-wide-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945811511?utm_medium=api&utm_source=13c876f1",
    "description": "We are partnered with two highly regarded community-based Allied Health providers and are seeking Occupational Therapists to join their teams. These organisations are dedicated to helping individuals of all ages achieve ..."
  },
  {
    "id": "adzuna-5945811509",
    "title": "OCCUPATIONAL THERAPISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Gold Coast, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-10-30",
    "slug": "gold-coast-occupational-therapists-australia-wide-482-494-sponsorship",
    "url": "jobs/gold-coast-occupational-therapists-australia-wide-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945811509?utm_medium=api&utm_source=13c876f1",
    "description": "We are partnered with two highly regarded community-based Allied Health providers and are seeking Occupational Therapists to join their teams. These organisations are dedicated to helping individuals of all ages achieve ..."
  },
  {
    "id": "adzuna-5945811477",
    "title": "OCCUPATIONAL THERAPISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-10-30",
    "slug": "sydney-occupational-therapists-australia-wide-482-186-sponsorship",
    "url": "jobs/sydney-occupational-therapists-australia-wide-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945811477?utm_medium=api&utm_source=13c876f1",
    "description": "We are partnered with two highly regarded community-based Allied Health providers and are seeking Occupational Therapists to join their teams. These organisations are dedicated to helping individuals of all ages achieve ..."
  },
  {
    "id": "adzuna-5945811479",
    "title": "OCCUPATIONAL THERAPISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-10-30",
    "slug": "perth-occupational-therapists-australia-wide-482-494-sponsorship",
    "url": "jobs/perth-occupational-therapists-australia-wide-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945811479?utm_medium=api&utm_source=13c876f1",
    "description": "We are partnered with two highly regarded community-based Allied Health providers and are seeking Occupational Therapists to join their teams. These organisations are dedicated to helping individuals of all ages achieve ..."
  },
  {
    "id": "adzuna-5945811497",
    "title": "OCCUPATIONAL THERAPISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Wollongong, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-10-30",
    "slug": "wollongong-occupational-therapists-australia-wide-482-186-sponsorship",
    "url": "jobs/wollongong-occupational-therapists-australia-wide-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945811497?utm_medium=api&utm_source=13c876f1",
    "description": "We are partnered with two highly regarded community-based Allied Health providers and are seeking Occupational Therapists to join their teams. These organisations are dedicated to helping individuals of all ages achieve ..."
  },
  {
    "id": "adzuna-5945811504",
    "title": "OCCUPATIONAL THERAPISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-10-30",
    "slug": "brisbane-occupational-therapists-australia-wide-482-494-sponsorship",
    "url": "jobs/brisbane-occupational-therapists-australia-wide-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945811504?utm_medium=api&utm_source=13c876f1",
    "description": "We are partnered with two highly regarded community-based Allied Health providers and are seeking Occupational Therapists to join their teams. These organisations are dedicated to helping individuals of all ages achieve ..."
  },
  {
    "id": "adzuna-5945811494",
    "title": "OCCUPATIONAL THERAPISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Newcastle, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-10-30",
    "slug": "newcastle-occupational-therapists-australia-wide-482-186-sponsorship",
    "url": "jobs/newcastle-occupational-therapists-australia-wide-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945811494?utm_medium=api&utm_source=13c876f1",
    "description": "We are partnered with two highly regarded community-based Allied Health providers and are seeking Occupational Therapists to join their teams. These organisations are dedicated to helping individuals of all ages achieve ..."
  },
  {
    "id": "adzuna-5945811498",
    "title": "OCCUPATIONAL THERAPISTS | AUSTRALIA-WIDE",
    "company": "Henderson Recruitment Pty Ltd t/a Henderson Healthcare",
    "logoInitial": "H",
    "location": "Burnie, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$100,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-10-30",
    "slug": "burnie-occupational-therapists-australia-wide-482-494-sponsorship",
    "url": "jobs/burnie-occupational-therapists-australia-wide-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945811498?utm_medium=api&utm_source=13c876f1",
    "description": "We are partnered with two highly regarded community-based Allied Health providers and are seeking Occupational Therapists to join their teams. These organisations are dedicated to helping individuals of all ages achieve ..."
  },
  {
    "id": "adzuna-5945489507",
    "title": "Secondary HPE Teacher",
    "company": "HARKE Recruitment",
    "logoInitial": "H",
    "location": "Darwin, NT",
    "state": "NT",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-10-29",
    "slug": "darwin-secondary-hpe-teacher-482-494-sponsorship",
    "url": "jobs/darwin-secondary-hpe-teacher-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945489507?utm_medium=api&utm_source=13c876f1",
    "description": "Health & Physical Education Teacher - Years 9–12 | NT Full-Time | 12-Month Contract | January 2027 Salary increasing to $100,000–$142,000  super from March 2027 $3,000 relocation assistance plus three nights' accommodati..."
  },
  {
    "id": "adzuna-5945489501",
    "title": "Design Technology Teacher",
    "company": "HARKE Recruitment",
    "logoInitial": "H",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "241411",
    "posted": "2026-10-29",
    "slug": "melbourne-design-technology-teacher-482-186-sponsorship",
    "url": "jobs/melbourne-design-technology-teacher-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5945489501?utm_medium=api&utm_source=13c876f1",
    "description": "Design & Technology Teacher – Woodwork & Industrial Technology | Regional VIC Full-Time, Ongoing | Term 1, 2027 | Regional Relocation Incentives up to $35,000 About the School HARKE Recruitment has partnered with a secon..."
  },
  {
    "id": "adzuna-5944678370",
    "title": "Enrolled Nurses Rehabilitation",
    "company": "SA Health",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "$70,477 - $79,381 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-29",
    "slug": "adelaide-enrolled-nurses-rehabilitation-482-494-sponsorship",
    "url": "jobs/adelaide-enrolled-nurses-rehabilitation-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5944678370?utm_medium=api&utm_source=13c876f1",
    "description": "Southern Adelaide Local Health Network – Flinders Medical Centre– Rehabilitation Aged & Palliative Care Salary $70,477 - $79,381 p.a. (Pro Rata) END, $67,883 - $76,413 p.a. (Pro Rata) ENC Multiple Fulltime & Part-time Va..."
  },
  {
    "id": "adzuna-5944620838",
    "title": "Graduate/Junior Technical Engineer",
    "company": "Allan Hall HR",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-10-29",
    "slug": "sydney-graduatejunior-technical-engineer-482-186-sponsorship",
    "url": "jobs/sydney-graduatejunior-technical-engineer-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5944620838?utm_medium=api&utm_source=13c876f1",
    "description": "The Company: Marine & Civil Maintenance (MCM) is an established, industry-leading engineering rehabilitation business specialising in the maintenance and remediation of civil and marine infrastructure across Australia an..."
  },
  {
    "id": "adzuna-5944546312",
    "title": "Engineering Planner",
    "company": "Techforce JobAdder",
    "logoInitial": "T",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-10-29",
    "slug": "brisbane-engineering-planner-482-494-sponsorship",
    "url": "jobs/brisbane-engineering-planner-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5944546312?utm_medium=api&utm_source=13c876f1",
    "description": "Engineering Planner | Brisbane Join a Brisbane-based team supporting a major Queensland mining project. We are seeking an experienced Engineering Planner for an approximately five-month contract , supporting the delivery..."
  },
  {
    "id": "adzuna-5944207939",
    "title": "Enrolled Nurse",
    "company": "SA Health",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-28",
    "slug": "adelaide-enrolled-nurse-482-494-sponsorship",
    "url": "jobs/adelaide-enrolled-nurse-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5944207939?utm_medium=api&utm_source=13c876f1",
    "description": "Southern Adelaide Local Health Network – Bedford Park – Marjorie Tripp Ward Salary $70,477.00 - $79,381.00 p.a. (Pro Rata) ENDP, $67,883 - $76,413 p.a. ( Pro Rata ) ENC Ongoing Full-Time Contract Available Enrolled Nurse..."
  },
  {
    "id": "adzuna-5944206302",
    "title": "Registered Nurse - PACU/Recovery",
    "company": "St John of God Health Care",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$112,320 - $147,680 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-28",
    "slug": "sydney-registered-nurse-pacurecovery-482-186-sponsorship",
    "url": "jobs/sydney-registered-nurse-pacurecovery-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5944206302?utm_medium=api&utm_source=13c876f1",
    "description": "St John of God Murdoch Hospital St John of God Murdoch Hospital is one of the leading private health campuses in Western Australia, and major health care hub in the southern region. Offering 507-beds, services include an..."
  },
  {
    "id": "jooble-1562607534498993093",
    "title": "Charging Business Development Manager - ANZ",
    "company": "XPENG",
    "logoInitial": "X",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "225113",
    "posted": "2026-10-28",
    "slug": "sydney-charging-business-development-manager-anz-482-186-sponsorship",
    "url": "jobs/sydney-charging-business-development-manager-anz-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/1562607534498993093",
    "description": " Responsibilities: \r\n Develop partnerships with top local CPOs and eMSPs to ensure the brand network rollout plan is executed on schedule. \r\n Simultaneously drive V2G business development and deployment in both Australia..."
  },
  {
    "id": "adzuna-5941516095",
    "title": "Dental Assistants - Port Macquarie (Sponsorship available!)",
    "company": "Gorilla Jobs",
    "logoInitial": "G",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$55,000 - $78,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252312",
    "posted": "2026-10-26",
    "slug": "sydney-dental-assistants-port-macquarie-sponsorship-available-482-186-sponsorship",
    "url": "jobs/sydney-dental-assistants-port-macquarie-sponsorship-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941516095?utm_medium=api&utm_source=13c876f1",
    "description": "Dental Assistant Opportunities | Port Macquarie Key requirements: Minimum 1 year of dental assisting experience (essential) Reception experience (preferred) Certificate III in Dental Assisting (preferred) Full working ri..."
  },
  {
    "id": "adzuna-5941430374",
    "title": "Midwife – Hospital & Maternity",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "melbourne-midwife-hospital-maternity-482-186-sponsorship",
    "url": "jobs/melbourne-midwife-hospital-maternity-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941430374?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Metro Victoria – Expressions of Interest Location: Greater Melbourne and Geelong Employment type: Full-time, permanent Setting: Public and private hospitals – birth suites, anten..."
  },
  {
    "id": "adzuna-5941430384",
    "title": "Midwife – Hospital & Maternity",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "cairns-midwife-hospital-maternity-482-494-sponsorship",
    "url": "jobs/cairns-midwife-hospital-maternity-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941430384?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Regional & Remote Queensland – Expressions of Interest Location: Regional, rural and remote Queensland (e.g. Wide Bay, Bundaberg, Rockhampton, Mackay, Townsville, Cairns, Far Nor..."
  },
  {
    "id": "adzuna-5941430340",
    "title": "Midwife – Hospital & Maternity",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "brisbane-midwife-hospital-maternity-482-494-sponsorship",
    "url": "jobs/brisbane-midwife-hospital-maternity-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941430340?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | South East Queensland – Expressions of Interest Location: Brisbane, Gold Coast, Sunshine Coast, Ipswich and Toowoomba Employment type: Full-time, permanent Setting: Public and pr..."
  },
  {
    "id": "adzuna-5941430347",
    "title": "Midwife – Hospital & Maternity",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "sydney-midwife-hospital-maternity-482-186-sponsorship",
    "url": "jobs/sydney-midwife-hospital-maternity-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941430347?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Metro NSW & ACT – Expressions of Interest Location: Sydney, Newcastle, Wollongong, Central Coast and Canberra Employment type: Full-time, permanent Setting: Public and private ho..."
  },
  {
    "id": "adzuna-5941430345",
    "title": "Midwife – Hospital & Maternity",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "hobart-midwife-hospital-maternity-482-494-sponsorship",
    "url": "jobs/hobart-midwife-hospital-maternity-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941430345?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Regional Victoria & Tasmania – Expressions of Interest Location: Regional and rural Victoria (e.g. Ballarat, Bendigo, Gippsland, Shepparton, Mildura, Warrnambool) and Tasmania (H..."
  },
  {
    "id": "adzuna-5941430334",
    "title": "Midwife – Hospital & Maternity",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "adelaide-midwife-hospital-maternity-482-494-sponsorship",
    "url": "jobs/adelaide-midwife-hospital-maternity-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941430334?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | South Australia & Northern Territory – Expressions of Interest Location: Adelaide, regional South Australia (e.g. Riverland, Limestone Coast, Eyre Peninsula, Spencer Gulf), Darwi..."
  },
  {
    "id": "adzuna-5941430366",
    "title": "Midwife – Hospital & Maternity",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "perth-midwife-hospital-maternity-482-494-sponsorship",
    "url": "jobs/perth-midwife-hospital-maternity-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941430366?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Western Australia – Expressions of Interest Location: Perth and regional and remote Western Australia (e.g. South West, Great Southern, Wheatbelt, Goldfields, Pilbara, Kimberley)..."
  },
  {
    "id": "adzuna-5941268366",
    "title": "Midwife – Hospital & Maternity | Western Australia",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "perth-midwife-hospital-maternity-western-australia-482-494-sponsorship",
    "url": "jobs/perth-midwife-hospital-maternity-western-australia-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941268366?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Western Australia – Expressions of Interest Location: Perth and regional and remote Western Australia (e.g. South West, Great Southern, Wheatbelt, Goldfields, Pilbara, Kimberley)..."
  },
  {
    "id": "adzuna-5941268297",
    "title": "Midwife – Hospital & Maternity | Regional & Remote NSW",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "sydney-midwife-hospital-maternity-regional-remote-nsw-482-186-sponsorship",
    "url": "jobs/sydney-midwife-hospital-maternity-regional-remote-nsw-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941268297?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Regional & Remote NSW – Expressions of Interest Location: Regional, rural and remote New South Wales (e.g. Hunter, Northern Rivers, Mid North Coast, New England, Central West, Ri..."
  },
  {
    "id": "adzuna-5941266595",
    "title": "Midwife – Hospital & Maternity | South Australia & Northern Territory",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "adelaide-midwife-hospital-maternity-south-australia-northern-territory-482-494-sponsorship",
    "url": "jobs/adelaide-midwife-hospital-maternity-south-australia-northern-territory-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941266595?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | South Australia & Northern Territory – Expressions of Interest Location: Adelaide, regional South Australia (e.g. Riverland, Limestone Coast, Eyre Peninsula, Spencer Gulf), Darwi..."
  },
  {
    "id": "adzuna-5941266519",
    "title": "Midwife – Hospital & Maternity | Regional & Remote Queensland",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "cairns-midwife-hospital-maternity-regional-remote-queensland-482-494-sponsorship",
    "url": "jobs/cairns-midwife-hospital-maternity-regional-remote-queensland-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941266519?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Regional & Remote Queensland – Expressions of Interest Location: Regional, rural and remote Queensland (e.g. Wide Bay, Bundaberg, Rockhampton, Mackay, Townsville, Cairns, Far Nor..."
  },
  {
    "id": "adzuna-5941266422",
    "title": "Midwife – Hospital & Maternity | Regional Victoria & Tasmania",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "hobart-midwife-hospital-maternity-regional-victoria-tasmania-482-494-sponsorship",
    "url": "jobs/hobart-midwife-hospital-maternity-regional-victoria-tasmania-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941266422?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Regional Victoria & Tasmania – Expressions of Interest Location: Regional and rural Victoria (e.g. Ballarat, Bendigo, Gippsland, Shepparton, Mildura, Warrnambool) and Tasmania (H..."
  },
  {
    "id": "adzuna-5941266393",
    "title": "Midwife – Hospital & Maternity | Metro NSW & ACT",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "sydney-midwife-hospital-maternity-metro-nsw-act-482-186-sponsorship",
    "url": "jobs/sydney-midwife-hospital-maternity-metro-nsw-act-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941266393?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Metro NSW & ACT – Expressions of Interest Location: Sydney, Newcastle, Wollongong, Central Coast and Canberra Employment type: Full-time, permanent Setting: Public and private ho..."
  },
  {
    "id": "adzuna-5941266391",
    "title": "Midwife – Hospital & Maternity | Metro Victoria",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-25",
    "slug": "melbourne-midwife-hospital-maternity-metro-victoria-482-186-sponsorship",
    "url": "jobs/melbourne-midwife-hospital-maternity-metro-victoria-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5941266391?utm_medium=api&utm_source=13c876f1",
    "description": "Midwife – Hospital & Maternity Services | Metro Victoria – Expressions of Interest Location: Greater Melbourne and Geelong Employment type: Full-time, permanent Setting: Public and private hospitals – birth suites, anten..."
  },
  {
    "id": "adzuna-5939917823",
    "title": "GENERAL HANDS & LABOURERS",
    "company": "Express Employment Professionals",
    "logoInitial": "E",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-10-24",
    "slug": "sydney-general-hands-labourers-482-186-sponsorship",
    "url": "jobs/sydney-general-hands-labourers-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5939917823?utm_medium=api&utm_source=13c876f1",
    "description": "NOW HIRING - GENERAL HANDS & LABOURES, LANDSCAPERS South-West Sydney | $33-$38 per hour | Monday-Friday We are currently seeking reliable and hardworking General Hands and Labourers for multiple ongoing work opportunitie..."
  },
  {
    "id": "adzuna-5939292483",
    "title": "Consultant Psychiatrist | Forensic Mental Health",
    "company": "CC Medical",
    "logoInitial": "C",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-10-23",
    "slug": "melbourne-consultant-psychiatrist-forensic-mental-health-482-186-sponsorship",
    "url": "jobs/melbourne-consultant-psychiatrist-forensic-mental-health-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5939292483?utm_medium=api&utm_source=13c876f1",
    "description": "Consultant Psychiatrist | Forensic Mental Health Melbourne, Victoria Shape the future of forensic psychiatry through rewarding clinical practice, leadership and service development. Employer visa sponsorship available — ..."
  },
  {
    "id": "adzuna-5938962530",
    "title": "Registered Nurse/Midwife",
    "company": "Bairnsdale Regional Health Service",
    "logoInitial": "B",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$86,580 - $107,510 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254111",
    "posted": "2026-10-23",
    "slug": "sydney-registered-nursemidwife-482-186-sponsorship",
    "url": "jobs/sydney-registered-nursemidwife-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5938962530?utm_medium=api&utm_source=13c876f1",
    "description": "Calling Dual Registered Nurse/Midwives - Create Your New Life in Beautiful East Gippsland Exciting Relocation opportunity Choose a contract that fits your lifestyle Generous Relocation Benefits Package Ready for a career..."
  },
  {
    "id": "adzuna-5938637651",
    "title": "Assistant Restaurant Manager",
    "company": "JRM Hospitality",
    "logoInitial": "J",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 - $85,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "141111",
    "posted": "2026-10-23",
    "slug": "sydney-assistant-restaurant-manager-482-186-sponsorship",
    "url": "jobs/sydney-assistant-restaurant-manager-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5938637651?utm_medium=api&utm_source=13c876f1",
    "description": "Assistant Restaurant Manager | Sydney | $80K-$85K  Super  Tips JRM Hospitality is partnering with one of Sydney's fastest-growing hospitality operators to recruit energetic and ambitious Assistant Restaurant Managers acr..."
  },
  {
    "id": "adzuna-5938050704",
    "title": "Community Support Workers - Sylvania",
    "company": "Just Better Care",
    "logoInitial": "J",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$79,040 - $158,080 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "423111",
    "posted": "2026-10-23",
    "slug": "sydney-community-support-workers-sylvania-482-186-sponsorship",
    "url": "jobs/sydney-community-support-workers-sylvania-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5938050704?utm_medium=api&utm_source=13c876f1",
    "description": "Just Better Care Eastern Suburbs is seeking compassionate, reliable and dedicated female Community Support Workers to support a client living in Sylvania. The role involves providing 8 hours of support per day, helping t..."
  },
  {
    "id": "jooble-2697025880374810385",
    "title": "Lead BESS Commissioning Engineer Australia",
    "company": "NHOA Group",
    "logoInitial": "N",
    "location": "Perth, WA",
    "state": "WA",
    "category": "management",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-10-23",
    "slug": "perth-lead-bess-commissioning-engineer-australia-482-494-sponsorship",
    "url": "jobs/perth-lead-bess-commissioning-engineer-australia-482-494-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/2697025880374810385",
    "description": "&nbsp;...headquarters in Perth, NHOA Energy has a global presence: operating in more than 26 countries worldwide with 39 operational sites and <b>employing </b>experts from more than 26 nationalities. \r\n Position: \r\n Con..."
  },
  {
    "id": "adzuna-5938011837",
    "title": "Stonemason",
    "company": "Atlas Talents",
    "logoInitial": "A",
    "location": "Newcastle, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "331112",
    "posted": "2026-10-23",
    "slug": "newcastle-stonemason-482-186-sponsorship",
    "url": "jobs/newcastle-stonemason-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5938011837?utm_medium=api&utm_source=13c876f1",
    "description": "Job Title: Stonemason – Full-Time (Sponsorship Available) Location: Newcastle, NSW We are seeking an experienced Stonemason to join a busy construction team in Newcastle. This is a full-time, long-term role with sponsors..."
  },
  {
    "id": "adzuna-5938010431",
    "title": "Structural Cleaner",
    "company": "Category 5 Labour Management",
    "logoInitial": "C",
    "location": "Perth, WA",
    "state": "WA",
    "category": "trades",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "811211",
    "posted": "2026-10-23",
    "slug": "perth-structural-cleaner-482-494-sponsorship",
    "url": "jobs/perth-structural-cleaner-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5938010431?utm_medium=api&utm_source=13c876f1",
    "description": "Structural Cleaner - Port Based Roster: FIFO ex. Perth (7:7 Roster) Location: Port Hedland Employment Type: Casual Structural Cleaner • Meals and Accommodation Provided on 7/7 Roster • Location : Port Hedland • FIFO ex. ..."
  },
  {
    "id": "jooble-2450737441777880945",
    "title": "Lead BESS Commissioning Engineer Australia",
    "company": "NHOA Group",
    "logoInitial": "N",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-10-23",
    "slug": "sydney-lead-bess-commissioning-engineer-australia-482-186-sponsorship",
    "url": "jobs/sydney-lead-bess-commissioning-engineer-australia-482-186-sponsorship.html",
    "apply_url": "https://jooble.org/jdp/2450737441777880945",
    "description": " About NHOA Energy \r\n NHOA Energy are a pioneer of utility-scale grid-connected Battery Energy Storage Systems (BESS), granting world-class power supply of firmed renewable energy into the grid.By leveraging our technolo..."
  },
  {
    "id": "adzuna-5937877025",
    "title": "General Practitioner – Regional & Rural",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-10-22",
    "slug": "adelaide-general-practitioner-regional-rural-482-494-sponsorship",
    "url": "jobs/adelaide-general-practitioner-regional-rural-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877025?utm_medium=api&utm_source=13c876f1",
    "description": "General Practitioner – Regional & Rural | WA, SA & NT – Expressions of Interest Location: Regional, rural and remote Western Australia, South Australia and the Northern Territory Employment type: Full-time, permanent Reg..."
  },
  {
    "id": "adzuna-5937877087",
    "title": "Registered Nurse – Aged Care",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "melbourne-registered-nurse-aged-care-482-186-sponsorship",
    "url": "jobs/melbourne-registered-nurse-aged-care-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877087?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | Metro Victoria – Expressions of Interest Location: Greater Melbourne and Geelong Employment type: Full-time, permanent Setting: Residential aged care, community and home care Registration r..."
  },
  {
    "id": "adzuna-5937877028",
    "title": "Registered Nurse – Aged Care",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "perth-registered-nurse-aged-care-482-494-sponsorship",
    "url": "jobs/perth-registered-nurse-aged-care-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877028?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | Western Australia – Expressions of Interest Location: Perth and regional and remote Western Australia (e.g. South West, Great Southern, Wheatbelt, Goldfields, Pilbara, Kimberley) Employment..."
  },
  {
    "id": "adzuna-5937877023",
    "title": "Registered Nurse – Hospital",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "sydney-registered-nurse-hospital-482-186-sponsorship",
    "url": "jobs/sydney-registered-nurse-hospital-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877023?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Metro NSW & ACT – Expressions of Interest Location: Sydney, Newcastle, Wollongong, Central Coast and Canberra Employment type: Full-time, permanent Setting: Public and private hospitals – me..."
  },
  {
    "id": "adzuna-5937877066",
    "title": "Registered Nurse – Aged Care",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "cairns-registered-nurse-aged-care-482-494-sponsorship",
    "url": "jobs/cairns-registered-nurse-aged-care-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877066?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | Regional & Remote Queensland – Expressions of Interest Location: Regional, rural and remote Queensland (e.g. Wide Bay, Bundaberg, Rockhampton, Mackay, Townsville, Cairns, Far North and Outb..."
  },
  {
    "id": "adzuna-5937877049",
    "title": "Registered Nurse – Aged Care",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "hobart-registered-nurse-aged-care-482-494-sponsorship",
    "url": "jobs/hobart-registered-nurse-aged-care-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877049?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | Regional Victoria & Tasmania – Expressions of Interest Location: Regional and rural Victoria (e.g. Ballarat, Bendigo, Gippsland, Shepparton, Mildura, Warrnambool) and Tasmania (Hobart, Laun..."
  },
  {
    "id": "adzuna-5937877015",
    "title": "Registered Nurse – Hospital",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "brisbane-registered-nurse-hospital-482-494-sponsorship",
    "url": "jobs/brisbane-registered-nurse-hospital-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877015?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | South East Queensland – Expressions of Interest Location: Brisbane, Gold Coast, Sunshine Coast, Ipswich and Toowoomba Employment type: Full-time, permanent Setting: Public and private hospit..."
  },
  {
    "id": "adzuna-5937877068",
    "title": "Registered Nurse – Hospital",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Perth, WA",
    "state": "WA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "perth-registered-nurse-hospital-482-494-sponsorship",
    "url": "jobs/perth-registered-nurse-hospital-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877068?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Western Australia – Expressions of Interest Location: Perth and regional and remote Western Australia (e.g. South West, Great Southern, Wheatbelt, Goldfields, Pilbara, Kimberley) Employment ..."
  },
  {
    "id": "adzuna-5937877032",
    "title": "Registered Nurse – Hospital",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Cairns, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "cairns-registered-nurse-hospital-482-494-sponsorship",
    "url": "jobs/cairns-registered-nurse-hospital-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877032?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Regional & Remote Queensland – Expressions of Interest Location: Regional, rural and remote Queensland (e.g. Wide Bay, Bundaberg, Rockhampton, Mackay, Townsville, Cairns, Far North and Outba..."
  },
  {
    "id": "adzuna-5937877030",
    "title": "Registered Nurse – Hospital",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "adelaide-registered-nurse-hospital-482-494-sponsorship",
    "url": "jobs/adelaide-registered-nurse-hospital-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877030?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | South Australia & Northern Territory – Expressions of Interest Location: Adelaide, regional South Australia (e.g. Riverland, Limestone Coast, Eyre Peninsula, Spencer Gulf), Darwin, Alice Spr..."
  },
  {
    "id": "adzuna-5937877006",
    "title": "General Practitioner – Regional & Rural",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253111",
    "posted": "2026-10-22",
    "slug": "sydney-general-practitioner-regional-rural-482-186-sponsorship",
    "url": "jobs/sydney-general-practitioner-regional-rural-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877006?utm_medium=api&utm_source=13c876f1",
    "description": "General Practitioner – Regional & Rural | NSW & ACT – Expressions of Interest Location: Regional and rural New South Wales and the ACT surrounds Employment type: Full-time, permanent Registration required: Current AHPRA ..."
  },
  {
    "id": "adzuna-5937877004",
    "title": "Registered Nurse – Hospital",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "melbourne-registered-nurse-hospital-482-186-sponsorship",
    "url": "jobs/melbourne-registered-nurse-hospital-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877004?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Metro Victoria – Expressions of Interest Location: Greater Melbourne and Geelong Employment type: Full-time, permanent Setting: Public and private hospitals – medical, surgical, ICU and crit..."
  },
  {
    "id": "adzuna-5937877012",
    "title": "Registered Nurse – Aged Care",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Adelaide, SA",
    "state": "SA",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "adelaide-registered-nurse-aged-care-482-494-sponsorship",
    "url": "jobs/adelaide-registered-nurse-aged-care-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937877012?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Aged Care | South Australia & Northern Territory – Expressions of Interest Location: Adelaide, regional South Australia (e.g. Riverland, Limestone Coast, Eyre Peninsula, Spencer Gulf), Darwin, Alice Sp..."
  },
  {
    "id": "adzuna-5937876996",
    "title": "Registered Nurse – Hospital",
    "company": "SOLVi Recruitment",
    "logoInitial": "S",
    "location": "Hobart, TAS",
    "state": "TAS",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "254415",
    "posted": "2026-10-22",
    "slug": "hobart-registered-nurse-hospital-482-494-sponsorship",
    "url": "jobs/hobart-registered-nurse-hospital-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937876996?utm_medium=api&utm_source=13c876f1",
    "description": "Registered Nurse – Hospital | Regional Victoria & Tasmania – Expressions of Interest Location: Regional and rural Victoria (e.g. Ballarat, Bendigo, Gippsland, Shepparton, Mildura, Warrnambool) and Tasmania (Hobart, Launc..."
  },
  {
    "id": "adzuna-5937592980",
    "title": "Product Analytics Data Scientist with Visa Sponsorship",
    "company": "Dreamerlabs",
    "logoInitial": "D",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "technology",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "261313",
    "posted": "2026-10-22",
    "slug": "sydney-product-analytics-data-scientist-with-visa-sponsorship-482-186-sponsorship",
    "url": "jobs/sydney-product-analytics-data-scientist-with-visa-sponsorship-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937592980?utm_medium=api&utm_source=13c876f1",
    "description": "Dreamerlabs, based in Sydney, Australia, is building a new category of interactive entertainment powered by AI characters and real-time experiences. We hire globally and work in-person in Sydney. You’ll own product analy..."
  },
  {
    "id": "adzuna-5937517636",
    "title": "Halal Slaughter Person",
    "company": "Australian Country Choice",
    "logoInitial": "A",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351211",
    "posted": "2026-10-22",
    "slug": "sydney-halal-slaughter-person-482-186-sponsorship",
    "url": "jobs/sydney-halal-slaughter-person-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937517636?utm_medium=api&utm_source=13c876f1",
    "description": "Description Australian Country Choice is dedicated to the best-practice supply of high-quality meat products to domestic and export markets. Our operations encompass everything from cattle breeding, backgrounding and lot..."
  },
  {
    "id": "adzuna-5937485571",
    "title": "Occupational Therapist",
    "company": "Mildura Disability Support Services",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$110,000 - $130,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-10-22",
    "slug": "sydney-occupational-therapist-482-186-sponsorship",
    "url": "jobs/sydney-occupational-therapist-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5937485571?utm_medium=api&utm_source=13c876f1",
    "description": "Occupational Therapist – Mildura Disability Support Services Location: Buronga / Mildura VIC–NSW Border About the role Mildura Disability Support Services (MDSS) is looking for an Occupational Therapist to join our growi..."
  },
  {
    "id": "adzuna-5936786331",
    "title": "Halal Slaughter Person",
    "company": "Australian Country Choice",
    "logoInitial": "A",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "hospitality",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "351211",
    "posted": "2026-10-22",
    "slug": "brisbane-halal-slaughter-person-482-494-sponsorship",
    "url": "jobs/brisbane-halal-slaughter-person-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5936786331?utm_medium=api&utm_source=13c876f1",
    "description": "Description Australian Country Choice is dedicated to the best-practice supply of high-quality meat products to domestic and export markets. Our operations encompass everything from cattle breeding, backgrounding and lot..."
  },
  {
    "id": "adzuna-5936753885",
    "title": "Community Physiotherapist | Relocation Support and Sponsorship Available",
    "company": "4 Healthcare Recruitment",
    "logoInitial": "4",
    "location": "Geelong, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252511",
    "posted": "2026-10-22",
    "slug": "geelong-community-physiotherapist-relocation-support-and-sponsorship-available-482-186-sponsorship",
    "url": "jobs/geelong-community-physiotherapist-relocation-support-and-sponsorship-available-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5936753885?utm_medium=api&utm_source=13c876f1",
    "description": "Community Physiotherapist Key Points Permanent opportunity with a varied caseload and the flexibility to work across different community settings Relocation assistance and settling-in support may be available for eligibl..."
  },
  {
    "id": "adzuna-5934277678",
    "title": "Occupational Therapist - Tailored Caseload",
    "company": "Brightside Recruitment",
    "logoInitial": "B",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$80,000 - $115,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "252411",
    "posted": "2026-10-20",
    "slug": "melbourne-occupational-therapist-tailored-caseload-482-186-sponsorship",
    "url": "jobs/melbourne-occupational-therapist-tailored-caseload-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5934277678?utm_medium=api&utm_source=13c876f1",
    "description": "Occupational Therapist Location: Western & Northern Melbourne Employment Type: Full-Time (Part-Time Also Considered) Salary: Up to $115k  Super  bonuses  car options We’re partnering with one of our long-standing and mos..."
  },
  {
    "id": "adzuna-5925747708",
    "title": "Radiologist Queensland - Mackay",
    "company": "Hospital Staff",
    "logoInitial": "H",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-10-13",
    "slug": "sydney-radiologist-queensland-mackay-482-186-sponsorship",
    "url": "jobs/sydney-radiologist-queensland-mackay-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5925747708?utm_medium=api&utm_source=13c876f1",
    "description": "Looking for your next radiology career move? Join a leading imaging group in Northern Queensland and enjoy the perfect balance of professional growth and lifestyle. This permanent position offers visa sponsorship , resid..."
  },
  {
    "id": "adzuna-5924092615",
    "title": "Mig Welders",
    "company": "Lorg Talent",
    "logoInitial": "L",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "322313",
    "posted": "2026-10-12",
    "slug": "melbourne-mig-welders-482-186-sponsorship",
    "url": "jobs/melbourne-mig-welders-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5924092615?utm_medium=api&utm_source=13c876f1",
    "description": "MIG Welder | Melbourne, VIC Permanent Opportunity | Visa Sponsorship Available for Eligible Candidates LORG Talent is partnering with an established prefabrication business to recruit experienced MIG Welders for permanen..."
  },
  {
    "id": "adzuna-5923682822",
    "title": "Welder",
    "company": "2coms",
    "logoInitial": "2",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "322313",
    "posted": "2026-10-12",
    "slug": "sydney-welder-482-186-sponsorship",
    "url": "jobs/sydney-welder-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5923682822?utm_medium=api&utm_source=13c876f1",
    "description": "We are actively seeking experienced Welders from Australia and around the world for long-term positions with reputable Australian employers. Our clients are looking for skilled Welders with strong experience across struc..."
  },
  {
    "id": "adzuna-5923054272",
    "title": "Head of Specialty Coffee - Multi-Site Leadership",
    "company": "Employer Sponsored Jobs",
    "logoInitial": "E",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "hospitality",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "141111",
    "posted": "2026-10-11",
    "slug": "sydney-head-of-specialty-coffee-multi-site-leadership-482-186-sponsorship",
    "url": "jobs/sydney-head-of-specialty-coffee-multi-site-leadership-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5923054272?utm_medium=api&utm_source=13c876f1",
    "description": "An exciting opportunity is available for an experienced specialty coffee leader to join a fast-growing hospitality group operating multiple premium café locations. This senior leadership role is responsible for driving the overall coffee strategy, bevera..."
  },
  {
    "id": "adzuna-5920638119",
    "title": "General Medicine Registrar.",
    "company": "Sante Recruitment",
    "logoInitial": "S",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$180,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-10-10",
    "slug": "sydney-general-medicine-registrar-482-186-sponsorship",
    "url": "jobs/sydney-general-medicine-registrar-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5920638119?utm_medium=api&utm_source=13c876f1",
    "description": "General Medicine Registrar | Multiple Locations Across NSW General Medicine Registrar | Multiple Locations Across NSW Multiple Hospital Opportunities | IMG Support | Visa Sponsorship for Eligible Candidates | Competitive..."
  },
  {
    "id": "adzuna-5913083156",
    "title": "Obstetric and Gynecologist",
    "company": "ME Medical Recruitment",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-10-06",
    "slug": "sydney-obstetric-and-gynecologist-482-186-sponsorship",
    "url": "jobs/sydney-obstetric-and-gynecologist-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5913083156?utm_medium=api&utm_source=13c876f1",
    "description": "Obstetrics & Gynaecology Consultant – Australia - regional location in Queensland ME Medical Recruitment is seeking applications from qualified Obstetrics & Gynaecology Consultants for a permanent position within a busy ..."
  },
  {
    "id": "adzuna-5903366573",
    "title": "Preschool Room Leader Educational Leader | $43–$49 per hour",
    "company": "Early Years Talent",
    "logoInitial": "E",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "management",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$89,440 - $99,840 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "",
    "posted": "2026-09-30",
    "slug": "sydney-preschool-room-leader-educational-leader-4349-per-hour-482-186-sponsorship",
    "url": "jobs/sydney-preschool-room-leader-educational-leader-4349-per-hour-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5903366573?utm_medium=api&utm_source=13c876f1",
    "description": "An established, privately owned early learning service in Sydney's Sutherland Shire is looking for a strong preschool leader who can take ownership of an established preschool room and, ideally, influence educational pra..."
  },
  {
    "id": "adzuna-5903363971",
    "title": "Heavy Vehicle / Truck Driver (HR / HC / MC)",
    "company": "Digital Aicademy",
    "logoInitial": "D",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$79,500 - $85,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "733111",
    "posted": "2026-09-30",
    "slug": "melbourne-heavy-vehicle-truck-driver-hr-hc-mc-482-186-sponsorship",
    "url": "jobs/melbourne-heavy-vehicle-truck-driver-hr-hc-mc-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5903363971?utm_medium=api&utm_source=13c876f1",
    "description": "Position Title: Heavy Vehicle / Truck Driver (HR / HC / MC) Location: Melbourne, Victoria, Australia Employment Type: Full-Time Salary: Up to $79,500-$85,000 AUD per annum (approx. ₹50 Lakhs INR)  12% Superannuation  Dri..."
  },
  {
    "id": "adzuna-5903358259",
    "title": "Licensed / Qualified Electrician",
    "company": "Digital Aicademy",
    "logoInitial": "D",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "trades",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "$100,000 - $120,000 AUD",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "341111",
    "posted": "2026-09-30",
    "slug": "melbourne-licensed-qualified-electrician-482-186-sponsorship",
    "url": "jobs/melbourne-licensed-qualified-electrician-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5903358259?utm_medium=api&utm_source=13c876f1",
    "description": "Position Title: Licensed / Qualified Electrician Location: Melbourne, Victoria, Australia Employment Type: Full-Time Salary: Up to $100,000-120,000 AUD per annum (approx. ₹50 Lakhs INR)  12% Superannuation  Penalties Abo..."
  },
  {
    "id": "adzuna-5896056643",
    "title": "Specialist Consultant - Psychiatry",
    "company": "Medrecruit",
    "logoInitial": "M",
    "location": "Melbourne, VIC",
    "state": "VIC",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-09-24",
    "slug": "melbourne-specialist-consultant-psychiatry-482-186-sponsorship",
    "url": "jobs/melbourne-specialist-consultant-psychiatry-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5896056643?utm_medium=api&utm_source=13c876f1",
    "description": "Consultant Psychiatrist – Inpatient Mental Health Location: Albury Wodonga, NSW/VIC Border Region, Australia Employment Type: Permanent Full-Time (part-time hours negotiable) Start Date: Negotiable Salary: Competitive (a..."
  },
  {
    "id": "adzuna-5873713158",
    "title": "Child Psychiatrist | Regional Tertiary Hospital | North Queensland",
    "company": "Mediix",
    "logoInitial": "M",
    "location": "Brisbane, QLD",
    "state": "QLD",
    "category": "healthcare",
    "visas": [
      "482",
      "494"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 494 SESR"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-09-07",
    "slug": "brisbane-child-psychiatrist-regional-tertiary-hospital-north-queensland-482-494-sponsorship",
    "url": "jobs/brisbane-child-psychiatrist-regional-tertiary-hospital-north-queensland-482-494-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5873713158?utm_medium=api&utm_source=13c876f1",
    "description": "Consultant Psychiatrist – Child, Adolescent & Young Adult Services Regional Tertiary Public Health Service | North Queensland Total remuneration up to AUD $534,040 p.a. FTE (inclusive of incentives) We are partnering wit..."
  },
  {
    "id": "adzuna-5873713160",
    "title": "Forensic Psychiatrist",
    "company": "Mediix",
    "logoInitial": "M",
    "location": "Sydney, NSW",
    "state": "NSW",
    "category": "healthcare",
    "visas": [
      "482",
      "186"
    ],
    "visaLabels": [
      "Subclass 482 TSS",
      "Subclass 186 ENS"
    ],
    "salary": "",
    "type": "Full-time",
    "verifiedSponsor": false,
    "anzsco": "253399",
    "posted": "2026-09-07",
    "slug": "sydney-forensic-psychiatrist-482-186-sponsorship",
    "url": "jobs/sydney-forensic-psychiatrist-482-186-sponsorship.html",
    "apply_url": "https://www.adzuna.com.au/details/5873713160?utm_medium=api&utm_source=13c876f1",
    "description": "Consultant Forensic Psychiatrist Staff Specialist / Senior Staff Specialist Regional Tertiary Public Health Service | North Queensland Total remuneration up to AUD $534,040 p.a. FTE (inclusive of incentives) We are hirin..."
  }
];

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initJobFilters();
  initContactForm();
  initCookieConsent();
});

/**
 * Mobile Navigation Drawer
 */
function initMobileNav() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const mainNav = document.querySelector('.main-nav');

  if (toggleBtn && mainNav) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      toggleBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !toggleBtn.contains(e.target) && mainNav.classList.contains('is-open')) {
        mainNav.classList.remove('is-open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }
}

/**
 * Job Search & Filtering Engine
 */
function initJobFilters() {
  const jobsContainer = document.getElementById('jobs-feed');
  const searchInput = document.getElementById('search-keyword');
  const stateSelect = document.getElementById('filter-state');
  const visaSelect = document.getElementById('filter-visa');
  const searchForm = document.getElementById('job-search-form');
  const jobCountEl = document.getElementById('job-count-display');
  const categoryPills = document.querySelectorAll('.pill-btn[data-category]');
  const quickTags = document.querySelectorAll('.quick-tag[data-query]');

  if (!jobsContainer) return;

  let currentFilters = {
    keyword: '',
    state: 'ALL',
    visa: 'ALL',
    category: 'all'
  };

  // Read URL query parameters for deep linking (e.g. ?visa=482, ?state=NSW, ?cat=technology)
  const urlParams = new URLSearchParams(window.location.search);
  const paramKeyword = urlParams.get('q') || urlParams.get('keyword');
  const paramState = urlParams.get('state');
  const paramVisa = urlParams.get('visa');
  const paramCategory = urlParams.get('category') || urlParams.get('cat');

  // Expired Job Redirect Banner Handler
  const noticeParam = urlParams.get('notice');
  const fromJobParam = urlParams.get('from_job') || urlParams.get('job');
  const expiredBanner = document.getElementById('job-expired-banner');
  if (expiredBanner && (noticeParam === 'expired' || urlParams.has('expired'))) {
    expiredBanner.style.display = 'block';
    const labelEl = document.getElementById('expired-job-label');
    if (labelEl && fromJobParam) {
      labelEl.textContent = `"${decodeURIComponent(fromJobParam)}"`;
    }
  }

  let hasUrlFilter = false;

  if (paramKeyword) {
    currentFilters.keyword = paramKeyword.trim().toLowerCase();
    if (searchInput) searchInput.value = paramKeyword;
    hasUrlFilter = true;
  }
  if (paramState && ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT'].includes(paramState.toUpperCase())) {
    currentFilters.state = paramState.toUpperCase();
    if (stateSelect) stateSelect.value = currentFilters.state;
    hasUrlFilter = true;
  }
  if (paramVisa && ['482', '186', '494'].includes(paramVisa)) {
    currentFilters.visa = paramVisa;
    if (visaSelect) visaSelect.value = currentFilters.visa;
    hasUrlFilter = true;
  }
  if (paramCategory) {
    currentFilters.category = paramCategory.toLowerCase();
    categoryPills.forEach(p => {
      p.classList.toggle('active', p.getAttribute('data-category') === currentFilters.category);
    });
    hasUrlFilter = true;
  }

  // Initial render with potential URL filters
  if (hasUrlFilter) {
    applyFilters();
    setTimeout(() => {
      document.getElementById('jobs-feed-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  } else {
    renderJobs(JOBS_DATA);
  }

  // Form submit handler
  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      applyFilters();
    });
  }

  // Real-time keyword filter
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      currentFilters.keyword = searchInput.value.trim().toLowerCase();
      applyFilters();
    });
  }

  // State change
  if (stateSelect) {
    stateSelect.addEventListener('change', () => {
      currentFilters.state = stateSelect.value;
      applyFilters();
    });
  }

  // Visa change
  if (visaSelect) {
    visaSelect.addEventListener('change', () => {
      currentFilters.visa = visaSelect.value;
      applyFilters();
    });
  }

  // Category Pills
  categoryPills.forEach(pill => {
    pill.addEventListener('click', () => {
      categoryPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentFilters.category = pill.getAttribute('data-category');
      applyFilters();
    });
  });

  // Hero Quick Tags
  quickTags.forEach(tag => {
    tag.addEventListener('click', () => {
      const query = tag.getAttribute('data-query');
      if (searchInput) {
        searchInput.value = query;
        currentFilters.keyword = query.toLowerCase();
        applyFilters();
        // Scroll smoothly to feed
        document.getElementById('jobs-feed-section')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  function applyFilters() {
    const filtered = JOBS_DATA.filter(job => {
      // Keyword match
      const matchesKeyword = !currentFilters.keyword ||
        job.title.toLowerCase().includes(currentFilters.keyword) ||
        job.company.toLowerCase().includes(currentFilters.keyword) ||
        job.description.toLowerCase().includes(currentFilters.keyword) ||
        (job.anzsco || '').includes(currentFilters.keyword);

      // State match
      const matchesState = currentFilters.state === 'ALL' || job.state === currentFilters.state;

      // Visa match
      const matchesVisa = currentFilters.visa === 'ALL' || job.visas.includes(currentFilters.visa);

      // Category match
      const matchesCategory = currentFilters.category === 'all' || job.category === currentFilters.category;

      return matchesKeyword && matchesState && matchesVisa && matchesCategory;
    });

    renderJobs(filtered);
  }

  function renderJobs(jobs) {
    jobsContainer.innerHTML = '';

    if (jobCountEl) {
      jobCountEl.textContent = `${jobs.length} Sponsorship Jobs`;
    }

    if (jobs.length === 0) {
      jobsContainer.innerHTML = `
        <div class="empty-state">
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          <h3>No matching sponsor jobs found</h3>
          <p>Try adjusting your search criteria, selecting another visa subclass, or resetting filters to browse all Australian employers.</p>
          <button type="button" class="btn btn-primary btn-sm" id="reset-filters-btn">Reset All Filters</button>
        </div>
      `;

      const resetBtn = document.getElementById('reset-filters-btn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          if (searchInput) searchInput.value = '';
          if (stateSelect) stateSelect.value = 'ALL';
          if (visaSelect) visaSelect.value = 'ALL';
          currentFilters = { keyword: '', state: 'ALL', visa: 'ALL', category: 'all' };
          categoryPills.forEach(p => p.classList.remove('active'));
          categoryPills[0]?.classList.add('active');
          renderJobs(JOBS_DATA);
        });
      }
      return;
    }

    jobs.forEach((job, index) => {
      // Fake in-feed ad placeholder REMOVED 2026-11-27: no ad renders here until real AdSense is wired.
      if (false) {
        const adWrapper = document.createElement('div');
        adWrapper.className = 'ad-slot-wrapper';
        adWrapper.innerHTML = `
          <span class="ad-label">Advertisement</span>
          <div class="ad-placeholder in-feed">
            <div style="font-size:0.85rem; color:#64748b; font-weight:500;">
              Google AdSense Native In-Feed Placement
            </div>
            <div style="font-size:0.75rem; color:#94a3b8; margin-top:0.25rem;">
              Responsive, non-intrusive ad slot optimized for job aggregator listings
            </div>
          </div>
        `;
        jobsContainer.appendChild(adWrapper);
      }

      const card = document.createElement('article');
      card.className = 'job-card';
      card.setAttribute('data-id', job.id);

      // Visa badge markup
      const visaBadges = job.visaLabels.map(label => {
        let badgeClass = 'badge-482';
        if (label.includes('186')) badgeClass = 'badge-186';
        if (label.includes('494')) badgeClass = 'badge-494';
        return `<span class="info-pill ${badgeClass}">${label}</span>`;
      }).join('');

      card.innerHTML = `
        <div class="job-card-top">
          <div class="company-logo" aria-hidden="true">${job.logoInitial}</div>
          <div class="job-meta-main">
            <div class="job-title-row">
              <h3 class="job-title"><a href="${job.url || `jobs/${job.slug}.html`}">${job.title}</a></h3>
            </div>
            <div class="company-details">
              <span><strong>${job.company}</strong></span>
              <span>&bull;</span>
              <span>${job.location}</span>
              ${job.verifiedSponsor ? `
                <span class="verified-badge" title="Visa sponsorship listing">
                  <svg fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                  </svg>
                  Visa Sponsorship
                </span>
              ` : ''}
            </div>
          </div>
        </div>

        <div class="job-info-pills">
          ${visaBadges}
          ${job.salary ? `<span class="info-pill badge-salary">${job.salary}</span>` : ''}
          ${job.anzsco ? `<span class="info-pill">ANZSCO: ${job.anzsco}</span>` : ''}
          <span class="info-pill">${job.type}</span>
        </div>

        <p class="job-snippet">${job.description}</p>

        <div class="job-card-bottom">
          <div class="posted-date">
            <svg style="width:15px;height:15px;" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>${job.posted ? `Posted ${job.posted}` : 'Posted date not listed'}</span>
          </div>
          <div class="card-actions">
            <a href="${job.url || `jobs/${job.slug}.html`}" class="btn btn-primary btn-sm">View Role & Apply &rarr;</a>
          </div>
        </div>
      `;

      jobsContainer.appendChild(card);
    });
  }
}

/**
 * Contact Form Client Validation & Handler
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const alertBox = document.getElementById('form-feedback');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#contact-name').value.trim();
      const email = form.querySelector('#contact-email').value.trim();
      const message = form.querySelector('#contact-message').value.trim();

      if (!name || !email || !message) {
        if (alertBox) {
          alertBox.style.display = 'block';
          alertBox.style.backgroundColor = '#fef2f2';
          alertBox.style.color = '#991b1b';
          alertBox.style.border = '1px solid #fecaca';
          alertBox.innerHTML = '<strong>Incomplete:</strong> Please fill in all required fields before submitting.';
        }
        return;
      }

      if (alertBox) {
        alertBox.style.display = 'block';
        alertBox.style.backgroundColor = '#ecfdf5';
        alertBox.style.color = '#065f46';
        alertBox.style.border = '1px solid #a7f3d0';
        alertBox.innerHTML = `<strong>Thank you, ${name}!</strong> Your inquiry has been logged. Our team will get back to you at <strong>${email}</strong> within 1-2 business days.`;
        form.reset();
      }
    });
  }
}

/**
 * Cookie Consent Banner (GDPR Compliance)
 */
function initCookieConsent() {
  const CONSENT_KEY = 'osj_cookie_consent';
  try {
    const existingConsent = localStorage.getItem(CONSENT_KEY);
    if (existingConsent) return;
  } catch (e) {
    // LocalStorage might be restricted in private browsing
  }

  // Determine relative path for privacy policy link
  const isSubdir = window.location.pathname.includes('/jobs/') || 
                   window.location.pathname.includes('/locations/') || 
                   window.location.pathname.includes('/visas/');
  const privacyUrl = isSubdir ? '../privacy-policy.html' : 'privacy-policy.html';

  const banner = document.createElement('aside');
  banner.className = 'cookie-consent-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Cookie consent banner');
  banner.innerHTML = `
    <div class="cookie-consent-content">
      <div class="cookie-consent-icon">&#127850;</div>
      <div class="cookie-consent-text">
        <strong>We value your privacy.</strong> We and trusted partners use cookies and related technologies to personalize content and analyze platform traffic. By clicking <strong>"Accept All"</strong>, you consent to our use of cookies as detailed in our <a href="${privacyUrl}">Privacy Policy</a>.
      </div>
    </div>
    <div class="cookie-consent-actions">
      <button type="button" class="btn-cookie-decline" id="btn-cookie-decline">Necessary Only</button>
      <button type="button" class="btn-cookie-accept" id="btn-cookie-accept">Accept All</button>
    </div>
  `;

  document.body.appendChild(banner);

  // Trigger slide-in animation smoothly
  setTimeout(() => {
    banner.classList.add('show');
  }, 600);

  const acceptBtn = document.getElementById('btn-cookie-accept');
  const declineBtn = document.getElementById('btn-cookie-decline');

  const closeBanner = (status) => {
    try {
      localStorage.setItem(CONSENT_KEY, status);
    } catch (e) {}
    banner.classList.remove('show');
    setTimeout(() => {
      banner.remove();
    }, 400);
  };

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => closeBanner('accepted'));
  }
  if (declineBtn) {
    declineBtn.addEventListener('click', () => closeBanner('necessary_only'));
  }
}

/* ===== PWA loader ===== */
(function () {
  'use strict';
  if (window.__visaMigratePwaLoaderQueued) return;
  window.__visaMigratePwaLoaderQueued = true;
  if (document.querySelector('script[src$="/js/pwa.js"]')) return;
  var s = document.createElement('script');
  s.src = '/js/pwa.js';
  s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();
