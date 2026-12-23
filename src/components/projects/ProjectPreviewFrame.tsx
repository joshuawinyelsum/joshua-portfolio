import type { Project } from '../../types';
import { MacBrowserFrame } from './MacBrowserFrame';
import { PhoneFrame } from './PhoneFrame';
import { ScreenImage } from './ScreenImage';

const host = (url?: string) => {
  if (!url) return undefined;
  try {
    return new URL(url).host;
  } catch {
    return undefined;
  }
};

/** A project's card screen in the frame that suits it: browser window or phone. */
export function ProjectPreviewFrame({ project, sizes, eager = false }: { project: Project; sizes: string; eager?: boolean }) {
  const preview = project.preview;
  if (!preview) return null;
  const { screen } = preview;

  if (preview.frame === 'phone') return <PhoneFrame screen={screen} sizes={sizes} eager={eager} />;

  return (
    <MacBrowserFrame address={host(project.liveUrl) ?? project.cardTitle ?? project.title} ratio={screen.width / screen.height}>
      <ScreenImage screen={screen} sizes={sizes} eager={eager} />
    </MacBrowserFrame>
  );
}
