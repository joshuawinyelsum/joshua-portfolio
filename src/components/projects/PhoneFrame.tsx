import type { DeviceScreen } from '../../types';
import { ScreenImage } from './ScreenImage';

/**
 * A restrained smartphone frame: a thin dark bezel with rounded corners
 * around a real screen at its own proportions. Flat, no perspective.
 */
export function PhoneFrame({ screen, sizes, eager = false, className = '' }: { screen: DeviceScreen; sizes: string; eager?: boolean; className?: string }) {
  return (
    <div className={`phone-frame ${className}`}>
      <div className="phone-frame__screen" style={{ aspectRatio: `${screen.width} / ${screen.height}` }}>
        <ScreenImage screen={screen} sizes={sizes} eager={eager} />
      </div>
    </div>
  );
}
