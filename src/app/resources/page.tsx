import Link from "next/link";

const resources = [
  {
    category: "AI Coding Tools",
    items: [
      {
        name: "GitHub Copilot",
        url: "https://github.com/features/copilot",
        description: "AI pair-programmer inside VS Code. Free tier available.",
      },
      {
        name: "Cursor",
        url: "https://cursor.sh",
        description: "An AI-native code editor built on VS Code.",
      },
      {
        name: "Windsurf",
        url: "https://codeium.com/windsurf",
        description: "Free AI coding assistant with chat and autocomplete.",
      },
      {
        name: "Bolt.new",
        url: "https://bolt.new",
        description: "AI-powered full-stack app builder in the browser.",
      },
    ],
  },
  {
    category: "Learning Resources",
    items: [
      {
        name: "freeCodeCamp",
        url: "https://www.freecodecamp.org",
        description: "Free courses on web development fundamentals.",
      },
      {
        name: "MDN Web Docs",
        url: "https://developer.mozilla.org",
        description: "The definitive reference for HTML, CSS, and JavaScript.",
      },
      {
        name: "Next.js Learn",
        url: "https://nextjs.org/learn",
        description: "Official interactive Next.js tutorial.",
      },
    ],
  },
  {
    category: "Community",
    items: [
      {
        name: "r/vibecoding",
        url: "https://www.reddit.com/r/vibecoding/",
        description: "Reddit community for vibe coders.",
      },
      {
        name: "GitHub Discussions",
        url: "https://github.com/orgs/community/discussions",
        description: "Ask questions and share projects with other developers.",
      },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
        Resources
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Helpful tools, tutorials, and communities to support your vibe coding
        journey.
      </p>

      <div className="mt-12 space-y-12">
        {resources.map((section) => (
          <section key={section.category}>
            <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
              {section.category}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {section.items.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-zinc-200 p-5 transition-all hover:border-zinc-400 hover:shadow-md dark:border-zinc-800 dark:hover:border-zinc-600"
                >
                  <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.name} ↗
                  </h3>
                  <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    {item.description}
                  </p>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link
          href="/lessons"
          className="rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white hover:bg-violet-700 transition-colors"
        >
          ← Back to Lessons
        </Link>
      </div>
    </div>
  );
}
