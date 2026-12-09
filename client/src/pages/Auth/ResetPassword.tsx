import React, { useState, useEffect } from 'react';

declare const URLSearchParams: new (url: string) => URLSearchParams;
import { useNavigate, Link } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import { useWhitelabel } from '../../contexts/WhitelabelContext';
import { supabase, auth, isSupabaseConfigured } from '../../lib/supabase';
import { Lock, Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react';

const ResetPassword = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const { config } = useWhitelabel();

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [validating, setValidating] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const validateResetToken = async () => {
      if (!isSupabaseConfigured()) {
        setError('Authentication service is not configured. Please contact support.');
        setValidating(false);
        return;
      }

      try {
        // Supabase password recovery uses token_hash in query params
        const queryParams = new URLSearchParams(window.location.search);
        const tokenHash = queryParams.get('token_hash');
        const type = queryParams.get('type');
        const email = queryParams.get('email'); // Get email from URL params

        // Verify this is a recovery token
        if (tokenHash && type === 'recovery') {
          // Exchange token_hash for session using verifyOtp
          // Note: email is required for OTP verification
          const { data, error } = await supabase.auth.verifyOtp({
            email: email || undefined, // Include email if present
            token_hash: tokenHash,
            type: 'recovery',
          });

          if (error) {
            console.error('OTP verification error:', error);
            setError('Invalid or expired reset link. Please request a new password reset.');
            setValidating(false);
            return;
          }

          if (data.session) {
            setValidating(false);
            return;
          }
        }

        // Fallback: Check for access_token and refresh_token in hash (legacy format)
        const hash = window.location.hash.slice(1);
        const hashParams = new URLSearchParams(hash);
        const accessToken = hashParams.get('access_token');
        const refreshToken = hashParams.get('refresh_token');

        if (accessToken && refreshToken) {
          await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          setValidating(false);
          return;
        }

        // Also check query params for tokens (some Supabase configurations)
        const queryAccessToken = queryParams.get('access_token');
        const queryRefreshToken = queryParams.get('refresh_token');

        if (queryAccessToken && queryRefreshToken) {
          await supabase.auth.setSession({
            access_token: queryAccessToken,
            refresh_token: queryRefreshToken,
          });
          setValidating(false);
          return;
        }

        // Wait for session to be established (retry with delay for race conditions)
        let session = null;
        let attempts = 0;
        const maxAttempts = 5;

        while (!session && attempts < maxAttempts) {
          const {
            data: { session: currentSession },
            error: sessionError,
          } = await auth.getSession();

          if (sessionError) {
            console.error('Session error:', sessionError);
            break;
          }

          if (currentSession) {
            session = currentSession;
            break;
          }

          // Wait 200ms before retrying
          await new Promise((resolve) => setTimeout(resolve, 200));
          attempts++;
        }

        if (!session) {
          setError('Invalid or expired reset link. Please request a new password reset.');
          setValidating(false);
          return;
        }

        setValidating(false);
      } catch (error: unknown) {
        console.error('Error validating reset token:', error);
        setError('Invalid or expired reset link. Please request a new password reset.');
        setValidating(false);
      }
    };

    validateResetToken();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isSupabaseConfigured()) {
      setError('Authentication service is not configured. Please contact support.');
      return;
    }

    // Validate passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    // Validate password strength
    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    // Check for uppercase, lowercase, and number
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);

    if (!hasUpperCase || !hasLowerCase || !hasNumber) {
      setError(
        'Password must contain at least one uppercase letter, one lowercase letter, and one number'
      );
      return;
    }

    setLoading(true);

    try {
      const { error: updateError } = await auth.updatePassword(password);

      if (updateError) {
        console.error('Error resetting password:', updateError);
        setError(updateError.message || 'An error occurred while resetting your password');
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        navigate('/auth/login');
      }, 2000);
    } catch (error: unknown) {
      console.error('Error resetting password:', error);
      setError(error.message || 'An error occurred while resetting your password');
    } finally {
      setLoading(false);
    }
  };

  if (validating) {
    return (
      <div
        className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-50'} flex items-center justify-center p-4`}
      >
        <div
          className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-2xl p-8 shadow-lg max-w-md w-full text-center`}
        >
          {!config.logoUrl && (
            <img
              src="/smartcrm-mark-animated.svg"
              alt=""
              aria-hidden="true"
              className="h-16 w-16 mx-auto mb-4"
            />
          )}
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className={`${isDark ? 'text-gray-200' : 'text-gray-700'}`}>Verifying reset link...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-50'} flex items-center justify-center p-4`}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          {!config.logoUrl && (
            <img
              src="/smartcrm-mark-animated.svg"
              alt=""
              aria-hidden="true"
              className="h-16 w-16 mx-auto mb-4"
            />
          )}
          <h1 className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
            Smart<span className="text-green-400">CRM</span>
          </h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Reset your password</p>
        </div>

        <div
          className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-2xl p-8 shadow-lg`}
        >
          {error && (
            <div
              className={`mb-4 p-3 rounded-lg ${isDark ? 'bg-red-900/20 border-red-800' : 'bg-red-50 border-red-200'} border flex items-center space-x-2`}
            >
              <AlertCircle className="h-4 w-4 text-red-500 flex-shrink-0" />
              <span className={`text-sm ${isDark ? 'text-red-400' : 'text-red-600'}`}>{error}</span>
            </div>
          )}

          {success && (
            <div
              className={`mb-4 p-3 rounded-lg ${isDark ? 'bg-green-900/20 border-green-800' : 'bg-green-50 border-green-200'} border flex items-center space-x-2`}
            >
              <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
              <span className={`text-sm ${isDark ? 'text-green-400' : 'text-green-600'}`}>
                Password updated successfully! Redirecting to sign-in...
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                className={`block text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'} mb-2`}
              >
                New Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full px-3 py-2 pl-10 pr-10 border rounded-lg ${
                    isDark
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  placeholder="Enter new password"
                  required
                  disabled={loading || success}
                  data-testid="input-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className={`absolute inset-y-0 right-0 pr-3 flex items-center ${
                    isDark
                      ? 'text-gray-400 hover:text-gray-300'
                      : 'text-gray-600 hover:text-gray-700'
                  }`}
                  disabled={loading || success}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
                Must be at least 8 characters with uppercase, lowercase, and a number
              </p>
            </div>

            <div>
              <label
                className={`block text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'} mb-2`}
              >
                Confirm New Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`w-full px-3 py-2 pl-10 border rounded-lg ${
                    isDark
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  placeholder="Confirm new password"
                  required
                  disabled={loading || success}
                  data-testid="input-confirm-password"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || success}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200"
              data-testid="button-submit"
            >
              {loading ? 'Resetting Password...' : success ? 'Password Reset!' : 'Reset Password'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Remember your password?{' '}
              <Link to="/auth/login" className="text-blue-600 hover:text-blue-500">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
