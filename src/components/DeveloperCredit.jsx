import { BRAND_CONFIG } from '../config/brand';

export default function DeveloperCredit() {
  const { prefix, brandName, url } = BRAND_CONFIG.developerAttribution;

  return (
    <div className="border-t border-[#4069E8]/20 bg-[#08152F] py-5 px-4">
      <div className="container-logistics flex justify-center">
        <p className="text-center text-xs sm:text-sm tracking-wide whitespace-nowrap">
          <span className="text-[#BAC7DF] font-normal">{prefix} </span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="legendary-one-credit-link legendary-one-credit-text font-semibold inline-block transition-opacity duration-200 hover:opacity-90"
          >
            {brandName}
          </a>
        </p>
      </div>
    </div>
  );
}
