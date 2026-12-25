import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PlusCircle, SearchX } from 'lucide-react';
import { issueService } from '../services/issueService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import IssueCard from '../components/issues/IssueCard';
import IssueFilters from '../components/issues/IssueFilters';
import EmptyState from '../components/common/EmptyState';
import Loader from '../components/common/Loader';

export default function IssuesPage() {
  const { user, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [status, setStatus] = useState(searchParams.get('status') || 'All');
  const [sort, setSort] = useState(searchParams.get('sort') || 'newest');
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    issueService
      .getAll({ search, category, status, sort })
      .then((data) => {
        if (!active) return;
        setIssues(data);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        showToast(err.message || 'Failed to load issues.', 'error');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [search, category, status, sort, showToast]);

  // Keep URL query parameters synchronized with active filters
  useEffect(() => {
    const params = {};
    if (search.trim()) params.q = search.trim();
    if (category !== 'All') params.category = category;
    if (status !== 'All') params.status = status;
    if (sort !== 'newest') params.sort = sort;
    setSearchParams(params, { replace: true });
  }, [search, category, status, sort, setSearchParams]);

  const handleReset = () => {
    setSearch('');
    setCategory('All');
    setStatus('All');
    setSort('newest');
  };

  const handleUpvote = async (issueId) => {
    if (!isAuthenticated) {
      showToast('Please log in to upvote civic issues.', 'info');
      navigate('/login');
      return;
    }
    try {
      const updated = await issueService.toggleUpvote(issueId, user._id);
      setIssues((prev) => prev.map((item) => (item._id === issueId ? updated : item)));
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
            Public Feed
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-slate-900">
            Explore Civic Issues
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Browse reported issues across the city, filter by status or department, and upvote
            problems affecting your area.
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

      {/* Filters */}
      <div className="mt-7">
        <IssueFilters
          search={search}
          category={category}
          status={status}
          sort={sort}
          onSearchChange={setSearch}
          onCategoryChange={setCategory}
          onStatusChange={setStatus}
          onSortChange={setSort}
          onReset={handleReset}
        />
      </div>

      {/* Results count */}
      {!loading && (
        <p className="mt-5 text-sm font-medium text-slate-500">
          Showing <span className="font-bold text-slate-900">{issues.length}</span>{' '}
          {issues.length === 1 ? 'issue' : 'issues'}
        </p>
      )}

      {/* Grid */}
      <div className="mt-4">
        {loading ? (
          <Loader label="Loading civic issues..." />
        ) : issues.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No matching issues found"
            description="Try adjusting your search keywords or clearing your category and status filters."
            action={
              <button
                type="button"
                onClick={handleReset}
                className="rounded-xl bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800"
              >
                Reset Filters
              </button>
            }
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {issues.map((issue) => (
              <IssueCard
                key={issue._id}
                issue={issue}
                currentUserId={user?._id}
                onUpvote={handleUpvote}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
