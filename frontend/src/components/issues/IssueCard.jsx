import { Link } from 'react-router-dom';
import { MapPin, ThumbsUp } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';
import CategoryBadge from '../common/CategoryBadge';
import { formatRelativeTime } from '../../utils/formatters';

export default function IssueCard({ issue, currentUserId, onUpvote }) {
  const hasUpvoted = currentUserId ? issue.upvotes?.includes(currentUserId) : false;

  const handleUpvoteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onUpvote) onUpvote(issue._id);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <Link to={`/issues/${issue._id}`} className="relative block aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={issue.imageUrl}
          alt={issue.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3">
          <StatusBadge status={issue.status} />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <CategoryBadge category={issue.category} />
          <span className="text-xs text-slate-400">{formatRelativeTime(issue.createdAt)}</span>
        </div>

        <Link to={`/issues/${issue._id}`} className="mt-2.5 block">
          <h3 className="line-clamp-2 font-display text-base font-bold leading-snug text-slate-900 transition group-hover:text-brand-700">
            {issue.title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-500">
          {issue.description}
        </p>

        <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-600" />
          <span className="truncate">{issue.location?.address || 'Location pinned'}</span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-700">
              {issue.reportedBy?.name || 'Citizen'}
            </p>
            <p className="truncate text-[11px] text-slate-400">
              {issue.department && issue.department !== 'Unassigned'
                ? issue.department
                : 'Awaiting assignment'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleUpvoteClick}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
              hasUpvoted
                ? 'border-brand-200 bg-brand-50 text-brand-700'
                : 'border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:bg-brand-50/60 hover:text-brand-700'
            }`}
            title={hasUpvoted ? 'Remove upvote' : 'Upvote this issue'}
          >
            <ThumbsUp className={`h-3.5 w-3.5 ${hasUpvoted ? 'fill-current' : ''}`} />
            <span className="tabular-nums">{issue.upvoteCount}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
