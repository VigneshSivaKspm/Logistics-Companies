import { useEffect, useRef } from 'react';
import { Clock, Mail, MapPin, Phone, ScanBarcode, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from './BrandLogo';
import Button from './Button';

export default function MobileNavigation({ isOpen, onClose, returnFocusRef, activeSection }) {
  const drawerRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      returnFocusRef?.current?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden bg-[#08152F]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        id="mobile-navigation-drawer"
        ref={drawerRef}
        className="ml-auto flex flex-col justify-between w-full max-w-sm h-full bg-white shadow-2xl border-l border-[#D8E0EB] overflow-y-auto"
      >
        <div>
          {/* Top Drawer Bar */}
          <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#D8E0EB] bg-[#F5F7FA]">
            <BrandLogo variant="light" size="mobile" showDescriptor={true} />
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#D8E0EB] bg-white text-[#08152F] hover:border-[#173D9E] focus-visible:outline-2 focus-visible:outline-[#173D9E] cursor-pointer"
            >
              <X className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Mobile Primary Navigation" className="px-5 py-6">
            <ul className="space-y-1.5">
              {BRAND_CONFIG.navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={onClose}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between min-h-[48px] px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#E8EEFF] text-[#173D9E]'
                          : 'text-[#202A38] hover:bg-[#F5F7FA] hover:text-[#173D9E]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs font-mono-tech text-[#566478]">→</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 pt-6 border-t border-[#D8E0EB] space-y-3">
              <a
                href="#tracking"
                onClick={onClose}
                className="btn-secondary-cobalt w-full justify-center"
              >
                <ScanBarcode className="w-4 h-4" strokeWidth={1.8} aria-hidden="true" />
                <span>Shipment Preview</span>
              </a>
              <Button
                href="#contact"
                onClick={onClose}
                variant="primary"
                icon="up-right"
                className="w-full justify-center"
              >
                Request Freight Information
              </Button>
            </div>
          </nav>
        </div>

        {/* Contact Placeholders */}
        <div className="px-5 py-5 bg-[#08152F] text-[#BAC7DF] space-y-2.5 text-xs">
          <p className="text-white font-display font-semibold text-sm">
            Demonstration Contact Placeholders
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#D2F34A] shrink-0 mt-0.5" strokeWidth={1.8} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.address}</span>
          </p>
          <p className="flex items-center gap-2 font-mono-tech">
            <Phone className="w-4 h-4 text-[#D2F34A] shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.phone}</span>
          </p>
          <p className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#D2F34A] shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.email}</span>
          </p>
          <p className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#D2F34A] shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span>{BRAND_CONFIG.contact.hours}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
