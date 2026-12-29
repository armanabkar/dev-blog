import Link from "next/link";
import cn from "classnames";

type Props = {
  className?: string;
};

export function SearchLink({ className }: Props) {
  return (
    <Link
      href="/suche"
      aria-label="Suche"
      title="Suche"
      className={cn(
        "inline-flex p-2 -m-2 text-muted hover:text-accent transition-colors rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className
      )}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5 md:w-6 md:h-6"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.3-4.3" />
      </svg>
    </Link>
  );
}
