import { ASSET_IMAGES } from './company';

export interface LocationHub {
  slug: string;
  route: string;
  cityName: string;
  zoneTitle: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  summary: string;
  localContext: string[];
  industrialProfile: string[];
  priorityServices: {
    title: string;
    detail: string;
    route: string;
  }[];
  nearbyZones: string[];
  faqs: { question: string; answer: string }[];
}

export const LOCATION_HUBS: LocationHub[] = [
  {
    slug: 'bharuch',
    route: '/locations/bharuch',
    cityName: 'Bharuch',
    zoneTitle: 'Headquarters & Central Dispatch Hub',
    h1: 'Industrial Fire Safety Company in Bharuch, Gujarat',
    seoTitle: 'Fire Safety Company in Bharuch | Equipment, AMC & Refilling | Priyanshu Industrial Services',
    metaDescription:
      'Headquartered in Bharuch since 2012, Priyanshu Industrial Services supplies industrial fire extinguishers, hydrant maintenance, Fire Safety AMC, training and manpower in Bharuch.',
    image: ASSET_IMAGES.systemMaintenance,
    imageAlt: 'Industrial fire safety technicians inspecting fire hydrant and deluge piping in Bharuch',
    summary:
      'Headquartered in Bharuch since 2012, providing direct industrial dispatch for fire equipment supply, extinguisher refilling, fixed system maintenance, training and safety manpower.',
    localContext: [
      'Bharuch sits at the operational centre of South Gujarat’s industrial economy, connecting major manufacturing estates, utility stations, logistics facilities and surrounding GIDC zones along National Highway 48.',
      'Because Priyanshu Industrial Services is headquartered in Bharuch, plant EHS managers, maintenance heads and procurement teams benefit from direct local site surveys, prompt extinguisher refilling coordination and dependable preventive AMC visits without long-distance mobilisation delays.',
    ],
    industrialProfile: [
      'Chemical processing and specialty intermediate units around Bharuch GIDC and Narmada belt',
      'Engineering, fabrication and industrial packaging plants along NH-48',
      'Power utility substations, warehouses and commercial-industrial complexes',
      'Surrounding industrial corridors including Palej, Jhagadia, Ankleshwar and Dahej',
    ],
    priorityServices: [
      {
        title: 'Fire Extinguisher Supplier & Refilling in Bharuch',
        detail:
          'Supply of all industrial extinguisher types, CO2 cartridge refilling and periodic hydraulic pressure testing with structured tagging.',
        route: '/services/fire-extinguisher-refilling',
      },
      {
        title: 'Fire Hydrant & Sprinkler Maintenance',
        detail:
          'Preventive maintenance for yard hydrants, landing valves, hose cabinets, sprinklers, deluge and clean agent systems.',
        route: '/services/fire-equipment-maintenance',
      },
      {
        title: 'Fire Safety Annual Maintenance Contracts (AMC)',
        detail:
          'Scheduled year-round inspections and service reporting tailored to Bharuch factory asset registers.',
        route: '/services/fire-safety-amc',
      },
      {
        title: 'Fire Safety Training & Industrial Manpower',
        detail:
          'On-site firefighting demonstrations, evacuation mock drills, firefighting personnel and plant safety manpower.',
        route: '/services/industrial-safety-manpower',
      },
    ],
    nearbyZones: ['Bharuch GIDC', 'Ankleshwar GIDC', 'Jhagadia GIDC', 'Dahej PCPIR', 'Saykha GIDC', 'Palej'],
    faqs: [
      {
        question: 'Is Priyanshu Industrial Services based directly in Bharuch?',
        answer:
          'Yes. Priyanshu Industrial Services was established in 2012 and is headquartered in Bharuch, Gujarat, serving facilities across Bharuch and industrial zones throughout Gujarat.',
      },
      {
        question: 'Can your team conduct a site assessment at our Bharuch facility before quoting?',
        answer:
          'Yes. For AMC maintenance, hydrant servicing, extinguisher refilling batches or manpower planning, we schedule an on-site technical walkthrough prior to issuing a written quotation.',
      },
    ],
  },
  {
    slug: 'ankleshwar',
    route: '/locations/ankleshwar',
    cityName: 'Ankleshwar',
    zoneTitle: 'GIDC Chemical & Pharmaceutical Hub',
    h1: 'Industrial Fire Safety & Extinguisher Refilling in Ankleshwar GIDC',
    seoTitle: 'Fire Extinguisher Refilling & Fire Safety Services in Ankleshwar | Priyanshu Industrial Services',
    metaDescription:
      'Industrial fire extinguisher refilling, hydraulic pressure testing, fire safety equipment supply, deluge & hydrant AMC and mock drills for plants in Ankleshwar GIDC.',
    image: ASSET_IMAGES.equipmentSupply,
    imageAlt: 'Industrial fire extinguishers, brass hydrant landing valves, hoses and SCBA gear supplied to Ankleshwar plants',
    summary:
      'Dedicated fire protection support for Ankleshwar GIDC’s dense chemical, API pharmaceutical, dyes and engineering factories—located minutes from our Bharuch base.',
    localContext: [
      'Ankleshwar GIDC is one of Asia’s largest industrial estates, housing hundreds of chemical synthesis plants, API pharmaceutical facilities, pigment manufacturers and industrial packaging units in close proximity. High solvent inventories, exothermic reactions and compact plot layouts make fire readiness a continuous daily priority.',
      'From our neighbouring Bharuch base across the Narmada corridor, Priyanshu Industrial Services supports Ankleshwar GIDC facilities with phased fire extinguisher refilling, cylinder hydraulic pressure testing, chemical-zone PPE and SCBA supply, hydrant and foam system maintenance, and shift-wise fire safety training.',
    ],
    industrialProfile: [
      'Bulk drug, API and formulation pharmaceutical campuses across Ankleshwar GIDC',
      'Specialty chemical, agrochemical, dyes and solvent processing plants',
      'Industrial warehousing, drum storage yards and solvent recovery blocks',
      'Adjacent Panoli GIDC and Jhagadia GIDC manufacturing estates',
    ],
    priorityServices: [
      {
        title: 'Phased Fire Extinguisher Refilling in Ankleshwar',
        detail:
          'Batch-wise pickup, refilling, CO2 cartridge recharging and hydraulic pressure testing so production bays never go unprotected.',
        route: '/services/fire-extinguisher-refilling',
      },
      {
        title: 'Chemical & Pharma Fire Equipment Supply',
        detail:
          'Foam compounds, foam branches, gas detectors, SCBA sets, clean agent extinguishers, safety belts and industrial PPE.',
        route: '/services/fire-safety-equipment-supply',
      },
      {
        title: 'Deluge, Foam & Clean Agent System AMC',
        detail:
          'Preventive maintenance for fixed water spray, foam flooding, hydrant rings, CO2 and clean agent systems.',
        route: '/services/fire-safety-amc',
      },
      {
        title: 'Shift Firefighting, SCBA & Evacuation Mock Drills',
        detail:
          'Hands-on practical extinguisher demonstrations, SCBA training and plant evacuation drills for shift teams.',
        route: '/services/fire-safety-training',
      },
    ],
    nearbyZones: ['Ankleshwar GIDC', 'Panoli GIDC', 'Bharuch', 'Jhagadia GIDC', 'Kosamba'],
    faqs: [
      {
        question: 'How do you manage fire extinguisher refilling for large Ankleshwar GIDC plants?',
        answer:
          'We plan phased batch collection and return schedules in coordination with your EHS officer so active production blocks maintain uninterrupted portable extinguisher coverage.',
      },
      {
        question: 'Do you supply gas detectors, SCBA sets and firefighting foam compounds in Ankleshwar?',
        answer:
          'Yes. We supply gas detectors, SCBA breathing apparatus, firefighting foam compounds, foam generators, hydrant fittings and industrial PPE across Ankleshwar and Panoli GIDC.',
      },
    ],
  },
  {
    slug: 'dahej',
    route: '/locations/dahej',
    cityName: 'Dahej',
    zoneTitle: 'PCPIR, SEZ & Coastal Process Corridor',
    h1: 'Industrial Fire Protection & Safety Services in Dahej PCPIR',
    seoTitle: 'Industrial Fire Safety, AMC & Manpower Services in Dahej | Priyanshu Industrial Services',
    metaDescription:
      'Fixed fire protection maintenance, deluge & foam flooding servicing, fire safety equipment supply, SCBA training and firefighting manpower for plants in Dahej PCPIR & SEZ.',
    image: ASSET_IMAGES.chemicalPlant,
    imageAlt: 'Modern petrochemical and chemical plant in Dahej equipped with fire monitors and hydrant stations',
    summary:
      'Corrosion-conscious fire hydrant, deluge, water spray and foam system maintenance alongside SCBA training and firefighting manpower for Dahej PCPIR and SEZ plants.',
    localContext: [
      'Dahej PCPIR and Dahej SEZ host large-scale petrochemical complexes, bulk liquid storage terminals, port-linked chemical units and continuous manufacturing facilities operating in a saline coastal climate. Salt-laden marine air accelerates corrosion on exposed hydrant spindles, pressure gauges, flanges, hose cabinets and monitor swivels.',
      'Priyanshu Industrial Services supports Dahej industrial estates from our nearby Bharuch headquarters with methodical preventive maintenance of fixed firefighting installations, corrosion-resistant replacement accessories, gas detection and SCBA supply, emergency preparedness drills and shift-ready firefighting manpower.',
    ],
    industrialProfile: [
      'Petrochemical complexes, polymer plants and large continuous-process units in Dahej PCPIR',
      'Port-linked hydrocarbon and liquid chemical tank storage terminals',
      'SEZ specialty chemical and industrial utility infrastructure',
      'Connected Saykha GIDC and Vilayat industrial zones',
    ],
    priorityServices: [
      {
        title: 'Fixed Suppression & Deluge System Maintenance',
        detail:
          'Scheduled inspection and servicing of hydrant ring mains, deluge valves, water spray cooling rings, foam flooding and CO2 systems.',
        route: '/services/fire-equipment-maintenance',
      },
      {
        title: 'Monitors, Foam Hardware, Gas Detectors & SCBA',
        detail:
          'Water and foam monitors, foam generators, firefighting chemicals, hoses, gas detectors and SCBA equipment.',
        route: '/services/fire-safety-equipment-supply',
      },
      {
        title: 'Dedicated Firefighting & Industrial Safety Manpower',
        detail:
          'Shift-wise firefighting personnel, industrial safety manpower, maintenance helpers and facility support staff.',
        route: '/services/industrial-safety-manpower',
      },
      {
        title: 'SCBA, Rescue & Emergency Response Training',
        detail:
          'Practical firefighting demonstrations, SCBA familiarisation, fire risk assessment and emergency mock drills.',
        route: '/services/fire-safety-training',
      },
    ],
    nearbyZones: ['Dahej PCPIR', 'Dahej SEZ', 'Saykha GIDC', 'Vilayat GIDC', 'Bharuch'],
    faqs: [
      {
        question: 'Why do fire hydrant systems in Dahej require frequent preventive inspection?',
        answer:
          'Coastal humidity and chemical vapours accelerate seizing of brass/gunmetal landing valves, hose box hinges and monitor swivels. Routine exercising, lubrication and pressure verification prevent failures during emergency use.',
      },
      {
        question: 'Can you provide shift-based firefighting and safety manpower in Dahej?',
        answer:
          'Yes. We supply firefighting manpower, industrial safety personnel, maintenance manpower and housekeeping teams structured around continuous industrial shift rosters.',
      },
    ],
  },
];

export function getLocationBySlug(slug: string): LocationHub | undefined {
  return LOCATION_HUBS.find((loc) => loc.slug === slug);
}
