import Container from "@/components/container";
import { GITHUB_REPOSITORY } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface border-t border-border">
      <Container>
        <div className="py-16 md:py-20 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 lg:pr-4 text-center lg:text-left mb-10 lg:mb-0">
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight">
              Notizen für Webentwickler.
            </h3>
            <p className="mt-3 text-sm text-muted">
              © {year} Arman. Alle Rechte vorbehalten.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row justify-end items-center lg:pl-4 lg:w-1/2">
            <a
              href={GITHUB_REPOSITORY}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent text-on-accent hover:bg-accent-hover border border-accent font-semibold text-sm md:text-base py-3 px-8 duration-200 transition-colors rounded-lg"
            >
              Auf GitHub ansehen
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
