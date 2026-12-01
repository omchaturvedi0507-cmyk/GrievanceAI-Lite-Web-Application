export default function StatusBadge({ status }) {
  const styles = {
    Pending: 'bg-amber-50 text-amber-800 border-amber-200',
    'In Progress': 'bg-blue-50 text-blue-800 border-blue-200',
    Resolved: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
        styles[status] || 'bg-slate-100 text-slate-700 border-slate-200'
      }`}
    >
      {status}
    </span>
  );
}
