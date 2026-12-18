export const SHIPMENT_SUMMARY_TABLE = [
  { status: 'Shipment Preparation', count: 20, colorClass: 'bg-[#4069E8]' },
  { status: 'Collection Coordination', count: 15, colorClass: 'bg-[#BAC7DF]' },
  { status: 'In Transit', count: 45, colorClass: 'bg-[#D2F34A]' },
  { status: 'Destination Processing', count: 10, colorClass: 'bg-[#E8EEFF]' },
  { status: 'Delivered', count: 60, colorClass: 'bg-[#27704B]' },
];

export const SHIPMENT_SUMMARY_TOTAL = 150;

export const OPERATIONS_MODULES = [
  {
    id: 'shipment-overview',
    label: 'Shipment Overview',
    subtitle: 'Illustrative consignment states and reference summaries',
    items: [
      { code: 'LEO-DEMO-1001', detail: 'Coimbatore → Chennai · Full Truckload', badge: 'In Transit' },
      { code: 'LEO-DEMO-1002', detail: 'Salem → Bengaluru · Part Truckload', badge: 'Destination Processing' },
      { code: 'LEO-DEMO-1003', detail: 'Chennai → Hyderabad · Business Distribution', badge: 'Delivered' },
    ],
  },
  {
    id: 'fleet-overview',
    label: 'Fleet Overview',
    subtitle: 'Illustrative vehicle categories and example operational states',
    items: [
      { code: '32-Foot Container', detail: 'Long-haul enclosed corridor category', badge: 'Sample Active' },
      { code: '19-Foot Rigid Truck', detail: 'Regional commercial freight category', badge: 'Hub Staged' },
      { code: 'Light Commercial Van', detail: 'Local distribution & last-mile category', badge: 'Route Assigned' },
    ],
  },
  {
    id: 'warehouse-overview',
    label: 'Warehouse Overview',
    subtitle: 'Fictional storage category & zone information',
    items: [
      { code: 'ZONE A · Receiving', detail: '6 loading bay doors · Incoming checks', badge: 'Staging' },
      { code: 'ZONE B · Pallet Racks', detail: 'High-bay general commercial storage', badge: 'Organised' },
      { code: 'ZONE D · Dispatch', detail: 'Regional & intercity bay allocation', badge: 'Ready' },
    ],
  },
  {
    id: 'distribution-overview',
    label: 'Distribution Overview',
    subtitle: 'Sample corridor and shipment movement information',
    items: [
      { code: 'TN Industrial Belt', detail: 'Coimbatore · Tiruppur · Erode · Salem', badge: 'Sample Cluster' },
      { code: 'Southern Metro Link', detail: 'Chennai · Bengaluru · Hyderabad', badge: 'Corridor Model' },
      { code: 'Western Trade Link', detail: 'Mumbai · Pune · Ahmedabad', badge: 'Example Route' },
    ],
  },
  {
    id: 'delivery-overview',
    label: 'Delivery Overview',
    subtitle: 'Fictional completion records for demonstration',
    items: [
      { code: 'Completed Sample Batch', detail: '60 illustrative completed consignments', badge: 'Delivered' },
      { code: 'Active Transit Sample', detail: '45 illustrative en-route records', badge: 'In Transit' },
      { code: 'Pre-Dispatch Sample', detail: '35 preparation & collection records', badge: 'Scheduled' },
    ],
  },
  {
    id: 'operational-reporting',
    label: 'Operational Reporting',
    subtitle: 'Clearly labelled sample logistics metrics (Total: 150)',
    items: [
      { code: 'Completed Share', detail: '60 of 150 sample consignments delivered', badge: '40% Sample' },
      { code: 'Active Movement', detail: '45 of 150 sample consignments in transit', badge: '30% Sample' },
      { code: 'Hub & Prep Stages', detail: '45 across preparation, collection & processing', badge: '30% Sample' },
    ],
  },
];
