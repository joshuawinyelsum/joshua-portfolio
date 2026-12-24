import type { AnchorHTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Loader2 } from 'lucide-react';

/**
 * The one button of the site. Every button and button-like link is this
 * component (ArrowLink is its text variant).
 *
 * A compact rectangle with a single radius, a thin border and a restrained
 * background; variants change only colour and weight, never shape. Hover
 * shifts the border and background and nudges a directional icon; pressing
 * darkens the background; focus shows the accent ring. Geometry and colour
 * come from the button tokens in tokens.css, consumed by `.btn`.
 *
 *   primary    the main action in a group (filled)
 *   secondary  supporting actions (surface + border)
 *   outline    quieter actions on busy surfaces (border only)
 *   text       inline actions and links (accent text + arrow)
 *   icon       square utility controls (close, theme, menu, previous/next)
 */

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text' | 'icon';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonIcon = 'arrow' | 'diagonal' | 'down' | 'none';

type PassThrough = Pick<
  AnchorHTMLAttributes<HTMLElement>,
  'title' | 'aria-label' | 'aria-expanded' | 'aria-controls' | 'aria-haspopup' | 'aria-pressed' | 'aria-describedby'
> & { [key: `data-${string}`]: string | boolean | undefined };

interface ButtonProps extends PassThrough {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Trailing icon. `arrow` for in-page actions, `diagonal` for leaving the site, `down` for downloads and disclosures. */
  icon?: ButtonIcon;
  /** Optional leading glyph (functional icons such as print or download). */
  leading?: ReactNode;
  /** Fill the width of the container. */
  block?: boolean;
  /** Push label and icon to opposite edges. */
  spread?: boolean;
  /** Shows a spinner, sets aria-busy and blocks further presses. */
  loading?: boolean;
  className?: string;
  /** Internal route. Renders a router link. */
  to?: string;
  /** External or hash link. Renders an anchor. */
  href?: string;
  external?: boolean;
  /** Download the linked file (same-origin files only); pass a filename to suggest one. */
  download?: boolean | string;
  onClick?: MouseEventHandler<HTMLElement>;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const trailing: Record<Exclude<ButtonIcon, 'none'>, ReactNode> = {
  arrow: <ArrowRight className="btn__icon btn__icon--arrow" strokeWidth={2} aria-hidden="true" />,
  diagonal: <ArrowUpRight className="btn__icon btn__icon--diagonal" strokeWidth={2} aria-hidden="true" />,
  down: <ChevronDown className="btn__icon" strokeWidth={2} aria-hidden="true" />,
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon = 'none',
  leading,
  block = false,
  spread = false,
  loading = false,
  className = '',
  to,
  href,
  external = false,
  download,
  onClick,
  type = 'button',
  disabled = false,
  ...rest
}: ButtonProps) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size !== 'md' ? `btn--${size}` : '',
    block ? 'btn--block' : '',
    spread ? 'btn--spread' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content =
    variant === 'icon' ? (
      children
    ) : (
      <>
        {loading ? <Loader2 className="btn__icon btn__spinner" strokeWidth={2} aria-hidden="true" /> : leading}
        <span className="btn__label">{children}</span>
        {!loading && icon !== 'none' && trailing[icon]}
      </>
    );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(download ? { download } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {content}
    </button>
  );
}
