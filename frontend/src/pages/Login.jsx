import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Eye, EyeOff, Sparkles, LogIn, Zap, ShieldCheck, LineChart, Mail, Lock } from 'lucide-react';
import LoadingSpinner from '../components/LoadingSpinner';

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setError('');
      await login(data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed. Try admin@admin.com / admin');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-[#EEF2FF] dark:bg-[#0B0E14] p-4 md:p-6 font-sans overflow-hidden">
      <div className="w-full max-w-6xl h-full max-h-[820px] bg-white dark:bg-[#111318] rounded-[28px] shadow-2xl dark:shadow-black/40 overflow-hidden flex flex-col lg:flex-row border border-white/60 dark:border-white/5">

        {/* ── Left Panel ── */}
        <div className="hidden lg:flex w-full lg:w-[45%] bg-gradient-to-br from-[#EEF2FF] to-[#E0E9FF] dark:from-blue-950/30 dark:to-indigo-950/20 p-10 xl:p-14 flex-col relative overflow-hidden">
          {/* decorative blobs */}
          <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full bg-blue-200/40 dark:bg-blue-500/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -right-10 w-80 h-80 rounded-full bg-indigo-200/40 dark:bg-indigo-500/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col h-full">
            {/* Logo */}
            <div className="inline-flex items-center justify-center h-11 w-11 rounded-2xl bg-blue-600 shadow-lg shadow-blue-600/30 mb-7">
              <Sparkles className="h-6 w-6 text-white" />
            </div>

            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white leading-tight mb-3">
              Welcome back to{' '}
              <span className="text-blue-600 dark:text-blue-400">Multi-Agent Platform</span>
            </h1>
            <p className="text-[14px] text-gray-500 dark:text-gray-400 mb-5 leading-relaxed">
              Sign in to your account and continue building with intelligent agents working for you.
            </p>

            <div className="space-y-3">
              {[
                { icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-50 dark:bg-yellow-500/10', title: 'Smart Collaboration', desc: 'Multiple AI agents working together seamlessly' },
                { icon: ShieldCheck, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-500/10', title: 'Secure & Reliable', desc: 'Enterprise-grade security for your data' },
                { icon: LineChart, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-500/10', title: 'Powerful Analytics', desc: 'Real-time insights and performance tracking' },
              ].map(({ icon: Icon, color, bg, title, desc }) => (
                <div key={title} className="flex items-center bg-white/60 dark:bg-white/5 backdrop-blur-sm rounded-xl p-3 border border-white/80 dark:border-white/5 shadow-sm">
                  <div className={`flex-shrink-0 h-10 w-10 rounded-xl ${bg} flex items-center justify-center mr-3`}>
                    <Icon className={`h-5 w-5 ${color}`} />
                  </div>
                  <div>
                    <p className="text-[14px] font-bold text-gray-900 dark:text-white">{title}</p>
                    <p className="text-[12px] text-gray-500 dark:text-gray-400 mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Robot illustration */}
            <div className="flex-1 flex items-end justify-center mt-4">
              <img
                src="/robot-illustration.png"
                alt="AI Robot"
                className="w-full max-w-[260px] object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>

        {/* ── Right Panel ── */}
        <div className="w-full lg:w-[55%] p-8 lg:p-12 xl:p-14 flex flex-col justify-center bg-white dark:bg-[#111318] overflow-y-auto">
          <div className="max-w-[440px] w-full mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-[30px] font-extrabold text-gray-900 dark:text-white tracking-tight">Sign In to Your Account</h2>
              <p className="text-[14px] text-gray-500 dark:text-gray-400 mt-2">Enter your credentials to access your AI agents</p>
            </div>

            {error && (
              <div className="mb-5 p-4 rounded-2xl bg-red-50 dark:bg-red-500/10 text-red-600 dark:text-red-400 text-[13px] font-medium border border-red-100 dark:border-red-500/20 flex items-start">
                <span className="shrink-0 mr-2.5 mt-0.5 h-5 w-5 rounded-full bg-red-100 dark:bg-red-500/20 flex items-center justify-center font-bold">!</span>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Email */}
              <div>
                <label className="block text-[13px] font-semibold text-gray-700 dark:text-gray-300 mb-1.5">Email address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail className="h-[18px] w-[18px] text-blue-500" />
                  </div>
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email address' },
                    })}
                    type="email"
                    placeholder="admin@admin.com"
                    autoComplete="email"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-black/20 text-gray-900 dark:text-white text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all placeholder:text-gray-400"
                  />
                </div>
                {errors.email && <p className="mt-1.5 text-[12px] text-red-500">{errors.email.message}</p>}
              </div>

              {/* Password */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[13px] font-semibold text-gray-700 dark:text-gray-300">Password</label>
                  <a href="#" className="text-[12px] font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 transition-colors">Forgot password?</a>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock className="h-[18px] w-[18px] text-blue-500" />
                  </div>
                  <input
                    {...register('password', { required: 'Password is required' })}
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full pl-11 pr-11 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-black/20 text-gray-900 dark:text-white text-[15px] focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all placeholder:text-gray-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && <p className="mt-1.5 text-[12px] text-red-500">{errors.password.message}</p>}
              </div>

              {/* Remember me */}
              <div className="flex items-center">
                <input
                  {...register('remember')}
                  id="remember"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 dark:border-white/20 text-blue-600 focus:ring-blue-500 dark:bg-black/20 cursor-pointer"
                />
                <label htmlFor="remember" className="ml-2.5 text-[13px] text-gray-600 dark:text-gray-400 cursor-pointer select-none">
                  Remember me for 30 days
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-[15px] font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-md shadow-blue-600/20 mt-2"
              >
                {loading ? <LoadingSpinner size="sm" /> : <LogIn className="h-5 w-5" />}
                {loading ? 'Signing in…' : 'Sign In'}
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
              <span className="text-[13px] text-gray-400">or</span>
              <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
            </div>

            {/* OAuth buttons */}
            <div className="space-y-3">
              <button type="button" className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors text-[14px] font-semibold text-gray-700 dark:text-gray-200">
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>
              <button type="button" className="w-full flex items-center justify-center gap-3 py-3 rounded-xl border border-gray-200 dark:border-white/10 bg-white dark:bg-white/5 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors text-[14px] font-semibold text-gray-700 dark:text-gray-200">
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.15 2.67.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.81 1.96-1.89 3.33-2.53 4.08zM12.03 7.25C11.83 4.4 14.28 2 16.92 2c.28 3.16-2.51 5.43-4.89 5.25z"/>
                </svg>
                Continue with Apple
              </button>
            </div>

            <p className="mt-7 text-center text-[14px] text-gray-500 dark:text-gray-400">
              Don't have an account?{' '}
              <Link to="/register" className="font-bold text-blue-600 hover:text-blue-500 dark:text-blue-400 transition-colors">
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
