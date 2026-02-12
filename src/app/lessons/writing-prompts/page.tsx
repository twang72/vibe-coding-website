import Link from "next/link";

export default function WritingPrompts() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/lessons"
        className="text-sm text-violet-600 hover:underline dark:text-violet-400"
      >
        ← Back to Lessons
      </Link>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
        Lesson 3: Writing Great Prompts
      </h1>

      <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert">
        <p>
          In vibe coding, your prompt <strong>is</strong> your code. The clearer
          and more specific your instructions, the better the AI output. This
          lesson covers the key techniques.
        </p>

        <h2>Principle 1 — Be Specific</h2>
        <p>Bad: <em>&ldquo;Make a website.&rdquo;</em></p>
        <p>
          Good: <em>&ldquo;Create a landing page with a hero section that has a
          headline, subtitle, and a purple call-to-action button.&rdquo;</em>
        </p>

        <h2>Principle 2 — Break It Down</h2>
        <p>
          Don&apos;t ask for an entire app in one prompt. Build incrementally:
        </p>
        <ol>
          <li>First, ask for the basic structure</li>
          <li>Then, add features one at a time</li>
          <li>Test after each step</li>
        </ol>

        <h2>Principle 3 — Provide Context</h2>
        <p>
          Tell the AI what you&apos;re building, what tech stack you are using,
          and what you&apos;ve already done. The more it knows, the better it
          can help.
        </p>

        <h2>Principle 4 — Iterate</h2>
        <p>
          If the first result isn&apos;t right, don&apos;t start over. Say
          what&apos;s wrong: <em>&ldquo;The button should be on the right side,
          not centered.&rdquo;</em>
        </p>

        <h2>Prompt Templates</h2>
        <pre><code>{`"I'm building a [type of app] using [tech stack].
I need a [component/feature] that [does X].
It should look like [description] and handle [edge case]."`}</code></pre>

        <h2>Exercise</h2>
        <p>
          Use the template above to write a prompt for a to-do list app. Ask
          your AI assistant to build it, then iterate on the design with 2-3
          follow-up prompts.
        </p>
      </div>

      <div className="mt-12 flex justify-between">
        <Link
          href="/lessons/setup-tools"
          className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
        >
          ← Previous
        </Link>
        <Link
          href="/lessons/first-app"
          className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
        >
          Next: Build Your First App →
        </Link>
      </div>
    </article>
  );
}
