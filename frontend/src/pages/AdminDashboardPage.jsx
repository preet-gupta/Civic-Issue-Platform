import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  Clock,
  Edit3,
  Eye,
  FileWarning,
  RotateCcw,
  Search,
  Trash2,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { issueService } from '../services/issueService';
import { ISSUE_CATEGORIES, ISSUE_STATUSES, STATUS_STYLES } from '../utils/constants';
import { formatDate } from '../utils/formatters';
import StatCard from '../components/dashboard/StatCard';
import StatusBadge from '../components/common/StatusBadge';
import CategoryBadge from '../components/common/CategoryBadge';
import StatusUpdateModal from '../components/dashboard/StatusUpdateModal';
import Loader from '../components/common/Loader';

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [issues, setIssues] = useState([]);
  const [stats, setStats] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [list, statData] = await Promise.all([
        issueService.getAll({
          search,
          status: statusFilter,
          category: categoryFilter,
          sort: 'newest',
        }),
        issueService.getStats(),
      ]);
      setIssues(list);
      setStats(statData);
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, categoryFilter]);

  useEffect(() => {
    let active = true;
    Promise.all([
      issueService.getAll({
        search,
        status: statusFilter,
        category: categoryFilter,
        sort: 'newest',
      }),
      issueService.getStats(),
    ]).then(([list, statData]) => {
      if (!active) return;
      setIssues(list);
      setStats(statData);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [search, statusFilter, categoryFilter]);

  const handleStatusSave = async (issueId, payload) => {
    await issueService.updateStatus(issueId, payload, user);
    showToast(`Updated status to "${payload.status}".`, 'success');
    await loadAll();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Permanently delete this issue report?')) return;
    await issueService.delete(id);
    showToast('Issue removed by admin.', 'info');
    await loadAll();
  };

  const handleResetDemo = async () => {
    if (!window.confirm('Restore all original demo issues?')) return;
    issueService.resetDemoData();
    setSearch('');
    setStatusFilter('All');
    setCategoryFilter('All');
    showToast('Demo dataset restored.', 'info');
    await loadAll();
  };

  const resolutionRate = stats?.total
    ? Math.round((stats.resolved / stats.total) * 100)
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Municipal Admin Console
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
            Civic Issue Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review incoming reports, assign departments, track analytics, and publish verified
            resolutions.
          </p>
        </div>

        <button
          type="button"
          onClick={handleResetDemo}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Demo Data
        </button>
      </div>

      {/* KPI Cards */}
      {stats && (
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Issues"
            value={stats.total}
            icon={ClipboardList}
            accent="brand"
            hint={`${stats.totalUpvotes} total citizen upvotes`}
          />
          <StatCard
            label="Awaiting Action"
            value={stats.reported}
            icon={FileWarning}
            accent="amber"
            hint="Needs review & assignment"
          />
          <StatCard
            label="In Progress"
            value={stats.inProgress}
            icon={Clock}
            accent="blue"
            hint="Active department work"
          />
          <StatCard
            label="Resolved"
            value={stats.resolved}
            icon={CheckCircle2}
            accent="emerald"
            hint={`${resolutionRate}% resolution rate`}
          />
        </div>
      )}

      {/* Charts */}
      {stats && (
        <div className="mt-7 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
            <h2 className="font-display text-base font-bold text-slate-900">
              Issues by Status
            </h2>
            <p className="text-xs text-slate-500">Live distribution across lifecycle stages</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.statusData.filter((d) => d.value > 0)}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={56}
                    outerRadius={88}
                    paddingAngle={3}
                  >
                    {stats.statusData
                      .filter((d) => d.value > 0)
                      .map((entry) => (
                        <Cell
                          key={entry.name}
                          fill={STATUS_STYLES[entry.name]?.hex || '#64748b'}
                        />
                      ))}
                  </Pie>
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7">
            <h2 className="font-display text-base font-bold text-slate-900">
              Issues by Category
            </h2>
            <p className="text-xs text-slate-500">Volume of reports per civic department</p>
            <div className="mt-4 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.categoryData} margin={{ top: 8, right: 16, left: -12, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#475569' }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} />
                  <Tooltip />
                  <Bar dataKey="count" name="Reports" fill="#0f766e" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Management Table */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">All Reported Issues</h2>
            <p className="text-xs text-slate-500">
              Showing {issues.length} matching records
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title or address..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-brand-500 focus:bg-white focus:outline-none sm:w-56"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter table by status"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
            >
              <option value="All">All Statuses</option>
              {ISSUE_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter table by category"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700"
            >
              <option value="All">All Categories</option>
              {ISSUE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <Loader label="Loading records..." />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-3.5">Issue</th>
                  <th className="px-5 py-3.5">Citizen</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Department</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {issues.map((issue) => (
                  <tr key={issue._id} className="transition hover:bg-slate-50/80">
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
                    <td className="px-5 py-4 text-xs font-medium text-slate-700">
                      {issue.reportedBy?.name}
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
                    <td className="px-5 py-4 text-xs text-slate-500">
                      {formatDate(issue.createdAt)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedIssue(issue)}
                          className="inline-flex items-center gap-1 rounded-lg bg-brand-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-brand-800"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                          Update
                        </button>
                        <Link
                          to={`/issues/${issue._id}`}
                          className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100"
                          title="View issue details"
                          aria-label="View issue details"
                        >
                          <Eye className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(issue._id)}
                          className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                          title="Delete issue"
                          aria-label="Delete issue"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {issues.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-5 py-12 text-center text-sm text-slate-500">
                      No issues match your current filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <StatusUpdateModal
        issue={selectedIssue}
        isOpen={Boolean(selectedIssue)}
        onClose={() => setSelectedIssue(null)}
        onSave={handleStatusSave}
      />
    </div>
  );
}
