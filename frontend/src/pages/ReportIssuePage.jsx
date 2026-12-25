import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crosshair, MapPin, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { issueService } from '../services/issueService';
import { DEFAULT_MAP_CENTER, ISSUE_CATEGORIES } from '../utils/constants';
import { validateIssueForm } from '../utils/validators';
import IssueMap from '../components/issues/IssueMap';
import ImageUploader from '../components/issues/ImageUploader';

export default function ReportIssuePage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: '',
    category: ISSUE_CATEGORIES[0],
    description: '',
    address: '',
    lat: DEFAULT_MAP_CENTER[0],
    lng: DEFAULT_MAP_CENTER[1],
    imageUrl: '',
  });
  const [errors, setErrors] = useState({});
  const [locating, setLocating] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      showToast('Geolocation is not supported by your browser.', 'error');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setForm((prev) => ({
          ...prev,
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        }));
        setLocating(false);
        showToast('Map pin updated to your current location.', 'info');
      },
      () => {
        setLocating(false);
        showToast('Could not detect location. Click the map to drop a pin manually.', 'info');
      },
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateIssueForm(form);
    setErrors(validation);
    if (Object.keys(validation).length) {
      showToast('Please fix the highlighted fields before submitting.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const created = await issueService.create(form, user);
      showToast('Issue reported successfully! Authorities can now review it.', 'success');
      navigate(`/issues/${created._id}`);
    } catch (err) {
      showToast(err.message || 'Could not submit issue.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
          Citizen Submission
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
          Report a Civic Issue
        </h1>
        <p className="mt-1 max-w-2xl text-sm text-slate-500">
          Provide accurate details, drop a pin on the map, and optionally attach a photo so the
          right municipal department can respond faster.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-12" noValidate>
        {/* Left: Core Form Fields */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
          <div>
            <label htmlFor="title" className="mb-1.5 block text-sm font-semibold text-slate-800">
              Issue Title <span className="text-rose-500">*</span>
            </label>
            <input
              id="title"
              type="text"
              maxLength={120}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g., Broken streetlight outside Nehru Park Gate 2"
              className={`w-full rounded-xl border bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                errors.title
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
              }`}
            />
            <div className="mt-1 flex justify-between text-xs">
              <span className="text-rose-600">{errors.title || ''}</span>
              <span className="tabular-nums text-slate-400">{form.title.length}/120</span>
            </div>
          </div>

          <div>
            <label htmlFor="category" className="mb-1.5 block text-sm font-semibold text-slate-800">
              Category <span className="text-rose-500">*</span>
            </label>
            <select
              id="category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            >
              {ISSUE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.category}</p>
            )}
          </div>

          <div>
            <label htmlFor="description" className="mb-1.5 block text-sm font-semibold text-slate-800">
              Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="description"
              rows={5}
              maxLength={2000}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Explain what happened, how long it has been an issue, and any safety hazards..."
              className={`w-full rounded-xl border bg-slate-50 px-4 py-2.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                errors.description
                  ? 'border-rose-400 focus:ring-rose-200'
                  : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
              }`}
            />
            <div className="mt-1 flex justify-between text-xs">
              <span className="text-rose-600">{errors.description || ''}</span>
              <span className="tabular-nums text-slate-400">{form.description.length}/2000</span>
            </div>
          </div>

          <div>
            <label htmlFor="address" className="mb-1.5 block text-sm font-semibold text-slate-800">
              Address / Nearby Landmark <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="address"
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="e.g., Sector 14 Main Road, opposite Metro Pillar 42"
                className={`w-full rounded-xl border bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 ${
                  errors.address
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/20'
                }`}
              />
            </div>
            {errors.address && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.address}</p>
            )}
          </div>

          <ImageUploader
            previewUrl={form.imageUrl}
            onChange={(url) => setForm((prev) => ({ ...prev, imageUrl: url }))}
            onError={(msg) => showToast(msg, 'error')}
          />

          <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => navigate('/issues')}
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-800 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </div>

        {/* Right: Interactive Map Picker */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900">
                Pin Exact Location
              </h2>
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={locating}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-brand-100"
              >
                <Crosshair className="h-3.5 w-3.5" />
                {locating ? 'Locating...' : 'Use GPS'}
              </button>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Click anywhere on the map below to move the issue pin.
            </p>

            <div className="mt-3">
              <IssueMap
                lat={form.lat}
                lng={form.lng}
                label={form.address || 'Selected issue location'}
                interactive
                heightClass="h-72"
                onLocationChange={(lat, lng) => setForm((prev) => ({ ...prev, lat, lng }))}
              />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-xs">
              <div>
                <span className="text-slate-400">Latitude</span>
                <p className="font-mono font-semibold text-slate-800">{form.lat}</p>
              </div>
              <div>
                <span className="text-slate-400">Longitude</span>
                <p className="font-mono font-semibold text-slate-800">{form.lng}</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-teal-200/70 bg-teal-50/60 p-5 text-xs leading-relaxed text-teal-900">
            <p className="font-bold">How Photo Storage Works</p>
            <p className="mt-1 text-teal-800">
              During <strong>Meeting 1</strong>, uploaded images are previewed and saved locally in
              browser storage. In <strong>Meeting 3</strong>, they will upload directly to an{' '}
              <strong>AWS S3 bucket</strong> via our Node.js backend, storing only the S3 URL in
              MongoDB.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
