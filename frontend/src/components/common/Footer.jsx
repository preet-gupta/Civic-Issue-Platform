import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Link to="/" className="inline-flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-700 text-white">
                <MapPin className="h-4 w-4" />
              </span>
              <span className="font-display text-base font-extrabold text-slate-900">
                Civic<span className="text-brand-700">Pulse</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-500">
              Transparent civic issue reporting connecting residents and municipal departments for cleaner, safer neighborhoods.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Platform
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link to="/issues" className="hover:text-brand-700">
                  Explore Public Issues
                </Link>
              </li>
              <li>
                <Link to="/report" className="hover:text-brand-700">
                  Report an Issue
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-brand-700">
                  Citizen Dashboard
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-brand-700">
                  Admin Console
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
              Tech Stack
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">
              Built with React.js, Tailwind CSS, Leaflet, Recharts, Node.js, Express.js, MongoDB, and AWS (S3 &amp; EC2).
            </p>
            <span className="mt-3 inline-flex items-center rounded-full bg-brand-50 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
              Milestone 1 · Frontend Demo
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>© 2026 CivicPulse. Built by Preet Gupta.</p>
          <p>Demo data persists in your browser via localStorage until backend integration.</p>
        </div>
      </div>
    </footer>
  );
}
