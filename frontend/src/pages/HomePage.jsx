import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  CheckCircle2,
  ClipboardList,
  Droplets,
  Hammer,
  Lightbulb,
  MapPin,
  ShieldCheck,
  Sparkles,
  Trash2,
  Waves,
} from 'lucide-react';
import { issueService } from '../services/issueService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ISSUE_CATEGORIES } from '../utils/constants';
import IssueCard from '../components/issues/IssueCard';

const CATEGORY_ICONS = {
  'Roads & Potholes': Hammer,
  'Water Supply': Droplets,
  'Streetlight / Electricity': Lightbulb,
  'Garbage & Sanitation': Trash2,
  Drainage: Waves,
  Other: MapPin,
};

export default function HomePage() {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ total: 0, resolved: 0, inProgress: 0, totalUpvotes: 0 });
  const [recentIssues, setRecentIssues] = useState([]);

  const loadData = async () => {
    const [statData, issues] = await Promise.all([
      issueService.getStats(),
      issueService.getAll({ sort: 'upvotes' }),
    ]);
    setStats(statData);
    setRecentIssues(issues.slice(0, 3));
  };

  useEffect(() => {
    let active = true;
    Promise.all([
      issueService.getStats(),
      issueService.getAll({ sort: 'upvotes' }),
    ]).then(([statData, issues]) => {
      if (!active) return;
      setStats(statData);
      setRecentIssues(issues.slice(0, 3));
    });
    return () => {
      active = false;
    };
  }, []);

  const handleUpvote = async (issueId) => {
    if (!isAuthenticated) {
      showToast('Please log in to upvote civic issues.', 'info');
      navigate('/login');
      return;
    }
    try {
      await issueService.toggleUpvote(issueId, user._id);
      await loadData();
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-900 via-brand-900 to-slate-900 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #2dd4bf 0, transparent 40%), radial-gradient(circle at 80% 70%, #0ea5e9 0, transparent 42%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-3.5 py-1 text-xs font-semibold text-teal-200">
                <Sparkles className="h-3.5 w-3.5" />
                Transparent Civic Governance
              </span>

              <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Spot a civic issue?
                <span className="block text-teal-300">Report it. Track it. Fix it.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                CivicPulse connects residents directly with municipal departments. Pin potholes,
                water leaks, broken streetlights, or sanitation issues in under a minute—and watch
                every update until resolution.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/report"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-teal-900/30 transition hover:bg-teal-300"
                >
                  Report an Issue
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/issues"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
                >
                  Explore Public Feed
                </Link>
              </div>
            </div>

            {/* Live Impact Snapshot Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-200">
                    City Pulse Snapshot
                  </h2>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" />
                    Live
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-3xl font-extrabold tabular-nums text-white">{stats.total}</p>
                    <p className="mt-1 text-xs text-slate-300">Total Reports</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-3xl font-extrabold tabular-nums text-emerald-300">
                      {stats.resolved}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">Resolved</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-3xl font-extrabold tabular-nums text-sky-300">
                      {stats.inProgress}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">In Progress</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4">
                    <p className="text-3xl font-extrabold tabular-nums text-amber-300">
                      {stats.totalUpvotes}
                    </p>
                    <p className="mt-1 text-xs text-slate-300">Citizen Upvotes</p>
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-300">
                  Demo tip: Sign in as Citizen or Admin on the Login page to test reporting,
                  upvoting, and live status workflows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Simple 3-Step Workflow
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold text-slate-900">
            How CivicPulse Works
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              step: '01',
              icon: Camera,
              title: 'Capture & Pin the Issue',
              desc: 'Select a category, attach photo evidence, add a short description, and drop an exact pin on the map.',
            },
            {
              step: '02',
              icon: ClipboardList,
              title: 'Municipal Review & Dispatch',
              desc: 'Citizens upvote priority problems while admins verify reports and assign the responsible department.',
            },
            {
              step: '03',
              icon: CheckCircle2,
              title: 'Track Until Verified Fix',
              desc: 'Follow every timestamped status change—from Reported to In Progress to Resolved with proof.',
            },
          ].map(({ step, icon: Icon, title, desc }) => (
            <div
              key={step}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-brand-200 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-2xl font-extrabold text-slate-200">{step}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Browse by Category */}
      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
                Categories
              </p>
              <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Browse Issues by Department
              </h2>
            </div>
            <Link
              to="/issues"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
            >
              View all issues
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {ISSUE_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category] || MapPin;
              return (
                <Link
                  key={category}
                  to={`/issues?category=${encodeURIComponent(category)}`}
                  className="group flex flex-col items-center rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center transition hover:border-brand-300 hover:bg-brand-50"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-700 shadow-xs transition group-hover:bg-brand-700 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="mt-3 text-xs font-semibold text-slate-800">{category}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Top Upvoted Issues */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
              Community Priorities
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Most Upvoted Civic Issues
            </h2>
          </div>
          <Link
            to="/issues"
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            Explore full feed
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recentIssues.map((issue) => (
            <IssueCard
              key={issue._id}
              issue={issue}
              currentUserId={user?._id}
              onUpvote={handleUpvote}
            />
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-brand-700 px-8 py-10 text-white shadow-lg sm:flex-row sm:items-center sm:px-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal-200">
              <ShieldCheck className="h-4 w-4" />
              Ready to improve your neighborhood?
            </div>
            <h2 className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">
              Report your first civic issue today.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/report"
              className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-brand-800 transition hover:bg-teal-50"
            >
              Report an Issue
            </Link>
            <Link
              to="/login"
              className="rounded-xl border border-teal-300/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Try Demo Accounts
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
