export default function About() {
  return (
    <div className="max-w-2xl mx-auto px-5 py-12">
      <h1 className="font-display text-3xl font-bold text-brand-dark">About StudyTrack</h1>

      <div className="prose mt-6 space-y-5 text-gray-700 leading-relaxed">
        <p>
          StudyTrack is a lightweight assignment planner built for university
          students who juggle multiple courses and overlapping deadlines. It was
          created as a project for the <em>Introduction to AI Programming</em>{" "}
          course, 2026 Spring semester.
        </p>

        <div>
          <h2 className="font-display text-xl font-bold text-ink mb-2">How to use it</h2>
          <ol className="list-decimal list-inside space-y-1.5">
            <li>Go to <strong>Add Assignment</strong> and register your tasks with a due date and priority.</li>
            <li>Open the <strong>Dashboard</strong> to see everything sorted by deadline, with a D-day badge on each item.</li>
            <li>Check off assignments as you finish them and watch your per-subject progress grow.</li>
          </ol>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-ink mb-2">Your data stays with you</h2>
          <p>
            StudyTrack requires no account and no server. Everything you add is
            saved directly in your browser using localStorage, so your data
            never leaves your device.
          </p>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold text-ink mb-2">Built with</h2>
          <p>Next.js 14 (App Router), React 18, and Tailwind CSS. Deployed on Vercel.</p>
        </div>
      </div>
    </div>
  );
}
