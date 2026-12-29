import { SITE_TITLE } from "@/lib/constants";
import Link from "next/link";
import { SearchLink } from "@/components/search-link";

const Header = () => {
  return (
    <header className="mb-14 mt-8 flex items-center justify-between gap-4">
      <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight leading-tight">
        <Link href="/" className="hover:text-accent transition-colors">
          {SITE_TITLE}
        </Link>
        <span className="text-accent">.</span>
      </h2>
      <SearchLink />
    </header>
  );
};

export default Header;
