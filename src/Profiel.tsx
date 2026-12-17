// import { useState } from 'react';
import { BrowserRouter } from 'react-router-dom';
import Navbar from './Navbar';
// import heroImg from './assets/hero.png';
// import reactLogo from './assets/react.svg';
// import viteLogo from './assets/vite.svg';
import './App.css';

function App() {
	// const [count, setCount] = useState(0);

	const handleSearch = (query: string) => {
		console.log('Search query:', query);
	};

	return (
		<BrowserRouter>
			<Navbar onSearch={handleSearch} />

			
		</BrowserRouter>
	);
}

export default App;