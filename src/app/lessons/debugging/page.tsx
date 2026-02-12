import Link from "next/link";

export default function Debugging() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/lessons"
        className="text-sm text-violet-600 hover:underline dark:text-violet-400"
      >
        ← Back to Lessons
      </Link>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
        Lesson 5: Debugging with AI
      </h1>

      <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert">
        <p>
          Things will break. That&apos;s normal in coding — vibe or otherwise.
          The good news: AI is excellent at fixing bugs when you describe the
          problem well.
        </p>

        <h2>The Debugging Loop</h2>
        <ol>
          <li><strong>See the error</strong> — read the error message or describe what went wrong</li>
          <li><strong>Tell the AI</strong> — paste the error or describe the unexpected behavior</li>
          <li><strong>Apply the fix</strong> — let AI suggest a solution and apply it</li>
          <li><strong>Test again</strong> — verify the fix works</li>
        </ol>

        <h2>Tips for Effective Bug Reports to AI</h2>
        <ul>
          <li>Copy-paste the exact error message</li>
          <li>Describe what you expected vs. what happened</li>
          <li>Tell it which file or section is problematic</li>
          <li>Share the relevant code context</li>
        </ul>

        <h2>Common Scenarios</h2>
        <ul>
          <li><strong>White screen:</strong> <em>&ldquo;The page is blank. Here&apos;s my code…&rdquo;</em></li>
          <li><strong>API not working:</strong> <em>&ldquo;I&apos;m getting a 404 error when calling this endpoint…&rdquo;</em></li>
          <li><strong>Styling broken:</strong> <em>&ldquo;The button is overlapping the header. Fix the layout.&rdquo;</em></li>
        </ul>

        <h2>Exercise</h2>
        <p>
          Intentionally break something in your weather app from Lesson 4 (e.g.,
          misspell a variable). Then use AI to debug it by pasting the error.
        </p>
      </div>

      <div className="mt-12 flex justify-between">
        <Link
          href="/lessons/first-app"
          className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
        >
          ← Previous
        </Link>
        <Link
          href="/lessons/best-practices"
          className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
        >
          Next: Best Practices →
        </Link>
      </div>
    </article>
  );
}
