import { SAMPLE_VIDEOS } from '../data/videos.ts';
import type { WatchVideo } from '../watch';

export async function getVideos(): Promise<WatchVideo[]> {
	// Replace with your API/DB endpoint later:
	// const res = await fetch('/api/videos');
	// return res.json();
	return SAMPLE_VIDEOS;
}

export async function getVideoById(id: string | number): Promise<WatchVideo | undefined> {
	// Replace with your API/DB endpoint later:
	// const res = await fetch(`/api/videos/${id}`);
	// return res.json();
	return SAMPLE_VIDEOS.find((video) => String(video.id) === String(id));
}