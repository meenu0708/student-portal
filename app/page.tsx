import StudentCard, { type StudentCardProps } from "@/components/StudentCard";

const students: StudentCardProps[] = [
  {
    name: "Meenu",
    course: "Forward Deployed Engineer",
    status: "Enrolled",
  },
  {
    name: "Poornima",
    course: "Data Science & Analytics",
    status: "Enrolled",
  },
  {
    name: "Kavya",
    course: "Full stack development",
    status: "Enrolled",
  },
  {
    name: "Arya",
    course: "AI Software testing",
    status: "Pending",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-10 font-sans">
      <section className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-blue-950">
          Student Directory
        </h1>
        <p className="mt-2 text-base text-slate-600">
          Browse registered students, their enrolled courses, and current enrollment status.
        </p>
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {students.map((student) => (
          <StudentCard
            key={student.name}
            name={student.name}
            course={student.course}
            status={student.status}
          />
        ))}
      </section>
    </main>
  );
}
