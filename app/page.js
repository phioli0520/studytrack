import Link from "next/link";

export default function Home() {
  return (
    <div className="bg-grid">
      <section className="max-w-5xl mx-auto px-5 py-20 md:py-28">
        <div className="animate-fade-up">
          <span className="inline-block text-sm font-medium text-brand bg-brand/10 px-3 py-1 rounded-full">
            For university students
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-brand-dark mt-5 leading-tight">
            Never miss a<br />deadline again.
          </h1>
          <p className="text-lg text-gray-600 mt-5 max-w-xl">
            StudyTrack helps you organize assignments by subject, see what&apos;s
            due next with a clear D-day counter, and track your progress through
            the semester — all in one place, no login required.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-xl bg-brand text-white font-medium hover:bg-brand-dark transition-colors"
            >
              Open Dashboard
            </Link>
            <Link
              href="/add"
              className="px-6 py-3 rounded-xl border border-gray-300 text-ink font-medium hover:border-brand hover:text-brand transition-colors"
            >
              Add an Assignment
            </Link>
          </div>
        </div>

        {/* Feature highlights */}
        <div className="grid md:grid-cols-3 gap-4 mt-20">
          {[
            {
              title: "D-day at a glance",
              desc: "Color-coded badges show exactly how urgent each assignment is.",
            },
            {
              title: "Per-subject progress",
              desc: "Watch your completion rate climb for every course you take.",
            },
            {
              title: "Saved in your browser",
              desc: "Your data stays on your device. No account, no setup.",
            },
          ].map((f, i) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl border border-gray-200 p-6 animate-fade-up"
              style={{ animationDelay: `${0.1 * (i + 1)}s` }}
            >
              <div className="w-10 h-10 rounded-xl bg-brand/10 text-brand grid place-items-center font-display font-bold text-lg">
                {i + 1}
              </div>
              <h3 className="font-display text-lg font-bold text-ink mt-4">{f.title}</h3>
              <p className="text-gray-600 text-sm mt-1.5">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
