import Link from "next/link";
import LessonCard from "@/components/LessonCard";

const lessons = [
  {
    number: 1,
    title: "What Is Vibe Coding?",
    description:
      "Understand the philosophy: describe what you want, let AI write the code.",
    href: "/lessons/what-is-vibe-coding",
    tag: "Beginner",
  },
  {
    number: 2,
    title: "Setting Up Your Tools",
    description:
      "Install VS Code, GitHub Copilot, and other AI-powered tools to get started.",
    href: "/lessons/setup-tools",
    tag: "Beginner",
  },
  {
    number: 3,
    title: "Writing Great Prompts",
    description:
      "Learn how to describe features clearly so AI produces the code you want.",
    href: "/lessons/writing-prompts",
    tag: "Core Skill",
  },
  {
    number: 4,
    title: "Building Your First App",
    description:
      "Go from zero to a working web app using only natural-language instructions.",
    href: "/lessons/first-app",
    tag: "Hands-on",
  },
  {
    number: 5,
    title: "Debugging with AI",
    description:
      "When things go wrong, learn how to guide AI to find and fix bugs.",
    href: "/lessons/debugging",
    tag: "Intermediate",
  },
  {
    number: 6,
    title: "Best Practices & Pitfalls",
    description:
      "Tips for staying productive and avoiding common vibe-coding mistakes.",
    href: "/lessons/best-practices",
    tag: "Advanced",
  },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      {/* Hero */}
      <section className="mb-20 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-6xl">
          Learn <span className="text-violet-600 dark:text-violet-400">Vibe Coding</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          Build real software by describing what you want — no prior coding
          experience required. This course teaches you how to collaborate with AI
          to turn your ideas into working applications.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/lessons"
            className="rounded-full bg-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-violet-700 transition-colors"
          >
            Start Learning →
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
          >
            About This Course
          </Link>
        </div>
      </section>

      {/* Lessons preview */}
      <section>
        <h2 className="mb-8 text-2xl font-bold text-zinc-900 dark:text-zinc-100">
          Course Outline
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {lessons.map((lesson) => (
            <LessonCard key={lesson.number} {...lesson} />
          ))}
        </div>
      </section>
    </div>
  );
}
