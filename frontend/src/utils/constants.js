export const ISSUE_CATEGORIES = [
  'Roads & Potholes',
  'Water Supply',
  'Streetlight / Electricity',
  'Garbage & Sanitation',
  'Drainage',
  'Other',
];

export const ISSUE_STATUSES = [
  'Reported',
  'In Progress',
  'Resolved',
  'Rejected',
];

export const DEPARTMENTS = [
  'Unassigned',
  'Public Works (Roads)',
  'Water Supply Board',
  'Electrical Department',
  'Sanitation & Waste',
  'Stormwater & Drainage',
  'Municipal Administration',
];

export const STATUS_STYLES = {
  Reported: {
    badge: 'bg-amber-50 text-amber-800 ring-amber-600/20',
    dot: 'bg-amber-500',
    hex: '#f59e0b',
  },
  'In Progress': {
    badge: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    dot: 'bg-blue-500',
    hex: '#3b82f6',
  },
  Resolved: {
    badge: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    dot: 'bg-emerald-500',
    hex: '#10b981',
  },
  Rejected: {
    badge: 'bg-rose-50 text-rose-700 ring-rose-600/20',
    dot: 'bg-rose-500',
    hex: '#f43f5e',
  },
};

export const CATEGORY_COLORS = {
  'Roads & Potholes': 'bg-orange-50 text-orange-700 border-orange-200/70',
  'Water Supply': 'bg-sky-50 text-sky-700 border-sky-200/70',
  'Streetlight / Electricity': 'bg-yellow-50 text-yellow-800 border-yellow-200/70',
  'Garbage & Sanitation': 'bg-lime-50 text-lime-800 border-lime-200/70',
  Drainage: 'bg-indigo-50 text-indigo-700 border-indigo-200/70',
  Other: 'bg-slate-100 text-slate-700 border-slate-200',
};

// Default map center: New Delhi (users can click anywhere on the map to pin an issue)
export const DEFAULT_MAP_CENTER = [28.6139, 77.209];

export const DEFAULT_ISSUE_IMAGE = '/images/issue-other.svg';
