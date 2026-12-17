// import { useState } from 'react';
import Navbar from './Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import './App.css';
import Profile from './pages/profile/index.tsx';
import Signup from './pages/profile/signup.tsx';
import Signin from './pages/profile/signin.tsx';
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

	const handleSearch = (query: string) => {
		console.log('Search query:', query);
	};

	return (
		<BrowserRouter>
			<Navbar onSearch={handleSearch} /> 

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup/>} />
		<Route path="/profile" element={<Profile />} />
      </Routes>
			
		</BrowserRouter>
	);
}

export default App;
