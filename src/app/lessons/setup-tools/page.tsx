import Link from "next/link";

export default function SetupTools() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/lessons"
        className="text-sm text-violet-600 hover:underline dark:text-violet-400"
      >
        ← Back to Lessons
      </Link>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
        Lesson 2: Setting Up Your Tools
      </h1>

      <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert">
        <p>
          Before you start vibe coding, you need a few tools installed. The good
          news: everything is free to get started.
        </p>

        <h2>Step 1 — Install VS Code</h2>
        <p>
          <a href="https://code.visualstudio.com/" target="_blank" rel="noopener noreferrer">
            Visual Studio Code
          </a>{" "}
          is a free code editor from Microsoft. It&apos;s the most popular editor
          for web development and has the best AI integration.
        </p>

        <h2>Step 2 — Install GitHub Copilot</h2>
        <p>
          GitHub Copilot is an AI pair-programmer that lives inside VS Code. It
          suggests code as you type and can chat with you about your project.
        </p>
        <ol>
          <li>Open VS Code</li>
          <li>Go to Extensions (Ctrl+Shift+X)</li>
          <li>Search for &ldquo;GitHub Copilot&rdquo;</li>
          <li>Click Install</li>
          <li>Sign in with your GitHub account</li>
        </ol>

        <h2>Step 3 — Optional: Try Cursor</h2>
        <p>
          <a href="https://cursor.sh/" target="_blank" rel="noopener noreferrer">
            Cursor
          </a>{" "}
          is a fork of VS Code built specifically for AI-assisted coding. It
          offers a chat panel, inline edits, and multi-file understanding out
          of the box.
        </p>

        <h2>Step 4 — Create a Project Folder</h2>
        <p>
          Create a new folder on your computer (e.g., <code>my-first-vibe-project</code>).
          Open it in VS Code. You&apos;re ready to start!
        </p>

        <h2>Exercise</h2>
        <p>
          Install VS Code and GitHub Copilot. Open the Copilot Chat panel
          (Ctrl+Shift+I) and ask it: <em>&ldquo;What can you help me build?&rdquo;</em>
        </p>
      </div>

      <div className="mt-12 flex justify-between">
        <Link
          href="/lessons/what-is-vibe-coding"
          className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
        >
          ← Previous
        </Link>
        <Link
          href="/lessons/writing-prompts"
          className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
        >
          Next: Writing Prompts →
        </Link>
      </div>
    </article>
  );
}
