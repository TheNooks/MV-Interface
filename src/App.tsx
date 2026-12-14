import { useState } from 'react';
import SignIn from './components/auth/SignIn';
import SignUp from './components/auth/SignUp';

export default function App() {
	const [view, setView] = useState<'signin' | 'signup'>('signin');

	return view === 'signin' ? (
		<SignIn onSwitchToSignUp={() => setView('signup')} />
	) : (
		<SignUp onSwitchToSignIn={() => setView('signin')} />
	);
}