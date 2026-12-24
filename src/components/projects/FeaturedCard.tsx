import type { MouseEvent } from 'react';
import type { Project } from '../../types';
import { projectPath } from '../../data/projects';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';
import { Button } from '../ui/Button';

/**
 * One Featured Projects card: the real screen in its frame beside a number,
 * a category, the name, one or two lines, three technologies and one action.
 * The action is a real link to the project page; with JavaScript it opens
 * the detail drawer in place instead, so the reader keeps their position.
 */
export function FeaturedCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (project: Project, trigger: HTMLElement) => void;
}) {
  const page = projectPath(project);
  const titleId = `featured-${project.id}`;

  const open = (e: MouseEvent<HTMLElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onOpen(project, e.currentTarget);
  };

  const name = project.cardTitle ?? project.title;

  return (
    <article className="feature-card" aria-labelledby={titleId}>
      <div className={`feature-card__visual ${project.preview?.frame === 'phone' ? 'feature-card__visual--phone' : ''}`}>
        <ProjectPreviewFrame project={project} sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw" eager={index === 0} />
      </div>

      <div className="feature-card__body">
        <p className="feature-card__meta">
          <span className="feature-card__number">{String(index + 1).padStart(2, '0')}</span>
          <span>{project.cardCategory ?? project.category}</span>
        </p>

        <div className="mt-2.5 flex items-baseline justify-between gap-3">
          <h3 id={titleId} className="text-title font-bold text-ink">
            {name}
          </h3>
          {project.statusLabel && <span className="feature-card__status">{project.statusLabel}</span>}
        </div>

        {project.cardProblem && <p className="mt-2 text-small font-medium text-ink">{project.cardProblem}</p>}
        <p className="mt-1 text-small text-ink-soft">{project.cardLine ?? project.summary}</p>

        <dl className="feature-card__facts">
          {project.headline && (
            <div>
              <dt>Evidence</dt>
              <dd>
                <strong>{project.headline.value}</strong> {project.headline.label}
              </dd>
            </div>
          )}
          {project.role && (
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
          )}
        </dl>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
          {project.keyTech && <p className="feature-card__tech">{project.keyTech.join(' · ')}</p>}
          {page && (
            <Button href={page} onClick={open} variant="primary" size="sm" icon="arrow" aria-haspopup="dialog" aria-label={`View project: ${name}`}>
              View project
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}