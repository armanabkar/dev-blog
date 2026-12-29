type Props = {
  title: string;
  excerpt: string;
};

export function PostTitle({ title, excerpt }: Props) {
  return (
    <div className="tracking-tight leading-tight text-center md:text-left mb-10 space-y-6">
      <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
        {title}
      </h1>
      <p className="text-lg md:text-xl text-muted leading-relaxed">{excerpt}</p>
    </div>
  );
}
