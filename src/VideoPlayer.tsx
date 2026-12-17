import '@vidstack/react/player/styles/default/theme.css';
import '@vidstack/react/player/styles/default/layouts/video.css';

import { MediaPlayer, MediaProvider } from '@vidstack/react';
import {
	defaultLayoutIcons,
	DefaultVideoLayout,
	type DefaultLayoutIcons,
} from '@vidstack/react/player/layouts/default';

type MundiveoPlayerProps = {
	src: string;
	title: string;
	poster?: string;
};

const customPlayIcon = () => (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
		<path d="M8 5v14l11-7z" />
	</svg>
);

const customPauseIcon = () => (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
		<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
	</svg>
);

const customIcons: DefaultLayoutIcons = {
	...defaultLayoutIcons,
	PlayButton: {
		...defaultLayoutIcons.PlayButton,
		Play: customPlayIcon,
		Pause: customPauseIcon,
		Replay: customPlayIcon,
	},
};

export function MundiveoPlayer({ src, title, poster }: MundiveoPlayerProps) {
	return (
		<MediaPlayer title={title} src={src} poster={poster} playsInline>
			<MediaProvider />
			<DefaultVideoLayout icons={customIcons} />
		</MediaPlayer>
	);
}