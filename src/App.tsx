<<<<<<< HEAD
import { useEffect, useState } from 'react';
=======
// import { useState } from 'react';
import Navbar from './Navbar';
>>>>>>> origin/dev
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './Navbar';
import './App.css';
import Profile from './pages/profile/index.tsx';
import Signup from './pages/profile/signup.tsx';
import Signin from './pages/profile/signin.tsx';
<<<<<<< HEAD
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
=======
import Home from './pages/home/home.tsx';

// function Home() {
//   return <h1>Home Page</h1>;
// }

// function About() {
//   return <h1>About Page</h1>;
// }

// function Contact() {
//   return <h1>Contact Page</h1>;
// }

// function Profile() {
// 	return (
// 		<div>
// 	<h1>Rosa</h1>
// 	blabla
// 	</div>
// 	)
// }

function App() {
	//  const [count, setCount] = useState(0);
>>>>>>> origin/dev

	const handleSearch = (query: string) => {
		console.log('Search query:', query);
	};

	const upNextVideos = activeVideo
		? videos.filter((item) => item.id !== activeVideo.id)
		: [];

	return (
		<BrowserRouter>
			<Navbar onSearch={handleSearch} />

<<<<<<< HEAD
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
=======
      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup/>} />
		<Route path="/profile" element={<Profile />} />
      </Routes>
			
>>>>>>> origin/dev
		</BrowserRouter>
	);
}

export default App;