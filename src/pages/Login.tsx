import { useState } from 'react';
import { loginWithUSN } from '../lib/auth';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

interface LoginProps {
  onLoginSuccess: (studentId: string) => void;
  onRegisterClick: () => void;
  onForgotPasswordClick: () => void;
}

export default function Login({ onLoginSuccess, onRegisterClick, onForgotPasswordClick }: LoginProps) {
  const [usn, setUsn] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    await performLogin(usn, password);
  };

  const performLogin = async (usnValue: string, passwordValue: string) => {
    setLoading(true);

    if (!usnValue.trim() || !passwordValue.trim()) {
      setError('Please enter both USN and password');
      setLoading(false);
      return;
    }

    const { student, error: authError } = await loginWithUSN(usnValue, passwordValue);

    if (authError) {
      setError(authError);
      setLoading(false);
      return;
    }

    if (student) {
      onLoginSuccess(student.id);
    } else {
      setError('Login failed. Please try again.');
    }
    setLoading(false);
  };

  const handleDemoLogin = () => {
    performLogin('DEMO001', 'Demo123456');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-12 text-white">
          <h1 className="text-3xl font-bold mb-2">Bus Tracker</h1>
          <p className="text-blue-100">College Transportation System</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              University Serial Number (USN)
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={usn}
                onChange={(e) => setUsn(e.target.value)}
                placeholder="Enter your USN"
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-10 pr-12 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            disabled={loading}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Demo Login (DEMO001)
          </button>

          <div className="space-y-3">
            <button
              type="button"
              onClick={onRegisterClick}
              className="w-full border border-gray-300 text-gray-700 font-semibold py-2.5 rounded-lg hover:bg-gray-50 transition"
            >
              Create New Account
            </button>

            <button
              type="button"
              onClick={onForgotPasswordClick}
              className="w-full text-indigo-600 font-semibold py-2.5 rounded-lg hover:bg-indigo-50 transition"
            >
              Forgot Password?
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
