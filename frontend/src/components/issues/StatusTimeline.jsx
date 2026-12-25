import { CheckCircle2, Clock, FileWarning, XCircle } from 'lucide-react';
import { formatDateTime } from '../../utils/formatters';

const STATUS_META = {
  Reported: {
    icon: FileWarning,
    ring: 'bg-amber-50 text-amber-600 ring-amber-200',
  },
  'In Progress': {
    icon: Clock,
    ring: 'bg-blue-50 text-blue-600 ring-blue-200',
  },
  Resolved: {
    icon: CheckCircle2,
    ring: 'bg-emerald-50 text-emerald-600 ring-emerald-200',
  },
  Rejected: {
    icon: XCircle,
    ring: 'bg-rose-50 text-rose-600 ring-rose-200',
  },
};

export default function StatusTimeline({ history = [] }) {
  if (!history.length) return null;

  return (
    <ol className="relative space-y-6 border-l-2 border-slate-200 pl-6">
      {history.map((entry, idx) => {
        const meta = STATUS_META[entry.status] || STATUS_META.Reported;
        const Icon = meta.icon;
        const isLatest = idx === history.length - 1;

        return (
          <li key={`${entry.status}-${idx}`} className="relative">
            <span
              className={`absolute -left-[35px] flex h-7 w-7 items-center justify-center rounded-full ring-2 ${meta.ring} ${isLatest ? 'shadow-sm' : ''}`}
            >
              <Icon className="h-4 w-4" />
            </span>

            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-bold text-slate-900">{entry.status}</span>
                <span className="text-xs text-slate-400">{formatDateTime(entry.updatedAt)}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{entry.remark}</p>
              <p className="mt-1.5 text-xs font-medium text-slate-400">
                Updated by {entry.updatedBy}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
