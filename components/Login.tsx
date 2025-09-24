import React, { useState, FormEvent } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { APP_NAME, GoldBarIcon } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

type AuthMode = 'login' | 'register';

const Login: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, register } = useAuth();
  const { t } = useLanguage();

  const validatePassword = () => {
    if (password.length < 8) {
      setError(t('passwordPolicyError'));
      return false;
    }
    if (!/^[a-zA-Z0-9]+$/.test(password)) {
      setError(t('passwordPolicyError'));
      return false;
    }
    if (mode === 'register' && password !== confirmPassword) {
      setError(t('passwordMismatchError'));
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register' && !validatePassword()) {
      return;
    }
    
    setIsLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register(email, password);
      }
    } catch (err: any) {
      setError(t(err.message) || t('notificationErrorGeneral'));
    } finally {
      setIsLoading(false);
    }
  };
  
  const switchMode = () => {
    setError('');
    setPassword('');
    setConfirmPassword('');
    setMode(prevMode => (prevMode === 'login' ? 'register' : 'login'));
  };

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center text-white p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <GoldBarIcon className="w-16 h-16 text-amber-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold tracking-tight text-white">{t(mode === 'login' ? 'loginTitle' : 'createAccountTitle')}</h1>
          <p className="text-amber-400 mt-2">{t('loginDesc')}</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-xl p-8 shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                {t('emailLabel')}
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="user@cryptoro.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-300">
                {t('passwordLabel')}
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={mode === 'login' ? "current-password" : "new-password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="********"
                />
              </div>
            </div>
            
            {mode === 'register' && (
              <div>
                <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-300">
                  {t('confirmPasswordLabel')}
                </label>
                <div className="mt-1">
                  <input
                    id="confirm-password"
                    name="confirm-password"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="********"
                  />
                </div>
              </div>
            )}
            
            {error && <p className="text-sm text-red-400 text-center">{error}</p>}

            <div>
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-gray-900 bg-amber-500 hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-amber-500 transition duration-200 disabled:bg-gray-600 disabled:cursor-not-allowed"
              >
                {isLoading ? t('loading') : t(mode === 'login' ? 'loginButton' : 'createAccountButton')}
              </button>
            </div>
          </form>
           <p className="mt-6 text-center text-sm text-gray-400">
              {t(mode === 'login' ? 'noAccountPrompt' : 'alreadyHaveAccountPrompt')}{' '}
              <button onClick={switchMode} className="font-semibold text-amber-400 hover:text-amber-300">
                {t(mode === 'login' ? 'createAccount' : 'switchToLogin')}
              </button>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;