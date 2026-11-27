import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layout/AuthLayout';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import '../../styles/pages/forgot.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { verifyEmailForReset, resetPassword } = useAuth();
  const { showToast } = useToast();

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [verifiedEmail, setVerifiedEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [newPasswordError, setNewPasswordError] = useState('');
  const [confirmPasswordError, setConfirmPasswordError] = useState('');
  const [isResetting, setIsResetting] = useState(false);

  const emailRef = useRef(null);
  const newPasswordRef = useRef(null);
  const timersRef = useRef([]);

  useEffect(() => {
    document.title = 'KhaLo — Forgot Password';
    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
    };
  }, []);

  const handleEmailStepSubmit = (e) => {
    e.preventDefault();
    if (isVerifying) return;

    const trimmedEmail = email.trim();
    setEmailError('');

    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      showToast({
        type: 'error',
        title: 'Invalid Email',
        desc: 'Please enter a valid email address.',
      });
      emailRef.current?.focus();
      return;
    }

    const matchedUser = verifyEmailForReset(trimmedEmail);
    if (!matchedUser) {
      setEmailError('No account found with this email. Please sign up first.');
      showToast({
        type: 'error',
        title: 'Email Not Found',
        desc: 'No account found with this email address.',
      });
      return;
    }

    setVerifiedEmail(matchedUser.email);
    setIsVerifying(true);

    const t = setTimeout(() => {
      showToast({
        type: 'info',
        title: 'Account Verified',
        desc: 'Email verified! You can now set a new password.',
      });
      setIsVerifying(false);
      setStep(2);
      const focusTimer = setTimeout(() => newPasswordRef.current?.focus(), 50);
      timersRef.current.push(focusTimer);
    }, 600);
    timersRef.current.push(t);
  };

  const handlePasswordStepSubmit = (e) => {
    e.preventDefault();
    if (isResetting) return;

    let isValid = true;
    setNewPasswordError('');
    setConfirmPasswordError('');

    if (!newPassword || newPassword.length < 8) {
      setNewPasswordError('Password must be at least 8 characters.');
      isValid = false;
    }

    if (newPassword !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match.');
      isValid = false;
    }

    if (!isValid) {
      showToast({
        type: 'error',
        title: 'Validation Error',
        desc: 'Please fix the errors before proceeding.',
      });
      return;
    }

    const result = resetPassword(verifiedEmail, newPassword);
    if (!result.ok) {
      showToast({
        type: 'error',
        title: 'Error',
        desc: 'Could not find user to update. Please try again.',
      });
      return;
    }

    setIsResetting(true);

    const t1 = setTimeout(() => {
      showToast({
        type: 'info',
        title: 'Success!',
        desc: 'Password reset successfully! Redirecting to login…',
      });

      const t2 = setTimeout(() => {
        navigate('/login');
      }, 1100);
      timersRef.current.push(t2);
    }, 700);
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
        <h2 id="formHeading">
          {step === 1 ? 'Forgot your password?' : 'Create a new password'}
        </h2>
        {step === 1 && (
          <p id="formSubheading">
            Enter your registered email address and we&apos;ll help you reset your password.
          </p>
        )}
      </div>

      {/* STEP 1: Verify Email */}
      <form
        className={`auth-form${step !== 1 ? ' step-hidden' : ''}`}
        id="emailStepForm"
        noValidate
        onSubmit={handleEmailStepSubmit}
      >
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
          <p className={`field-error${emailError ? ' visible' : ''}`} id="emailError">
            {emailError || 'Please provide a valid registered email address.'}
          </p>
        </div>

        <div>
          <button
            className="btn-primary"
            id="emailSubmitBtn"
            type="submit"
            disabled={isVerifying}
          >
            <span id="emailBtnText">{isVerifying ? 'Verifying…' : 'Continue'}</span>
            {!isVerifying && (
              <i className="fa-solid fa-arrow-right" id="emailBtnIcon" aria-hidden="true"></i>
            )}
            <i
              className={`fa-solid fa-spinner spin-icon${isVerifying ? ' visible' : ''}`}
              id="emailBtnSpinner"
              aria-hidden="true"
            ></i>
          </button>
        </div>

        <p className="auth-switch-prompt">
          <Link className="link-accent" to="/login">
            Back to Login
          </Link>
        </p>
      </form>

      {/* STEP 2: Set New Password */}
      <form
        className={`auth-form${step !== 2 ? ' step-hidden' : ''}`}
        id="passwordStepForm"
        noValidate
        onSubmit={handlePasswordStepSubmit}
      >
        <div className="form-group">
          <label htmlFor="newPassword">New Password</label>
          <div className="input-wrap">
            <i className="fa-solid fa-lock input-icon-left" aria-hidden="true"></i>
            <input
              ref={newPasswordRef}
              className="has-toggle"
              id="newPassword"
              name="newPassword"
              placeholder="••••••••••••"
              required
              type={showNewPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button
              aria-label="Toggle password visibility"
              className="input-toggle-btn"
              id="toggleNewPasswordBtn"
              type="button"
              onClick={() => setShowNewPassword((prev) => !prev)}
            >
              <i
                className={showNewPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'}
                id="newPasswordEyeIcon"
                aria-hidden="true"
              ></i>
            </button>
          </div>
          <p className={`field-error${newPasswordError ? ' visible' : ''}`} id="newPasswordError">
            {newPasswordError || 'Password must be at least 8 characters.'}
          </p>
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <div className="input-wrap">
            <i className="fa-solid fa-lock input-icon-left" aria-hidden="true"></i>
            <input
              className="has-toggle"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="••••••••••••"
              required
              type={showConfirmPassword ? 'text' : 'password'}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button
              aria-label="Toggle confirm password visibility"
              className="input-toggle-btn"
              id="toggleConfirmPasswordBtn"
              type="button"
              onClick={() => setShowConfirmPassword((prev) => !prev)}
            >
              <i
                className={showConfirmPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'}
                id="confirmPasswordEyeIcon"
                aria-hidden="true"
              ></i>
            </button>
          </div>
          <p
            className={`field-error${confirmPasswordError ? ' visible' : ''}`}
            id="confirmPasswordError"
          >
            {confirmPasswordError || 'Passwords do not match.'}
          </p>
        </div>

        <div>
          <button
            className="btn-primary"
            id="passwordSubmitBtn"
            type="submit"
            disabled={isResetting}
          >
            <span id="passwordBtnText">
              {isResetting ? 'Updating Password…' : 'Reset Password'}
            </span>
            <i
              className={`fa-solid fa-spinner spin-icon${isResetting ? ' visible' : ''}`}
              id="passwordBtnSpinner"
              aria-hidden="true"
            ></i>
          </button>
        </div>

        <p className="auth-switch-prompt">
          <Link className="link-accent" to="/login">
            Back to Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
