import { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import ImageUploader from '../issues/ImageUploader';
import { DEPARTMENTS, ISSUE_STATUSES } from '../../utils/constants';

export default function StatusUpdateModal({ issue, isOpen, onClose, onSave }) {
  const [status, setStatus] = useState('Reported');
  const [department, setDepartment] = useState('Unassigned');
  const [remark, setRemark] = useState('');
  const [resolutionImageUrl, setResolutionImageUrl] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (issue && isOpen) {
      setStatus(issue.status);
      setDepartment(issue.department || 'Unassigned');
      setRemark('');
      setResolutionImageUrl(issue.resolutionImageUrl || '');
      setError('');
    }
  }, [issue, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!remark.trim()) {
      setError('Please add a brief remark explaining this update.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      await onSave(issue._id, {
        status,
        department,
        remark,
        resolutionImageUrl: resolutionImageUrl || null,
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Could not update issue status.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Update Issue Status"
      subtitle={issue ? issue.title : ''}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-800">
              New Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            >
              {ISSUE_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-800">
              Assign Department
            </label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-800">
            Action Remark <span className="text-rose-500">*</span>
          </label>
          <textarea
            rows={3}
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            placeholder="e.g., Crew assigned for pothole patching; expected completion in 48 hours."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        {status === 'Resolved' && (
          <ImageUploader
            label="Resolution Proof Photo (optional — uploaded to AWS S3 in Phase 3)"
            previewUrl={resolutionImageUrl}
            onChange={(url) => setResolutionImageUrl(url)}
            onError={(msg) => setError(msg)}
          />
        )}

        {error && (
          <p className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
            {error}
          </p>
        )}

        <div className="flex justify-end gap-2.5 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-brand-700 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Update'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
