export default function SectionHeading({
  eyebrow,
  title,
  description,
  theme = 'light',
  align = 'left',
  className = '',
}) {
  const isDark = theme === 'dark';
  const alignClass = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-tech-meta uppercase mb-3 ${
            isDark ? 'text-[#D2F34A]' : 'text-[#173D9E]'
          }`}
        >
          <span
            className={`inline-block w-6 h-[2px] ${
              isDark ? 'bg-[#D2F34A]' : 'bg-[#173D9E]'
            }`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`text-section-heading ${
          isDark ? 'text-white' : 'text-[#08152F]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-[#BAC7DF]' : 'text-[#566478]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
