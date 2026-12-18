import { Clock, Globe, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from './BrandLogo';
import DeveloperCredit from './DeveloperCredit';

export default function Footer() {
  const transportationLinks = [
    { label: 'Road Freight', href: '#services' },
    { label: 'Full Truckload', href: '#freight-comparison' },
    { label: 'Part Truckload', href: '#freight-comparison' },
    { label: 'Industrial Logistics', href: '#specialised' },
    { label: 'Specialised Transportation', href: '#specialised' },
    { label: 'Freight Coordination', href: '#services' },
  ];

  const supplyChainLinks = [
    { label: 'Warehousing', href: '#warehousing' },
    { label: 'Distribution', href: '#distribution' },
    { label: 'Last-Mile Delivery', href: '#distribution' },
    { label: 'E-Commerce Logistics', href: '#services' },
    { label: 'Reverse Logistics', href: '#services' },
    { label: 'Integrated Supply Chain', href: '#supply-chain' },
  ];

  const companyLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Our Fleet', href: '#fleet' },
    { label: 'Logistics Network', href: '#network' },
    { label: 'Industries', href: '#industries' },
    { label: 'Shipment Preview', href: '#tracking' },
    { label: 'Insights', href: '#insights' },
  ];

  return (
    <footer className="bg-[#08152F] text-[#BAC7DF] relative overflow-hidden">
      {/* Subtle Connected Route line accent */}
      <div className="border-b border-[#4069E8]/25 bg-route-grid-dark">
        <div className="container-logistics py-12 lg:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-tech-meta uppercase text-[#D2F34A] mb-3">
              Brand Statement — Demonstration Only
            </p>
            <p className="font-display font-extrabold text-2xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
              MOVEMENT WITH PURPOSE.
              <br />
              <span className="text-[#D2F34A]">CONNECTION WITHOUT LIMITS.</span>
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[#BAC7DF] max-w-md leading-relaxed">
            This brand statement expresses the demonstration concept of connected logistics planning
            and does not represent a guarantee of unlimited geographic or operational service coverage.
          </p>
        </div>
      </div>

      {/* 5-Column Corporate Footer */}
      <div className="container-logistics py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1 — Corporate Identity */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="dark" size="desktop" showDescriptor={true} />
            <p className="text-sm font-display font-semibold text-white">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="text-sm text-[#BAC7DF] leading-relaxed max-w-sm">
              Explore road freight, commercial transportation, warehousing, distribution and
              integrated supply chain concepts through a professional logistics company demonstration
              experience.
            </p>
          </div>

          {/* Column 2 — Transportation Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Transportation Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {transportationLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-[#D2F34A] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Supply Chain Solutions */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Supply Chain Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              {supplyChainLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-[#D2F34A] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Company */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="hover:text-[#D2F34A] transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5 — Contact */}
          <div className="lg:col-span-2 space-y-3 text-sm">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white mb-4">
              Contact (Placeholder)
            </h3>
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#D2F34A] shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.address}</span>
            </p>
            <p className="flex items-center gap-2.5 font-mono-tech">
              <Phone className="w-4 h-4 text-[#D2F34A] shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.phone}</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#D2F34A] shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.email}</span>
            </p>
            <p className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-[#D2F34A] shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
              <span>{BRAND_CONFIG.contact.hours}</span>
            </p>
            <div className="pt-2">
              <p className="text-[11px] font-mono-tech uppercase text-[#BAC7DF]/80 mb-2">
                Social Placeholders (Demo)
              </p>
              <div className="flex items-center gap-2">
                {['Corporate Network', 'Freight Updates', 'Industry Briefs'].map((label) => (
                  <a
                    key={label}
                    href="#contact"
                    aria-label={`${label} demonstration placeholder`}
                    title={`${label} (Demonstration Placeholder)`}
                    className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#4069E8]/35 bg-[#10245C] text-[#BAC7DF] hover:text-[#D2F34A] hover:border-[#D2F34A] transition-colors"
                  >
                    {label === 'Corporate Network' ? (
                      <Globe className="w-4 h-4" strokeWidth={1.8} />
                    ) : (
                      <Share2 className="w-4 h-4" strokeWidth={1.8} />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Legal & Demonstration Notice */}
        <div className="mt-12 pt-8 border-t border-[#4069E8]/20 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
            <p className="text-white/90 font-medium">
              Copyright © 2026 {BRAND_CONFIG.businessName}. Demonstration Portfolio Concept.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <a href="#contact" className="hover:text-[#D2F34A] transition-colors">
                Privacy Policy (Placeholder)
              </a>
              <a href="#contact" className="hover:text-[#D2F34A] transition-colors">
                Terms &amp; Conditions (Placeholder)
              </a>
              <span className="text-[#D2F34A] font-mono-tech">
                Frontend Demonstration Only
              </span>
            </div>
          </div>

          <p className="text-xs text-[#BAC7DF]/85 leading-relaxed">
            {BRAND_CONFIG.demonstrationStatus}
          </p>
        </div>
      </div>

      {/* Mandatory Legendary One Developer Attribution at absolute bottom */}
      <DeveloperCredit />
    </footer>
  );
}
