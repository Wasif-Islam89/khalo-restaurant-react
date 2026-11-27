import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import '../../styles/pages/login.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    document.title = 'KhaLo — Log In';
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  const handleGoogleMock = () => {
    showToast({
      type: 'info',
      title: 'Redirecting',
      desc: 'Connecting with Google… one moment!',
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = email.trim();

    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      showToast({
        type: 'error',
        title: 'Invalid Email',
        desc: 'Please enter a valid email address.',
      });
      emailRef.current?.focus();
      return;
    }

    if (!password) {
      showToast({
        type: 'error',
        title: 'Password Required',
        desc: 'Please enter your password.',
      });
      passwordRef.current?.focus();
      return;
    }

    const result = login(trimmedEmail, password);
    if (!result.ok) {
      showToast({
        type: 'error',
        title: 'Login Failed',
        desc: result.error,
      });
      return;
    }

    setIsSubmitting(true);

    const t1 = setTimeout(() => {
      showToast({
        type: 'info',
        title: 'Login successful!',
        desc: 'Ready to decide what to eat! Taking you to KhaLo.',
      });

      const t2 = setTimeout(() => {
        navigate('/home');
      }, 900);
      timersRef.current.push(t2);
    }, 1000);
    timersRef.current.push(t1);
  };

  return (
    <AuthLayout
      heroTitle={
        <h1>
          What <br />
          <span className="highlight">to eat.</span>
        </h1>
      }
      heroSubtitle="Personalized mood budget & sensory food intelligence across Karachi"
    >
      <div className="auth-form-heading">
        <h2>Welcome back</h2>
        <p>Log in to continue your KhaLo decision journey.</p>
      </div>

      <form className="auth-form" id="loginForm" noValidate onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <div className="input-wrap">
            <i className="fa-regular fa-envelope input-icon-left" aria-hidden="true"></i>
            <input
              ref={emailRef}
              id="email"
              name="email"
              placeholder="name@khalo.pk"
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="passwordInput">Password</label>
          <div className="input-wrap">
            <i className="fa-solid fa-lock input-icon-left" aria-hidden="true"></i>
            <input
              ref={passwordRef}
              className="has-toggle"
              id="passwordInput"
              name="password"
              placeholder="••••••••••••"
              required
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              aria-label="Toggle password visibility"
              className="input-toggle-btn"
              id="togglePasswordBtn"
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <i
                className={showPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'}
                id="passwordEyeIcon"
                aria-hidden="true"
              ></i>
            </button>
          </div>
        </div>

        <div className="form-row-between">
          <label className="checkbox-label">
            <input
              id="rememberMe"
              name="rememberMe"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            <span>Remember me</span>
          </label>
          <Link className="link-accent" to="/forgot" id="forgotPasswordLink">
            Forgot password?
          </Link>
        </div>

        <div>
          <button className="btn-primary" id="submitBtn" type="submit" disabled={isSubmitting}>
            <span id="btnText">{isSubmitting ? 'Logging in…' : 'Log In'}</span>
            <i
              className={`fa-solid fa-spinner spin-icon${isSubmitting ? ' visible' : ''}`}
              id="btnSpinner"
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </form>

      <div className="auth-divider">
        <span>or</span>
      </div>

      <button className="btn-social" id="googleLoginBtn" type="button" onClick={handleGoogleMock}>
        <svg viewBox="0 0 24 24">
          <path
            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
            fill="#4285F4"
          ></path>
          <path
            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.36 7.34 24 12 24z"
            fill="#34A853"
          ></path>
          <path
            d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.24C.45 8.16 0 9.98 0 12s.45 3.84 1.24 5.42l4.04-3.15z"
            fill="#FBBC05"
          ></path>
          <path
            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
            fill="#EA4335"
          ></path>
        </svg>
        <span>Continue with Google</span>
      </button>

      <p className="auth-switch-prompt">
        Don&apos;t have an account? <Link to="/signup">Create an account</Link>
      </p>
    </AuthLayout>
  );
}
