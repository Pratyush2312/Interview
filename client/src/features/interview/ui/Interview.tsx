import { useState } from "react";
import { Mic, ArrowRight, Headphones } from "lucide-react";
import { useNavigate } from "react-router";

const INTERVIEW_TYPES = ["Technical", "Behavioral", "HR", "Mixed"] as const;

const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"] as const;

const DURATIONS = [10] as const;

type InterviewType = (typeof INTERVIEW_TYPES)[number];
type Difficulty = (typeof DIFFICULTIES)[number];
type Duration = (typeof DURATIONS)[number];

const Interview = () => {
  const [role, setRole] = useState("");
  const [interviewType, setInterviewType] =
    useState<InterviewType>("Technical");
  const [difficulty, setDifficulty] = useState<Difficulty>("Intermediate");
  const [duration, setDuration] = useState<Duration>(10);
  const [description, setDescription] = useState("");
  const navigate = useNavigate();
  const handleStartInterview = () => {
    const config = {
      role: role.trim(),
      interviewType,
      difficulty,
      duration,
      description: description.trim(),
    };
    navigate("/interview/6b1cf9eeeef96726307643de");
    console.log(config);
    // Connect interview API
  };

  const inputClass =
    "w-full rounded-md border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-neutral-600 focus:border-neutral-500";

  const optionClass = (active: boolean) =>
    `rounded-md border px-4 py-3 text-sm transition-colors ${
      active
        ? "border-neutral-400 bg-neutral-800 text-white"
        : "border-neutral-800 text-neutral-400 hover:bg-neutral-900 hover:text-white"
    }`;

  return (
    <div className="flex w-full min-w-0 flex-col gap-8 p-4 text-white sm:p-6 lg:p-8">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          New Interview
        </h1>

        <p className="text-sm text-neutral-400">
          Configure your interview based on your preparation goals.
        </p>
      </header>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_320px]">
        {/* Interview configuration */}
        <section className="flex min-w-0 flex-col gap-6 rounded-lg border border-neutral-800 p-5 sm:p-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-medium">Interview configuration</h2>

            <p className="text-sm text-neutral-500">
              Customize your interview session.
            </p>
          </div>

          {/* Job role */}
          <div className="flex flex-col gap-2">
            <label htmlFor="role" className="text-sm font-medium">
              Target role
            </label>

            <input
              id="role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="e.g. Frontend Developer"
              className={inputClass}
            />
          </div>

          {/* Interview type */}
          <fieldset className="flex flex-col gap-3">
            <legend className="pb-3 text-sm font-medium">Interview type</legend>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {INTERVIEW_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={interviewType === type}
                  onClick={() => setInterviewType(type)}
                  className={optionClass(interviewType === type)}>
                  {type}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Difficulty */}
          <fieldset className="flex flex-col gap-3">
            <legend className="pb-3 text-sm font-medium">Difficulty</legend>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {DIFFICULTIES.map((level) => (
                <button
                  key={level}
                  type="button"
                  aria-pressed={difficulty === level}
                  onClick={() => setDifficulty(level)}
                  className={optionClass(difficulty === level)}>
                  {level}
                </button>
              ))}
            </div>
          </fieldset>

          {/* Duration */}
          <fieldset className="flex flex-col gap-3">
            <legend className="pb-3 text-sm font-medium">
              Interview duration
            </legend>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {DURATIONS.map((time) => (
                <button
                  key={time}
                  type="button"
                  aria-pressed={duration === time}
                  onClick={() => setDuration(time)}
                  className={optionClass(duration === time)}>
                  {time} min
                </button>
              ))}
            </div>
          </fieldset>

          {/* Job description */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="description"
              className="flex flex-wrap items-center gap-2 text-sm font-medium">
              Job description
              <span className="text-xs font-normal text-neutral-500">
                Optional
              </span>
            </label>

            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Paste a job description or mention specific topics you want to practice..."
              rows={5}
              className={`${inputClass} resize-y`}
            />
          </div>

          <button
            type="button"
            disabled={!role.trim()}
            onClick={handleStartInterview}
            className="flex items-center justify-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-40">
            Start Interview
            <ArrowRight size={17} />
          </button>
        </section>

        {/* Right section */}
        <aside className="flex flex-col gap-4">
          {/* Session summary */}
          <section className="flex flex-col gap-5 rounded-lg border border-neutral-800 p-5">
            <h2 className="text-base font-medium">Session summary</h2>

            <div className="flex flex-col gap-4">
              {[
                { label: "Role", value: role.trim() || "Not selected" },
                { label: "Type", value: interviewType },
                { label: "Difficulty", value: difficulty },
                { label: "Duration", value: `${duration} minutes` },
                { label: "Mode", value: "Voice interview" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-4 text-sm">
                  <span className="shrink-0 text-neutral-500">{label}</span>

                  <span className="min-w-0 break-words text-right text-neutral-200">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Before you begin */}
          <section className="flex flex-col gap-4 rounded-lg border border-neutral-800 p-5">
            <h2 className="text-base font-medium">Before you begin</h2>

            <div className="flex items-start gap-3">
              <Mic size={18} className="shrink-0 text-neutral-400" />

              <div className="flex flex-col gap-1">
                <p className="text-sm">Microphone access</p>
                <p className="text-xs leading-relaxed text-neutral-500">
                  Ensure your microphone is connected and working.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Headphones size={18} className="shrink-0 text-neutral-400" />

              <div className="flex flex-col gap-1">
                <p className="text-sm">Quiet environment</p>
                <p className="text-xs leading-relaxed text-neutral-500">
                  Use headphones and avoid background noise.
                </p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Interview;
