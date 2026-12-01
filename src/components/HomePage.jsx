export default function HomePage({ complaints, onGetStarted, onLoginClick }) {
  const total = complaints.length;
  const pending = complaints.filter((c) => c.status === 'Pending').length;
  const resolved = complaints.filter((c) => c.status === 'Resolved').length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      {/* Hero Section */}
      <section className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-blue-50/70 p-6 sm:p-12">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-800">
            Civic Grievance Management Prototype
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-blue-950 sm:text-5xl">
            GrievanceAI Lite
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            A simple, fast complaint management system that helps citizens report
            public issues, automatically detects repeated complaints using
            keyword matching, and lets administrators organize and resolve
            grievances efficiently.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onGetStarted}
              className="rounded-lg bg-blue-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Get Started
            </button>
            <button
              type="button"
              onClick={onLoginClick}
              className="rounded-lg border border-blue-300 bg-white px-6 py-3 text-sm font-semibold text-blue-900 hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Login
            </button>
          </div>
        </div>

        {/* Live Snapshot Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-blue-100 pt-6 sm:grid-cols-3">
          <div className="rounded-xl border border-blue-100 bg-white p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Total Logged Grievances
            </p>
            <p className="mt-1 text-2xl font-bold text-blue-950">{total}</p>
          </div>
          <div className="rounded-xl border border-blue-100 bg-white p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Awaiting Action
            </p>
            <p className="mt-1 text-2xl font-bold text-blue-700">{pending}</p>
          </div>
          <div className="rounded-xl border border-blue-100 bg-white p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Resolved Issues
            </p>
            <p className="mt-1 text-2xl font-bold text-emerald-700">{resolved}</p>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-900">
            01
          </div>
          <h2 className="mt-4 text-lg font-semibold text-blue-950">
            Easy Complaint Submission
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Citizens submit grievances with their name, title, category,
            location, and description in seconds—no complicated sign-up needed.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-900">
            02
          </div>
          <h2 className="mt-4 text-lg font-semibold text-blue-950">
            Duplicate Detection
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Built-in keyword matching checks existing complaints in real time
            and alerts users when a similar issue has already been reported.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-sm font-bold text-blue-900">
            03
          </div>
          <h2 className="mt-4 text-lg font-semibold text-blue-950">
            Admin Organization
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Administrators track Pending, In Progress, and Resolved complaints,
            update statuses, and view repeated complaint categories.
          </p>
        </div>
      </section>
    </div>
  );
}
