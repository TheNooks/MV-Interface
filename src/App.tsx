import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import Navbar from './Navbar';
import './App.css';
import Profile from './pages/profile/index.tsx';
import Signup from './pages/profile/signup.tsx';
import Signin from './pages/profile/signin.tsx';
import Home from './pages/home/home.tsx';
import Watch, { type WatchVideo } from './watch.tsx';
import { getVideos } from './services/videoService.ts';

function WatchRoute({
	videos,
	activeVideo,
	onSelectVideo,
}: {
	videos: WatchVideo[];
	activeVideo: WatchVideo | null;
	onSelectVideo: (video: WatchVideo) => void;
}) {
	const { id } = useParams();
	const navigate = useNavigate();

	const matchedVideo =
		(id ? videos.find((item) => String(item.id) === id) : undefined) ??
		activeVideo ??
		videos[0] ??
		null;

	if (!matchedVideo) return null;

	const upNextVideos = videos.filter((item) => item.id !== matchedVideo.id);

	return (
		<Watch
			key={matchedVideo.id}
			video={matchedVideo}
			upNextVideos={upNextVideos}
			onSelectVideo={(selected) => {
				onSelectVideo(selected);
				navigate(`/watch/${selected.id}`);
			}}
		/>
	);
}

function App() {
	const [videos, setVideos] = useState<WatchVideo[]>([]);
	const [activeVideo, setActiveVideo] = useState<WatchVideo | null>(null);

	useEffect(() => {
		getVideos().then((list) => {
			setVideos(list);
			setActiveVideo((prev) => prev ?? list[0] ?? null);
		});
	}, []);

	const handleSearch = (query: string) => {
		console.log('Search query:', query);
	};

	return (
		<BrowserRouter>
			<Navbar onSearch={handleSearch} />

			<Routes>
				<Route path="/" element={<Home onSelectVideo={setActiveVideo} />} />
				<Route path="/signin" element={<Signin />} />
				<Route path="/signup" element={<Signup />} />
				<Route path="/profile" element={<Profile />} />
				<Route
					path="/watch"
					element={
						<WatchRoute
							videos={videos}
							activeVideo={activeVideo}
							onSelectVideo={setActiveVideo}
						/>
					}
				/>
				<Route
					path="/watch/:id"
					element={
						<WatchRoute
							videos={videos}
							activeVideo={activeVideo}
							onSelectVideo={setActiveVideo}
						/>
					}
				/>
			</Routes>
		</BrowserRouter>
	);
}

export default App;