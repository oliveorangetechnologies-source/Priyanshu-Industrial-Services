import { ASSET_IMAGES } from './company';

export interface KnowledgeArticle {
  slug: string;
  title: string;
  category: 'Industrial Safety' | 'Maintenance & AMC' | 'Training & Preparedness' | 'Equipment Guide';
  readTime: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedServiceRoute: string;
  relatedServiceLabel: string;
  faqs: { question: string; answer: string }[];
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    slug: 'importance-of-fire-safety-in-chemical-industries',
    title: 'Importance of Fire Safety in Chemical Industries',
    category: 'Industrial Safety',
    readTime: '6 min read',
    seoTitle: 'Importance of Fire Safety in Chemical Industries | Priyanshu Industrial Services',
    metaDescription:
      'Learn why engineered fire protection, foam systems, gas detection, SCBA readiness and trained response teams are critical for chemical plants in Gujarat.',
    excerpt:
      'Chemical manufacturing combines flammable solvents, exothermic processes and pressurised storage. Explore the core engineering and operational controls that reduce industrial fire risk.',
    image: ASSET_IMAGES.chemicalPlant,
    imageAlt: 'Chemical industrial facility equipped with process piping and red fire water monitors',
    keyTakeaways: [
      'Chemical fires escalate rapidly due to flammable vapours, liquid pool spread and reactive materials.',
      'Layered protection combines fire water hydrants, tank-cooling water spray/deluge systems, foam flooding and gas detection.',
      'Hardware readiness must be paired with SCBA proficiency, permit-to-work discipline and routine mock drills.',
    ],
    sections: [
      {
        heading: 'Why Chemical Plants Require Multi-Layered Fire Protection',
        paragraphs: [
          'Unlike ordinary combustible fires in offices or standard commercial buildings, chemical plant incidents frequently involve Class B flammable liquids, pressurised gases, combustible dusts or electrical hazards inside congested process structures. A small seal leak near an ignition source can escalate into a flash fire or pool fire within seconds.',
          'Across Gujarat’s major chemical hubs—including Ankleshwar, Dahej, Bharuch, Panoli, Jhagadia and Vapi—reliable fire protection starts with understanding material hazards and aligning suppression systems to each specific process block.',
        ],
      },
      {
        heading: 'Core Protection Systems in Chemical Facilities',
        paragraphs: [
          'Effective chemical fire protection relies on coordinated fixed and portable assets rather than a single device:',
        ],
        bullets: [
          'Fire hydrant ring mains with properly positioned yard hydrants, hose boxes and water/foam monitors.',
          'Deluge valve and fixed water spray systems to cool adjacent vessels and tank shells during thermal exposure.',
          'Foam flooding systems and foam compounds suited to smother flammable liquid vapours.',
          'CO2 or clean agent flooding systems protecting MCC panels, PLC cabinets and electrical substations.',
          'Portable gas detectors and SCBA sets enabling safe entry, leak verification and rescue in hazardous atmospheres.',
        ],
      },
      {
        heading: 'Human Readiness and Preventive Maintenance',
        paragraphs: [
          'Corrosive industrial air can degrade pressure gauges, seize landing valves or clog spray nozzles over time. Scheduled preventive maintenance and Annual Maintenance Contracts (AMC) ensure fixed systems operate reliably when called upon.',
          'Equally vital is workforce preparedness: shift operators and emergency response teams should undergo periodic practical firefighting demonstrations, evacuation mock drills and SCBA familiarisation.',
        ],
      },
    ],
    relatedServiceRoute: '/industries/chemical',
    relatedServiceLabel: 'Explore Chemical Industry Fire Safety Solutions',
    faqs: [
      {
        question: 'Why is water alone not always suitable for chemical fires?',
        answer:
          'Many flammable solvents are lighter than water and do not mix with it; applying a straight water jet can spread burning liquid. Foam compounds, dry chemical powders, CO2 or engineered water spray cooling are selected based on the exact chemical hazard.',
      },
      {
        question: 'How often should chemical plant fire systems be inspected?',
        answer:
          'Inspection intervals vary by component and site safety standards, ranging from routine visual pressure checks to scheduled monthly, quarterly and annual functional testing under a structured AMC.',
      },
    ],
  },
  {
    slug: 'why-regular-fire-extinguisher-maintenance-matters',
    title: 'Why Regular Fire Extinguisher Maintenance Matters',
    category: 'Maintenance & AMC',
    readTime: '5 min read',
    seoTitle: 'Why Regular Fire Extinguisher Maintenance & Hydro-Testing Matters | Priyanshu Industrial Services',
    metaDescription:
      'Discover why routine fire extinguisher inspection, refilling, CO2 cartridge checking and hydraulic pressure testing keep industrial first-response units dependable.',
    excerpt:
      'Portable extinguishers are the first tool reached for during an incipient workplace fire. Understand the hidden failure modes that routine inspection, refilling and hydro-testing prevent.',
    image: ASSET_IMAGES.equipmentSupply,
    imageAlt: 'Industrial CO2 and dry chemical powder fire extinguishers lined up for scheduled inspection',
    keyTakeaways: [
      'Uninspected extinguishers can lose pressure, develop blocked nozzles or suffer dry powder caking.',
      'Periodic hydraulic pressure testing verifies cylinder wall integrity under operating pressure.',
      'Documented inspection and refilling records support operational readiness and EHS audits.',
    ],
    sections: [
      {
        heading: 'First-Response Reliability Starts Before an Incident',
        paragraphs: [
          'Most industrial fires begin small—an overheated cable tray, a welding spark landing on packaging, or a minor solvent drip. A working portable fire extinguisher in trained hands can extinguish an incipient fire before it triggers sprinkler activation or threatens production equipment.',
          'However, an extinguisher mounted in a dusty shop floor or humid chemical shed is exposed to vibration, corrosion and temperature swings. Without structured inspection and timely refilling, a unit that appears intact from a distance may fail to discharge when the pin is pulled.',
        ],
      },
      {
        heading: 'What Proper Extinguisher Maintenance Covers',
        paragraphs: [
          'Comprehensive extinguisher servicing goes far beyond wiping down the cylinder body:',
        ],
        bullets: [
          'Checking pressure gauge readings (stored-pressure units) or verifying CO2 cartridge weight.',
          'Inspecting discharge hoses, horns, nozzles and siphon tubes for cracks, dry-rot or insect blockages.',
          'Checking dry chemical powder condition for clumping or moisture ingress and refilling at scheduled intervals.',
          'Conducting hydraulic pressure testing (HPT) on cylinders at due intervals to verify structural safety.',
          'Updating legible inspection and refilling tags alongside a plant-wide asset log.',
        ],
      },
      {
        heading: 'Managing Refilling Without Leaving Zones Unprotected',
        paragraphs: [
          'Industrial plants with dozens or hundreds of extinguishers should schedule refilling and hydraulic testing in planned batches so every production bay retains continuous coverage throughout the servicing window.',
        ],
      },
    ],
    relatedServiceRoute: '/services/fire-extinguisher-refilling',
    relatedServiceLabel: 'View Fire Extinguisher Refilling & Testing Services',
    faqs: [
      {
        question: 'Should a partially discharged extinguisher be refilled immediately?',
        answer:
          'Yes. Even a brief partial discharge can cause valve seat seepage and complete loss of propellant pressure over the following hours or days. Any used extinguisher must be recharged promptly.',
      },
      {
        question: 'What happens if a cylinder fails hydraulic pressure testing?',
        answer:
          'A cylinder that shows leakage, permanent distortion or severe corrosion during hydraulic testing must be removed from service and replaced rather than refilled.',
      },
    ],
  },
  {
    slug: 'fire-hydrant-system-maintenance-industrial-guide',
    title: 'Fire Hydrant System Maintenance: An Industrial Guide',
    category: 'Maintenance & AMC',
    readTime: '6 min read',
    seoTitle: 'Industrial Fire Hydrant System Maintenance Guide | Priyanshu Industrial Services',
    metaDescription:
      'A practical guide for industrial engineers and EHS managers on maintaining fire hydrant networks, landing valves, hoses, monitors and pressure readiness.',
    excerpt:
      'From yard hydrants and landing valves to hose cabinets and pump-room pressure headers, here is how industrial facilities keep hydrant networks ready for immediate high-flow demand.',
    image: ASSET_IMAGES.systemMaintenance,
    imageAlt: 'Technicians inspecting an industrial fire hydrant riser manifold and calibrated pressure gauges',
    keyTakeaways: [
      'Hydrant networks must deliver sustained water flow and pressure at the farthest yard point.',
      'Landing valves, couplings, hose cabinets and nozzles require periodic physical exercising and inspection.',
      'Structured flushing and valve lubrication prevent corrosion seizure and silt build-up.',
    ],
    sections: [
      {
        heading: 'The Role of the Fire Hydrant Network',
        paragraphs: [
          'An industrial fire hydrant system serves as the backbone of plant-wide firefighting. Designed to supply high-volume pressurised water across yard mains, internal risers and monitor stations, it enables plant fire crews and external responders to combat developing fires continuously.',
        ],
      },
      {
        heading: 'Key Components Requiring Scheduled Checks',
        paragraphs: [
          'A disciplined hydrant maintenance checklist covers both the supply header and every field outlet:',
        ],
        bullets: [
          'Fire hydrant landing valves: checking spindle movement, handwheel condition, gland packing leaks and lug integrity.',
          'Fire hoses and hose boxes: inspecting canvas/RRL hoses for mildew, abrasion or coupling corrosion, and verifying glass/locks on hose boxes.',
          'Water and foam branches, nozzles and monitors: confirming free swivel rotation and clear waterway passages.',
          'Pressure gauges and isolation valves: verifying that main section valves remain in the correct open position and gauges read accurately.',
          'Periodic line flushing to clear rust scale or sediment that could obstruct nozzles during emergency flow.',
        ],
      },
      {
        heading: 'Documenting System Readiness',
        paragraphs: [
          'Every inspection should produce a clear record noting valve numbers, pressure readings, damaged hose lengths and any corrosion needing corrective work. Maintaining this log under an Annual Maintenance Contract turns fire readiness into a measurable engineering routine.',
        ],
      },
    ],
    relatedServiceRoute: '/services/fire-equipment-maintenance',
    relatedServiceLabel: 'Explore Fire Equipment & System Maintenance',
    faqs: [
      {
        question: 'Why do hydrant landing valves sometimes jam during emergency drills?',
        answer:
          'Outdoor exposure, industrial fumes and infrequent operation can corrode brass or gunmetal valve spindles. Periodic exercising and lubrication prevent seizure.',
      },
      {
        question: 'How should fire hoses inside hose boxes be maintained?',
        answer:
          'Hoses should be unrolled periodically for visual inspection, pressure-checked as scheduled, dried thoroughly after any wet drill and re-rolled properly to prevent permanent creases or mildew.',
      },
    ],
  },
  {
    slug: 'understanding-fire-safety-amc',
    title: 'Understanding Fire Safety AMC for Industrial Facilities',
    category: 'Maintenance & AMC',
    readTime: '5 min read',
    seoTitle: 'Understanding Industrial Fire Safety AMC (Annual Maintenance Contracts) | Priyanshu Industrial Services',
    metaDescription:
      'What should an industrial Fire Safety AMC cover? Learn how structured Annual Maintenance Contracts safeguard hydrants, sprinklers, deluge systems and extinguishers.',
    excerpt:
      'Learn how to scope, evaluate and manage an industrial Fire Safety Annual Maintenance Contract so your fixed and portable fire systems stay reliable all year.',
    image: ASSET_IMAGES.systemMaintenance,
    imageAlt: 'Industrial fire protection engineers reviewing deluge riser readings during AMC inspection',
    keyTakeaways: [
      'A well-scoped AMC starts with a complete site asset inventory of all fixed and portable fire systems.',
      'Clear visit frequencies, checklists and reporting formats keep EHS and plant maintenance aligned.',
      'Preventive AMC upkeep reduces emergency breakdowns and extends equipment service life.',
    ],
    sections: [
      {
        heading: 'What Is a Fire Safety AMC?',
        paragraphs: [
          'An Annual Maintenance Contract (AMC) is a structured year-round service agreement with a specialised fire protection service provider. Instead of waiting for a leaking hydrant valve, tripped alarm panel or failed audit inspection to trigger ad-hoc repairs, an AMC establishes scheduled preventive inspections and systematic servicing.',
        ],
      },
      {
        heading: 'Systems Typically Covered in an Industrial AMC',
        paragraphs: [
          'Depending on your facility infrastructure, an industrial AMC can consolidate:',
        ],
        bullets: [
          'Fire hydrant networks, hose reels, hose boxes and yard monitors.',
          'Overhead fire sprinkler networks and control valve assemblies.',
          'Deluge valve systems, fixed water spray systems and foam flooding skids.',
          'CO2 flooding systems and clean agent fire suppression installations.',
          'Portable and trolley-mounted fire extinguisher inspection schedules.',
        ],
      },
      {
        heading: 'Evaluating an AMC Proposal',
        paragraphs: [
          'Plant procurement and EHS managers should look beyond headline pricing. Check whether the service provider conducts a thorough site survey before quoting, specifies clear visit intervals, documents inspection checklists transparently, and has field technicians positioned close enough to respond reliably across your Gujarat industrial zone.',
        ],
      },
    ],
    relatedServiceRoute: '/services/fire-safety-amc',
    relatedServiceLabel: 'Request a Fire Safety AMC Proposal',
    faqs: [
      {
        question: 'What is the difference between comprehensive and non-comprehensive Fire Safety AMC?',
        answer:
          'A non-comprehensive AMC covers scheduled preventive inspections, routine servicing and technical labour, with replacement spares and refilling consumables quoted transparently as needed. Scope options should always be defined clearly in the contract.',
      },
      {
        question: 'Can a new factory start an AMC immediately after commissioning?',
        answer:
          'Yes. Starting preventive maintenance right after installation establishes clean baseline readings and preserves valve, pump and suppression reliability from year one.',
      },
    ],
  },
  {
    slug: 'importance-of-fire-safety-training-for-factory-employees',
    title: 'Importance of Fire Safety Training for Factory Employees',
    category: 'Training & Preparedness',
    readTime: '5 min read',
    seoTitle: 'Importance of Fire Safety Training for Factory Employees | Priyanshu Industrial Services',
    metaDescription:
      'Why hands-on firefighting training, practical extinguisher demonstrations and evacuation awareness are vital for every industrial shift workforce.',
    excerpt:
      'Equipment alone cannot stop an industrial incident. Discover how structured employee fire safety training reduces panic, speeds safe evacuation and improves first-minute response.',
    image: ASSET_IMAGES.safetyTraining,
    imageAlt: 'Factory personnel observing a practical fire extinguisher training demonstration outdoors',
    keyTakeaways: [
      'Early human action in the first two minutes often determines whether an incipient fire is contained.',
      'Practical hands-on extinguisher demonstrations build real confidence that classroom lectures alone cannot.',
      'Refresher sessions keep new hires and rotating contract workers aligned with plant emergency procedures.',
    ],
    sections: [
      {
        heading: 'Closing the Gap Between Equipment and Action',
        paragraphs: [
          'Many industrial plants invest substantially in fire extinguishers, alarm call points and hydrant cabinets, yet employees who have never operated an extinguisher or practiced an evacuation route often hesitate or make unsafe choices during a real smoke event.',
          'Practical fire safety training converts passive awareness into calm, repeatable action.',
        ],
      },
      {
        heading: 'Essential Elements of Factory Fire Training',
        paragraphs: [
          'A well-structured industrial workforce training programme typically includes:',
        ],
        bullets: [
          'Understanding fire classes and matching the correct extinguisher type to solid, liquid or electrical fires.',
          'Hands-on practical fire extinguisher demonstrations under supervised safe conditions.',
          'Alarm activation, communication protocols and clear fire action planning.',
          'Safe evacuation routes, avoiding smoke-filled corridors and reporting to designated assembly points.',
          'Specialised SCBA and rescue preparedness training for plant emergency response teams.',
        ],
      },
      {
        heading: 'Building a Consistent Safety Culture Across Shifts',
        paragraphs: [
          'Because industrial facilities operate across multiple shifts and frequently onboard contract technicians, periodic refresher training and departmental drills ensure fire preparedness remains active across the entire workforce rather than limited to a single day-shift batch.',
        ],
      },
    ],
    relatedServiceRoute: '/services/fire-safety-training',
    relatedServiceLabel: 'Schedule Industrial Fire Safety Training',
    faqs: [
      {
        question: 'Should contract workers also attend factory fire safety training?',
        answer:
          'Yes. Contract workers and maintenance staff work directly on the shop floor and must know alarm signals, basic fire prevention, evacuation routes and assembly points.',
      },
      {
        question: 'Can fire safety training be tailored to our specific industry hazards?',
        answer:
          'Yes. Training briefings and practical scenarios are adapted to your facility’s actual processes, fuel loads and emergency action plan.',
      },
    ],
  },
  {
    slug: 'fire-safety-equipment-required-in-industrial-facilities',
    title: 'Fire Safety Equipment Required in Industrial Facilities',
    category: 'Equipment Guide',
    readTime: '6 min read',
    seoTitle: 'Essential Fire Safety Equipment for Industrial Facilities | Priyanshu Industrial Services',
    metaDescription:
      'Overview of essential industrial fire safety equipment: fire extinguishers, hydrants, hoses, sprinklers, alarms, gas detectors, SCBA and personal protective gear.',
    excerpt:
      'A practical reference covering the core fire suppression hardware, detection devices and personal protective equipment used across modern Indian industrial plants.',
    image: ASSET_IMAGES.equipmentSupply,
    imageAlt: 'Industrial fire safety equipment including extinguishers, brass valves, fire hoses, gas detectors and helmets',
    keyTakeaways: [
      'Industrial fire equipment spans four layers: detection, first-aid firefighting, fixed suppression and personal safety.',
      'Equipment selection must match facility fire classes, layout and applicable certification requirements.',
      'Procurement should consider long-term maintainability and spare part compatibility.',
    ],
    sections: [
      {
        heading: 'Four Core Layers of Industrial Fire & Safety Equipment',
        paragraphs: [
          'Equipping an industrial facility starts with evaluating the materials handled, building geometry, occupancy and ignition sources. Rather than treating safety purchases as isolated items, EHS teams generally structure requirements across four complementary layers:',
        ],
        bullets: [
          'Early Detection & Alarm: Fire alarm systems, manual call points and portable or fixed gas detectors for hazardous vapour zones.',
          'First-Response Portable Equipment: ABC Dry Powder, CO2, Foam, Water and Clean Agent fire extinguishers placed along escape routes and hazard points.',
          'Fixed Water & Foam Suppression: Hydrant valves, fire hoses, hose boxes, water/foam branches, foam generators, water/foam monitors, firefighting foam compounds and fire sprinkler hardware.',
          'Personal Protection & Rescue: SCBA equipment, safety helmets, gloves, goggles, safety belts, fall arrestors and first aid/rescue kits.',
        ],
      },
      {
        heading: 'Selecting Quality Equipment for Industrial Duty',
        paragraphs: [
          'Industrial environments punish light-duty hardware. Choosing robust metallic couplings, corrosion-resistant valves and ISI-marked fire safety equipment (subject to applicable product certification) helps ensure equipment performs reliably over years of service.',
        ],
      },
    ],
    relatedServiceRoute: '/services/fire-safety-equipment-supply',
    relatedServiceLabel: 'Explore Industrial Fire & Safety Equipment Supply',
    faqs: [
      {
        question: 'How do we determine the right mix of fire extinguishers for our factory?',
        answer:
          'Extinguisher selection depends on the specific fire classes present in each zone (solid combustibles, flammable liquids, live electrical panels or cleanroom assets) and the floor area covered. A site assessment helps specify exact types and capacities.',
      },
      {
        question: 'Why are gas detectors and SCBA units included alongside firefighting hardware?',
        answer:
          'In chemical, oil & gas and confined-space operations, toxic or flammable gas leaks and dense smoke present immediate life-safety hazards. Gas detectors provide early warning, while SCBA sets protect responders during rescue or isolation.',
      },
    ],
  },
  {
    slug: 'industrial-emergency-preparedness-and-mock-drills',
    title: 'Industrial Emergency Preparedness and Mock Drills',
    category: 'Training & Preparedness',
    readTime: '5 min read',
    seoTitle: 'Industrial Emergency Preparedness & Fire Mock Drills Guide | Priyanshu Industrial Services',
    metaDescription:
      'How to plan and execute effective industrial fire and evacuation mock drills, fire action plans and post-drill reviews for factory teams.',
    excerpt:
      'Mock drills reveal real-world bottlenecks—blocked exits, unclear communication or slow headcounts—before an actual emergency occurs. Here is how to run meaningful industrial drills.',
    image: ASSET_IMAGES.safetyTraining,
    imageAlt: 'Industrial safety instructor leading emergency fire drill briefing with helmeted employees',
    keyTakeaways: [
      'A written emergency plan only works when tested physically through structured mock drills.',
      'Clear role assignments—incident controller, fire team, first-aid team and muster wardens—eliminate confusion.',
      'Post-drill debriefs convert observations into measurable safety improvements.',
    ],
    sections: [
      {
        heading: 'Why Mock Drills Matter in Industrial Operations',
        paragraphs: [
          'Every industrial facility maintains an emergency plan on paper, yet real emergencies unfold in noisy shop floors with rotating contractors, visitors and shift changes. Controlled fire and evacuation mock drills test whether alarms are audible everywhere, whether exit routes remain clear and whether assembly point headcounts can identify missing personnel accurately.',
        ],
      },
      {
        heading: 'Structuring an Effective Plant Mock Drill',
        paragraphs: [
          'Productive industrial drills follow a clear sequence:',
        ],
        bullets: [
          'Define a realistic plant scenario (e.g., warehouse pallet fire, electrical panel smoke or solvent bay alarm).',
          'Clarify emergency roles across fire action planning, equipment isolation, evacuation guidance and rescue.',
          'Observe response timings: alarm activation, safe equipment shutdown, orderly evacuation and headcount verification.',
          'Conduct a constructive post-drill debrief documenting strengths and corrective actions.',
        ],
      },
      {
        heading: 'Integrating Rescue and SCBA Readiness',
        paragraphs: [
          'For higher-hazard chemical and process plants, combining evacuation drills with specialised emergency response, SCBA donning and rescue exercises builds practical coordination among designated plant fire teams.',
        ],
      },
    ],
    relatedServiceRoute: '/services/fire-safety-training',
    relatedServiceLabel: 'Plan a Fire & Evacuation Mock Drill',
    faqs: [
      {
        question: 'Can mock drills be conducted without disrupting critical continuous processes?',
        answer:
          'Yes. Drills are planned collaboratively with plant operations and EHS teams so essential control-room or continuous-process operators follow safe handover protocols while participating zones execute full drills.',
      },
      {
        question: 'What documentation follows a mock drill?',
        answer:
          'Post-drill records typically capture date, scenario, participating departments, observed response milestones and recommended improvements for future readiness.',
      },
    ],
  },
  {
    slug: 'understanding-fire-protection-systems',
    title: 'Understanding Fixed Industrial Fire Protection Systems',
    category: 'Equipment Guide',
    readTime: '6 min read',
    seoTitle: 'Understanding Fixed Industrial Fire Protection Systems | Priyanshu Industrial Services',
    metaDescription:
      'Compare industrial fire hydrant, sprinkler, deluge valve, water spray, foam flooding, CO2 flooding and clean agent firefighting systems.',
    excerpt:
      'An engineering-focused primer explaining how hydrant, sprinkler, deluge, water spray, foam, CO2 and clean agent systems work—and where each fits in an industrial plant.',
    image: ASSET_IMAGES.pharmaWarehouse,
    imageAlt: 'Industrial facility interior showcasing overhead red fire sprinkler piping and fire hose cabinet',
    keyTakeaways: [
      'Fixed fire protection systems match specific suppression agents (water, foam, CO2, clean agent) to each industrial hazard.',
      'Deluge and water spray systems deliver rapid cooling across high-hazard process equipment and tanks.',
      'Clean agent and CO2 flooding systems protect electrical and control rooms without water damage.',
    ],
    sections: [
      {
        heading: 'Matching Suppression Systems to Industrial Hazards',
        paragraphs: [
          'No single fixed firefighting system fits every room or process block in an industrial complex. Modern factories combine multiple engineered systems so each area receives rapid, safe suppression:',
        ],
        bullets: [
          'Fire Hydrant Systems: Pressurised yard and internal water mains supplying hoses and monitors for manual firefighting.',
          'Fire Sprinkler Systems: Automatically activated overhead water networks ideal for warehouses, manufacturing halls and general occupancy zones.',
          'Deluge Valve & Water Spray Systems: Open-nozzle networks triggered by detection systems to drench high-hazard equipment, transformers or storage vessels immediately.',
          'Foam Flooding Systems: Engineered proportioning systems discharging firefighting foam across flammable liquid storage or bunded areas.',
          'CO2 Flooding & Clean Agent Systems: Gaseous suppression for enclosed electrical switchgear rooms, server racks and sensitive control panels where water cannot be applied.',
        ],
      },
      {
        heading: 'Lifecycle Maintenance Protects Your Capital Investment',
        paragraphs: [
          'Fixed firefighting installations represent a substantial capital commitment. Regular inspection, valve testing, cylinder checks and preventive maintenance ensure these systems remain compliant, corrosion-free and operationally ready year after year.',
        ],
      },
    ],
    relatedServiceRoute: '/services/fire-equipment-maintenance',
    relatedServiceLabel: 'Explore Fixed Fire Protection Maintenance',
    faqs: [
      {
        question: 'What is the main difference between a standard sprinkler system and a deluge system?',
        answer:
          'In a standard wet sprinkler system, only the individual sprinkler heads heated by fire open. In a deluge system, all nozzles are open and a central deluge valve releases water across the entire protected zone simultaneously upon detection.',
      },
      {
        question: 'Where are clean agent systems preferred over CO2 flooding?',
        answer:
          'Clean agent systems are frequently selected for occupied or regularly accessed control rooms, server rooms and precision instrumentation areas where non-conductive, residue-free suppression with occupant safety margins is needed.',
      },
    ],
  },
];

export function getArticleBySlug(slug: string): KnowledgeArticle | undefined {
  return KNOWLEDGE_ARTICLES.find((a) => a.slug === slug);
}
