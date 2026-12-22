import { useCallback, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { PROJECT_CATEGORIES, allProjects, projectPath, selectedWorkIds } from '../../data/projects';
import type { Project, ProjectCategory } from '../../types';
import { StatusTag } from '../ui/Tag';
import { ProjectDetailDrawer } from './ProjectDetailDrawer';

type Filter = 'All' | ProjectCategory;

/** Rows shown before the collection is expanded. */
const COMPACT = 4;

const featured = new Set<string>(selectedWorkIds);
const categories = PROJECT_CATEGORIES.filter((c) => allProjects.some((p) => p.categories.includes(c)));
const countFor = (filter: Filter) =>
  filter === 'All' ? allProjects.length : allProjects.filter((p) => p.categories.includes(filter)).length;

/**
 * Explore all projects: every project once, filterable by five flat
 * categories. "All" starts compact and expands in place. Every row is in
 * the HTML (rows beyond the compact view are hidden, not missing), and
 * "Details" opens the shared detail drawer without leaving the page.
 */
export function ProjectCollection() {
  const [filter, setFilter] = useState<Filter>('All');
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<Project | null>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const matching = filter === 'All' ? allProjects : allProjects.filter((p) => p.categories.includes(filter));
  const compact = filter === 'All' && !expanded;

  const close = useCallback(() => {
    setActive(null);
    const el = trigger.current;
    // Return focus after the drawer has unmounted and the page is interactive again.
    if (el) requestAnimationFrame(() => el.isConnected && el.focus());
  }, []);

  return (
    <section id="all-projects" className="mt-24 scroll-mt-28" aria-labelledby="all-projects-title">
      <div className="flex flex-col gap-2 border-b border-line/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 id="all-projects-title" className="text-title-lg font-bold text-ink">
            Explore All Projects
          </h3>
          <p className="mt-1.5 text-body text-ink-soft">
            Every project, including the three above. Filter by area, or open the details.
          </p>
        </div>
        <p className="text-small tabular-nums text-ink-muted">{allProjects.length} projects</p>
      </div>

      <div className="-mx-1 mt-6 flex items-center gap-1.5 overflow-x-auto px-1 pb-1" role="group" aria-label="Filter projects by category">
        {(['All', ...categories] as Filter[]).map((c) => (
          <button
            key={c}
            type="button"
            className="collection-filter"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
          >
            {c}
            <span className="text-caption tabular-nums opacity-70">{countFor(c)}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {filter === 'All' ? `Showing ${compact ? COMPACT : matching.length} of ${matching.length} projects` : `${matching.length} ${filter} projects`}
      </p>

      <ul className="rows mt-4">
        {matching.map((project, i) => {
          const page = projectPath(project);
          const hidden = compact && i >= COMPACT;
          return (
            <li key={project.id} hidden={hidden} className="collection-row">
              <article className="flex flex-col gap-3 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <h4 className="text-body font-bold text-ink">{project.title}</h4>
                    <StatusTag status={project.status} label={project.statusLabel} />
                    {featured.has(project.id) && <span className="text-caption font-medium text-accent">Featured above</span>}
                  </div>
                  <p className="mt-1.5 max-w-2xl text-small text-ink-soft">{project.summary}</p>
                  <p className="mt-1.5 text-caption text-ink-muted">
                    {project.categories.join(' · ')}
                    {project.role && <> · {project.role}</>}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-5 sm:pt-0.5">
                  <button
                    type="button"
                    className="collection-link"
                    aria-haspopup="dialog"
                    aria-label={`${project.title}: details`}
                    onClick={(e) => {
                      trigger.current = e.currentTarget;
                      setActive(project);
                    }}
                  >
                    Details
                  </button>
                  {page ? (
                    <Link to={page} className="collection-link" aria-label={`${project.title}: project page`}>
                      Page
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  ) : (
                    project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="collection-link"
                        aria-label={`${project.title}: open the live site in a new tab`}
                      >
                        Site
                        <ArrowRight className="h-3.5 w-3.5 -rotate-45" strokeWidth={2} aria-hidden="true" />
                      </a>
                    )
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      {filter === 'All' && allProjects.length > COMPACT && (
        <div className="collection-toggle border-t border-line/15 pt-5">
          <button
            type="button"
            className="collection-link"
            aria-expanded={expanded}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? (
              <>
                <Minus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                Show fewer
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                Show all {allProjects.length} projects
              </>
            )}
          </button>
        </div>
      )}

      <ProjectDetailDrawer project={active} onClose={close} />
    </section>
  );
}
