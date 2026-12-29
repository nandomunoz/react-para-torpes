import Link from "next/link";
import { SITE, container } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className={`${container} grid gap-6 py-10 text-sm text-muted sm:grid-cols-3`}>
        <div>
          <p className="font-display text-paper">{SITE.name}</p>
          <p className="mt-2">Hecho con Next.js, Tailwind CSS y mucha paciencia.</p>
          <p className="mt-2">
            © 2026{" "}
            <a href="https://nandomunoz.com/" className="hover:text-lime">
              Nando Muñoz
            </a>
          </p>
        </div>
        <ul className="space-y-2">
          <li>
            <Link href="/plan/" className="hover:text-lime">
              Plan completo
            </Link>
          </li>
          <li>
            <a
              href={SITE.repo}
              className="hover:text-lime"
              target="_blank"
              rel="noopener noreferrer"
            >
              Código en GitHub
            </a>
          </li>
          <li>
            <a
              href={`${SITE.repo}/blob/main/LICENSE`}
              className="hover:text-lime"
              target="_blank"
              rel="noopener noreferrer"
            >
              Código: licencia MIT
            </a>
          </li>
          <li>
            <a
              href={`${SITE.repo}/blob/main/LICENSE-CONTENT.md`}
              className="hover:text-lime"
              target="_blank"
              rel="noopener noreferrer"
            >
              Lecciones: CC BY-NC-SA 4.0
            </a>
          </li>
        </ul>
        <p>
          Sin cookies propias. Las visitas se cuentan con Cloudflare Web Analytics, sin
          cookies. El editor en vivo es de CodeSandbox y solo se carga si lo abres. Tu
          progreso se guarda solo en tu navegador (localStorage) y nunca sale de tu
          equipo.{" "}
          <a
            href="https://nandomunoz.com/privacidad/"
            className="underline hover:text-lime"
          >
            Privacidad
          </a>
        </p>
      </div>
    </footer>
  );
}
