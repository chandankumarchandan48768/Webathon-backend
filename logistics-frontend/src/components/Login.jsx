import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Leaf, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

export default function Login({ setUser }) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ 
    email: 'chandankumarchandan48768@gmail.com',  // ✅ PRE-FILLED REAL USER
    password: 'Chandan@123'                       // ✅ PRE-FILLED REAL PASS
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [backendStatus, setBackendStatus] = useState('checking...');

  // Test backend connection
  useEffect(() => {
    fetch('http://localhost:4000/', { mode: 'no-cors' })
      .then(() => setBackendStatus('✅ LIVE'))
      .catch(() => setBackendStatus('❌ DOWN'));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      console.log('🔄 Calling AgriSakhi backend...');
      
      const response = await fetch('http://localhost:4000/api/auth/login', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
        credentials: 'include'
      });
      
      console.log('📡 Response:', response.status);
      const data = await response.json();
      console.log('📦 Data:', data);
      
      if (!response.ok) {
        throw new Error(data.error || `HTTP ${response.status}`);
      }

      // ✅ REAL AUTH SUCCESS
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      if (setUser) setUser(data.user);
      
      alert(`✅ Welcome back ${data.user.name}! 🚜`);
      console.log('🎉 AgriSakhi LOGIN SUCCESS:', data);
      
      // Redirect to dashboard
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 1000);
      
    } catch (err) {
      console.error('❌ Auth error:', err);
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-amber-400 rounded-xl flex items-center justify-center shadow">
              <Leaf className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">
              Agri<span className="text-emerald-600">Connect</span>
            </span>
          </Link>
        </div>

        {/* Card container */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
          <div className="px-6 py-5 text-center border-b border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900">Welcome Back</h2>
            <p className="text-sm text-gray-500 mt-1">Sign in to access your AgriSakhi dashboard</p>
          </div>

          <div className="p-6">
            {/* Backend Status */}
            <div className={`p-2 rounded-md text-xs mb-4 text-center font-medium ${
              backendStatus === '✅ LIVE' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 
              'bg-red-50 text-red-800 border border-red-200'
            }`}>
              {backendStatus} | Port 4000
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email address <span className="text-emerald-600">✅ Pre-filled</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-11 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all"
                    placeholder="chandankumarchandan48768@gmail.com"
                    autoComplete="email"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="password" className="text-sm font-medium text-gray-700">
                    Password <span className="text-emerald-600">✅ Pre-filled</span>
                  </label>
                  <Link to="/forgot-password" className="text-sm text-emerald-600 hover:underline">
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full pl-11 pr-11 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:border-emerald-500 transition-all"
                    placeholder="Chandan@123"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 p-1"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-800 font-medium">❌ {error}</p>
                </div>
              )}

              {/* Submit */}
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-300 disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200"
                >
                  {isSubmitting ? (
                    <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                      <rcle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" className="opacity-30" />
                      <path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" stroke="currentColor" strokeWidth="3" className="opacity-90" />
                    </svg>
                  ) : null}
                  <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>
                  {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Don't have an account?{" "}
                <Link to="/register" className="text-emerald-600 font-medium hover:underline">
                  Create one
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-xs mt-6">
          By signing in, you agree to our{" "}
          <Link to="/terms" className="text-emerald-600 hover:underline">Terms</Link>{" "}
          and{" "}
          <Link to="/privacy" className="text-emerald-600 hover:underline">Privacy Policy</Link>.
        </p>

        {/* Debug Info */}
        <div className="mt-4 p-3 bg-gray-50 border rounded-lg text-xs">
          <p><strong>Backend:</strong> {backendStatus}</p>
          <p><strong>Token:</strong> {localStorage.getItem('token') ? '✅ Saved' : 'Empty'}</p>
        </div>
      </div>
    </div>
  );
}
