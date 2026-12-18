export const FREIGHT_COMPARISON = {
  ftl: {
    code: 'FTL',
    title: 'Full Truckload — FTL',
    description:
      'A transportation arrangement in which a suitable vehicle is allocated to a particular shipment or customer requirement.',
    considerations: [
      'Dedicated vehicle concept',
      'Larger-volume freight',
      'Direct transportation planning',
      'Vehicle-specific cargo requirements',
      'Loading and unloading coordination',
    ],
  },
  ptl: {
    code: 'PTL',
    title: 'Part Truckload — PTL',
    description:
      'A transportation arrangement in which compatible shipments may share available freight capacity.',
    considerations: [
      'Smaller shipment volumes',
      'Consolidation concepts',
      'Shared transportation capacity',
      'Distribution hub coordination',
      'Suitable cargo compatibility',
    ],
  },
  rows: [
    {
      consideration: 'Vehicle Allocation',
      ftl: 'Dedicated vehicle concept',
      ptl: 'Shared freight capacity',
    },
    {
      consideration: 'Shipment Volume',
      ftl: 'Typically larger',
      ptl: 'Typically smaller',
    },
    {
      consideration: 'Transportation Planning',
      ftl: 'Shipment-specific',
      ptl: 'Consolidated movement',
    },
    {
      consideration: 'Route Structure',
      ftl: 'Application-dependent',
      ptl: 'May involve distribution hubs',
    },
    {
      consideration: 'Pricing Considerations',
      ftl: 'Vehicle and route requirements',
      ptl: 'Shipment and consolidation requirements',
    },
    {
      consideration: 'Suitability',
      ftl: 'Requires individual assessment',
      ptl: 'Requires individual assessment',
    },
  ],
  disclaimer:
    'Actual suitability depends on cargo characteristics, transportation requirements, route conditions and service agreements. Neither option is universally faster, safer or lower in cost.',
};
