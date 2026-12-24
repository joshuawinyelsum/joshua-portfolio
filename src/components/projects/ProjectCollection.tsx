import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PROJECT_CATEGORIES, allProjects, featuredProjectIds, projectPath } from '../../data/projects';
import type { Project, ProjectCategory } from '../../types';
import { ScrollReveal } from '../ScrollReveal';
import { Button } from '../ui/Button';
import { StatusTag } from '../ui/Tag';
import { ProjectDetailDrawer } from './ProjectDetailDrawer';

type Filter = 'All' | ProjectCategory;

const featured = new Set<string>(featuredProjectIds);
const categories = PROJECT_CATEGORIES.filter((c) => allProjects.some((p) => p.categories.includes(c)));
const countFor = (filter: Filter) =>
  filter === 'All' ? allProjects.length : allProjects.filter((p) => p.categories.includes(filter)).length;

/** How long the closing animation runs before the panel is hidden. */
const CLOSE_MS = 220;

/**
 * The full project archive behind one disclosure. Collapsed, only the row
 * is shown: the panel carries the `hidden` attribute, so its filters and
 * links are out of reach for screen readers and the keyboard. The whole
 * row is the button. Opening reveals the five category filters and every
 * project once; "Details" opens the shared detail drawer in place.
 */
export function ProjectCollection() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [filter, setFilter] = useState<Filter>('All');
  const [active, setActive] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);

  const toggle = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    if (!open) {
      setClosing(false);
      setOpen(true);
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setOpen(false);
      return;
    }
    setClosing(true);
    closeTimer.current = window.setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, CLOSE_MS);
  };

  const matching = filter === 'All' ? allProjects : allProjects.filter((p) => p.categories.includes(filter));

  const closeDrawer = useCallback(() => {
    setActive(null);
    const el = trigger.current;
    if (el) requestAnimationFrame(() => el.isConnected && el.focus());
  }, []);

  return (
    <section id="all-projects" className="mt-16 scroll-mt-28" aria-label="Project archive">
      <ScrollReveal>
        <button
          type="button"
          className="archive-toggle"
          aria-expanded={open && !closing}
          aria-controls="project-archive-panel"
          onClick={toggle}
        >
          <span className="min-w-0">
            <span className="archive-toggle__title">Explore the Full Project Archive</span>
            <span className="archive-toggle__lead">
              Status, evidence and links for all {allProjects.length} projects, the three above included.
            </span>
            <span className="archive-toggle__sub">{categories.join(' · ')}</span>
          </span>
          <span className="archive-toggle__side" aria-hidden="true">
            <span className="btn btn--secondary btn--sm archive-toggle__action">
              <span className="btn__label">{open && !closing ? 'Close' : 'Open'}</span>
              <ChevronDown className="btn__icon archive-toggle__chevron" strokeWidth={2} />
            </span>
          </span>
        </button>
      </ScrollReveal>

      <div
        id="project-archive-panel"
        className={`archive-panel ${closing ? 'archive-panel--closing' : ''}`}
        hidden={!open}
      >
        <div className="flex items-center gap-1.5 overflow-x-auto px-px pb-1 pt-6" role="group" aria-label="Filter projects by category">
          {(['All', ...categories] as Filter[]).map((c) => (
            <button key={c} type="button" className="collection-filter" aria-pressed={filter === c} onClick={() => setFilter(c)}>
              {c}
              <span className="text-caption tabular-nums opacity-70">{countFor(c)}</span>
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          {open ? `${matching.length} ${filter === 'All' ? '' : `${filter} `}projects` : ''}
        </p>

        <ul className="rows mt-3">
          {matching.map((project) => {
            const page = projectPath(project);
            return (
              <li key={project.id}>
                <article className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                      <h4 className="text-body font-bold text-ink">{project.title}</h4>
                      <StatusTag status={project.status} label={project.statusLabel} />
                      {featured.has(project.id) && <span className="text-caption font-medium text-accent">Featured</span>}
                    </div>
                    <p className="mt-1.5 max-w-2xl text-small text-ink-soft">{project.summary}</p>
                    <p className="mt-1.5 text-caption text-ink-muted">
                      {project.categories.join(' · ')}
                      {project.role && <> · {project.role}</>}
                    </p>
                  </div>

                  {project.headline && (
                    <p className="collection-metric">
                      <strong>{project.headline.value}</strong>
                      <span>{project.headline.label}</span>
                    </p>
                  )}

                  <div className="flex shrink-0 items-center gap-2 sm:pt-0.5">
                    <Button
                      variant="secondary"
                      size="sm"
                      aria-haspopup="dialog"
                      aria-label={`${project.title}: details`}
                      onClick={(e) => {
                        trigger.current = e.currentTarget;
                        setActive(project);
                      }}
                    >
                      Details
                    </Button>
                    {page ? (
                      <Button to={page} variant="outline" size="sm" icon="arrow" aria-label={`${project.title}: project page`}>
                        Page
                      </Button>
                    ) : (
                      project.liveUrl && (
                        <Button
                          href={project.liveUrl}
                          external
                          variant="outline"
                          size="sm"
                          icon="diagonal"
                          aria-label={`${project.title}: open the live site in a new tab`}
                        >
                          Site
                        </Button>
                      )
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>

      <ProjectDetailDrawer project={active} onClose={closeDrawer} />
    </section>
  );
}
