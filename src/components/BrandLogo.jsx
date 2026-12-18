import { BRAND_CONFIG } from '../config/brand';

export default function BrandLogo({
  variant = 'light',
  size = 'desktop',
  showDescriptor = true,
  className = '',
}) {
  const isDark = variant === 'dark';
  const heightClass =
    size === 'mobile'
      ? 'h-[36px] sm:h-[38px]'
      : size === 'compact'
        ? 'h-[38px] md:h-[44px]'
        : 'h-[38px] lg:h-[46px]';

  const handleImageError = (event) => {
    if (event.currentTarget.src !== BRAND_CONFIG.officialLogoUrl) {
      event.currentTarget.src = BRAND_CONFIG.officialLogoUrl;
    }
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`inline-flex items-center justify-center shrink-0 ${
          isDark ? 'bg-white px-2 py-1 rounded-md shadow-xs' : 'bg-transparent'
        }`}
      >
        <img
          src={BRAND_CONFIG.localLogoPath}
          alt="LEO Logistics official emblem"
          onError={handleImageError}
          width={48}
          height={48}
          className={`${heightClass} w-auto object-contain`}
          decoding="async"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-extrabold tracking-tight text-lg sm:text-xl ${
            isDark ? 'text-white' : 'text-[#08152F]'
          }`}
        >
          {BRAND_CONFIG.businessName}
        </span>
        {showDescriptor && (
          <span
            className={`mt-1 text-[11px] sm:text-xs font-medium tracking-wide ${
              isDark ? 'text-[#BAC7DF]' : 'text-[#566478]'
            }`}
          >
            {BRAND_CONFIG.descriptor}
          </span>
        )}
      </div>
    </div>
  );
}
