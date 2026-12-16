import '@vidstack/react/player/styles/default/theme.css';
import '@vidstack/react/player/styles/default/layouts/video.css';

import { MediaPlayer, MediaProvider } from '@vidstack/react';
import { defaultLayoutIcons, DefaultVideoLayout } from '@vidstack/react/player/layouts/default';

type MundiveoPlayerProps = {
  src: string;
  title: string;
  poster?: string;
};

export function MundiveoPlayer({ src, title, poster }: MundiveoPlayerProps) {
  return (
    <MediaPlayer title={title} src={src} poster={poster} playsInline>
      <MediaProvider />
      <DefaultVideoLayout icons={defaultLayoutIcons} />
    </MediaPlayer>
  );
}