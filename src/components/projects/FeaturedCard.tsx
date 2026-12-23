import type { MouseEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Project } from '../../types';
import { projectPath } from '../../data/projects';
import { ProjectPreviewFrame } from './ProjectPreviewFrame';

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

  const open = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onOpen(project, e.currentTarget);
  };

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
        <h3 id={titleId} className="mt-3 text-title font-bold text-ink">
          {project.cardTitle ?? project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-small text-ink-soft">{project.cardLine ?? project.summary}</p>

        {project.keyTech && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Key technologies">
            {project.keyTech.map((tech) => (
              <li key={tech} className="feature-card__tech">
                {tech}
              </li>
            ))}
          </ul>
        )}

        {page && (
          <div className="mt-5">
            <a href={page} onClick={open} className="control control--primary" aria-haspopup="dialog" aria-label={`View project: ${project.cardTitle ?? project.title}`}>
              View project
              <ArrowRight strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </article>
  );
}
