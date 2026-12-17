import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import './App.css';
import Profile from './pages/profile/index.tsx';
import Signup from './pages/profile/signup.tsx';
import Signin from './pages/profile/signin.tsx';
import Home from './pages/profile/home.tsx';
import Watch, { type WatchVideo } from './watch.tsx';
import { getVideos } from './services/videoService.ts';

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

	const upNextVideos = activeVideo
		? videos.filter((item) => item.id !== activeVideo.id)
		: [];

	return (
		<BrowserRouter>
			<Navbar onSearch={handleSearch} />

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/signin" element={<Signin />} />
				<Route path="/signup" element={<Signup />} />
				<Route path="/profile" element={<Profile />} />
				<Route
					path="/watch"
					element={
						activeVideo ? (
							<Watch
								key={activeVideo.id}
								video={activeVideo}
								upNextVideos={upNextVideos}
								onSelectVideo={setActiveVideo}
							/>
						) : null
					}
				/>
			</Routes>
		</BrowserRouter>
	);
}

export default App;