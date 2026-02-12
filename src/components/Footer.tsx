export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-5xl px-6 py-8 text-center text-sm text-zinc-500">
        <p>© {new Date().getFullYear()} Learn Vibe Coding. Built for students who want to build with AI.</p>
      </div>
    </footer>
  );
}
