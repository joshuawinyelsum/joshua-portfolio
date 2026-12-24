import type { Project } from '../../types';
import { MacBrowserFrame } from './MacBrowserFrame';
import { PhoneFrame } from './PhoneFrame';
import { ScreenImage } from './ScreenImage';


/** A project's card screen in the frame that suits it: browser window or phone. */
export function ProjectPreviewFrame({ project, sizes, eager = false }: { project: Project; sizes: string; eager?: boolean }) {
  const preview = project.preview;
  if (!preview) return null;
  const { screen } = preview;

  if (preview.frame === 'phone') return <PhoneFrame screen={screen} sizes={sizes} eager={eager} />;

  return (
    // The screens are captured from local builds with demo data, so the bar
    // says so rather than showing a public address the capture did not come from.
    <MacBrowserFrame address="local demo build · screenshot" ratio={screen.width / screen.height}>
      <ScreenImage screen={screen} sizes={sizes} eager={eager} />
    </MacBrowserFrame>
  );
}
