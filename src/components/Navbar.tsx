import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100"
        >
          ⚡ Vibe Coding
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          <Link href="/lessons" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            Lessons
          </Link>
          <Link href="/resources" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            Resources
          </Link>
          <Link href="/about" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}
