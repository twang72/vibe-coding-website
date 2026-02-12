import Link from "next/link";

interface LessonCardProps {
  number: number;
  title: string;
  description: string;
  href: string;
  tag?: string;
}

export default function LessonCard({
  number,
  title,
  description,
  href,
  tag,
}: LessonCardProps) {
  return (
    <Link
      href={href}
      className="group block rounded-xl border border-zinc-200 p-6 transition-all hover:border-zinc-400 hover:shadow-md dark:border-zinc-800 dark:hover:border-zinc-600"
    >
      <div className="flex items-start gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-sm font-bold text-violet-700 dark:bg-violet-900/30 dark:text-violet-400">
          {number}
        </span>
        <div>
          <h3 className="font-semibold text-zinc-900 group-hover:text-violet-700 dark:text-zinc-100 dark:group-hover:text-violet-400 transition-colors">
            {title}
          </h3>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {description}
          </p>
          {tag && (
            <span className="mt-3 inline-block rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
              {tag}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
