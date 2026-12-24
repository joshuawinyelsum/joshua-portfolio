import type { CSSProperties, ReactNode } from 'react';
import { ArrowUpRight, Globe } from 'lucide-react';

interface MacBrowserFrameProps {
  /** What the window shows: a live preview or a genuine screenshot. */
  children: ReactNode;
  /** Text in the address field: the real host, or what the screen is. */
  address: string;
  /**
   * The real destination. When set, the window gets an "Open" action in its
   * bar (and the address itself is a link) that opens it in a new tab.
   */
  href?: string;
  /** Label of the bar action. */
  actionLabel?: string;
  /** Width / height of the content, so each screenshot keeps its own proportions. */
  ratio?: number;
  className?: string;
}

/**
 * The one frame for every project preview: a macOS-style browser window.
 * Red, yellow and green controls, an address field with a globe mark, and,
 * where the project is publicly deployed, an "Open" action that leaves for
 * the real site. The screen keeps the capture's own aspect ratio.
 */
export function MacBrowserFrame({ children, address, href, actionLabel = 'Open', ratio, className = '' }: MacBrowserFrameProps) {
  return (
    <div className={`window min-w-0 max-w-full ${className}`}>
      <div className="window__bar">
        <span className="window__controls" aria-hidden="true">
          <span className="window__control window__control--close" />
          <span className="window__control window__control--minimize" />
          <span className="window__control window__control--zoom" />
        </span>
        <span className="window__address">
          <Globe strokeWidth={1.75} aria-hidden="true" />
          <span>{address}</span>
        </span>
        {href && (
          <a
            className="window__action"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${actionLabel} ${address} in a new tab`}
          >
            {actionLabel}
            <ArrowUpRight strokeWidth={2} aria-hidden="true" />
          </a>
        )}
      </div>
      <div className="window__screen" style={ratio ? ({ '--window-ratio': String(ratio) } as CSSProperties) : undefined}>
        {children}
      </div>
    </div>
  );
}
