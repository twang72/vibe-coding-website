import Link from "next/link";

export default function FirstApp() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link
        href="/lessons"
        className="text-sm text-violet-600 hover:underline dark:text-violet-400"
      >
        ← Back to Lessons
      </Link>

      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
        Lesson 4: Building Your First App
      </h1>

      <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert">
        <p>
          It&apos;s time to build something real! In this lesson, you&apos;ll
          create a simple weather app using only natural-language prompts.
        </p>

        <h2>The Project: A Weather Dashboard</h2>
        <p>
          We&apos;ll build a single-page app that lets users type a city name
          and see the current weather.
        </p>

        <h2>Step 1 — Scaffold the project</h2>
        <p>
          Open Copilot Chat and say: <em>&ldquo;Create a new HTML file with a
          clean, modern design. Add an input field for a city name and a button
          that says Check Weather.&rdquo;</em>
        </p>

        <h2>Step 2 — Add the API call</h2>
        <p>
          Next prompt: <em>&ldquo;When the button is clicked, fetch weather
          data from the OpenWeatherMap API and display the temperature and
          description below the input.&rdquo;</em>
        </p>

        <h2>Step 3 — Style it</h2>
        <p>
          Follow up: <em>&ldquo;Make it look professional with a gradient
          background, rounded cards, and nice typography.&rdquo;</em>
        </p>

        <h2>Step 4 — Handle errors</h2>
        <p>
          Ask: <em>&ldquo;Add error handling so if the city isn&apos;t found, show
          a friendly error message.&rdquo;</em>
        </p>

        <h2>Key Takeaway</h2>
        <p>
          Notice how you built a complete app in 4 prompts without writing
          any code yourself. That&apos;s the power of vibe coding!
        </p>
      </div>

      <div className="mt-12 flex justify-between">
        <Link
          href="/lessons/writing-prompts"
          className="rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
        >
          ← Previous
        </Link>
        <Link
          href="/lessons/debugging"
          className="rounded-full bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
        >
          Next: Debugging with AI →
        </Link>
      </div>
    </article>
  );
}
