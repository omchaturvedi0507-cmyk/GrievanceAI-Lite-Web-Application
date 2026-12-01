import { useMemo, useState } from 'react';
import StatusBadge from './StatusBadge';
import {
  CATEGORIES,
  findSimilarComplaints,
  formatDate,
} from '../utils/complaints';

export default function UserDashboard({
  complaints,
  session,
  onAddComplaint,
}) {
  const [name, setName] = useState(session?.name || '');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');

  const similarMatches = useMemo(() => {
    if (!title.trim() && !description.trim()) return [];
    return findSimilarComplaints(
      { title, description, category, location },
      complaints
    ).slice(0, 3);
  }, [title, description, category, location, complaints]);

  const filteredComplaints = useMemo(() => {
    if (statusFilter === 'All') return complaints;
    return complaints.filter((c) => c.status === statusFilter);
  }, [complaints, statusFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !title.trim() || !location.trim() || !description.trim()) {
      return;
    }

    const topMatch = similarMatches[0] || null;
    const newComplaint = onAddComplaint({
      name: name.trim(),
      title: title.trim(),
      category,
      location: location.trim(),
      description: description.trim(),
      similarToId: topMatch ? topMatch.complaint.id : null,
    });

    setTitle('');
    setLocation('');
    setDescription('');

    setFeedback({
      id: newComplaint.id,
      matchedTitle: topMatch ? topMatch.complaint.title : null,
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-blue-950">User Dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">
            Submit a public grievance and view submitted complaints.
          </p>
        </div>
        <span className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-900">
          {complaints.length} Total Complaints Logged
        </span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Complaint Submission Form */}
        <section className="lg:col-span-5">
          <div className="rounded-xl border border-blue-100 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-bold text-blue-950">
              Submit a Complaint
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Duplicate detection automatically checks keywords as you type.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="complaint-name"
                  className="block text-sm font-medium text-slate-700"
                >
                  Name
                </label>
                <input
                  id="complaint-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="complaint-title"
                  className="block text-sm font-medium text-slate-700"
                >
                  Complaint Title
                </label>
                <input
                  id="complaint-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Broken streetlight near Oak Avenue"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="complaint-category"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Category
                  </label>
                  <select
                    id="complaint-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="complaint-location"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Location
                  </label>
                  <input
                    id="complaint-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., Oak Avenue, Ward 3"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="complaint-description"
                  className="block text-sm font-medium text-slate-700"
                >
                  Description
                </label>
                <textarea
                  id="complaint-description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the issue clearly..."
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-600 focus:outline-none"
                />
              </div>

              {/* Duplicate Complaint Alert */}
              {similarMatches.length > 0 && (
                <div
                  role="alert"
                  className="rounded-lg border border-amber-300 bg-amber-50 p-3.5 text-sm text-amber-950"
                >
                  <p className="font-semibold">
                    Similar complaint already exists
                  </p>
                  <p className="mt-1 text-xs text-amber-800">
                    Matching keywords were found in existing grievance reports:
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {similarMatches.map(({ complaint, matchedKeywords }) => (
                      <li
                        key={complaint.id}
                        className="rounded border border-amber-200 bg-white px-2.5 py-1.5 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-blue-950">
                            {complaint.title}
                          </span>
                          <StatusBadge status={complaint.status} />
                        </div>
                        <div className="mt-0.5 text-slate-600">
                          {complaint.location} • Keywords:{' '}
                          <span className="font-medium text-amber-900">
                            {matchedKeywords.join(', ')}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-amber-800">
                    You can still submit if needed—it will be tagged as a
                    repeated issue for priority review.
                  </p>
                </div>
              )}

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Submit Complaint
              </button>

              {feedback && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900">
                  <span className="font-semibold">
                    Complaint {feedback.id} submitted!
                  </span>{' '}
                  {feedback.matchedTitle
                    ? `Tagged as similar to "${feedback.matchedTitle}".`
                    : 'Your grievance has been recorded.'}
                </div>
              )}
            </form>
          </div>
        </section>

        {/* Submitted Complaints List */}
        <section className="lg:col-span-7">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-blue-950">
                Submitted Complaints
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {['All', 'Pending', 'In Progress', 'Resolved'].map((status) => (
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

            {filteredComplaints.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                No complaints match the selected filter.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {filteredComplaints.map((c) => (
                  <article
                    key={c.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/50 p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold text-blue-800">
                            {c.id}
                          </span>
                          <span className="rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-900">
                            {c.category}
                          </span>
                          {c.similarToId && (
                            <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900">
                              Similar to {c.similarToId}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1.5 text-base font-semibold text-blue-950">
                          {c.title}
                        </h3>
                      </div>
                      <StatusBadge status={c.status} />
                    </div>

                    <p className="mt-2 text-sm text-slate-600">
                      {c.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                      <span>
                        <strong className="text-slate-700">By:</strong> {c.name}
                      </span>
                      <span>
                        <strong className="text-slate-700">Location:</strong>{' '}
                        {c.location}
                      </span>
                      <span>
                        <strong className="text-slate-700">Date:</strong>{' '}
                        {formatDate(c.createdAt)}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
