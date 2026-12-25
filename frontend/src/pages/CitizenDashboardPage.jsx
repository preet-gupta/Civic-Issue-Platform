import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Eye,
  FileWarning,
  Inbox,
  PlusCircle,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { issueService } from '../services/issueService';
import { ISSUE_STATUSES } from '../utils/constants';
import { formatDate } from '../utils/formatters';
import StatCard from '../components/dashboard/StatCard';
import StatusBadge from '../components/common/StatusBadge';
import CategoryBadge from '../components/common/CategoryBadge';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';

export default function CitizenDashboardPage() {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [issues, setIssues] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');
  const [loading, setLoading] = useState(true);

  const loadMyIssues = useCallback(async () => {
    setLoading(true);
    try {
      const data = await issueService.getByUser(user._id);
      setIssues(data);
    } finally {
      setLoading(false);
    }
  }, [user._id]);

  useEffect(() => {
    loadMyIssues();
  }, [loadMyIssues]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this pending report?')) return;
    await issueService.delete(id);
    setIssues((prev) => prev.filter((item) => item._id !== id));
    showToast('Report deleted.', 'info');
  };

  const counts = {
    total: issues.length,
    reported: issues.filter((i) => i.status === 'Reported').length,
    inProgress: issues.filter((i) => i.status === 'In Progress').length,
    resolved: issues.filter((i) => i.status === 'Resolved').length,
  };

  const visibleIssues =
    filterStatus === 'All'
      ? issues
      : issues.filter((item) => item.status === filterStatus);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Citizen Dashboard
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
            Welcome back, {user.name}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track the status of every civic issue you have reported.
          </p>
        </div>

        <Link
          to="/report"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800"
        >
          <PlusCircle className="h-4 w-4" />
          Report New Issue
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="My Total Reports" value={counts.total} icon={Inbox} accent="brand" />
        <StatCard label="Pending Review" value={counts.reported} icon={FileWarning} accent="amber" />
        <StatCard label="In Progress" value={counts.inProgress} icon={Clock} accent="blue" />
        <StatCard label="Resolved" value={counts.resolved} icon={CheckCircle2} accent="emerald" />
      </div>

      {/* Status Filter Tabs */}
      <div className="mt-8 flex flex-wrap gap-2">
        {['All', ...ISSUE_STATUSES].map((tab) => {
          const active = filterStatus === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilterStatus(tab)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                active
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Table / Empty state */}
      <div className="mt-5">
        {loading ? (
          <Loader label="Loading your reports..." />
        ) : visibleIssues.length === 0 ? (
          <EmptyState
            title="No reports in this view"
            description={
              filterStatus === 'All'
                ? 'You have not reported any civic issues yet. Start by submitting your first report.'
                : `You don't have any issues with status "${filterStatus}".`
            }
            action={
              <Link
                to="/report"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800"
              >
                <PlusCircle className="h-4 w-4" />
                Report an Issue
              </Link>
            }
          />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-3.5">Issue</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Department</th>
                    <th className="px-5 py-3.5 text-center">Upvotes</th>
                    <th className="px-5 py-3.5">Submitted</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleIssues.map((issue) => (
                    <tr key={issue._id} className="transition hover:bg-slate-50/70">
                      <td className="max-w-xs px-5 py-4">
                        <Link
                          to={`/issues/${issue._id}`}
                          className="line-clamp-1 font-semibold text-slate-900 hover:text-brand-700"
                        >
                          {issue.title}
                        </Link>
                        <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">
                          {issue.location?.address}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <CategoryBadge category={issue.category} />
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={issue.status} />
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-600">
                        {issue.department || 'Unassigned'}
                      </td>
                      <td className="px-5 py-4 text-center">
                        <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2 py-0.5 text-xs font-semibold tabular-nums text-slate-700">
                          <ThumbsUp className="h-3 w-3" />
                          {issue.upvoteCount}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-500">
                        {formatDate(issue.createdAt)}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <Link
                            to={`/issues/${issue._id}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            View
                          </Link>
                          {issue.status === 'Reported' && (
                            <button
                              type="button"
                              onClick={() => handleDelete(issue._id)}
                              className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                              title="Delete pending report"
                              aria-label="Delete report"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
