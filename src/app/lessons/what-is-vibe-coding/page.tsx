import Link from "next/link";

export default function WhatIsVibeCoding() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/lessons"
        className="text-sm text-violet-600 hover:underline dark:text-violet-400"
      >
        ← Back to Lessons
      </Link>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
        Lesson 1: What Is Vibe Coding?
      </h1>

      <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert">
        <p>
          <strong>Vibe coding</strong> is a new approach to software development
          where you describe what you want in plain English (or any language),
          and an AI assistant writes the code for you. Instead of memorizing
          syntax, you focus on <em>what</em> the software should do — the AI
          handles the <em>how</em>.
        </p>

        <h2>The Core Idea</h2>
        <p>
          Traditional coding requires learning a programming language, its
          syntax rules, frameworks, and tooling. Vibe coding flips this: you
          become the <strong>director</strong> and the AI becomes the{" "}
          <strong>developer</strong>. Your job is to clearly communicate your
          vision.
        </p>

        <h2>When Does Vibe Coding Work Best?</h2>
        <ul>
          <li>Prototyping ideas quickly</li>
          <li>Building personal tools and side projects</li>
          <li>Learning how code works by reading AI-generated output</li>
          <li>Automating repetitive tasks</li>
        </ul>

        <h2>Limitations to Keep in Mind</h2>
        <ul>
          <li>AI can produce bugs — always review and test the output</li>
          <li>Complex, large-scale systems still benefit from deep coding knowledge</li>
          <li>Security-sensitive code needs careful human review</li>
        </ul>

        <h2>Exercise</h2>
        <p>
          Open an AI chat assistant (like GitHub Copilot Chat or ChatGPT) and
          ask it: <em>&ldquo;Build me a simple HTML page that says Hello World
          with a blue background.&rdquo;</em> See what it generates. Try
          modifying your prompt to change the color or add more text.
        </p>
      </div>

      <div className="mt-12 flex justify-end">
        <Link
          href="/lessons/setup-tools"
          className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
        >
          Next: Setting Up Your Tools →
        </Link>
      </div>
    </article>
  );
}
