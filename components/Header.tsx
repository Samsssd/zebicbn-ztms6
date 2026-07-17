import Link from "next/link";
import { Truck } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mt-4 flex h-16 items-center justify-between rounded-2xl border border-border/60 bg-card/70 px-5 backdrop-blur-xl">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Truck className="h-5 w-5" strokeWidth={2.25} />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              Zebic<span className="gold-text">bn</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            <Link
              href="/#fonctionnalites"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Fonctionnalités
            </Link>
            <Link
              href="/#process"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Processus
            </Link>
            <Link
              href="/#preuves"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Résultats
            </Link>
            <Link
              href="/#tarifs"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              Tarifs
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/auth"
              className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline"
            >
              Connexion
            </Link>
            <Link
              href="/auth"
              className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Demander une démo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
