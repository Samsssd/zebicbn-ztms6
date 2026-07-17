import Link from "next/link";
import { Truck, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/30">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <Truck className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <span className="text-lg font-semibold tracking-tight">
                Zebic<span className="gold-text">bn</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              La plateforme de gestion documentaire et opérationnelle conçue pour les flottes de transport qui veulent en finir avec le papier.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Produit
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/#fonctionnalites" className="text-foreground/80 transition-colors hover:text-accent">
                  Fonctionnalités
                </Link>
              </li>
              <li>
                <Link href="/#process" className="text-foreground/80 transition-colors hover:text-accent">
                  Comment ça marche
                </Link>
              </li>
              <li>
                <Link href="/#preuves" className="text-foreground/80 transition-colors hover:text-accent">
                  Résultats terrain
                </Link>
              </li>
              <li>
                <Link href="/#tarifs" className="text-foreground/80 transition-colors hover:text-accent">
                  Tarifs
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Entreprise
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/auth" className="text-foreground/80 transition-colors hover:text-accent">
                  Espace client
                </Link>
              </li>
              <li>
                <Link href="/auth" className="text-foreground/80 transition-colors hover:text-accent">
                  Demander une démo
                </Link>
              </li>
              <li>
                <Link href="/" className="text-foreground/80 transition-colors hover:text-accent">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link href="/" className="text-foreground/80 transition-colors hover:text-accent">
                  Confidentialité
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-foreground/80">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-accent" />
                contact@zebicbn.fr
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-accent" />
                +33 1 84 80 00 00
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-accent" />
                Paris, France
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Zebicbn — Tous droits réservés.
          </p>
          <p className="text-xs text-muted-foreground">
            Conçu pour les professionnels du transport.
          </p>
        </div>
      </div>
    </footer>
  );
}
