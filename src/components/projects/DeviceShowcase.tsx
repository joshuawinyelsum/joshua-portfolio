import type { DeviceScreen, ProjectShowcase } from '../../types';
import { MacBrowserFrame } from './MacBrowserFrame';

const srcSet = (screen: DeviceScreen) => screen.widths.map((w) => `${screen.src}-${w}.webp ${w}w`).join(', ');
const largest = (screen: DeviceScreen) => `${screen.src}-${screen.widths[screen.widths.length - 1]}.webp`;

function Screen({ screen, sizes, eager }: { screen: DeviceScreen; sizes: string; eager: boolean }) {
  return (
    <img
      src={largest(screen)}
      srcSet={srcSet(screen)}
      sizes={sizes}
      width={screen.width}
      height={screen.height}
      alt={screen.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}

const PHONE_SLOTS = ['left', 'centre', 'right'] as const;

/**
 * A project's real screens in device frames: a laptop for desktop software,
 * three phones for mobile-first apps. The frames and the depth are CSS only;
 * the screens are genuine captures, resized and never edited. Each image
 * keeps its own aspect ratio inside the frame.
 */
export function DeviceShowcase({
  showcase,
  title,
  eager = false,
}: {
  showcase: ProjectShowcase;
  title: string;
  eager?: boolean;
}) {
  const { device, screens, caption } = showcase;

  return (
    <figure className={`showcase showcase--${device}`}>
      <div className="showcase__stage">
        {device === 'laptop' ? (
          <div className="showcase__scene">
            {screens[1] && (
              <div className="showcase__back">
                <MacBrowserFrame address={title} ratio={screens[1].width / screens[1].height}>
                  <Screen screen={screens[1]} sizes="(min-width: 1024px) 300px, 55vw" eager={eager} />
                </MacBrowserFrame>
              </div>
            )}
            <div className="laptop">
              <div className="laptop__lid">
                <div className="laptop__screen" style={{ aspectRatio: `${screens[0].width} / ${screens[0].height}` }}>
                  <Screen screen={screens[0]} sizes="(min-width: 1024px) 520px, 80vw" eager={eager} />
                </div>
              </div>
              <div className="laptop__base" aria-hidden="true" />
            </div>
          </div>
        ) : (
          <div className="showcase__scene">
            {screens.slice(0, 3).map((screen, i) => (
              <div key={screen.src} className={`phone phone--${PHONE_SLOTS[i]}`}>
                <div className="phone__screen" style={{ aspectRatio: `${screen.width} / ${screen.height}` }}>
                  <Screen screen={screen} sizes="(min-width: 1024px) 190px, 30vw" eager={eager} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <figcaption className="showcase__caption">{caption}</figcaption>
    </figure>
  );
}
