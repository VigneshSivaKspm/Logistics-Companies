export const WAREHOUSE_CAPABILITIES = [
  {
    id: 'general-storage',
    title: 'General Storage',
    description: 'Present storage concepts for suitable commercial products.',
    zoneFocus: 'Bulk & Shelving Zones',
    icon: 'Boxes',
  },
  {
    id: 'pallet-storage',
    title: 'Pallet Storage',
    description: 'Showcase organised pallet-based storage arrangements.',
    zoneFocus: 'High-Bay Racking Zone',
    icon: 'Layers',
  },
  {
    id: 'distribution-warehousing',
    title: 'Distribution Warehousing',
    description: 'Present warehouse concepts supporting regional goods distribution.',
    zoneFocus: 'Staging & Dispatch Bays',
    icon: 'Warehouse',
  },
  {
    id: 'ecommerce-fulfilment',
    title: 'E-Commerce Fulfilment',
    description: 'Explore order preparation and dispatch organisation concepts.',
    zoneFocus: 'Order Preparation Zone',
    icon: 'ShoppingCart',
  },
  {
    id: 'inventory-organisation',
    title: 'Inventory Organisation',
    description: 'Showcase structured goods classification and storage information.',
    zoneFocus: 'Zone Classification Grid',
    icon: 'ScanBarcode',
  },
  {
    id: 'cross-docking',
    title: 'Cross-Docking Concepts',
    description:
      'Present illustrative transportation arrangements involving the movement of goods between receiving and dispatch operations.',
    zoneFocus: 'Direct Bay Transfer Lane',
    icon: 'ArrowRight',
  },
  {
    id: 'temperature-controlled-storage',
    title: 'Temperature-Controlled Storage Concepts',
    description:
      'Explore storage environments that may require defined conditions, subject to appropriate equipment and compliance.',
    zoneFocus: 'Insulated Chamber Concept',
    icon: 'Snowflake',
  },
  {
    id: 'returns-processing',
    title: 'Returns Processing Concepts',
    description: 'Present organised handling of returned goods.',
    zoneFocus: 'Returns Inspection Bay',
    icon: 'ClipboardCheck',
  },
];

export const WAREHOUSE_INFRASTRUCTURE_SPECS = [
  { label: 'Storage Area', value: '25,000 sq. ft.', note: 'Fictional facility metric' },
  { label: 'Loading Bays', value: '6 Bays', note: 'Illustrative dock count' },
  { label: 'Storage Zones', value: '5 Zones', note: 'Conceptual layout' },
  { label: 'Inventory Categories', value: 'General Commercial Goods', note: 'Demonstration scope' },
  { label: 'Dispatch Activities', value: 'Regional and Business Distribution', note: 'Illustrative process' },
];

export const WAREHOUSE_ZONES = [
  {
    id: 'receiving',
    name: 'Receiving Area',
    code: 'ZONE A',
    description: 'Inbound unloading check, carton count verification and staging before put-away.',
  },
  {
    id: 'racks',
    name: 'Storage Racks',
    code: 'ZONE B',
    description: 'Organised pallet and shelf racking segmented by SKU velocity and handling class.',
  },
  {
    id: 'preparation',
    name: 'Order Preparation Zone',
    code: 'ZONE C',
    description: 'Picking, consolidation, protective wrapping and consignment labelling.',
  },
  {
    id: 'dispatch',
    name: 'Dispatch Area',
    code: 'ZONE D',
    description: 'Bay-aligned staging ready for FTL, PTL or regional distribution vehicle loading.',
  },
  {
    id: 'returns',
    name: 'Returns Processing Area',
    code: 'ZONE E',
    description: 'Dedicated inspection and sorting area for reverse-logistics consignments.',
  },
];
