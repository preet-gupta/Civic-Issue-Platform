import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, MapPin, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { validateLogin } from '../utils/validators';

export default function LoginPage() {
  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const redirectPath = location.state?.from;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateLogin(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    setSubmitting(true);
    setFormError('');
    try {
      const user = await login(form.email, form.password);
      showToast(`Welcome back, ${user.name}!`, 'success');
      if (redirectPath) {
        navigate(redirectPath, { replace: true });
      } else {
        navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
      }
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (email, password) => {
    setForm({ email, password });
    setErrors({});
    setFormError('');
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-10rem)] max-w-5xl items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
        {/* Left brand panel */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-slate-900 via-brand-900 to-brand-800 p-10 text-white lg:col-span-5 lg:flex">
          <div>
            <div className="inline-flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                <MapPin className="h-5 w-5 text-teal-300" />
              </span>
              <span className="font-display text-lg font-extrabold">CivicPulse</span>
            </div>
            <h1 className="mt-8 font-display text-3xl font-extrabold leading-tight">
              Every report makes your city better.
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Sign in to submit civic issues, upvote neighborhood priorities, or manage municipal
              resolutions from the Admin Console.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 text-xs text-slate-200">
            <p className="font-semibold text-teal-200">Meeting 1 Note</p>
            <p className="mt-1 leading-relaxed">
              Authentication uses a mock service with localStorage right now. In Meeting 2, this
              connects to Node.js + Express + bcrypt + JWT + MongoDB.
            </p>
          </div>
        </div>

        {/* Right form panel */}
        <div className="p-6 sm:p-10 lg:col-span-7">
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            Sign in to your account
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            New to CivicPulse?{' '}
            <Link to="/signup" className="font-semibold text-brand-700 hover:underline">
              Create a citizen account
            </Link>
          </p>

          {/* Demo Account Quick Fill */}
          <div className="mt-6 rounded-2xl border border-brand-200/70 bg-brand-50/50 p-4">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-800">
              Quick Demo Credentials
            </p>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => fillDemo('citizen@civicpulse.in', 'password123')}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-xs transition hover:border-brand-400"
              >
                <User className="h-4 w-4 shrink-0 text-brand-700" />
                <div>
                  <p className="font-bold text-slate-900">Citizen Demo</p>
                  <p className="text-slate-500">citizen@civicpulse.in</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => fillDemo('admin@civicpulse.in', 'admin123')}
                className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-left text-xs transition hover:border-brand-400"
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-brand-700" />
                <div>
                  <p className="font-bold text-slate-900">Admin Demo</p>
                  <p className="text-slate-500">admin@civicpulse.in</p>
                </div>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-800">
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.email
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                  }`}
                />
              </div>
              {errors.email && <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-semibold text-slate-800">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="••••••••"
                  className={`w-full rounded-xl border bg-slate-50 py-2.5 pl-10 pr-11 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                    errors.password
                      ? 'border-rose-400 focus:ring-rose-200'
                      : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.password}</p>
              )}
            </div>

            {formError && (
              <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {formError}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-xl bg-brand-700 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800 disabled:opacity-60"
            >
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
