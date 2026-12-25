import { MOCK_ISSUES } from '../data/mockIssues';
import { DEFAULT_ISSUE_IMAGE } from '../utils/constants';

/**
 * Issue Service (Meeting 1 — Mocked with localStorage persistence)
 * ----------------------------------------------------------------
 * All methods return Promises and use the exact MongoDB document shape so
 * Meeting 2 only needs to replace these implementations with Axios calls:
 *   GET    /api/issues
 *   GET    /api/issues/:id
 *   POST   /api/issues
 *   PATCH  /api/issues/:id
 *   DELETE /api/issues/:id
 *   POST   /api/issues/:id/upvote
 *   PATCH  /api/admin/issues/:id/status
 *   GET    /api/admin/stats
 */

const ISSUES_KEY = 'civicpulse_issues_v1';

const delay = (ms = 200) => new Promise((resolve) => setTimeout(resolve, ms));

function loadIssues() {
  try {
    const raw = localStorage.getItem(ISSUES_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  localStorage.setItem(ISSUES_KEY, JSON.stringify(MOCK_ISSUES));
  return MOCK_ISSUES;
}

function saveIssues(issues) {
  localStorage.setItem(ISSUES_KEY, JSON.stringify(issues));
}

export const issueService = {
  async getAll({ search = '', category = 'All', status = 'All', sort = 'newest' } = {}) {
    await delay(150);
    let list = [...loadIssues()];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (issue) =>
          issue.title.toLowerCase().includes(q) ||
          issue.description.toLowerCase().includes(q) ||
          issue.location?.address?.toLowerCase().includes(q) ||
          issue.category.toLowerCase().includes(q),
      );
    }

    if (category && category !== 'All') {
      list = list.filter((issue) => issue.category === category);
    }

    if (status && status !== 'All') {
      list = list.filter((issue) => issue.status === status);
    }

    switch (sort) {
      case 'upvotes':
        list.sort((a, b) => b.upvoteCount - a.upvoteCount);
        break;
      case 'oldest':
        list.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      default:
        list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    return list;
  },

  async getById(id) {
    await delay(120);
    const issue = loadIssues().find((item) => item._id === id);
    if (!issue) {
      throw new Error('Issue not found.');
    }
    return issue;
  },

  async getByUser(userId) {
    await delay(150);
    return loadIssues()
      .filter((issue) => issue.reportedBy?._id === userId)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  async create(payload, currentUser) {
    await delay(300);
    const now = new Date().toISOString();
    const newIssue = {
      _id: `iss-${Date.now()}`,
      title: payload.title.trim(),
      description: payload.description.trim(),
      category: payload.category,
      status: 'Reported',
      department: 'Unassigned',
      location: {
        address: payload.address.trim(),
        lat: payload.lat,
        lng: payload.lng,
      },
      imageUrl: payload.imageUrl || DEFAULT_ISSUE_IMAGE,
      resolutionImageUrl: null,
      reportedBy: {
        _id: currentUser._id,
        name: currentUser.name,
        email: currentUser.email,
      },
      upvotes: [currentUser._id],
      upvoteCount: 1,
      statusHistory: [
        {
          status: 'Reported',
          remark: 'Issue submitted by citizen.',
          updatedBy: currentUser.name,
          updatedAt: now,
        },
      ],
      createdAt: now,
      updatedAt: now,
    };

    const issues = [newIssue, ...loadIssues()];
    saveIssues(issues);
    return newIssue;
  },

  async update(id, updates) {
    await delay(250);
    const issues = loadIssues();
    const idx = issues.findIndex((i) => i._id === id);
    if (idx === -1) throw new Error('Issue not found.');

    const updated = {
      ...issues[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    issues[idx] = updated;
    saveIssues(issues);
    return updated;
  },

  async delete(id) {
    await delay(200);
    const issues = loadIssues();
    const next = issues.filter((i) => i._id !== id);
    saveIssues(next);
    return true;
  },

  async toggleUpvote(id, userId) {
    await delay(120);
    const issues = loadIssues();
    const idx = issues.findIndex((i) => i._id === id);
    if (idx === -1) throw new Error('Issue not found.');

    const issue = issues[idx];
    const hasUpvoted = issue.upvotes.includes(userId);
    const nextUpvotes = hasUpvoted
      ? issue.upvotes.filter((uid) => uid !== userId)
      : [...issue.upvotes, userId];

    const updated = {
      ...issue,
      upvotes: nextUpvotes,
      upvoteCount: nextUpvotes.length,
    };
    issues[idx] = updated;
    saveIssues(issues);
    return updated;
  },

  async updateStatus(id, { status, department, remark, resolutionImageUrl }, adminUser) {
    await delay(300);
    const issues = loadIssues();
    const idx = issues.findIndex((i) => i._id === id);
    if (idx === -1) throw new Error('Issue not found.');

    const now = new Date().toISOString();
    const current = issues[idx];
    const updated = {
      ...current,
      status,
      department: department || current.department,
      resolutionImageUrl: resolutionImageUrl || current.resolutionImageUrl,
      statusHistory: [
        ...current.statusHistory,
        {
          status,
          remark: remark?.trim() || `Status changed to ${status}.`,
          updatedBy: adminUser.name,
          updatedAt: now,
        },
      ],
      updatedAt: now,
    };

    issues[idx] = updated;
    saveIssues(issues);
    return updated;
  },

  async getStats() {
    await delay(100);
    const issues = loadIssues();
    const statusCounts = {
      Reported: 0,
      'In Progress': 0,
      Resolved: 0,
      Rejected: 0,
    };
    const categoryCounts = {};

    for (const issue of issues) {
      statusCounts[issue.status] = (statusCounts[issue.status] || 0) + 1;
      categoryCounts[issue.category] = (categoryCounts[issue.category] || 0) + 1;
    }

    return {
      total: issues.length,
      reported: statusCounts.Reported,
      inProgress: statusCounts['In Progress'],
      resolved: statusCounts.Resolved,
      rejected: statusCounts.Rejected,
      totalUpvotes: issues.reduce((sum, i) => sum + i.upvoteCount, 0),
      statusData: Object.entries(statusCounts).map(([name, value]) => ({ name, value })),
      categoryData: Object.entries(categoryCounts).map(([name, count]) => ({
        name: name.replace(' / Electricity', '').replace(' & Potholes', '').replace(' & Sanitation', ''),
        fullName: name,
        count,
      })),
    };
  },

  resetDemoData() {
    localStorage.setItem(ISSUES_KEY, JSON.stringify(MOCK_ISSUES));
    return MOCK_ISSUES;
  },
};
