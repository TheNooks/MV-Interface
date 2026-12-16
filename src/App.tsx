import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import './App.css';
import Profile from './pages/profile/index.tsx';
import Signup from './pages/profile/signup.tsx';
import Signin from './pages/profile/signin.tsx';
import Home from './pages/profile/home.tsx';
import Watch, { type WatchVideo } from './watch.tsx';

const SAMPLE_VIDEOS: WatchVideo[] = [
	{
		id: 1,
		title: '2 dogs on a walk',
		src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
		poster: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=960&q=85',
		duration: '0:17',
		views: '48k views',
		uploadedAgo: 'Uploaded 1 month ago',
		likesLabel: '13k',
		commentsCount: 1450,
		creator: 'PeterJannes03',
		creatorAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80',
		recommendationReason: 'From a creator you follow',
		comments: [
			{
				id: 'c1',
				user: 'Johannnes43',
				avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80',
				text: 'This is so cute!!',
			},
		],
	},
	{
		id: 2,
		title: 'Red Panda eating plant for 3 hours',
		src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
		poster: 'https://images.unsplash.com/photo-1598439210625-5067c578f3f6?auto=format&fit=crop&w=960&q=85',
		duration: '3:00:00',
		views: '1M views',
		uploadedAgo: 'Uploaded 2 weeks ago',
		likesLabel: '84k',
		commentsCount: 3210,
		creator: 'WildlifeRelax',
		creatorAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80',
		recommendationReason: 'Because you watched wildlife videos',
		comments: [],
	},
	{
		id: 3,
		title: 'DIY pocketwatch tutorial',
		src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
		poster: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=960&q=85',
		duration: '28:45',
		views: '15k views',
		uploadedAgo: 'Uploaded 5 days ago',
		likesLabel: '1.8k',
		commentsCount: 142,
		creator: 'HorologyLab',
		creatorAvatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=120&q=80',
		recommendationReason: 'Popular with viewers of this video',
		comments: [],
	},
];

function App() {
	const [activeVideo, setActiveVideo] = useState<WatchVideo>(SAMPLE_VIDEOS[0]);

	const handleSearch = (query: string) => {
		console.log('Search query:', query);
	};

	const upNextVideos = SAMPLE_VIDEOS.filter((item) => item.id !== activeVideo.id);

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
						<Watch
							key={activeVideo.id}
							video={activeVideo}
							upNextVideos={upNextVideos}
							onSelectVideo={setActiveVideo}
						/>
					}
				/>
			</Routes>
		</BrowserRouter>
	);
}

export default App;