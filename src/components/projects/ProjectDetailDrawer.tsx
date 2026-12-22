import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { Project } from '../../types';
import { ProjectDetailBody } from './ProjectDetailBody';

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Project detail as a modal panel: a side drawer on wider screens, a bottom
 * sheet on phones. While open, the page behind is inert and does not scroll,
 * Tab stays inside the panel, and Escape, the close button or a click on the
 * backdrop closes it. Focus returns to whatever opened it, so the reader
 * keeps their place in the collection.
 */
export function ProjectDetailDrawer({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!project) return;

    const root = document.getElementById('root');
    const previousOverflow = document.body.style.overflow;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    const previousPadding = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    root?.setAttribute('inert', '');
    root?.setAttribute('aria-hidden', 'true');

    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>('[data-drawer-close]')?.focus();
    panel?.scrollTo({ top: 0 });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPadding;
      root?.removeAttribute('inert');
      root?.removeAttribute('aria-hidden');
    };
  }, [project]);

  if (!project || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="drawer"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-project-title"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line/10 bg-canvas/95 px-6 py-3 backdrop-blur-md">
          <p className="text-small font-semibold text-ink">Project details</p>
          <button
            type="button"
            data-drawer-close
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-control border border-line/15 bg-surface text-ink transition-colors duration-fast hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label={`Close ${project.title} details`}
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
        <div className="px-6 pb-[calc(2.5rem+env(safe-area-inset-bottom,0px))] pt-7 sm:px-8">
          <ProjectDetailBody project={project} headingId="drawer-project-title" onNavigate={onClose} />
        </div>
      </div>
    </div>,
    document.body,
  );
}
