import type { MouseEvent } from 'react';
import type { Project } from '../../types';
import { projectPath } from '../../data/projects';
import { projectLive } from '../../data/projectMedia';
import { Button } from '../ui/Button';
import { LivePreview } from './LivePreview';
import { MacBrowserFrame } from './MacBrowserFrame';
import { ScreenImage } from './ScreenImage';

const host = (url: string) => {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
};

/**
 * One Featured Projects entry: the project in a full-width macOS window,
 * then its name and status, one line, one verified figure with the role,
 * and a way into the detail.
 *
 * The window shows the live site where the deployment allows framing; every
 * project here currently refuses it (X-Frame-Options: DENY), so each shows a
 * real screenshot from its current build, marked as such, and "Open" in the
 * bar goes to the live deployment where there is one.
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
  const name = project.cardTitle ?? project.title;
  const screen = project.preview?.screen;
  const live = projectLive[project.id];
  const publicUrl = project.liveUrl;

  const open = (e: MouseEvent<HTMLElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onOpen(project, e.currentTarget);
  };

  return (
    <article className="work-item" aria-labelledby={titleId}>
      {screen && (
        <MacBrowserFrame
          address={publicUrl ? host(publicUrl) : `${name} · staging only`}
          href={publicUrl}
          ratio={screen.width / screen.height}
        >
          {live?.embeddable ? (
            <LivePreview url={live.url} title={name} />
          ) : (
            <>
              <ScreenImage screen={screen} sizes="(min-width: 1024px) 564px, 92vw" eager={index === 0} />
              <span className="work-item__badge">Screenshot · local demo build</span>
            </>
          )}
        </MacBrowserFrame>
      )}

      <div className="work-item__head">
        <h3 id={titleId} className="work-item__name">
          <span className="work-item__number">{String(index + 1).padStart(2, '0')}</span>
          {name}
        </h3>
        {project.statusLabel && <span className="work-item__status">{project.statusLabel}</span>}
      </div>

      <p className="work-item__line">{project.cardLine ?? project.summary}</p>

      <p className="work-item__meta">
        {project.headline && (
          <>
            <strong>{project.headline.value}</strong> {project.headline.label}
          </>
        )}
        {project.headline && project.role && <span aria-hidden="true"> · </span>}
        {project.role}
      </p>

      {page && (
        <Button variant="text" href={page} onClick={open} icon="arrow" aria-haspopup="dialog" aria-label={`View project: ${name}`} className="mt-2">
          View project
        </Button>
      )}
    </article>
  );
}
