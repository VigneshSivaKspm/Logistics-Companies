import { Info } from 'lucide-react';

export default function DemoNotice({
  text,
  variant = 'light',
  className = '',
}) {
  const styles = {
    light: 'bg-[#E8EEFF] border-[#D8E0EB] text-[#10245C]',
    lime: 'bg-[#F0F8D4] border-[#496500]/25 text-[#202A38]',
    dark: 'bg-[#08152F]/70 border-[#4069E8]/35 text-[#BAC7DF]',
  };

  const iconColor =
    variant === 'dark'
      ? 'text-[#D2F34A]'
      : variant === 'lime'
        ? 'text-[#496500]'
        : 'text-[#173D9E]';

  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-xs sm:text-sm leading-relaxed ${
        styles[variant] || styles.light
      } ${className}`}
    >
      <Info className={`w-4 h-4 shrink-0 mt-0.5 ${iconColor}`} strokeWidth={1.8} aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}
