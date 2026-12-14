import { ArrowLeft, X } from 'lucide-react';
import githubIcon from '../../assets/icons/github.svg';
import googleIcon from '../../assets/icons/google.svg';
import appleIcon from '../../assets/icons/apple.svg';
import './Auth.css';

interface SignUpProps {
    onSwitchToSignIn?: () => void;
}

export default function SignUp({ onSwitchToSignIn }: SignUpProps) {
    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <div className="auth-header">
                    <button
                        type="button"
                        className="icon-btn"
                        aria-label="Go back"
                        onClick={onSwitchToSignIn}
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <button type="button" className="icon-btn" aria-label="Close">
                        <X size={20} />
                    </button>
                </div>

                <h1 className="auth-title">Create your account</h1>

                <form className="auth-form">
                    <input
                        type="text"
                        className="auth-input"
                        placeholder="Username"
                        aria-label="Username"
                        required
                    />
                    <input
                        type="email"
                        className="auth-input"
                        placeholder="Email"
                        aria-label="Email"
                        required
                    />
                    <input
                        type="password"
                        className="auth-input"
                        placeholder="Password"
                        aria-label="Password"
                        required
                    />
                    <input
                        type="password"
                        className="auth-input"
                        placeholder="Confirm password"
                        aria-label="Confirm password"
                        required
                    />

                    <label className="auth-consent">
                        <input type="checkbox" required />
                        <span>
                            I agree to the <a href="#terms">Terms of Service</a> and{' '}
                            <a href="#privacy">Privacy Policy</a>
                        </span>
                    </label>

                    <button type="submit" className="auth-submit-btn">
                        Sign up
                    </button>
                </form>

                <p className="auth-switch">
                    <button type="button" onClick={onSwitchToSignIn}>
                        Already have an account? Sign in here
                    </button>
                </p>

                <div className="oauth-section">
                    <p className="oauth-label">Or sign up with</p>
                    <div className="oauth-row">
                        <button type="button" className="oauth-btn" aria-label="Sign up with GitHub">
                            <img src={githubIcon} alt="" width={20} height={20} />
                        </button>
                        <button type="button" className="oauth-btn" aria-label="Sign up with Google">
                            <img src={googleIcon} alt="" width={20} height={20} />
                        </button>
                        <button type="button" className="oauth-btn" aria-label="Sign up with Apple">
                            <img src={appleIcon} alt="" width={20} height={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}