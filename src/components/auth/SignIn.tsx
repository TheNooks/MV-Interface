import { type FormEvent, useState } from 'react';
import { ArrowLeft, X } from 'lucide-react';
import githubIcon from '../../assets/icons/github.svg';
import googleIcon from '../../assets/icons/google.svg';
import appleIcon from '../../assets/icons/apple.svg';
import './Auth.css';

interface SignInProps {
	onSwitchToSignUp?: () => void;
	onBack?: () => void;
	onClose?: () => void;
}

export default function SignIn({ onSwitchToSignUp, onBack, onClose }: SignInProps) {
	const [identifier, setIdentifier] = useState('');
	const [password, setPassword] = useState('');

	function handleSubmit(e: FormEvent<HTMLFormElement>) {
		e.preventDefault();
		console.log('Sign in attempt:', { identifier, password });
	}

	function handleOAuth(provider: 'github' | 'google' | 'apple') {
		console.log('OAuth provider selected:', provider);
	}

	return (
		<div className="auth-wrapper">
			<div className="auth-card">
				<div className="auth-header">
					<button
						type="button"
						className="icon-btn"
						aria-label="Go back"
						onClick={onBack}
					>
						<ArrowLeft size={20} />
					</button>
					<button
						type="button"
						className="icon-btn"
						aria-label="Close"
						onClick={onClose}
					>
						<X size={20} />
					</button>
				</div>

				<h1 className="auth-title">Sign in with email or username</h1>

				<form className="auth-form" onSubmit={handleSubmit}>
					<input
						type="text"
						className="auth-input"
						placeholder="Email or username"
						aria-label="Email or username"
						value={identifier}
						onChange={(e) => setIdentifier(e.target.value)}
						required
					/>
					<input
						type="password"
						className="auth-input"
						placeholder="Password"
						aria-label="Password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						required
					/>
					<a href="#forgot" className="auth-forgot">
						Forgot password?
					</a>
					<button type="submit" className="auth-submit-btn">
						Sign in
					</button>
				</form>

				<p className="auth-switch">
					<button type="button" onClick={onSwitchToSignUp}>
						No account? Make one here
					</button>
				</p>

				<div className="oauth-section">
					<p className="oauth-label">Or sign in with</p>
					<div className="oauth-row">
						<button
							type="button"
							className="oauth-btn"
							aria-label="Sign in with GitHub"
							onClick={() => handleOAuth('github')}
						>
							<img src={githubIcon} alt="" width={20} height={20} />
						</button>
						<button
							type="button"
							className="oauth-btn"
							aria-label="Sign in with Google"
							onClick={() => handleOAuth('google')}
						>
							<img src={googleIcon} alt="" width={20} height={20} />
						</button>
						<button
							type="button"
							className="oauth-btn"
							aria-label="Sign in with Apple"
							onClick={() => handleOAuth('apple')}
						>
							<img src={appleIcon} alt="" width={20} height={20} />
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}