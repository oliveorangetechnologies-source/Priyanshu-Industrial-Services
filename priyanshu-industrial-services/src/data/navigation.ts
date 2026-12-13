export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
}

export const SERVICE_NAV_LINKS: NavLinkItem[] = [
  {
    label: 'Fire & Safety Equipment Supply',
    to: '/services/fire-safety-equipment-supply',
    description: 'Extinguishers, hydrants, alarms, gas detectors, SCBA and industrial PPE.',
  },
  {
    label: 'Fire Equipment & System Maintenance',
    to: '/services/fire-equipment-maintenance',
    description: 'Hydrant, sprinkler, deluge, foam, CO2 and clean agent system servicing.',
  },
  {
    label: 'Fire Extinguisher Refilling',
    to: '/services/fire-extinguisher-refilling',
    description: 'Extinguisher refilling, CO2 cartridge refilling and hydraulic pressure testing.',
  },
  {
    label: 'Fire Safety AMC',
    to: '/services/fire-safety-amc',
    description: 'Structured Annual Maintenance Contracts for industrial fire protection assets.',
  },
  {
    label: 'Fire Safety Training',
    to: '/services/fire-safety-training',
    description: 'Firefighting demonstrations, mock drills, evacuation and SCBA training.',
  },
  {
    label: 'Industrial Safety & Manpower',
    to: '/services/industrial-safety-manpower',
    description: 'Firefighting personnel, safety manpower, maintenance and facility support.',
  },
];

export const INDUSTRY_NAV_LINKS: NavLinkItem[] = [
  {
    label: 'Chemical & Petrochemical',
    to: '/industries/chemical',
    description: 'High-hazard process plants across Ankleshwar, Dahej, Panoli and Vapi.',
  },
  {
    label: 'Pharmaceutical',
    to: '/industries/pharmaceutical',
    description: 'Clean-agent, sprinkler and emergency preparedness for pharma facilities.',
  },
  {
    label: 'Manufacturing',
    to: '/industries/manufacturing',
    description: 'Shop-floor fire protection, hydrant systems and factory safety training.',
  },
  {
    label: 'Oil & Gas',
    to: '/industries/oil-gas',
    description: 'Foam flooding, deluge systems, gas detectors and trained fire crews.',
  },
  {
    label: 'Warehousing & Logistics',
    to: '/industries/warehousing',
    description: 'Sprinkler maintenance, hose reels, alarms and fire risk preparedness.',
  },
];

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Projects', to: '/projects' },
  { label: 'Knowledge Centre', to: '/knowledge-centre' },
  { label: 'Contact', to: '/contact' },
];
