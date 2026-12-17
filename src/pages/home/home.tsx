import './video.css';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SAMPLE_VIDEOS } from '../../data/videos.ts';
import { getThumbnailFromSrc } from '../../videoThumbnail';
import type { WatchVideo } from '../../watch';

export interface HomeVideo {
	id: string | number;
	thumbnail: string;
	duration: string;
	title: string;
	views: string;
	info?: string;
}

function toHomeVideo(video: WatchVideo): HomeVideo {
	return {
		id: video.id,
		thumbnail: getThumbnailFromSrc(video.src, video.poster) ?? '',
		duration: video.duration,
		title: video.title,
		views: video.views,
		info: video.recommendationReason,
	};
}

export const homeVideos: HomeVideo[] = SAMPLE_VIDEOS.map(toHomeVideo);

type HomeProps = {
	onSelectVideo?: (video: WatchVideo) => void;
};

function createCard(video: HomeVideo, onClick: () => void) {
	const card: HTMLAnchorElement = document.createElement('a');
	card.className = 'video-card';
	card.href = `/watch/${video.id}`;

	card.innerHTML = `
		<div class="thumb">
			<img class="thumb-img" alt="" loading="lazy">
			<img class="play-button" src="/playlogoicon.png" alt="">
			<span class="duration"></span>
		</div>
		<h3></h3>
		<p></p>
	`;

	const thumbnail = card.querySelector<HTMLImageElement>('.thumb-img');
	if (thumbnail) {
		thumbnail.src = video.thumbnail;
		thumbnail.alt = video.title;
	}

	const duration = card.querySelector('.duration');
	if (duration) duration.textContent = video.duration;

	const title = card.querySelector('h3');
	if (title) title.textContent = video.title;

	const views = card.querySelector('p');
	if (views) views.textContent = video.views;

	card.addEventListener('click', (e) => {
		e.preventDefault();
		onClick();
	});

	return card;
}

function showVideos(list: HomeVideo[], onPick: (id: string | number) => void) {
	const grid = document.getElementById('video-grid');
	if (grid) {
		grid.innerHTML = '';
		list.forEach((video) => {
			grid.appendChild(createCard(video, () => onPick(video.id)));
		});
	}
}

export default function Home({ onSelectVideo }: HomeProps) {
	const navigate = useNavigate();

	useEffect(() => {
		showVideos(homeVideos, (id) => {
			const matched = SAMPLE_VIDEOS.find((item) => item.id === id);
			if (matched) {
				onSelectVideo?.(matched);
			}
			navigate(`/watch/${id}`);
		});
	}, [navigate, onSelectVideo]);

	return (
		<div>
			<div className="Title">
				<h1>Trending on MundiVeo</h1>
			</div>
			<div className="Lable">
				<p>watching is free - sign in to like, comment and follow creators.</p>
			</div>

			<div id="video-grid" className="video-grid"></div>
		</div>
	);
}