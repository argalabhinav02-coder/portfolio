import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { useRef } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

interface PillButtonProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost-dot';
  icon?: 'arrow-ne' | 'arrow-down' | 'none';
  external?: boolean;
  onCard?: boolean;
  className?: string;
}

export function PillButton({
  label,
  href,
  onClick,
  variant = 'primary',
  icon = 'arrow-ne',
  external = false,
  onCard = false,
  className = '',
}: PillButtonProps) {
  const ref = useRef<HTMLElement>(null);
  useMagnetic(ref, variant === 'secondary' ? 0.14 : 0.2);

  const classes = [
    'pill-btn',
    `pill-btn--${variant}`,
    onCard ? 'pill-btn--on-card' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span className="pill-btn__label">{label}</span>
      {variant === 'primary' && icon === 'arrow-ne' && (
        <span className="pill-btn__badge" aria-hidden="true">
          <ArrowUpRight size={13} strokeWidth={2.3} />
        </span>
      )}
      {variant === 'secondary' && icon === 'arrow-down' && (
        <ArrowDown size={14} strokeWidth={2} className="pill-btn__icon-down" aria-hidden="true" />
      )}
      {variant === 'ghost-dot' && <span className="pill-btn__dot" aria-hidden="true" />}
    </>
  );

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={(e) => {
          if (onClick) {
            e.preventDefault();
            onClick();
          }
        }}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type="button"
      onClick={onClick}
      className={classes}
    >
      {content}
    </button>
  );
}
