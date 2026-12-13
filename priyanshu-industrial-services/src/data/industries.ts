import { ASSET_IMAGES } from './company';

export interface IndustryDetail {
  slug: string;
  route: string;
  name: string;
  shortName: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  summary: string;
  overview: string[];
  keyRiskAreas: string[];
  recommendedSolutions: {
    title: string;
    detail: string;
    serviceRoute: string;
  }[];
  gujaratCorridors: string[];
  faqs: { question: string; answer: string }[];
}

export const INDUSTRIES_DATA: IndustryDetail[] = [
  {
    slug: 'chemical',
    route: '/industries/chemical',
    name: 'Chemical & Petrochemical Industries',
    shortName: 'Chemical & Petrochemical',
    h1: 'Fire Safety Solutions for Chemical & Petrochemical Plants in Gujarat',
    seoTitle: 'Chemical Industry Fire Safety Services in Bharuch, Ankleshwar & Dahej | Priyanshu Industrial Services',
    metaDescription:
      'Industrial fire protection equipment, foam flooding, deluge valve maintenance, gas detectors, SCBA training and firefighting manpower for chemical plants across Gujarat.',
    image: ASSET_IMAGES.chemicalPlant,
    imageAlt: 'Chemical and petrochemical industrial plant equipped with fire water monitors and hydrant stations',
    summary:
      'Specialised fire protection hardware, foam and deluge system maintenance, gas detection and trained emergency response support for high-hazard chemical zones.',
    overview: [
      'Gujarat’s Bharuch, Ankleshwar, Dahej, Panoli, Jhagadia and Vapi corridors form one of India’s densest chemical and petrochemical manufacturing belts. Handling flammable solvents, reactive intermediates, pressurised storage vessels and distillation columns demands unwavering fire protection reliability.',
      'Priyanshu Industrial Services supports chemical and petrochemical facilities with chemical-grade firefighting equipment, foam compounds and foam branches, fixed deluge and water spray system maintenance, gas detectors, SCBA equipment, live mock drills and dedicated shift firefighting manpower.',
    ],
    keyRiskAreas: [
      'Flammable liquid storage tank farms and solvent loading/unloading bays',
      'Reactor blocks, distillation columns and exothermic process areas',
      'Electrical substations, transformer yards and MCC control panels',
      'Confined spaces and toxic or flammable gas release zones',
    ],
    recommendedSolutions: [
      {
        title: 'Foam & Water Monitors, Gas Detectors & SCBA Supply',
        detail: 'Provisioning of foam compounds, foam generators, monitors, portable gas detectors, SCBA units and chemical-zone PPE.',
        serviceRoute: '/services/fire-safety-equipment-supply',
      },
      {
        title: 'Deluge, Water Spray & Foam Flooding Maintenance',
        detail: 'Preventive inspection and AMC servicing of tank-cooling water spray rings, deluge valves and foam proportioning networks.',
        serviceRoute: '/services/fire-equipment-maintenance',
      },
      {
        title: 'SCBA, Emergency Response & Mock Drill Training',
        detail: 'Practical firefighting drills, breathing apparatus familiarisation and fire action planning for shift operators.',
        serviceRoute: '/services/fire-safety-training',
      },
      {
        title: 'Dedicated Firefighting & Safety Manpower',
        detail: 'On-site firefighting personnel and safety observers aligned with continuous chemical plant operations.',
        serviceRoute: '/services/industrial-safety-manpower',
      },
    ],
    gujaratCorridors: ['Bharuch', 'Ankleshwar', 'Dahej', 'Panoli', 'Jhagadia', 'Saykha', 'Vapi'],
    faqs: [
      {
        question: 'Which fire suppression systems are most critical in chemical plants?',
        answer:
          'Chemical facilities typically combine external hydrant networks, foam flooding and water spray/deluge cooling systems for tank farms, CO2 or clean agent protection for electrical rooms, and properly rated portable/trolley fire extinguishers.',
      },
      {
        question: 'Do you supply firefighting foam compounds and foam branches?',
        answer:
          'Yes. We supply firefighting chemicals, foam compounds, foam branches, foam generators and water/foam monitors alongside maintenance for foam flooding systems.',
      },
    ],
  },
  {
    slug: 'pharmaceutical',
    route: '/industries/pharmaceutical',
    name: 'Pharmaceutical Industries',
    shortName: 'Pharmaceutical',
    h1: 'Fire Protection & Safety Services for Pharmaceutical Facilities',
    seoTitle: 'Pharmaceutical Fire Safety Equipment, AMC & Training in Gujarat | Priyanshu Industrial Services',
    metaDescription:
      'Clean agent fire systems, extinguisher refilling, sprinkler maintenance, AMC and employee fire safety training for pharmaceutical plants across Ankleshwar, Bharuch and Gujarat.',
    image: ASSET_IMAGES.pharmaWarehouse,
    imageAlt: 'Clean pharmaceutical manufacturing and storage corridor with overhead fire sprinkler piping and hose cabinet',
    summary:
      'Clean-agent suppression maintenance, solvent-area fire readiness, disciplined AMC documentation and staff evacuation drills for pharmaceutical plants.',
    overview: [
      'Pharmaceutical API plants, formulation units and R&D laboratories balance strict contamination control with active solvent handling, high-value analytical instruments and tightly regulated utility zones. Water damage in cleanrooms or server rooms can be nearly as disruptive as fire itself.',
      'Priyanshu Industrial Services works with pharmaceutical EHS and engineering teams to maintain clean agent and CO2 systems, service hydrant and sprinkler loops, keep portable extinguishers refilled and hydro-tested, and run structured employee evacuation and firefighting drills.',
    ],
    keyRiskAreas: [
      'API synthesis blocks and solvent recovery areas',
      'Cleanrooms, QA/QC laboratories and high-value instrumentation suites',
      'Raw material and finished-goods temperature-controlled warehouses',
      'Electrical rooms, HVAC AHUs and server/BMS enclosures',
    ],
    recommendedSolutions: [
      {
        title: 'Clean Agent & CO2 System Maintenance',
        detail: 'Routine inspection and preventive upkeep of clean agent and CO2 flooding systems protecting sensitive rooms.',
        serviceRoute: '/services/fire-equipment-maintenance',
      },
      {
        title: 'Extinguisher Refilling & Hydro-Testing',
        detail: 'Scheduled recharging and hydraulic pressure testing with clean audit-ready tagging and logs.',
        serviceRoute: '/services/fire-extinguisher-refilling',
      },
      {
        title: 'Structured Fire Safety AMC',
        detail: 'Scheduled preventive visits aligned with plant entry protocols and safety documentation needs.',
        serviceRoute: '/services/fire-safety-amc',
      },
      {
        title: 'Evacuation & Fire Awareness Training',
        detail: 'Practical fire awareness, extinguisher demonstrations and evacuation mock drills for lab and production staff.',
        serviceRoute: '/services/fire-safety-training',
      },
    ],
    gujaratCorridors: ['Ankleshwar', 'Bharuch', 'Panoli', 'Vadodara', 'Ahmedabad', 'Vapi'],
    faqs: [
      {
        question: 'How do you handle maintenance in clean or regulated pharmaceutical environments?',
        answer:
          'Our technicians coordinate closely with your EHS and facility engineering teams, following site entry rules, permit-to-work systems and clean work practices with documented checklists.',
      },
      {
        question: 'Can you maintain both solvent-zone hydrants and cleanroom clean-agent installations?',
        answer:
          'Yes. Our maintenance scope spans hydrant, sprinkler, deluge, foam, CO2 and clean agent firefighting installations under a single service partner.',
      },
    ],
  },
  {
    slug: 'manufacturing',
    route: '/industries/manufacturing',
    name: 'Manufacturing & Engineering',
    shortName: 'Manufacturing',
    h1: 'Industrial Fire Safety Services for Manufacturing Facilities',
    seoTitle: 'Manufacturing Plant Fire Safety Equipment, AMC & Manpower in Gujarat | Priyanshu Industrial Services',
    metaDescription:
      'Complete fire protection equipment supply, hydrant and sprinkler maintenance, extinguisher refilling, safety training and factory manpower for manufacturing units in Gujarat.',
    image: ASSET_IMAGES.systemMaintenance,
    imageAlt: 'Engineers inspecting fire protection pump and riser piping inside a modern manufacturing facility',
    summary:
      'End-to-end fire protection equipment, hydrant and sprinkler upkeep, shop-floor firefighting training and industrial manpower for factories.',
    overview: [
      'Engineering workshops, textile units, packaging factories, fabrication shops and heavy manufacturing plants combine high electrical loads, hot-work operations, hydraulic oils, combustible packaging and large shift workforces under one roof.',
      'Priyanshu Industrial Services helps manufacturing leaders keep shop floors protected through dependable equipment supply, hydrant and sprinkler maintenance, routine extinguisher refilling, hands-on employee training, and industrial maintenance, housekeeping and safety manpower.',
    ],
    keyRiskAreas: [
      'Welding, grinding, machining and hot-work production bays',
      'HT/LT electrical panels, DG sets and cable trenches',
      'Paint booths, lubricants, hydraulic oil storage and packaging lines',
      'High-occupancy assembly halls requiring clear evacuation planning',
    ],
    recommendedSolutions: [
      {
        title: 'Shop-Floor Fire Equipment & Industrial PPE',
        detail: 'Extinguishers, hose boxes, fire alarms, safety helmets, gloves, goggles, safety belts and fall arrestors.',
        serviceRoute: '/services/fire-safety-equipment-supply',
      },
      {
        title: 'Hydrant & Sprinkler AMC Maintenance',
        detail: 'Periodic testing of yard hydrants, internal risers, hose reels and overhead sprinkler systems.',
        serviceRoute: '/services/fire-safety-amc',
      },
      {
        title: 'Factory Employee Firefighting Training',
        detail: 'Basic firefighting, practical extinguisher demonstrations and shift-wise evacuation mock drills.',
        serviceRoute: '/services/fire-safety-training',
      },
      {
        title: 'Safety, Maintenance & Housekeeping Manpower',
        detail: 'Industrial safety personnel, factory labour, maintenance helpers and housekeeping teams.',
        serviceRoute: '/services/industrial-safety-manpower',
      },
    ],
    gujaratCorridors: ['Bharuch', 'Vadodara', 'Surat', 'Ankleshwar', 'Jhagadia', 'Ahmedabad', 'Vapi'],
    faqs: [
      {
        question: 'Can Priyanshu Industrial Services support both fire safety and factory housekeeping/maintenance manpower?',
        answer:
          'Yes. Alongside firefighting and safety personnel, we supply industrial maintenance manpower, housekeeping teams, garden maintenance and factory labour.',
      },
      {
        question: 'Do you supply fall arrestors and safety belts for factory maintenance work at height?',
        answer:
          'Yes. Our safety equipment supply covers safety helmets, gloves, goggles, safety belts, fall arrestors, gas detectors and first aid/rescue equipment.',
      },
    ],
  },
  {
    slug: 'oil-gas',
    route: '/industries/oil-gas',
    name: 'Oil & Gas Facilities',
    shortName: 'Oil & Gas',
    h1: 'Fire Protection & Safety Support for Oil & Gas Operations',
    seoTitle: 'Oil & Gas Fire Protection Maintenance, Equipment & Manpower in Gujarat | Priyanshu Industrial Services',
    metaDescription:
      'Industrial fire safety equipment, deluge, water spray and foam flooding maintenance, gas detectors, SCBA training and firefighting manpower for oil & gas sites in Gujarat.',
    image: ASSET_IMAGES.chemicalPlant,
    imageAlt: 'Oil and gas industrial corridor with steel pipelines and red fire water hydrant monitor stations',
    summary:
      'Heavy-duty fire suppression hardware, deluge and foam system maintenance, gas detection, SCBA readiness and trained firefighting personnel.',
    overview: [
      'Oil, gas, pipeline terminals and hydrocarbon processing installations demand rigorous fire protection engineering. Rapid fire escalation from pressurised hydrocarbon leaks requires immediately responsive deluge valves, water spray cooling, foam monitors, gas detection instruments and well-drilled firefighting teams.',
      'Operating from Bharuch near Gujarat’s key oil, gas and petrochemical corridors including Dahej and Vadodara, Priyanshu Industrial Services provides industrial equipment supply, fixed suppression system maintenance, SCBA and emergency rescue training, and shift firefighting manpower.',
    ],
    keyRiskAreas: [
      'Hydrocarbon storage terminals, manifolds and pumping stations',
      'Loading gantries, compressor houses and process skids',
      'Hazardous vapour zones requiring continuous gas detection and SCBA readiness',
      'Remote utility installations and perimeter fire water ring mains',
    ],
    recommendedSolutions: [
      {
        title: 'Heavy-Duty Monitors, Foam Hardware & Gas Detectors',
        detail: 'Water and foam monitors, foam generators, firefighting foam compounds, gas detectors and SCBA gear.',
        serviceRoute: '/services/fire-safety-equipment-supply',
      },
      {
        title: 'Fixed Suppression & Hydrant Ring Main Maintenance',
        detail: 'Maintenance of deluge valves, water spray systems, foam flooding systems, CO2 flooding and yard hydrants.',
        serviceRoute: '/services/fire-equipment-maintenance',
      },
      {
        title: 'Emergency Response, SCBA & Rescue Training',
        detail: 'Hands-on emergency preparedness, fire risk assessment, SCBA drills and fire action planning.',
        serviceRoute: '/services/fire-safety-training',
      },
      {
        title: 'Firefighting & Safety Manpower Deployment',
        detail: 'Dedicated firefighting manpower and industrial safety personnel supporting continuous site readiness.',
        serviceRoute: '/services/industrial-safety-manpower',
      },
    ],
    gujaratCorridors: ['Dahej', 'Bharuch', 'Ankleshwar', 'Vadodara', 'Surat'],
    faqs: [
      {
        question: 'Which fixed systems do you service for hydrocarbon and oil & gas facilities?',
        answer:
          'We service hydrant networks, deluge valve systems, water spray systems, foam flooding systems, CO2 flooding systems, clean agent installations and associated fixed firefighting equipment.',
      },
      {
        question: 'Do you supply both SCBA sets and SCBA operational training?',
        answer:
          'Yes. We supply SCBA equipment and conduct practical SCBA and emergency rescue preparedness training for industrial teams.',
      },
    ],
  },
  {
    slug: 'warehousing',
    route: '/industries/warehousing',
    name: 'Warehousing & Logistics',
    shortName: 'Warehousing & Logistics',
    h1: 'Fire Safety Systems & Maintenance for Warehouses & Logistics Hubs',
    seoTitle: 'Warehouse Fire Safety Systems, Sprinkler Maintenance & AMC in Gujarat | Priyanshu Industrial Services',
    metaDescription:
      'Industrial fire sprinkler maintenance, fire alarm systems, hose boxes, extinguisher refilling and evacuation training for warehouses and logistics parks in Gujarat.',
    image: ASSET_IMAGES.pharmaWarehouse,
    imageAlt: 'High-bay industrial warehouse corridor fitted with overhead red fire sprinkler lines and fire hose cabinet',
    summary:
      'Sprinkler and hydrant maintenance, fire alarm provisioning, portable extinguisher servicing and staff evacuation readiness for storage facilities.',
    overview: [
      'High-bay racking, corrugated packaging, plastic pallets, battery charging docks and rapid material movement create high fire-load density inside modern industrial warehouses and 3PL logistics centres. Early detection and reliable overhead sprinkler and hydrant pressure are essential to contain fires before rack-to-rack spread.',
      'Priyanshu Industrial Services supports industrial warehouses, distribution hubs and factory storage yards across Bharuch, Vadodara, Surat, Ahmedabad and Vapi with equipment supply, sprinkler and hydrant maintenance, Annual Maintenance Contracts and practical fire evacuation training.',
    ],
    keyRiskAreas: [
      'High-piled pallet racking and combustible carton storage aisles',
      'Forklift battery charging zones and electrical distribution boards',
      'Loading bays, staging zones and mixed-commodity storage blocks',
      'Large floorplates requiring clear alarm audibility and unobstructed exit routes',
    ],
    recommendedSolutions: [
      {
        title: 'Fire Sprinklers, Hose Boxes & Alarm Systems Supply',
        detail: 'Supply of sprinkler equipment, fire alarm components, hose cabinets, extinguishers and emergency first aid kits.',
        serviceRoute: '/services/fire-safety-equipment-supply',
      },
      {
        title: 'Sprinkler & Hydrant System AMC',
        detail: 'Routine pressure monitoring, alarm valve checks, sprinkler clearance audits and hose readiness testing.',
        serviceRoute: '/services/fire-safety-amc',
      },
      {
        title: 'Extinguisher Refilling & Testing',
        detail: 'Timely refilling and hydraulic pressure testing across dock, rack and office fire points.',
        serviceRoute: '/services/fire-extinguisher-refilling',
      },
      {
        title: 'Warehouse Evacuation & Firefighting Drills',
        detail: 'Fire safety awareness, practical extinguisher demonstrations and emergency evacuation mock drills.',
        serviceRoute: '/services/fire-safety-training',
      },
    ],
    gujaratCorridors: ['Bharuch', 'Vadodara', 'Surat', 'Ahmedabad', 'Vapi', 'Ankleshwar'],
    faqs: [
      {
        question: 'Why is routine sprinkler maintenance important in high-bay warehouses?',
        answer:
          'Dust accumulation, forklift impacts, closed isolation valves or pressure drops can silently impair sprinkler response. Scheduled inspection and AMC visits ensure control valves stay open, pressure remains steady and sprinkler heads remain unobstructed.',
      },
      {
        question: 'Can you train warehouse staff and security personnel on fire emergencies?',
        answer:
          'Yes. We conduct practical fire awareness sessions, fire extinguisher demonstrations and full warehouse evacuation mock drills.',
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryDetail | undefined {
  return INDUSTRIES_DATA.find((i) => i.slug === slug);
}
