import type { Project } from '../../types';
import { liveLabel, projectPath } from '../../data/projects';
import { ScrollReveal } from '../ScrollReveal';
import { ArrowLink } from '../ui/ArrowLink';
import { Button } from '../ui/Button';
import { StatusTag } from '../ui/Tag';
import { DeviceShowcase } from './DeviceShowcase';

/**
 * One Selected Work entry. All three rows share this exact composition
 * (text beside the device showcase), so no project outweighs another; on
 * wide screens the sides alternate for rhythm.
 */
export function WorkRow({ project, index }: { project: Project; index: number }) {
  const page = projectPath(project);
  const flip = index % 2 === 1;

  return (
    <ScrollReveal className="work-row min-w-0">
      <article
        className={`group grid items-center gap-x-14 gap-y-9 py-14 lg:grid-cols-2 lg:py-20 ${flip ? 'work-row--flip' : ''}`}
        aria-labelledby={`work-${project.id}`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="work-row__index">{String(index + 1).padStart(2, '0')}</span>
            {project.specialization && (
              <p className="text-eyebrow font-semibold uppercase tracking-[0.14em] text-ink-muted">{project.specialization}</p>
            )}
          </div>

          <h3 id={`work-${project.id}`} className="mt-5 text-title-lg font-bold text-ink text-balance">
            {project.title}
          </h3>
          {project.context && <p className="mt-2 text-small text-ink-muted">{project.context}</p>}

          {project.problemShort && (
            <p className="mt-5 max-w-xl text-body text-ink">
              <span className="font-semibold">Problem. </span>
              {project.problemShort}
            </p>
          )}
          <p className="mt-3 max-w-xl text-body text-ink-soft">{project.description}</p>

          <dl className="mt-6 grid max-w-xl gap-x-8 gap-y-3 text-small sm:grid-cols-[auto_1fr]">
            {project.role && (
              <>
                <dt className="font-semibold text-ink">Role</dt>
                <dd className="text-ink-soft">{project.role}</dd>
              </>
            )}
            <dt className="font-semibold text-ink">Stack</dt>
            <dd className="text-ink-soft">{project.technologies.slice(0, 7).join(' · ')}</dd>
            <dt className="font-semibold text-ink">Status</dt>
            <dd>
              <StatusTag status={project.status} label={project.statusLabel} />
            </dd>
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            {page && (
              <Button to={page} icon="arrow" aria-label={`View project: ${project.title}`}>
                View Project
              </Button>
            )}
            {project.liveUrl && (
              <ArrowLink href={project.liveUrl} external>
                {liveLabel(project)}
              </ArrowLink>
            )}
          </div>
        </div>

        {project.showcase && (
          <div className="work-row__visual min-w-0">
            <DeviceShowcase showcase={project.showcase} title={project.title} eager={index === 0} />
          </div>
        )}
      </article>
    </ScrollReveal>
  );
}
