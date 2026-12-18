import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  icon = 'arrow',
  className = '',
  type = 'button',
  ...props
}) {
  const variantClasses = {
    primary: 'btn-primary-lime',
    secondary: 'btn-secondary-cobalt',
    dark: 'btn-secondary-dark',
  };

  const IconComponent = icon === 'up-right' ? ArrowUpRight : icon === 'arrow' ? ArrowRight : null;
  const classes = `${variantClasses[variant] || variantClasses.primary} group ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {IconComponent && (
        <IconComponent
          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={2}
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {content}
    </button>
  );
}
