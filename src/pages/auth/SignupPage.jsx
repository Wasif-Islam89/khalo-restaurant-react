import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import '../../styles/pages/signup.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function evaluateStrength(val) {
  if (!val) return 0;
  let score = 0;
  if (val.length >= 8) score++;
  if (/[A-Z]/.test(val) && /[a-z]/.test(val)) score++;
  if (/[0-9]/.test(val) || /[^A-Za-z0-9]/.test(val)) score++;
  return score;
}

export default function SignupPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const { showToast } = useToast();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState({
    name: false,
    email: false,
    password: false,
    confirm: false,
    terms: false,
  });

  const timersRef = useRef([]);

  useEffect(() => {
    document.title = 'KhaLo — Sign Up';
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  const strengthScore = evaluateStrength(password);
  const strengthLabel =
    strengthScore === 0
      ? 'None'
      : strengthScore === 1
        ? 'Weak'
        : strengthScore === 2
          ? 'Medium'
          : 'Strong';
  const strengthClass =
    strengthScore === 1
      ? 'weak'
      : strengthScore === 2
        ? 'medium'
        : strengthScore >= 3
          ? 'strong'
          : '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    const nextErrors = {
      name: !trimmedName,
      email: !trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail),
      password: !password || password.length < 8,
      confirm: password !== confirmPassword,
      terms: !agreeTerms,
    };

    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    const result = register({
      fullName: trimmedName,
      email: trimmedEmail,
      password,
    });

    if (!result.ok) {
      showToast({
        type: 'error',
        title: 'Email Registered',
        desc: result.error,
      });
      return;
    }

    setIsSubmitting(true);
    const t1 = setTimeout(() => {
      showToast({
        type: 'info',
        title: 'Account created successfully!',
        desc: 'Preparing your KhaLo experience… redirecting to login shortly.',
      });

      const t2 = setTimeout(() => {
        navigate('/login');
      }, 900);
      timersRef.current.push(t2);
    }, 1000);
    timersRef.current.push(t1);
  };

  return (
    <AuthLayout
      variant="signup"
      heroTitle={
        <h1>
          What <br />
          <span className="highlight">to eat.</span>
        </h1>
      }
      heroSubtitle="Personalized mood budget & sensory food intelligence across Karachi"
    >
      <div className="signup-form-heading">
        <h2>Create your account</h2>
        <p>Join KhaLo and make deciding what to eat easier.</p>
      </div>

      <form className="signup-form" id="registrationForm" noValidate onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="fullName">Full name</label>
          <div className="input-wrap">
            <input
              id="fullName"
              name="fullName"
              placeholder="Enter your full name"
              required
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <i className="fa-regular fa-user input-icon-right" aria-hidden="true"></i>
          </div>
          <p className={`field-error${errors.name ? ' visible' : ''}`} id="nameError">
            Please enter your full name.
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email address</label>
          <div className="input-wrap">
            <input
              id="email"
              name="email"
              placeholder="Enter your email"
              required
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <i className="fa-regular fa-envelope input-icon-right" aria-hidden="true"></i>
          </div>
          <p className={`field-error${errors.email ? ' visible' : ''}`} id="emailError">
            Please provide a valid email address.
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <div className="input-wrap">
            <input
              id="password"
              name="password"
              placeholder="Create a password"
              required
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              aria-label="Toggle password visibility"
              className="input-toggle-btn"
              id="togglePassword"
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              <i
                className={showPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'}
                id="togglePasswordIcon"
                aria-hidden="true"
              ></i>
            </button>
          </div>
          <div className="strength-meter">
            <div className="strength-bars">
              <div
                className={`strength-bar${strengthScore >= 1 ? ` ${strengthClass}` : ''}`}
                id="strengthBar1"
              ></div>
              <div
                className={`strength-bar${strengthScore >= 2 ? ` ${strengthClass}` : ''}`}
                id="strengthBar2"
              ></div>
              <div
                className={`strength-bar${strengthScore >= 3 ? ` ${strengthClass}` : ''}`}
                id="strengthBar3"
              ></div>
            </div>
            <div className="strength-labels">
              <span>
                Strength:{' '}
                <span id="strengthText" className={strengthClass}>
                  {strengthLabel}
                </span>
              </span>
              <span>Min. 8 characters</span>
            </div>
          </div>
          <p className={`field-error${errors.password ? ' visible' : ''}`} id="passwordError">
            Password must be at least 8 characters.
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm password</label>
          <div className="input-wrap">
            <input
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Confirm your password"
              required
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              aria-label="Toggle confirm password visibility"
              className="input-toggle-btn"
              id="toggleConfirmPassword"
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              <i
                className={showConfirmPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'}
                id="toggleConfirmIcon"
                aria-hidden="true"
              ></i>
            </button>
          </div>
          <p className={`field-error${errors.confirm ? ' visible' : ''}`} id="confirmError">
            Passwords do not match.
          </p>
        </div>

        <div className="terms-row">
          <label className="terms-label">
            <input
              id="agreeTerms"
              name="agreeTerms"
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
            />
            <span>
              I agree to the{' '}
              <Link to="/terms-of-service" target="_blank">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link to="/privacy-policy" target="_blank">
                Privacy Policy
              </Link>
            </span>
          </label>
          <p className={`field-error${errors.terms ? ' visible' : ''}`} id="termsError">
            Please accept terms to proceed.
          </p>
        </div>

        <div>
          <button className="btn-primary" id="submitBtn" type="submit" disabled={isSubmitting}>
            <span id="submitBtnText">
              {isSubmitting ? 'Creating Account…' : 'Create Account'}
            </span>
            <i
              className={
                isSubmitting ? 'fa-solid fa-spinner spin-icon' : 'fa-solid fa-arrow-right'
              }
              id="submitBtnIcon"
              style={{ fontSize: '16px' }}
              aria-hidden="true"
            ></i>
          </button>
        </div>
      </form>

      <p className="signup-switch-prompt">
        Already have an account?{' '}
        <Link to="/login" id="loginLink">
          Log in
        </Link>
      </p>
    </AuthLayout>
  );
}
