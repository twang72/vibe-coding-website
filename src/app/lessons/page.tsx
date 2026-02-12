import LessonCard from "@/components/LessonCard";

const lessons = [
  {
    number: 1,
    title: "What Is Vibe Coding?",
    description:
      "Understand the philosophy: describe what you want, let AI write the code. Learn the core mindset shift from traditional programming.",
    href: "/lessons/what-is-vibe-coding",
    tag: "Beginner",
  },
  {
    number: 2,
    title: "Setting Up Your Tools",
    description:
      "Install VS Code, GitHub Copilot, Cursor, and other AI-powered coding tools. Get your environment ready to vibe.",
    href: "/lessons/setup-tools",
    tag: "Beginner",
  },
  {
    number: 3,
    title: "Writing Great Prompts",
    description:
      "The quality of AI output depends on your prompt. Learn techniques for clear, specific, and effective instructions.",
    href: "/lessons/writing-prompts",
    tag: "Core Skill",
  },
  {
    number: 4,
    title: "Building Your First App",
    description:
      "Go from zero to a working web app using only natural-language instructions. A step-by-step guided project.",
    href: "/lessons/first-app",
    tag: "Hands-on",
  },
  {
    number: 5,
    title: "Debugging with AI",
    description:
      "When things go wrong, learn how to describe problems to AI and iterate toward a fix without knowing the code internals.",
    href: "/lessons/debugging",
    tag: "Intermediate",
  },
  {
    number: 6,
    title: "Best Practices & Pitfalls",
    description:
      "Common mistakes, when to start over vs. iterate, keeping project scope manageable, and staying in control.",
    href: "/lessons/best-practices",
    tag: "Advanced",
  },
];

export default function LessonsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
        All Lessons
      </h1>
      <p className="mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
        Work through these lessons in order, or jump to whichever topic
        interests you. Each lesson includes explanations, examples, and
        hands-on exercises.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {lessons.map((lesson) => (
          <LessonCard key={lesson.number} {...lesson} />
        ))}
      </div>
    </div>
  );
}
