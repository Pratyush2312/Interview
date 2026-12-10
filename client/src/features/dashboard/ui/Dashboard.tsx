import { useAppSelector } from "../../../app/hooks";
import { Link } from "react-router";
import { ArrowUpRight, Mic, History } from "lucide-react";

const STATS = [
  { label: "Total interviews", value: "0" },
  { label: "Average score", value: "—" },
  { label: "Practice time", value: "0 min" },
];

const Dashboard = () => {
  const { user } = useAppSelector((state) => state.auth);

  return (
    <div className="flex w-full min-w-0 flex-col gap-8 p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Hello, {user?.name?.split(" ")[0] ?? "User"}
        </h1>

        <p className="text-sm text-neutral-400">
          Here's an overview of your interview preparation.
        </p>
      </header>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {STATS.map(({ label, value }) => (
          <div
            key={label}
            className="flex flex-col gap-3 rounded-lg border border-neutral-800 p-5">
            <p className="text-sm text-neutral-400">{label}</p>

            <h2 className="text-2xl font-semibold">{value}</h2>
          </div>
        ))}
      </section>

      {/* New Interview */}
      <section className="flex flex-col gap-6 rounded-lg border border-neutral-800 bg-neutral-900/40 p-5 sm:p-6 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-col gap-3">
          <Mic size={24} className="text-neutral-400" />

          <h2 className="text-lg font-medium">Start a mock interview</h2>

          <p className="max-w-md text-sm leading-relaxed text-neutral-400">
            Practice real interview scenarios with an AI interviewer and receive
            personalized feedback.
          </p>
        </div>

        <Link
          to="/interview"
          className="flex shrink-0 items-center justify-center gap-2 rounded-md bg-white px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-neutral-200 sm:self-start xl:self-center">
          New Interview
          <ArrowUpRight size={16} />
        </Link>
      </section>

      {/* Recent Interviews */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-base font-medium sm:text-lg">
            Recent interviews
          </h2>

          <Link
            to="/history"
            className="shrink-0 text-sm text-neutral-400 transition-colors hover:text-white">
            View all
          </Link>
        </div>

        <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-neutral-800 px-4 py-14 text-center">
          <History size={28} className="text-neutral-600" />

          <p className="text-sm font-medium text-neutral-300">
            No interviews yet
          </p>

          <p className="text-xs text-neutral-500 sm:text-sm">
            Your completed interviews will appear here.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
