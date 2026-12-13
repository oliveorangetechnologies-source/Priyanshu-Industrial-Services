export const ASSET_IMAGES = {
  heroFallback: '/src/assets/images/hero_hydrant_fallback_1796786363421.jpg',
  equipmentSupply: '/src/assets/images/service_equipment_supply_1796786364858.jpg',
  systemMaintenance: '/src/assets/images/service_system_maintenance_1796786365374.jpg',
  safetyTraining: '/src/assets/images/service_safety_training_1796786364392.jpg',
  chemicalPlant: '/src/assets/images/industry_chemical_plant_1796786370926.jpg',
  pharmaWarehouse: '/src/assets/images/industry_pharma_warehouse_1796786393909.jpg',
} as const;

/**
 * Central source of truth for Priyanshu Industrial Services NAP & brand metadata.
 * Launch checklist: Replace clearly marked "[Confirm Before Launch]" values with
 * verified business contact details prior to production publishing.
 */
export const COMPANY = {
  legalName: 'Priyanshu Industrial Services',
  shortName: 'Priyanshu Industrial',
  establishedYear: 2012,
  positioning: 'Your Trusted Partner for Complete Industrial Fire & Safety Solutions.',
  tagline: 'Protecting Industries. Securing People. Delivering Reliability.',
  mission:
    'To support safer industrial environments through dependable fire protection, professional safety services and quality equipment.',
  vision: 'To become a trusted industrial fire and safety solutions partner across Gujarat.',
  headquarters: {
    city: 'Bharuch',
    state: 'Gujarat',
    stateCode: 'GJ - 24',
    country: 'India',
    countryCode: 'IN',
    streetAddress: 'Shop 201, SLD Essenza, Tulshidham Shak Market, Sakmarket',
    postalCode: '392012',
    officeAddress:
      'Shop 201, SLD Essenza, Tulshidham Shak Market, Sakmarket, Bharuch, Gujarat 392012',
    registeredAddress:
      'S/F 204-Someshwar Flat, Tulshidham Sak Market Road, Bholav, Bharuch, Gujarat (GJ - 24), PIN Code 392015, India',
    registeredPostalCode: '392015',
    googleMapsSearchUrl:
      'https://www.google.com/maps/search/?api=1&query=SLD+Essenza+Tulshidham+Shak+Market+Bharuch+Gujarat+392012',
    isAddressConfirmed: true,
  },
  contact: {
    phoneDisplay: '+91 98249 49266',
    phoneHref: 'tel:+919824949266',
    secondaryPhoneDisplay: '987990866',
    secondaryPhoneHref: 'tel:987990866',
    allPhonesDisplay: '+91 98249 49266 / 987990866',
    whatsappDisplay: '+91 98249 49266',
    whatsappHref:
      'https://wa.me/919824949266?text=Hello%20Priyanshu%20Industrial%20Services%2C%20I%20would%20like%20to%20enquire%20about%20industrial%20fire%20safety%20services.',
    emailDisplay: '[Confirm Official Email Address]',
    emailHref: 'mailto:enquiries@priyanshuindustrial.example',
    panNumber: 'AUAPP3145P',
    gstNumber: '[Confirm GSTIN Before Launch]',
    googleBusinessProfileUrl: '',
    isPhoneConfirmed: true,
    isContactConfirmed: false,
  },
  social: {
    linkedin: '',
    facebook: '',
    youtube: '',
  },
  serviceCoverage: 'Across Gujarat, India',
  industrialCorridors: [
    {
      name: 'Bharuch',
      type: 'Headquarters & Industrial Belt',
      focus: 'Direct dispatch for equipment supply, hydrant maintenance, refilling and on-site safety personnel.',
    },
    {
      name: 'Ankleshwar',
      type: 'GIDC Chemical & Pharma Hub',
      focus: 'Fire extinguisher refilling, hydraulic testing, deluge valve servicing and plant AMC support.',
    },
    {
      name: 'Dahej',
      type: 'PCPIR & Port Industrial Zone',
      focus: 'Fixed firefighting system maintenance, foam flooding systems, gas detection and emergency drills.',
    },
    {
      name: 'Jhagadia',
      type: 'Industrial Estate',
      focus: 'Hydrant network inspection, fire safety equipment supply and contract safety manpower.',
    },
    {
      name: 'Panoli',
      type: 'Chemical & Process GIDC',
      focus: 'Extinguisher maintenance, CO2 flooding systems and factory employee firefighting training.',
    },
    {
      name: 'Saykha',
      type: 'Emerging GIDC Industrial Zone',
      focus: 'New facility fire equipment provisioning, hose cabinets, sprinklers and safety compliance readiness.',
    },
    {
      name: 'Vadodara',
      type: 'Petrochemical & Engineering Corridor',
      focus: 'Annual Maintenance Contracts (AMC), clean agent systems and practical evacuation mock drills.',
    },
    {
      name: 'Surat',
      type: 'Manufacturing & Industrial Cluster',
      focus: 'Industrial fire protection maintenance, PPE supply and warehouse fire readiness services.',
    },
    {
      name: 'Vapi',
      type: 'Chemical & Packaging GIDC',
      focus: 'Chemical fire safety equipment, foam compounds, SCBA training and firefighting manpower.',
    },
    {
      name: 'Ahmedabad',
      type: 'Manufacturing & Logistics Hub',
      focus: 'Scheduled system maintenance, sprinkler inspection, fire alarm supply and training programs.',
    },
  ],
  coreValues: [
    {
      title: 'Operational Reliability',
      description:
        'Fire protection assets are relied upon during critical moments. We focus on methodical inspections, documented service records, and dependable execution.',
    },
    {
      title: 'Technical Accountability',
      description:
        'From hydraulic pressure testing to deluge and foam system maintenance, every assignment is planned around plant safety requirements and applicable product standards.',
    },
    {
      title: 'Responsive Field Support',
      description:
        'Headquartered in Bharuch at the centre of Gujarat’s industrial belt, our teams coordinate promptly with plant safety officers, EHS leads, and procurement teams.',
    },
    {
      title: 'Long-Term Partnership',
      description:
        'Since 2012, our approach has centred on building lasting industrial relationships through transparent scoping, scheduled AMC execution, and consistent manpower support.',
    },
  ],
  processSteps: [
    {
      number: '01',
      title: 'Understanding Requirements',
      description:
        'Initial consultation with plant EHS, engineering, or procurement teams to review facility hazards, equipment inventory, and service scope.',
    },
    {
      number: '02',
      title: 'Site Assessment',
      description:
        'Physical walkthrough of hydrant lines, pump rooms, extinguishers, suppression panels, and manpower deployment zones.',
    },
    {
      number: '03',
      title: 'Service Planning',
      description:
        'Structured technical proposal outlining material specifications, maintenance schedules, training modules, and clear commercial terms.',
    },
    {
      number: '04',
      title: 'Execution',
      description:
        'Coordinated on-site supply, testing, maintenance, training drills, or manpower mobilization aligned with plant permit-to-work procedures.',
    },
    {
      number: '05',
      title: 'Documentation',
      description:
        'Structured inspection checklists, refilling and hydro-testing records, training attendance logs, and maintenance service reports.',
    },
    {
      number: '06',
      title: 'Ongoing Support',
      description:
        'Scheduled AMC follow-ups, periodic refresher mock drills, consumables replenishment, and continuous field coordination across Gujarat.',
    },
  ],
  profileReferenceOrganisations: ['GAIL', 'SRF', 'ONGC OPAL', 'UPL', 'GETCO'],
} as const;
