import { PrayerMusicPlayer } from './PrayerMusicPlayer';
import { AuthModalControl } from './AuthModalControl';
import { SiteSettingsControl } from './SiteSettingsControl';

export function AppFloatingControls() {
  return (
    <div className="app-floating-controls fixed right-3 top-3 z-[60] flex items-center gap-1.5 sm:right-6 sm:gap-2">
      <AuthModalControl />
      <SiteSettingsControl />
      <PrayerMusicPlayer />
    </div>
  );
}
