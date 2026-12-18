import { useState } from 'react';
import DemoNotice from '../components/DemoNotice';
import SectionHeading from '../components/SectionHeading';
import ShipmentPreview from '../components/ShipmentPreview';
import ShipmentSelector from '../components/ShipmentSelector';
import { BRAND_CONFIG } from '../config/brand';
import { DEMO_SHIPMENTS } from '../data/shipments';

export default function ShipmentTracking() {
  const [selectedRef, setSelectedRef] = useState(DEMO_SHIPMENTS[0].reference);
  const activeShipment =
    DEMO_SHIPMENTS.find((item) => item.reference === selectedRef) || DEMO_SHIPMENTS[0];

  return (
    <section
      id="tracking"
      className="section-spacing bg-[#F5F7FA] border-b border-[#D8E0EB] bg-route-grid-light"
    >
      <div className="container-logistics">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Shipment Visibility Preview"
            title="Follow the Journey of a Shipment."
            description="Inspect how structured consignment information, route milestones and cargo statuses can be presented cleanly for business visibility."
          />
          <div className="lg:max-w-md w-full">
            <DemoNotice text={BRAND_CONFIG.trackingNotice} variant="lime" />
          </div>
        </div>

        <div data-aos="fade-up" className="tracking-panel p-5 sm:p-8">
          <ShipmentSelector
            shipments={DEMO_SHIPMENTS}
            selectedReference={selectedRef}
            onSelect={setSelectedRef}
          />
          <ShipmentPreview shipment={activeShipment} />
        </div>
      </div>
    </section>
  );
}
