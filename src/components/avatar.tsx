import Link from "next/link";
import Image from "next/image";

type Props = {
  name: string;
  picture: string;
};

const Avatar = ({ name, picture }: Props) => {
  return (
    <Link
      href={`/authors/${encodeURIComponent(name)}`}
      aria-label={name}
      className="group inline-flex items-center"
    >
      <Image
        src={picture}
        width={48}
        height={48}
        className="w-10 h-10 md:w-12 md:h-12 rounded-full mr-3 border border-border shadow-sm object-cover"
        alt={name}
      />
      <span className="text-base font-semibold text-foreground group-hover:text-accent transition-colors">
        {name}
      </span>
    </Link>
  );
};

export default Avatar;
