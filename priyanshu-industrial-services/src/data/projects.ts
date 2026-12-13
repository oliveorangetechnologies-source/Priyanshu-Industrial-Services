import { ASSET_IMAGES } from './company';

export type ProjectCategory =
  | 'All'
  | 'Equipment Supply'
  | 'Maintenance'
  | 'Fire Safety Training'
  | 'Industrial Projects';

export interface OperationalShowcaseItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  locationContext: string;
  scopeSummary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  imageNotice: string;
  relatedRoute: string;
}

/**
 * Representative operational capability documentation.
 * Per brand integrity guidelines, client-specific photographs and client names
 * are added strictly upon written client approval.
 */
export const OPERATIONAL_SHOWCASE: OperationalShowcaseItem[] = [
  {
    id: 'hydrant-deluge-servicing',
    title: 'Fire Hydrant & Deluge Valve System Servicing',
    category: 'Maintenance',
    locationContext: 'Bharuch & Ankleshwar Industrial Belt',
    scopeSummary:
      'Preventive inspection, pressure gauge verification, valve exercising and functional servicing of industrial hydrant headers and deluge risers.',
    deliverables: [
      'Deluge valve trim inspection & pressure checks',
      'Yard hydrant landing valve & hose cabinet audit',
      'Structured maintenance observation report',
    ],
    image: ASSET_IMAGES.systemMaintenance,
    imageAlt: 'Technicians inspecting a flanged red industrial deluge valve and fire water riser',
    imageNotice: 'Representative engineering visual — replace with approved site photography',
    relatedRoute: '/services/fire-equipment-maintenance',
  },
  {
    id: 'industrial-equipment-provisioning',
    title: 'Industrial Fire Extinguisher, Hydrant & PPE Supply',
    category: 'Equipment Supply',
    locationContext: 'Dahej, Panoli & Jhagadia GIDC',
    scopeSummary:
      'Consolidated B2B supply of fire extinguishers, brass landing valves, canvas fire hoses, gas detectors, SCBA gear and workplace safety helmets.',
    deliverables: [
      'Portable & trolley extinguishers matched to fire classes',
      'Hydrant valves, hose fittings & branch pipes',
      'Gas detection, SCBA & personal protective equipment',
    ],
    image: ASSET_IMAGES.equipmentSupply,
    imageAlt: 'Industrial fire extinguishers, brass hydrant valves, hoses, gas detector and SCBA gear',
    imageNotice: 'Representative equipment showcase — replace with approved dispatch photography',
    relatedRoute: '/services/fire-safety-equipment-supply',
  },
  {
    id: 'practical-firefighting-drill',
    title: 'On-Site Practical Firefighting & Evacuation Mock Drills',
    category: 'Fire Safety Training',
    locationContext: 'Manufacturing & Chemical Plants, Gujarat',
    scopeSummary:
      'Hands-on fire extinguisher demonstrations, fire action planning, evacuation coordination and emergency response training for factory shift teams.',
    deliverables: [
      'Supervised live fire extinguisher operation',
      'Plant evacuation & assembly point mock drill',
      'Session attendance & drill observation documentation',
    ],
    image: ASSET_IMAGES.safetyTraining,
    imageAlt: 'Safety instructor demonstrating fire extinguisher discharge technique to factory employees',
    imageNotice: 'Representative training visual — replace with approved client training photographs',
    relatedRoute: '/services/fire-safety-training',
  },
  {
    id: 'chemical-corridor-protection',
    title: 'Process Plant Fire Water & Foam Protection Support',
    category: 'Industrial Projects',
    locationContext: 'Chemical & Petrochemical Zones, Gujarat',
    scopeSummary:
      'Integrated fire water monitor provisioning, foam flooding system upkeep, gas detection support and shift-based firefighting manpower coordination.',
    deliverables: [
      'Foam & water monitor readiness checks',
      'Fixed water spray & foam flooding maintenance',
      'Dedicated firefighting & industrial safety manpower',
    ],
    image: ASSET_IMAGES.chemicalPlant,
    imageAlt: 'Modern chemical industrial plant walkway fitted with red fire monitors and hydrant cabinets',
    imageNotice: 'Representative industrial sector visual — replace with approved project photography',
    relatedRoute: '/industries/chemical',
  },
  {
    id: 'warehouse-sprinkler-amc',
    title: 'High-Bay Warehouse Sprinkler & Hose Reel AMC',
    category: 'Maintenance',
    locationContext: 'Vadodara, Surat & Ahmedabad Corridors',
    scopeSummary:
      'Scheduled Annual Maintenance Contract servicing overhead fire sprinkler networks, hose reel cabinets, fire alarms and portable extinguishers.',
    deliverables: [
      'Sprinkler control valve & pressure monitoring',
      'Hose reel cabinet & extinguisher inspection logs',
      'Preventive AMC checklist & annual review',
    ],
    image: ASSET_IMAGES.pharmaWarehouse,
    imageAlt: 'Modern industrial warehouse corridor with overhead red sprinkler piping and fire hose cabinet',
    imageNotice: 'Representative facility visual — replace with approved client site photography',
    relatedRoute: '/services/fire-safety-amc',
  },
  {
    id: 'extinguisher-hydrotest-batch',
    title: 'Scheduled Fire Extinguisher Refilling & Hydro-Testing',
    category: 'Equipment Supply',
    locationContext: 'Bharuch, Ankleshwar & Saykha GIDC',
    scopeSummary:
      'Phased batch collection, cylinder hydraulic pressure testing, extinguishing media refilling, CO2 cartridge recharging and due-date tagging.',
    deliverables: [
      'ABC powder, CO2, Foam & Clean Agent refilling',
      'CO2 cartridge recharging & weight verification',
      'Hydraulic pressure test records & asset tagging',
    ],
    image: ASSET_IMAGES.heroFallback,
    imageAlt: 'Industrial fire protection riser and suppression hardware engineering render',
    imageNotice: 'Representative technical visual — replace with approved workshop testing photos',
    relatedRoute: '/services/fire-extinguisher-refilling',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Equipment Supply',
  'Maintenance',
  'Fire Safety Training',
  'Industrial Projects',
];
