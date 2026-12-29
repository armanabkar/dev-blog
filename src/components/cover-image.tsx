import cn from "classnames";
import Link from "next/link";
import Image from "next/image";

type Props = {
  title: string;
  src: string;
  slug?: string;
  priority?: boolean;
};

const CoverImage = ({ title, src, slug, priority = false }: Props) => {
  const image = (
    <Image
      src={src}
      alt={`Titelbild für ${title}`}
      className={cn("w-full h-auto rounded-lg", {
        "hover:opacity-95 transition-opacity duration-200": slug,
      })}
      width={1300}
      height={630}
      priority={priority}
      sizes="(max-width: 768px) 100vw, 768px"
    />
  );
  return (
    <div className="sm:mx-0">
      {slug ? (
        <Link href={`/posts/${encodeURIComponent(slug)}`} aria-label={title}>
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  );
};

export default CoverImage;
