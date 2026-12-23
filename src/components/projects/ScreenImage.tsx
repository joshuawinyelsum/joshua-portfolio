import type { DeviceScreen } from '../../types';

/** A real captured screen as a responsive WebP image, at its own proportions. */
export function ScreenImage({ screen, sizes, eager = false }: { screen: DeviceScreen; sizes: string; eager?: boolean }) {
  const largest = screen.widths[screen.widths.length - 1];
  return (
    <img
      src={`${screen.src}-${largest}.webp`}
      srcSet={screen.widths.map((w) => `${screen.src}-${w}.webp ${w}w`).join(', ')}
      sizes={sizes}
      width={screen.width}
      height={screen.height}
      alt={screen.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
