import { ASSET_IMAGES } from './company';

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  slug: string;
  route: string;
  categoryLabel: string;
  shortTitle: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  summary: string;
  intro: string;
  detailedOverview: string[];
  offerings: {
    groupTitle: string;
    items: string[];
  }[];
  industrialApplications: string[];
  benefits: string[];
  workflow: {
    step: string;
    detail: string;
  }[];
  relatedSlugs: string[];
  faqs: ServiceFAQ[];
}

export interface CoreServicePillar {
  number: string;
  title: string;
  shortDescription: string;
  highlights: string[];
  route: string;
  image: string;
  imageAlt: string;
}

export const CORE_SERVICE_PILLARS: CoreServicePillar[] = [
  {
    number: '01',
    title: 'Fire & Safety Equipment Supply',
    shortDescription:
      'Industrial fire extinguishers, hydrant valves, hoses, suppression accessories, gas detectors, SCBA units and personal protective equipment.',
    highlights: [
      'All types of industrial fire extinguishers',
      'Hydrant valves, hoses, branches & monitors',
      'Gas detectors, SCBA & industrial PPE',
    ],
    route: '/services/fire-safety-equipment-supply',
    image: ASSET_IMAGES.equipmentSupply,
    imageAlt: 'Industrial fire extinguishers, brass hydrant valves, hoses, gas detectors and safety helmets arranged in supply bay',
  },
  {
    number: '02',
    title: 'Fire Equipment & System Maintenance',
    shortDescription:
      'Inspection, hydraulic pressure testing, extinguisher refilling and maintenance of hydrant, sprinkler, deluge, foam, CO2 and clean agent systems.',
    highlights: [
      'Hydrant, sprinkler & deluge valve maintenance',
      'Extinguisher refilling & hydraulic testing',
      'Annual Maintenance Contracts (AMC)',
    ],
    route: '/services/fire-equipment-maintenance',
    image: ASSET_IMAGES.systemMaintenance,
    imageAlt: 'Fire protection technicians inspecting a red industrial fire hydrant deluge valve riser manifold with pressure gauges',
  },
  {
    number: '03',
    title: 'Fire Safety Training',
    shortDescription:
      'Structured practical firefighting sessions, extinguisher demonstrations, evacuation mock drills, fire risk assessment and SCBA emergency training.',
    highlights: [
      'Hands-on fire extinguisher demonstrations',
      'Plant fire & evacuation mock drills',
      'SCBA & emergency rescue preparedness',
    ],
    route: '/services/fire-safety-training',
    image: ASSET_IMAGES.safetyTraining,
    imageAlt: 'Industrial fire safety trainer demonstrating extinguisher operation to plant personnel wearing helmets',
  },
  {
    number: '04',
    title: 'Industrial Safety & Manpower',
    shortDescription:
      'Dedicated firefighting teams, industrial safety personnel, maintenance technicians, housekeeping and factory support manpower across Gujarat.',
    highlights: [
      'Trained firefighting & safety personnel',
      'Industrial maintenance & factory labour',
      'Housekeeping & garden maintenance teams',
    ],
    route: '/services/industrial-safety-manpower',
    image: ASSET_IMAGES.chemicalPlant,
    imageAlt: 'Industrial chemical facility walkway equipped with fire monitors and safety personnel on duty',
  },
];

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: 'fire-safety-equipment-supply',
    route: '/services/fire-safety-equipment-supply',
    categoryLabel: 'Equipment Supply',
    shortTitle: 'Fire & Safety Equipment Supply',
    h1: 'Industrial Fire & Safety Equipment Supply in Gujarat',
    seoTitle: 'Industrial Fire & Safety Equipment Supplier in Bharuch & Gujarat | Priyanshu Industrial Services',
    metaDescription:
      'Supply of industrial fire extinguishers, hydrant valves, fire hoses, sprinklers, fire alarms, gas detectors, SCBA and PPE across Bharuch, Ankleshwar, Dahej and Gujarat.',
    image: ASSET_IMAGES.equipmentSupply,
    imageAlt: 'Industrial fire extinguishers, brass hydrant valves, fire hoses, gas detectors and SCBA gear',
    summary:
      'Reliable B2B supply of industrial fire protection hardware, firefighting chemicals, detection instruments and personal protective equipment.',
    intro:
      'Priyanshu Industrial Services supplies industrial facilities across Bharuch, Ankleshwar, Dahej and wider Gujarat with dependable fire protection hardware, detection gear and workplace PPE. We source ISI-marked fire safety equipment subject to applicable product certification so plant procurement and EHS teams receive fit-for-purpose equipment matched to site hazard classifications.',
    detailedOverview: [
      'Industrial plants face varied fire classes—from electrical switchyards and solvent storage tanks to warehousing racks and process reactors. Selecting mismatched extinguishers, incompatible hose couplings or under-rated personal protective gear creates serious operational exposure during emergencies.',
      'We support both greenfield industrial provisioning and ongoing replenishment for operating factories. Our supply catalogue spans portable and trolley-mounted extinguishers, external and internal hydrant hardware, fixed sprinkler and alarm components, firefighting foam concentrates, portable gas detectors, self-contained breathing apparatus (SCBA), and day-to-day worker safety gear.',
    ],
    offerings: [
      {
        groupTitle: 'Fire Extinguishers & Suppression Media',
        items: [
          'All types of fire extinguishers (ABC Dry Powder, CO2, Foam, Water, Clean Agent and trolley-mounted units)',
          'ISI-marked fire safety equipment, subject to applicable product certification',
          'Firefighting chemicals and foam compounds',
          'Replacement spares, CO2 cartridges, gauges and discharge assemblies',
        ],
      },
      {
        groupTitle: 'Hydrant, Hose & Fixed Protection Hardware',
        items: [
          'Fire hydrant valves and accessories',
          'Fire hoses and hose fittings',
          'Fire hose boxes and hose reel drums',
          'Water branches and nozzles',
          'Foam branches and foam generators',
          'Water and foam monitors',
          'Fire sprinkler equipment and alarm systems',
        ],
      },
      {
        groupTitle: 'Detection, Respiratory & Personal Safety Equipment',
        items: [
          'Gas detectors for industrial hazard monitoring',
          'SCBA (Self-Contained Breathing Apparatus) equipment',
          'Safety helmets, industrial gloves and safety goggles',
          'Safety belts and fall arrestors for work at height',
          'First aid and industrial rescue equipment',
        ],
      },
    ],
    industrialApplications: [
      'Chemical and petrochemical process units requiring foam monitors, branch pipes and chemical-resistant PPE',
      'Pharmaceutical manufacturing plants needing clean agent extinguishers, fire alarms and spill-safe rescue gear',
      'Manufacturing shop floors provisioning hydrant cabinets, hoses, safety helmets and fall arrestors',
      'Warehousing and logistics hubs outfitting sprinkler heads, hose boxes and emergency first aid kits',
    ],
    benefits: [
      'Consolidated B2B sourcing for fire protection hardware, detection gear and PPE from a single Gujarat partner',
      'Specification alignment with site fire-class hazards and applicable ISI product markings where relevant',
      'Coordinated delivery to major Gujarat GIDC estates including Bharuch, Ankleshwar, Dahej, Jhagadia and Panoli',
      'Seamless continuity into post-supply installation inspection, refilling, hydro-testing and AMC support',
    ],
    workflow: [
      {
        step: 'Requirement Review',
        detail: 'Review bill of quantities (BOQ), hazard zones and required technical specifications with your EHS or procurement team.',
      },
      {
        step: 'Product Specification & Quotation',
        detail: 'Prepare itemised commercial proposal specifying capacities, materials of construction and applicable markings.',
      },
      {
        step: 'Quality Check & Dispatch',
        detail: 'Inspect equipment integrity, couplings, pressure indicators and packing prior to dispatch to your industrial site.',
      },
      {
        step: 'Handover & Ongoing Replenishment',
        detail: 'Deliver with product documentation and establish schedules for consumables, refilling and spare part continuity.',
      },
    ],
    relatedSlugs: ['fire-extinguisher-refilling', 'fire-equipment-maintenance', 'fire-safety-amc'],
    faqs: [
      {
        question: 'Do you supply ISI-marked fire safety equipment?',
        answer:
          'Yes. We supply ISI-marked fire safety equipment subject to applicable product certification for each equipment category, and provide relevant manufacturer documentation with dispatches.',
      },
      {
        question: 'Can Priyanshu Industrial Services supply both fire hardware and workplace PPE together?',
        answer:
          'Yes. Alongside extinguishers, hydrant valves, hoses, sprinklers, alarms and foam compounds, we supply safety helmets, gloves, goggles, safety belts, fall arrestors, gas detectors, SCBA sets and first aid/rescue equipment.',
      },
      {
        question: 'Which industrial locations in Gujarat do you supply to?',
        answer:
          'From our base in Bharuch, we supply facilities across Ankleshwar, Dahej, Jhagadia, Panoli, Saykha, Vadodara, Surat, Vapi, Ahmedabad and other industrial zones across Gujarat.',
      },
    ],
  },
  {
    slug: 'fire-equipment-maintenance',
    route: '/services/fire-equipment-maintenance',
    categoryLabel: 'System Maintenance',
    shortTitle: 'Fire Equipment & System Maintenance',
    h1: 'Industrial Fire Equipment & Protection System Maintenance',
    seoTitle: 'Fire Hydrant, Sprinkler & System Maintenance in Gujarat | Priyanshu Industrial Services',
    metaDescription:
      'Industrial fire hydrant, sprinkler, deluge valve, water spray, foam flooding, CO2 flooding and clean agent firefighting system maintenance across Bharuch and Gujarat.',
    image: ASSET_IMAGES.systemMaintenance,
    imageAlt: 'Industrial fire safety technicians inspecting a flanged fire hydrant and deluge valve assembly',
    summary:
      'Preventive inspection, functional servicing and corrective maintenance for fixed industrial firefighting installations and fire protection networks.',
    intro:
      'Fixed fire protection systems sit in standby for years but must perform instantaneously under pressure during an emergency. Priyanshu Industrial Services provides systematic inspection, functional testing and maintenance for industrial hydrant networks, sprinkler risers, deluge valves, water spray arrays, foam flooding, CO2 flooding and clean agent installations across Gujarat.',
    detailedOverview: [
      'Harsh industrial atmospheres—especially in coastal and chemical belts around Dahej, Ankleshwar, Bharuch and Vapi—accelerate corrosion on hydrant landing valves, strainers, pressure gauges, deluge trim lines and sprinkler deflectors. Without disciplined maintenance, valve seizures, pressure drops or clogged nozzles go unnoticed until an audit or incident.',
      'Our field maintenance technicians work closely with plant engineering and EHS personnel to inspect mechanical valves, flush lines, verify pressure retention, service fixed firefighting installations and document every finding clearly for your plant safety records.',
    ],
    offerings: [
      {
        groupTitle: 'Water-Based Fire Protection Maintenance',
        items: [
          'Fire hydrant system maintenance (risers, landing valves, hose cabinets, yard hydrants and monitors)',
          'Fire sprinkler system maintenance (control valves, alarm gongs, piping and sprinkler heads)',
          'Deluge valve systems servicing and functional checks',
          'Water spray systems inspection and nozzle clearance verification',
        ],
      },
      {
        groupTitle: 'Specialised Suppression Systems',
        items: [
          'Foam flooding systems maintenance (bladder tanks, proportioners, foam makers and lines)',
          'CO2 flooding systems inspection, cylinder weight verification and manifold checks',
          'Clean agent firefighting systems maintenance for control rooms and server enclosures',
          'Fixed firefighting installations general mechanical and operational upkeep',
        ],
      },
      {
        groupTitle: 'Portable Equipment & Testing',
        items: [
          'Fire extinguisher inspection and preventive maintenance',
          'Fire extinguisher refilling and recharge coordination',
          'Hydraulic pressure testing for cylinders and fire hoses',
          'Transition into structured Annual Maintenance Contracts (AMC)',
        ],
      },
    ],
    industrialApplications: [
      'Tank farms and chemical process blocks protected by deluge valves, water spray rings and foam flooding systems',
      'Electrical substations, MCC rooms and PLC control rooms protected by CO2 or clean agent flooding installations',
      'High-bay manufacturing halls and logistics warehouses protected by wet-pipe hydrant and sprinkler loops',
      'Process utilities and pump houses requiring routine pressure monitoring and valve operability checks',
    ],
    benefits: [
      'Reduced risk of valve seizure, pressure loss or nozzle blockage during emergency activation',
      'Single technical team capable of servicing water, foam, CO2, clean agent and portable fire assets',
      'Clear inspection checklists and maintenance observations supporting plant safety audits',
      'Coordinated scheduling around plant turnaround windows and permit-to-work requirements',
    ],
    workflow: [
      {
        step: 'Asset Inventory & Baseline Check',
        detail: 'Catalogue all fixed installations, deluge assemblies, hydrant points, suppression skids and portable units.',
      },
      {
        step: 'Preventive Inspection & Testing',
        detail: 'Execute mechanical checks, valve lubrication, gauge verification, line flushing and functional testing.',
      },
      {
        step: 'Rectification & Spares Replacement',
        detail: 'Identify corroded fittings, leaking seals or faulty accessories and coordinate timely replacement.',
      },
      {
        step: 'Service Reporting',
        detail: 'Submit structured maintenance logs and action recommendations to plant safety and maintenance leads.',
      },
    ],
    relatedSlugs: ['fire-safety-amc', 'fire-extinguisher-refilling', 'fire-safety-equipment-supply'],
    faqs: [
      {
        question: 'Which fixed firefighting systems do you maintain?',
        answer:
          'We maintain fire hydrant systems, fire sprinkler systems, deluge valve systems, water spray systems, foam flooding systems, CO2 flooding systems, clean agent firefighting systems and associated fixed installations.',
      },
      {
        question: 'Can maintenance be scheduled during planned plant shutdowns?',
        answer:
          'Yes. We coordinate directly with plant maintenance and EHS departments to execute invasive valve servicing, line flushing or suppression checks during scheduled shutdown or permit-to-work windows.',
      },
      {
        question: 'Do you provide one-time maintenance as well as Annual Maintenance Contracts?',
        answer:
          'Yes. Industrial clients can engage us for standalone inspections, corrective maintenance and hydraulic pressure testing, or move to a structured Annual Maintenance Contract (AMC).',
      },
    ],
  },
  {
    slug: 'fire-extinguisher-refilling',
    route: '/services/fire-extinguisher-refilling',
    categoryLabel: 'Refilling & Testing',
    shortTitle: 'Fire Extinguisher Refilling',
    h1: 'Fire Extinguisher Refilling, CO2 Cartridge & Hydraulic Testing',
    seoTitle: 'Fire Extinguisher Refilling & Hydraulic Testing in Bharuch & Ankleshwar | Priyanshu Industrial Services',
    metaDescription:
      'Professional fire extinguisher refilling, CO2 cartridge refilling and hydraulic pressure testing services for industries in Bharuch, Ankleshwar, Dahej and across Gujarat.',
    image: ASSET_IMAGES.equipmentSupply,
    imageAlt: 'Industrial CO2 and dry chemical powder fire extinguishers staged for inspection and refilling',
    summary:
      'Systematic refilling, CO2 cartridge recharging, seal inspection and hydraulic pressure testing for all industrial fire extinguisher types.',
    intro:
      'An industrial fire extinguisher is the first line of defence against incipient fires on the shop floor, in laboratories or near electrical panels. Priyanshu Industrial Services performs methodical fire extinguisher refilling, CO2 cartridge refilling and hydraulic pressure testing for industrial plants in Bharuch, Ankleshwar, Dahej, Panoli, Jhagadia and across Gujarat.',
    detailedOverview: [
      'Over time, extinguishing agents can compact, lose propellant pressure or suffer moisture ingress, while cylinders exposed to industrial vapours require periodic structural verification through hydraulic pressure testing. Simply sticking a new label on an uninspected cylinder creates a dangerous false sense of readiness.',
      'Our refilling workflow includes external and internal cylinder visual checks, valve and siphon tube inspection, discharge hose and horn verification, accurate extinguishing agent recharging or CO2 cartridge refilling, pressure testing where due, leak checks and legible service tagging.',
    ],
    offerings: [
      {
        groupTitle: 'Extinguisher Refilling Services',
        items: [
          'ABC Dry Chemical Powder extinguisher refilling',
          'CO2 fire extinguisher refilling and weight verification',
          'Mechanical Foam (AFFF) extinguisher recharging',
          'Water type and clean agent fire extinguisher refilling',
          'Trolley-mounted high-capacity industrial extinguisher servicing',
        ],
      },
      {
        groupTitle: 'CO2 Cartridge & Pressure Verification',
        items: [
          'CO2 gas cartridge refilling and weight checking',
          'Hydraulic pressure testing (HPT) of extinguisher cylinders',
          'O-ring, washer, safety pin, tamper seal and pressure gauge inspection',
          'Discharge hose, nozzle and squeeze-grip valve check and replacement where required',
        ],
      },
    ],
    industrialApplications: [
      'Chemical plants in Ankleshwar, Panoli and Dahej maintaining large fleets of portable and trolley extinguishers',
      'Pharmaceutical and cleanroom facilities requiring timely CO2 and clean agent recharging',
      'Engineering and manufacturing workshops scheduling annual refilling cycles across production bays',
      'Warehouses and utility buildings refreshing units after training demonstrations or accidental discharge',
    ],
    benefits: [
      'Thorough mechanical inspection of valves, gauges, hoses and cylinders during every refill cycle',
      'Structured pickup, refilling, hydraulic testing and return scheduling to minimise coverage gaps',
      'Clear service records and due-date tagging to support internal EHS audits',
      'Local proximity in Bharuch supporting prompt turnaround across South and Central Gujarat industrial belts',
    ],
    workflow: [
      {
        step: 'Site Audit & Tagging',
        detail: 'Identify extinguishers due for refilling, cartridge recharge or hydraulic pressure testing by serial/location tag.',
      },
      {
        step: 'Collection & Depressurisation',
        detail: 'Safely depressurise units, dismantle valve assemblies and inspect internal cylinder surfaces for corrosion.',
      },
      {
        step: 'Hydraulic Testing & Refilling',
        detail: 'Perform hydraulic pressure testing where due, recharge with appropriate extinguishing agent and verify seals.',
      },
      {
        step: 'Tagging, Documentation & Return',
        detail: 'Affix updated service tags, compile testing/refilling logs and return units to designated plant stations.',
      },
    ],
    relatedSlugs: ['fire-safety-equipment-supply', 'fire-equipment-maintenance', 'fire-safety-amc'],
    faqs: [
      {
        question: 'Do you refill CO2 cartridges as well as complete fire extinguishers?',
        answer:
          'Yes. We provide complete fire extinguisher refilling across extinguisher types as well as CO2 cartridge refilling and cylinder hydraulic pressure testing.',
      },
      {
        question: 'Why is hydraulic pressure testing necessary for fire extinguishers?',
        answer:
          'Fire extinguisher cylinders operate under high internal pressure during storage or discharge. Periodic hydraulic pressure testing verifies structural cylinder integrity so weak or corroded shells are safely withdrawn from service.',
      },
      {
        question: 'Can you schedule extinguisher refilling in batches so our plant stays protected?',
        answer:
          'Yes. For large industrial plants, we plan phased batch servicing in coordination with your safety officer so operational areas are never left unprotected.',
      },
    ],
  },
  {
    slug: 'fire-safety-amc',
    route: '/services/fire-safety-amc',
    categoryLabel: 'Annual Maintenance Contracts',
    shortTitle: 'Fire Safety AMC',
    h1: 'Industrial Fire Safety Annual Maintenance Contracts (AMC)',
    seoTitle: 'Fire Safety AMC Services in Gujarat | Industrial Fire Protection AMC | Priyanshu Industrial Services',
    metaDescription:
      'Structured Annual Maintenance Contracts (AMC) for industrial fire hydrant systems, sprinklers, deluge valves, foam, CO2, clean agent systems and extinguishers across Gujarat.',
    image: ASSET_IMAGES.systemMaintenance,
    imageAlt: 'Industrial fire safety engineering team checking fire protection system gauges during scheduled AMC visit',
    summary:
      'Year-round scheduled inspection, preventive maintenance and documentation for industrial fire protection systems under a clear AMC scope.',
    intro:
      'Managing fire protection readiness across sprawling industrial plants requires consistency throughout the year—not last-minute repairs before an audit. Priyanshu Industrial Services offers structured Annual Maintenance Contracts (AMC) tailored to the installed fire systems, hazard profile and operational schedule of factories and industrial complexes across Gujarat.',
    detailedOverview: [
      'Every industrial facility has a distinct mix of fixed and portable protection assets: external yard hydrants, wet riser lines, overhead sprinkler loops, deluge valves protecting storage tanks, foam proportioning skids, CO2 or clean agent flooding panels and dozens or hundreds of portable fire extinguishers.',
      'Our AMC engagements establish a clear asset register, scheduled preventive visit cadence, defined inspection checklists and documented fault reporting. This enables EHS managers and plant engineering heads to track fire system health continuously and plan corrective actions proactively.',
    ],
    offerings: [
      {
        groupTitle: 'Systems Covered Under AMC Scope',
        items: [
          'Fire hydrant systems, risers, landing valves, hose boxes and monitors',
          'Fire sprinkler networks and alarm valve assemblies',
          'Deluge valve systems and fixed water spray systems',
          'Foam flooding systems, CO2 flooding systems and clean agent installations',
          'Portable and trolley-mounted fire extinguisher inspection schedules',
          'Fixed firefighting installations and associated mechanical accessories',
        ],
      },
      {
        groupTitle: 'AMC Governance & Documentation',
        items: [
          'Site-specific fire asset checklist and visit calendar',
          'Routine pressure, valve operability and visual corrosion inspections',
          'Periodic functional checks coordinated with plant safety officers',
          'Written visit reports highlighting observations, completed checks and spare requirements',
        ],
      },
    ],
    industrialApplications: [
      'Continuous-process chemical and petrochemical plants requiring uninterrupted fire water readiness',
      'Multi-block pharmaceutical campuses balancing routine inspections with strict site protocols',
      'Large manufacturing units consolidating hydrant, sprinkler and extinguisher upkeep under one contract',
      'Warehousing parks and logistics centres maintaining reliable fire protection throughout the year',
    ],
    benefits: [
      'Predictable preventive maintenance rhythm replacing reactive breakdown calls',
      'Structured documentation trail supporting internal EHS reviews and operational readiness',
      'Integrated access to equipment supply, refilling, hydro-testing and refresher training when needed',
      'Dedicated field coordination from Bharuch covering industrial corridors across Gujarat',
    ],
    workflow: [
      {
        step: 'Technical Site Survey',
        detail: 'Walk the facility to document all installed fire protection systems, counts and current operating condition.',
      },
      {
        step: 'AMC Scope & Frequency Proposal',
        detail: 'Define covered systems, inspection intervals, deliverables and commercial terms clearly before contract start.',
      },
      {
        step: 'Scheduled Preventive Visits',
        detail: 'Execute periodic inspections, valve exercises, pressure checks and equipment condition verification.',
      },
      {
        step: 'Reporting & Annual Review',
        detail: 'Maintain structured maintenance records and review system health, spares and upcoming hydro-test cycles.',
      },
    ],
    relatedSlugs: ['fire-equipment-maintenance', 'fire-extinguisher-refilling', 'industrial-safety-manpower'],
    faqs: [
      {
        question: 'Can an AMC be customised to cover only specific systems at our plant?',
        answer:
          'Yes. Every AMC proposal is built after reviewing your site asset inventory—whether you need coverage for hydrant and sprinkler systems, deluge/foam/CO2 installations, fire extinguishers, or all systems combined.',
      },
      {
        question: 'Are spare parts and refilling included automatically in an AMC?',
        answer:
          'Depending on your procurement preference, we can structure non-comprehensive AMCs (preventive inspection and labour with spares/refilling quoted transparently on actuals) or define specific consumables scope upfront.',
      },
      {
        question: 'How do we initiate a Fire Safety AMC enquiry?',
        answer:
          'Use the quotation form on this page with your plant location and a brief overview of your installed fire systems. Our team will arrange a site assessment to prepare an accurate proposal.',
      },
    ],
  },
  {
    slug: 'fire-safety-training',
    route: '/services/fire-safety-training',
    categoryLabel: 'Training & Drills',
    shortTitle: 'Fire Safety Training',
    h1: 'Industrial Fire Safety Training & Emergency Mock Drills',
    seoTitle: 'Industrial Fire Safety Training & Mock Drills in Gujarat | Priyanshu Industrial Services',
    metaDescription:
      'Practical industrial fire safety training in Gujarat: basic firefighting, fire extinguisher demonstrations, evacuation mock drills, fire action planning, risk assessment and SCBA training.',
    image: ASSET_IMAGES.safetyTraining,
    imageAlt: 'Fire safety instructor demonstrating portable fire extinguisher use during an outdoor industrial training drill',
    summary:
      'Practical, site-relevant firefighting training, evacuation drills, emergency response preparedness and SCBA familiarisation for industrial workforces.',
    intro:
      'Fire protection hardware is only as effective as the personnel trained to respond during the first critical minutes of an incident. Priyanshu Industrial Services conducts practical industrial fire safety training, hands-on extinguisher demonstrations, evacuation mock drills and emergency response sessions for factories and process plants across Gujarat.',
    detailedOverview: [
      'Industrial emergencies test clarity under pressure: selecting the right extinguisher class for a solvent or electrical fire, raising the alarm promptly, executing safe area evacuation, conducting headcounts at assembly points and deploying breathing apparatus in smoke or toxic vapour zones.',
      'Our training modules combine concise classroom orientation with supervised practical drills tailored to your facility layout, shift teams and emergency response team (ERT) structure.',
    ],
    offerings: [
      {
        groupTitle: 'Core Industrial Training Modules',
        items: [
          'Basic firefighting training for shop-floor and plant personnel',
          'Practical fire extinguisher demonstrations (hands-on operation)',
          'Fire safety awareness sessions for employees and contract workers',
          'Fire evacuation training and assembly point procedures',
        ],
      },
      {
        groupTitle: 'Emergency Preparedness & Specialised Drills',
        items: [
          'Fire and evacuation mock drills at industrial premises',
          'Emergency response training for designated plant teams',
          'Fire action planning and role clarity',
          'Fire risk assessment training',
          'SCBA (Self-Contained Breathing Apparatus) training',
          'Rescue and emergency preparedness training',
        ],
      },
    ],
    industrialApplications: [
      'Chemical and petrochemical factories training shift operators and ERT members in SCBA and emergency action',
      'Manufacturing plants conducting periodic employee fire awareness and live extinguisher demonstrations',
      'Pharmaceutical facilities running controlled evacuation mock drills across production and lab blocks',
      'Warehouses and industrial parks training supervisors and security staff on initial fire response',
    ],
    benefits: [
      'Hands-on familiarity with actual fire extinguisher handling rather than purely theoretical slides',
      'Improved coordination during plant evacuations, alarm response and assembly point headcounts',
      'Customised scenarios aligned with your site’s actual fire hazards and emergency action plan',
      'Structured attendance and drill observation summaries for internal safety documentation',
    ],
    workflow: [
      {
        step: 'Training Needs Discussion',
        detail: 'Align on participant batch size, workplace hazards, shift timings and specific modules (basic, mock drill, SCBA).',
      },
      {
        step: 'Site & Drill Planning',
        detail: 'Coordinate safe demonstration area, wind direction, extinguisher stock and plant safety clearances.',
      },
      {
        step: 'Classroom & Practical Delivery',
        detail: 'Conduct clear interactive briefings followed by supervised extinguisher demonstrations or evacuation drills.',
      },
      {
        step: 'Debrief & Documentation',
        detail: 'Review drill observations with EHS coordinators and provide structured session documentation.',
      },
    ],
    relatedSlugs: ['industrial-safety-manpower', 'fire-safety-equipment-supply', 'fire-safety-amc'],
    faqs: [
      {
        question: 'Are practical fire extinguisher demonstrations conducted at our factory premises?',
        answer:
          'Yes. Training sessions and practical demonstrations are conducted on-site at your industrial facility in a designated safe open zone cleared by your EHS team.',
      },
      {
        question: 'Do you provide SCBA and rescue preparedness training?',
        answer:
          'Yes. Our training portfolio includes SCBA familiarisation and donning practice, rescue and emergency preparedness training, fire action planning and fire risk assessment training.',
      },
      {
        question: 'Can training be organised for multiple shifts without halting production?',
        answer:
          'Yes. We routinely structure batch timings across shift handovers or departmental groups so plant operations continue smoothly while all teams receive coverage.',
      },
    ],
  },
  {
    slug: 'industrial-safety-manpower',
    route: '/services/industrial-safety-manpower',
    categoryLabel: 'Manpower Solutions',
    shortTitle: 'Industrial Safety & Manpower',
    h1: 'Firefighting, Industrial Safety & Contract Manpower Services',
    seoTitle: 'Industrial Fire & Safety Manpower Services in Gujarat | Priyanshu Industrial Services',
    metaDescription:
      'Dedicated firefighting manpower, industrial safety personnel, maintenance technicians, housekeeping, garden maintenance and factory labour supply across Bharuch and Gujarat.',
    image: ASSET_IMAGES.chemicalPlant,
    imageAlt: 'Modern industrial facility with trained safety and firefighting personnel deployed along plant corridors',
    summary:
      'Dependable deployment of firefighting personnel, industrial safety manpower, maintenance staff and facility support teams for Gujarat industries.',
    intro:
      'Maintaining round-the-clock operational safety and clean, well-managed industrial facilities requires disciplined on-site personnel. Priyanshu Industrial Services supplies firefighting manpower, industrial safety personnel, maintenance manpower, housekeeping teams, garden maintenance staff and factory labour across Bharuch and Gujarat.',
    detailedOverview: [
      'High-hazard factories, process plants and large industrial estates often need dedicated shift-wise firefighting and safety presence alongside routine maintenance and facility upkeep teams. Managing recruitment, shift continuity and site coordination internally stretches plant HR and EHS bandwidth.',
      'We work closely with plant managers and safety heads to define clear role profiles, shift rosters and site discipline expectations—supplying dependable manpower integrated smoothly into your industrial operations.',
    ],
    offerings: [
      {
        groupTitle: 'Fire & Industrial Safety Personnel',
        items: [
          'Firefighting manpower for shift-based plant readiness and fire station support',
          'Industrial safety manpower supporting permit monitoring and workplace vigilance',
          'Dedicated safety personnel aligned with plant EHS protocols',
        ],
      },
      {
        groupTitle: 'Industrial & Facility Support Manpower',
        items: [
          'Industrial maintenance manpower supporting mechanical and utility upkeep',
          'Factory labour supply for operational and material handling support',
          'Industrial housekeeping manpower for clean, hazard-free shop floors and offices',
          'Garden maintenance services for industrial campuses and greenbelts',
        ],
      },
    ],
    industrialApplications: [
      'Chemical, petrochemical and oil & gas sites requiring dedicated shift firefighting crews',
      'Large manufacturing plants deploying industrial safety manpower and shop-floor maintenance helpers',
      'Industrial estates and corporate plant campuses maintaining continuous housekeeping and greenbelt upkeep',
      'Project expansions and plant turnarounds requiring reliable short- or long-term safety and labour support',
    ],
    benefits: [
      'Unified industrial partner covering both fire safety personnel and general facility support manpower',
      'Clear role definition and shift alignment tailored to continuous or general-shift factories',
      'Strong operational base in Bharuch supporting industrial estates across Gujarat',
      'Direct coordination with your EHS, HR and plant administration teams',
    ],
    workflow: [
      {
        step: 'Manpower Scope & Shift Definition',
        detail: 'Confirm required categories, headcount, shift structure, site rules and reporting lines.',
      },
      {
        step: 'Candidate Screening & Mobilisation',
        detail: 'Identify suitable personnel aligned with industrial safety discipline and operational requirements.',
      },
      {
        step: 'Site Induction & Deployment',
        detail: 'Complete plant safety induction and deploy personnel into assigned operational zones.',
      },
      {
        step: 'Ongoing Supervision & Continuity',
        detail: 'Coordinate attendance continuity, supervisory reviews and replacement support as required.',
      },
    ],
    relatedSlugs: ['fire-safety-training', 'fire-safety-amc', 'fire-safety-equipment-supply'],
    faqs: [
      {
        question: 'What categories of industrial manpower does Priyanshu Industrial Services supply?',
        answer:
          'We supply firefighting manpower, industrial safety manpower, safety personnel, industrial maintenance manpower, factory labour supply, housekeeping manpower and garden maintenance services.',
      },
      {
        question: 'Can you provide shift-based firefighting and safety manpower for 24/7 plants?',
        answer:
          'Yes. We structure shift-wise deployment rosters tailored to continuous-operation industrial units across Gujarat.',
      },
      {
        question: 'Can manpower services be combined with Fire Safety AMC or Training?',
        answer:
          'Yes. Many industrial facilities partner with us across multiple service categories—combining equipment supply, AMC maintenance, periodic drills and on-site safety manpower.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}
