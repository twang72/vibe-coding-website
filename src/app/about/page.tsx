import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
        About This Course
      </h1>

      <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert">
        <p>
          <strong>Learn Vibe Coding</strong> is a free, beginner-friendly course
          designed to teach anyone how to build software using AI-assisted
          development — no prior programming experience required.
        </p>

        <h2>Who Is This For?</h2>
        <ul>
          <li>Students curious about building software</li>
          <li>Professionals who want to automate tasks</li>
          <li>Creators who have ideas but don&apos;t know how to code</li>
          <li>Anyone interested in how AI is changing development</li>
        </ul>

        <h2>What You&apos;ll Learn</h2>
        <p>
          By the end of this course, you&apos;ll be able to take an idea —
          a personal website, a simple tool, or a prototype — and turn it into
          a working application by collaborating with AI.
        </p>

        <h2>Teaching Philosophy</h2>
        <p>
          We believe the best way to learn is by <strong>doing</strong>. Every
          lesson includes hands-on exercises where you&apos;ll build real things.
          We focus on practical skills over theory, and we encourage
          experimentation.
        </p>

        <h2>Built With Vibe Coding</h2>
        <p>
          This very website was built using vibe coding! It&apos;s a Next.js
          site created by describing each page and component to an AI assistant.
        </p>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/lessons"
          className="rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
        >
          Start Learning →
        </Link>
      </div>
    </div>
  );
}
