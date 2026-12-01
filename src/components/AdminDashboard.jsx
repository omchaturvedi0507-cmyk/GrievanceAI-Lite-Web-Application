import { useMemo, useState } from 'react';
import StatusBadge from './StatusBadge';
import {
  STATUSES,
  formatDate,
  getCategorySummary,
} from '../utils/complaints';

export default function AdminDashboard({
  complaints,
  onUpdateStatus,
  onResetDemo,
}) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const counts = useMemo(() => {
    const pending = complaints.filter((c) => c.status === 'Pending').length;
    const inProgress = complaints.filter(
      (c) => c.status === 'In Progress'
    ).length;
    const resolved = complaints.filter((c) => c.status === 'Resolved').length;
    return {
      total: complaints.length,
      pending,
      inProgress,
      resolved,
    };
  }, [complaints]);

  const categorySummary = useMemo(
    () => getCategorySummary(complaints),
    [complaints]
  );

  const filteredComplaints = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return complaints.filter((c) => {
      const matchesStatus =
        statusFilter === 'All' || c.status === statusFilter;
      const matchesQuery =
        !query ||
        c.title.toLowerCase().includes(query) ||
        c.category.toLowerCase().includes(query) ||
        c.location.toLowerCase().includes(query) ||
        c.name.toLowerCase().includes(query) ||
        c.id.toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });
  }, [complaints, statusFilter, searchQuery]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-blue-950">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            Monitor grievance counts, identify repeated complaint categories,
            and update resolution status.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetDemo}
          className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-900 hover:bg-blue-100"
        >
          Reset Demo Data
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-blue-100 bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Total Complaints
          </p>
          <p className="mt-2 text-3xl font-bold text-blue-950">
            {counts.total}
          </p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">
            Pending
          </p>
          <p className="mt-2 text-3xl font-bold text-amber-900">
            {counts.pending}
          </p>
        </div>

        <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-800">
            In Progress
          </p>
          <p className="mt-2 text-3xl font-bold text-blue-900">
            {counts.inProgress}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
            Resolved
          </p>
          <p className="mt-2 text-3xl font-bold text-emerald-900">
            {counts.resolved}
          </p>
        </div>
      </div>

      {/* Repeated Complaint Categories */}
      <section className="mt-8 rounded-xl border border-blue-100 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-blue-950">
              Repeated Complaint Categories
            </h2>
            <p className="text-xs text-slate-500">
              Categories with multiple submissions or keyword-matched repeated
              reports are highlighted.
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categorySummary.map((item) => {
            const isRepeated = item.total > 1 || item.repeated > 0;
            const sharePercent =
              counts.total > 0
                ? Math.round((item.total / counts.total) * 100)
                : 0;

            return (
              <div
                key={item.category}
                className={`rounded-lg border p-4 ${
                  isRepeated
                    ? 'border-blue-300 bg-blue-50/50'
                    : 'border-slate-200 bg-slate-50/40'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold text-blue-950">
                    {item.category}
                  </h3>
                  {isRepeated && (
                    <span className="shrink-0 rounded-full bg-blue-900 px-2 py-0.5 text-[11px] font-semibold text-white">
                      Repeated
                    </span>
                  )}
                </div>

                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-2xl font-bold text-blue-950">
                    {item.total}
                  </span>
                  <span className="text-xs text-slate-600">
                    {item.repeated} duplicate-flagged
                  </span>
                </div>

                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-blue-100">
                  <div
                    className="h-full rounded-full bg-blue-700"
                    style={{ width: `${sharePercent}%` }}
                  />
                </div>

                <div className="mt-2 flex gap-3 text-[11px] text-slate-600">
                  <span>Pending: {item.pending}</span>
                  <span>Active: {item.inProgress}</span>
                  <span>Resolved: {item.resolved}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Complaint Management Table / Cards */}
      <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-blue-950">All Complaints</h2>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title, category, location..."
              className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm focus:border-blue-600 focus:outline-none sm:w-64"
            />
            <div className="flex flex-wrap gap-1.5">
              {['All', ...STATUSES].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    statusFilter === status
                      ? 'bg-blue-900 text-white'
                      : 'bg-blue-50 text-blue-900 hover:bg-blue-100'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {filteredComplaints.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">
            No complaints found.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="py-3 pr-4 font-semibold">Complaint</th>
                  <th className="py-3 pr-4 font-semibold">Category & Location</th>
                  <th className="py-3 pr-4 font-semibold">Reporter</th>
                  <th className="py-3 pr-4 font-semibold">Status</th>
                  <th className="py-3 font-semibold">Update Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredComplaints.map((c) => (
                  <tr key={c.id} className="align-top hover:bg-blue-50/30">
                    <td className="py-4 pr-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-blue-800">
                          {c.id}
                        </span>
                        {c.similarToId && (
                          <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-medium text-amber-900">
                            Repeated ({c.similarToId})
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-semibold text-blue-950">
                        {c.title}
                      </p>
                      <p className="mt-1 max-w-md text-xs text-slate-600">
                        {c.description}
                      </p>
                    </td>
                    <td className="py-4 pr-4">
                      <span className="inline-block rounded bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-900">
                        {c.category}
                      </span>
                      <p className="mt-1 text-xs text-slate-600">
                        {c.location}
                      </p>
                    </td>
                    <td className="py-4 pr-4 text-xs text-slate-600">
                      <p className="font-medium text-slate-800">{c.name}</p>
                      <p className="mt-0.5">{formatDate(c.createdAt)}</p>
                    </td>
                    <td className="py-4 pr-4">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="py-4">
                      <select
                        aria-label={`Update status for ${c.title}`}
                        value={c.status}
                        onChange={(e) => onUpdateStatus(c.id, e.target.value)}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
