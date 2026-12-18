import { useEffect, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import BrandLogo from './BrandLogo';
import Button from './Button';
import MobileNavigation from './MobileNavigation';

export default function Header({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#D8E0EB] transition-shadow duration-200 ${
          isScrolled ? 'shadow-md shadow-[#08152F]/6' : ''
        }`}
      >
        <div className="container-logistics flex items-center justify-between gap-4 h-[72px] lg:h-[82px]">
          <a
            href="#home"
            aria-label="LEO Logistics Home"
            className="focus-visible:outline-2 focus-visible:outline-[#173D9E] rounded-md py-1"
          >
            <BrandLogo variant="light" size="desktop" showDescriptor={true} />
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {BRAND_CONFIG.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`nav-underline-link text-[15px] font-medium transition-colors py-1 focus-visible:outline-2 focus-visible:outline-[#173D9E] rounded-xs ${
                    isActive
                      ? 'is-active text-[#173D9E] font-semibold'
                      : 'text-[#202A38] hover:text-[#173D9E]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Menu Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <Button href="#contact" variant="primary" icon="up-right">
                Request Freight Information
              </Button>
            </div>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#D8E0EB] bg-[#F5F7FA] text-[#08152F] hover:border-[#173D9E] focus-visible:outline-2 focus-visible:outline-[#173D9E] cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        returnFocusRef={menuButtonRef}
        activeSection={activeSection}
      />
    </>
  );
}
