import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  Calendar,
  MapPin,
  ShieldCheck,
  ThumbsUp,
  Trash2,
  User,
} from 'lucide-react';
import { issueService } from '../services/issueService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { formatDate } from '../utils/formatters';
import StatusBadge from '../components/common/StatusBadge';
import CategoryBadge from '../components/common/CategoryBadge';
import StatusTimeline from '../components/issues/StatusTimeline';
import IssueMap from '../components/issues/IssueMap';
import StatusUpdateModal from '../components/dashboard/StatusUpdateModal';
import Loader from '../components/common/Loader';

export default function IssueDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin } = useAuth();
  const { showToast } = useToast();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    issueService
      .getById(id)
      .then((data) => {
        if (!active) return;
        setIssue(data);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setIssue(null);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const handleUpvote = async () => {
    if (!isAuthenticated) {
      showToast('Please log in to upvote this issue.', 'info');
      navigate('/login');
      return;
    }
    const updated = await issueService.toggleUpvote(issue._id, user._id);
    setIssue(updated);
  };

  const handleStatusSave = async (issueId, payload) => {
    const updated = await issueService.updateStatus(issueId, payload, user);
    setIssue(updated);
    showToast(`Issue status updated to ${payload.status}.`, 'success');
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this issue?')) return;
    await issueService.delete(issue._id);
    showToast('Issue deleted.', 'info');
    navigate(isAdmin ? '/admin' : '/issues');
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Loader label="Loading issue details..." />
      </div>
    );
  }

  if (!issue) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-extrabold text-slate-900">
          Issue Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          This report may have been removed or the link may be incorrect.
        </p>
        <Link
          to="/issues"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Issues Feed
        </Link>
      </div>
    );
  }

  const hasUpvoted = user ? issue.upvotes?.includes(user._id) : false;
  const isOwner = user && issue.reportedBy?._id === user._id;
  const canDelete = isAdmin || (isOwner && issue.status === 'Reported');

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back link */}
      <Link
        to="/issues"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-brand-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all issues
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left: Primary content */}
        <div className="space-y-6 lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <img
              src={issue.imageUrl}
              alt={issue.title}
              className="aspect-[16/9] w-full bg-slate-100 object-cover"
            />
            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusBadge status={issue.status} size="md" />
                <CategoryBadge category={issue.category} />
                <span className="text-xs font-medium text-slate-400">
                  ID: {issue._id}
                </span>
              </div>

              <h1 className="mt-4 font-display text-2xl font-extrabold leading-snug text-slate-900 sm:text-3xl">
                {issue.title}
              </h1>

              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-600 sm:text-base">
                {issue.description}
              </p>

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={handleUpvote}
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                    hasUpvoted
                      ? 'border-brand-300 bg-brand-50 text-brand-700'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50/60 hover:text-brand-700'
                  }`}
                >
                  <ThumbsUp className={`h-4 w-4 ${hasUpvoted ? 'fill-current' : ''}`} />
                  {hasUpvoted ? 'Upvoted' : 'Upvote Issue'}
                  <span className="rounded-md bg-slate-900/5 px-2 py-0.5 text-xs font-bold tabular-nums">
                    {issue.upvoteCount}
                  </span>
                </button>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Update Status
                  </button>
                )}

                {canDelete && (
                  <button
                    type="button"
                    onClick={handleDelete}
                    className="inline-flex items-center gap-2 rounded-xl border border-rose-200 px-4 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Resolution Proof Photo (when resolved) */}
          {issue.resolutionImageUrl && (
            <div className="overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
              <h2 className="font-display text-lg font-bold text-emerald-900">
                Resolution Proof Photo
              </h2>
              <p className="mt-1 text-sm text-emerald-700">
                Uploaded by the assigned department after completing the work.
              </p>
              <img
                src={issue.resolutionImageUrl}
                alt="Resolution verification"
                className="mt-4 max-h-80 w-full rounded-xl border border-emerald-200 object-cover"
              />
            </div>
          )}

          {/* Status History Timeline */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Resolution Timeline
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Every update made by citizens and municipal authorities is logged chronologically.
            </p>
            <div className="mt-6">
              <StatusTimeline history={issue.statusHistory} />
            </div>
          </div>
        </div>

        {/* Right: Metadata & Map */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="font-display text-base font-bold text-slate-900">Issue Details</h2>
            <dl className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <User className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <div>
                  <dt className="text-xs font-medium text-slate-400">Reported By</dt>
                  <dd className="font-semibold text-slate-900">{issue.reportedBy?.name}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <div>
                  <dt className="text-xs font-medium text-slate-400">Submitted On</dt>
                  <dd className="font-semibold text-slate-900">{formatDate(issue.createdAt)}</dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <div>
                  <dt className="text-xs font-medium text-slate-400">Assigned Department</dt>
                  <dd className="font-semibold text-slate-900">
                    {issue.department || 'Unassigned'}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <div>
                  <dt className="text-xs font-medium text-slate-400">Location</dt>
                  <dd className="font-semibold text-slate-900">{issue.location?.address}</dd>
                  <dd className="mt-0.5 text-xs tabular-nums text-slate-400">
                    {issue.location?.lat?.toFixed(4)}, {issue.location?.lng?.toFixed(4)}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <h2 className="mb-3 font-display text-base font-bold text-slate-900">
              Pinned Location
            </h2>
            <IssueMap
              lat={issue.location?.lat}
              lng={issue.location?.lng}
              label={issue.location?.address}
              heightClass="h-64"
            />
          </div>
        </aside>
      </div>

      <StatusUpdateModal
        issue={issue}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleStatusSave}
      />
    </div>
  );
}
