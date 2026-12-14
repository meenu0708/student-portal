export type StudentCardProps = {
  name: string;
  course: string;
  status: 'Enrolled' | 'Pending';
};

export default function StudentCard({ name, course, status }: StudentCardProps) {
  const isEnrolled = status === 'Enrolled';

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{name}</h2>
          <p className="mt-1 text-sm text-slate-600">{course}</p>
        </div>

        <span
          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
            isEnrolled
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {status}
        </span>
      </div>
    </div>
  );
}
