import Link from "next/link";

export default function BestPractices() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/lessons"
        className="text-sm text-violet-600 hover:underline dark:text-violet-400"
      >
        ← Back to Lessons
      </Link>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
        Lesson 6: Best Practices & Pitfalls
      </h1>

      <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert">
        <h2>Do&apos;s</h2>
        <ul>
          <li><strong>Save often</strong> — commit to Git after each working change</li>
          <li><strong>Test after each prompt</strong> — don&apos;t stack 10 changes without checking</li>
          <li><strong>Keep scope small</strong> — build one feature at a time</li>
          <li><strong>Read the output</strong> — even if you didn&apos;t write it, understand what it does</li>
          <li><strong>Use version control</strong> — Git lets you undo mistakes easily</li>
        </ul>

        <h2>Don&apos;ts</h2>
        <ul>
          <li><strong>Don&apos;t blindly accept</strong> — always review AI-generated code</li>
          <li><strong>Don&apos;t skip testing</strong> — bugs hide in untested code</li>
          <li><strong>Don&apos;t fight the AI</strong> — if it keeps going the wrong direction, start a fresh conversation</li>
          <li><strong>Don&apos;t ignore security</strong> — never paste API keys in public code</li>
        </ul>

        <h2>When to Start Over</h2>
        <p>
          If your project has accumulated too many patches and workarounds, it
          may be faster to describe the whole thing fresh with what you&apos;ve
          learned. Vibe coding makes rebuilds cheap!
        </p>

        <h2>Going Further</h2>
        <p>
          As you get comfortable, consider learning some coding fundamentals.
          Understanding HTML, CSS, and basic JavaScript will make your prompts
          even more effective and help you spot AI mistakes faster.
        </p>
      </div>

      <div className="mt-12 flex justify-between">
        <Link
          href="/lessons/debugging"
          className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
        >
          ← Previous
        </Link>
        <Link
          href="/resources"
          className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
        >
          Explore Resources →
        </Link>
      </div>
    </article>
  );
}
