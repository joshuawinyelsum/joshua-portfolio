import type { ReactNode } from 'react';
import { Lock } from 'lucide-react';
import type { Project } from '../../types';
import { liveLabel, projectPath } from '../../data/projects';
import { ArrowLink } from '../ui/ArrowLink';
import { StatusTag, Tag } from '../ui/Tag';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="text-eyebrow font-semibold uppercase tracking-[0.14em] text-ink-muted">{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function Points({ items, tone = 'lavender' }: { items: string[]; tone?: 'lavender' | 'positive' | 'muted' }) {
  const dot = tone === 'positive' ? 'bg-positive' : tone === 'muted' ? 'bg-ink-muted/40' : 'bg-lavender';
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-small text-ink-soft">
          <span className={`mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full ${dot}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * The structured project detail: overview, problem, purpose, what it does,
 * my contribution, architecture, technologies, decisions, limitations,
 * verified results and links. One implementation, used by the collection's
 * drawer and by project pages that have no long-form case study. Sections
 * without content are left out rather than padded.
 */
export function ProjectDetailBody({
  project,
  headingId,
  headingLevel = 'h2',
  showPageLink = true,
  onNavigate,
  media,
}: {
  project: Project;
  headingId?: string;
  headingLevel?: 'h1' | 'h2';
  /** Show the link to the project's own page (off on that page itself). */
  showPageLink?: boolean;
  onNavigate?: () => void;
  /** Optional visual placed between the header and the details. */
  media?: ReactNode;
}) {
  const Heading = headingLevel;
  const d = project.detail;
  const page = projectPath(project);

  return (
    <div className="space-y-9">
      <header>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-eyebrow font-semibold uppercase tracking-[0.14em] text-ink-muted">
            {project.categories.join(' · ')}
          </p>
          <StatusTag status={project.status} label={project.statusLabel} />
        </div>
        <Heading id={headingId} className="mt-4 text-headline font-bold text-ink text-balance">
          {project.title}
        </Heading>
        <p className="mt-2 text-body font-medium text-ink-muted">{project.subtitle}</p>
        {project.context && <p className="mt-2 text-small text-ink-muted">{project.context}</p>}

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1">
          {showPageLink && page && (
            <ArrowLink to={page} onClick={onNavigate}>
              Full project page
            </ArrowLink>
          )}
          {project.liveUrl && (
            <ArrowLink href={project.liveUrl} external>
              {liveLabel(project)}
            </ArrowLink>
          )}
          {project.repoUrl && (
            <ArrowLink href={project.repoUrl} external>
              Source code
            </ArrowLink>
          )}
          {project.isPrivateRepo && !project.repoUrl && (
            <Tag className="px-2.5 py-1">
              <Lock className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
              Source private
            </Tag>
          )}
        </div>
      </header>

      {media}

      <Block title="Overview">
        <p className="text-body text-ink-soft">{project.description}</p>
      </Block>

      {project.problem && (
        <Block title="Problem">
          <p className="text-body text-ink-soft">{project.problem}</p>
        </Block>
      )}

      {d?.purpose && (
        <Block title="Why it exists">
          <p className="text-body text-ink-soft">{d.purpose}</p>
        </Block>
      )}

      {(d?.does ?? project.capabilities) && (
        <Block title="What it does">
          <Points items={d?.does ?? project.capabilities ?? []} />
        </Block>
      )}

      {(project.role || d?.contribution) && (
        <Block title="My contribution">
          {project.role && <p className="mb-3 text-small font-semibold text-ink">{project.role}</p>}
          {d?.contribution && <Points items={d.contribution} />}
        </Block>
      )}

      {(d?.architecture || project.system) && (
        <Block title="Architecture">
          {d?.architecture && (
            <p className="rounded-control border border-line/10 bg-surface-sunken p-3.5 font-mono text-caption leading-relaxed text-ink">
              {d.architecture}
            </p>
          )}
          {project.system && <p className={`text-small text-ink-soft ${d?.architecture ? 'mt-3' : ''}`}>{project.system}</p>}
        </Block>
      )}

      <Block title="Technologies">
        <ul className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <li key={tech}>
              <Tag tone="surface">{tech}</Tag>
            </li>
          ))}
        </ul>
      </Block>

      {d?.decisions && (
        <Block title="Engineering decisions">
          <Points items={d.decisions} />
        </Block>
      )}

      {d?.limitations && (
        <Block title="Limitations">
          <Points items={d.limitations} tone="muted" />
        </Block>
      )}

      {(d?.evidence || project.scaleStatement) && (
        <Block title="Verified results">
          {d?.evidence ? <Points items={d.evidence} tone="positive" /> : <p className="text-small text-ink-soft">{project.scaleStatement}</p>}
        </Block>
      )}
    </div>
  );
}
