import Container from "@/components/container";
import { Intro } from "@/components/intro";
import Link from "next/link";

export default function NotFound() {
  return (
    <Container>
      <Intro />
      <div className="flex flex-col items-center justify-center space-y-6 mb-32">
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight leading-tight text-center">
          404 <br /> Seite nicht gefunden
        </h2>

        <p className="text-center text-base md:text-lg text-muted">
          Entschuldigung, die von Ihnen aufgerufene Seite konnte nicht gefunden
          werden.
        </p>

        <Link
          href="/"
          className="bg-accent text-on-accent hover:bg-accent-hover border border-accent font-semibold px-5 py-2.5 duration-200 transition-colors rounded-lg"
        >
          Zur Startseite
        </Link>
      </div>
    </Container>
  );
}
