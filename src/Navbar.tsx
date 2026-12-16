import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

interface NavbarProps {
	onSearch?: (query: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
	const [isOpen, setIsOpen] = useState<boolean>(false);
	const [searchQuery, setSearchQuery] = useState<string>('');

	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const value = e.target.value;
		setSearchQuery(value);
		if (onSearch) {
			onSearch(value);
		}
	};

	const closeMenu = () => setIsOpen(false);

	return (
		<header className="navbar">
			<div className="nav-left">
				<Link to="/" className="logo-link" onClick={closeMenu}>
					<img src="/playlogoicon.png" alt="Mundiveo play icon" className="playlogoicon-img" />
					<h1 className="logo">Mundiveo</h1>
				</Link>
			
				<button
					type="button"
					className="menu-toggle"
					aria-label="Toggle navigation"
					aria-expanded={isOpen}
					aria-controls="navMenu"
					onClick={() => setIsOpen((prev) => !prev)}
				>
					{isOpen ? '✕' : '☰'}
				</button>
			</div>

			<div className={`nav-menu ${isOpen ? 'open' : ''}`} id="navMenu">
				<div className="searchbar">
					<img className="searchlogo" src="/searchlogo.png" alt="Search" />
					<input
						type="text"
						value={searchQuery}
						onChange={handleSearchChange}
						placeholder="Search videos, tags, creators..."
						aria-label="Search videos, tags, creators"
					/>
				</div>


				<div className="nav-actions">
					<Link to="/signin" className="btn-signin" onClick={closeMenu}>
						Sign in
					</Link>
					<Link to="/signup" className="btn-signup" onClick={closeMenu}>
						Sign up
					</Link>
					<Link
						to="/accessibility"
						className="icon-btn"
						aria-label="Accessibility settings"
						onClick={closeMenu}
					>
						<img src="/accessibilityicon.png" alt="Accessibility" />
					</Link>
					<Link
						to="/profile"
						className="icon-btn profile-btn"
						aria-label="User profile"
						onClick={closeMenu}
					>
						<img src="/profileicon.png" alt="Profile" />
					</Link>
				</div>
			</div>
		</header>
	);
}
