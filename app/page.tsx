import {
  Bell,
  Fuel,
  Wrench,
  Camera,
  Radio,
  ShieldCheck,
  ArrowRight,
  Check,
  FileStack,
  Gauge,
  Smartphone,
  LayoutDashboard,
  Sparkles,
  Clock,
  TrendingDown,
  Leaf,
} from "lucide-react";

const heroEyebrow = "Plateforme SaaS pour flottes de transport";
const heroTitleLine1 = "En finir avec le papier";
const heroTitleLine2 = "dans le transport routier";
const heroSubtitle =
  "Zebicbn digitalise la gestion documentaire de vos véhicules : alertes d&apos;échéances, consommations de gazole, entretiens et interventions, photos de documents — synchronisées en temps réel entre l&apos;application terrain et le panel administrateur.";

const ctaPrimary = "Demander une démonstration";
const ctaSecondary = "Découvrir les fonctionnalités";

const benefits = [
  {
    icon: Bell,
    title: "Alertes d&apos;échéances",
    desc: "Plus jamais de contrôle technique ou d&apos;assurance en retard. Zebicbn surveille chaque date limite et notifie automatiquement les responsables avant l&apos;échéance.",
    points: ["Rappels automatiques 30 / 15 / 7 jours", "Calendrier consolidé de la flotte", "Notifications push et e-mail"],
  },
  {
    icon: Fuel,
    title: "Consommations de gazole",
    desc: "Suivez précisément les consommations de chaque véhicule. Détectez les dérives, comparez les conducteurs et optimisez vos coûts carburant.",
    points: ["Saisie rapide depuis le terrain", "Rapports par véhicule et par période", "Détection d&apos;anomalies de consommation"],
  },
  {
    icon: Wrench,
    title: "Entretiens et interventions",
    desc: "Planifiez, suivez et archivez chaque intervention mécanique. Historique complet et traçable pour chaque véhicule de votre flotte.",
    points: ["Carnet d&apos;entretien numérique", "Suivi des coûts de maintenance", "Pièces et prestataires référencés"],
  },
  {
    icon: Camera,
    title: "Photos de documents",
    desc: "Photographiez bon de livraison, constat, feuille de route ou facture. L&apos;image est instantanément archivée et rattachée au bon véhicule.",
    points: ["Numérisation à portée de main", "Recherche full-text par véhicule", "Conformité fiscale et juridique"],
  },
  {
    icon: Radio,
    title: "Communication temps réel",
    desc: "L&apos;application PWA terrain et le panel admin restent synchronisés en permanence. Fini les exports de fin de mois, tout remonte instantanément.",
    points: ["Synchronisation bidirectionnelle", "Mode hors-ligne avec envoi différé", "Journal d&apos;activité horodaté"],
  },
  {
    icon: ShieldCheck,
    title: "Sécurité et conformité",
    desc: "Vos données sont chiffrées et hébergées en Europe. Zebicbn répond aux exigences du RGPD et aux obligations de conservation documentaire du transport.",
    points: ["Chiffrement bout en bout", "Sauvegardes automatiques quotidiennes", "Accès et rôles granulaires"],
  },
];

const steps = [
  {
    icon: Smartphone,
    step: "01",
    title: "Déployez sur le terrain",
    desc: "Vos conducteurs installent l&apos;application PWA sur leur smartphone. Aucune installation complexe : un lien, une connexion, c&apos;est prêt.",
  },
  {
    icon: FileStack,
    step: "02",
    title: "Capturez en un geste",
    desc: "Photo d&apos;un document, saisie d&apos;un plein de gazole, déclaration d&apos;une intervention : tout se fait depuis le téléphone, même hors connexion.",
  },
  {
    icon: LayoutDashboard,
    step: "03",
    title: "Pilotez depuis le panel",
    desc: "Le responsable accède au panel administrateur pour visualiser la flotte, recevoir les alertes et générer les rapports — le tout en temps réel.",
  },
];

const stats = [
  { value: "− 90 %", label: "de papier administratif", icon: Leaf },
  { value: "− 35 %", label: "de coûts de carburant", icon: TrendingDown },
  { value: "0", label: "échéance manquée", icon: Clock },
  { value: "24/7", label: "synchronisation temps réel", icon: Radio },
];

const proofQuote =
  "Avant Zebicbn, on passait deux jours par mois à ressaisir des feuilles de route. Aujourd&apos;hui, tout remonte du terrain en temps réel et nos échéances ne nous échappent plus jamais.";
const proofAuthor = "Responsable d&apos;exploitation";
const proofCompany = "Société de transport — 42 véhicules";

const closingTitle = "Prêt à digitaliser votre flotte ?";
const closingSubtitle =
  "Rejoignez les entreprises de transport qui ont déjà éliminé le papier de leur quotidien. Réservez une démonstration personnalisée de Zebicbn.";
const closingCta = "Réserver ma démonstration";

const footerNote = "Zebicbn — la gestion documentaire intelligente pour le transport routier.";

export default function Page() {
  return (
    <main className="relative overflow-hidden">
      {/* ===== HERO ===== */}
      <section className="relative min-h-[92vh] flex items-center bg-mesh">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />

        <div className="relative mx-auto w-full max-w-7xl px-6 pt-32 pb-24 lg:px-10">
          <div className="flex flex-col items-start gap-8 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              <span>{heroEyebrow}</span>
            </div>

            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              <span className="gold-text">{heroTitleLine1}</span>
              <br />
              <span className="text-foreground">{heroTitleLine2}</span>
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl">
              {heroSubtitle}
            </p>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="/auth"
                className="group inline-flex items-center justify-center gap-2 rounded-app bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                {ctaPrimary}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#fonctionnalites"
                className="inline-flex items-center justify-center gap-2 rounded-app border border-border bg-card/40 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-all hover:border-accent/40"
              >
                {ctaSecondary}
              </a>
            </div>

            <div className="mt-6 flex items-center gap-6 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" />
                Sans engagement
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" />
                Déploiement en 48 h
              </span>
              <span className="inline-flex items-center gap-2">
                <Check className="h-4 w-4 text-accent" />
                Données hébergées en Europe
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="relative border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center text-center gap-2">
                <s.icon className="h-5 w-5 text-accent/70" />
                <span className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {s.value}
                </span>
                <span className="text-sm text-muted-foreground">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BENEFITS ===== */}
      <section id="fonctionnalites" className="relative scroll-mt-24 py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-12 gold-line" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Fonctionnalités
              </span>
            </div>
            <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Tout ce qu&apos;il faut pour gérer une flotte,{" "}
              <span className="gold-text">rien de superflu</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground text-pretty">
              Zebicbn couvre l&apos;ensemble du cycle documentaire et opérationnel de vos véhicules,
              du terrain au bureau, sans aucune ressaisie.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <div
                key={b.title}
                className="card-glass group flex flex-col gap-5 rounded-app p-7 transition-all duration-300"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-app border border-border bg-secondary text-accent transition-colors group-hover:border-accent/40">
                  <b.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-foreground">
                  {b.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
                  {b.desc}
                </p>
                <ul className="mt-auto flex flex-col gap-2.5 pt-2">
                  {b.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-foreground/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="deploiement" className="relative scroll-mt-24 border-y border-border bg-secondary/30 py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-16 max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <div className="h-px w-12 gold-line" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                Déploiement
              </span>
            </div>
            <h2 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
              Opérationnel en{" "}
              <span className="gold-text">trois étapes</span>
            </h2>
            <p className="mt-5 text-lg text-muted-foreground text-pretty">
              Aucune installation serveur, aucune intégration complexe. Zebicbn fonctionne
              immédiatement, sur le smartphone du conducteur comme sur l&apos;ordinateur du gestionnaire.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-3">
            {steps.map((s, i) => (
              <div key={s.step} className="relative flex flex-col gap-6">
                {i < steps.length - 1 && (
                  <div className="absolute left-8 top-16 hidden h-[calc(100%-3rem)] w-px bg-border lg:block" />
                )}
                <div className="flex items-center gap-5">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-app border border-border bg-card text-accent">
                    <s.icon className="h-7 w-7" />
                  </div>
                  <span className="text-5xl font-bold tracking-tighter text-border">
                    {s.step}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold tracking-tight text-foreground">
                  {s.title}
                </h3>
                <p className="text-base leading-relaxed text-muted-foreground text-pretty">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROOF ===== */}
      <section id="temoignage" className="relative scroll-mt-24 py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="flex flex-col gap-6">
              <div className="mb-2 flex items-center gap-3">
                <div className="h-px w-12 gold-line" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Témoignage
                </span>
              </div>
              <blockquote className="text-2xl font-medium leading-snug tracking-tight text-balance text-foreground sm:text-3xl">
                <span className="text-accent">&ldquo;</span>
                {proofQuote}
                <span className="text-accent">&rdquo;</span>
              </blockquote>
              <div className="flex flex-col gap-1 pt-2">
                <span className="text-sm font-semibold text-foreground">{proofAuthor}</span>
                <span className="text-sm text-muted-foreground">{proofCompany}</span>
              </div>
            </div>

            <div className="relative">
              <div className="card-glass rounded-app p-8">
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Gauge className="h-5 w-5 text-accent" />
                    <span className="text-sm font-semibold text-foreground">
                      Tableau de bord — aperçu
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    En direct
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-app border border-border bg-secondary/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Fuel className="h-3.5 w-3.5" />
                      Pleins saisis
                    </div>
                    <div className="mt-2 text-2xl font-semibold text-foreground">128</div>
                    <div className="mt-1 text-xs text-accent">+ 12 cette semaine</div>
                  </div>
                  <div className="rounded-app border border-border bg-secondary/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Bell className="h-3.5 w-3.5" />
                      Échéances à venir
                    </div>
                    <div className="mt-2 text-2xl font-semibold text-foreground">7</div>
                    <div className="mt-1 text-xs text-muted-foreground">dont 2 sous 7 jours</div>
                  </div>
                  <div className="rounded-app border border-border bg-secondary/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Wrench className="h-3.5 w-3.5" />
                      Interventions
                    </div>
                    <div className="mt-2 text-2xl font-semibold text-foreground">23</div>
                    <div className="mt-1 text-xs text-muted-foreground">ce mois-ci</div>
                  </div>
                  <div className="rounded-app border border-border bg-secondary/50 p-4">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Camera className="h-3.5 w-3.5" />
                      Documents archivés
                    </div>
                    <div className="mt-2 text-2xl font-semibold text-foreground">1 842</div>
                    <div className="mt-1 text-xs text-muted-foreground">tous véhicules</div>
                  </div>
                </div>

                <div className="mt-6 rounded-app border border-border bg-secondary/30 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Consommation moyenne flotte</span>
                    <span className="font-semibold text-foreground">28,4 L / 100 km</span>
                  </div>
                  <div className="mt-3 flex h-2 items-center gap-1">
                    {[40, 55, 48, 62, 50, 70, 58, 65, 52, 60, 45, 68].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-full bg-accent/30"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CLOSING CTA ===== */}
      <section className="relative py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="relative overflow-hidden rounded-app border border-border bg-card p-12 text-center sm:p-16 lg:p-20">
            <div className="absolute inset-0 bg-mesh opacity-60 pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-px gold-line" />

            <div className="relative flex flex-col items-center gap-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                Démonstration offerte · 30 minutes
              </div>

              <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl">
                {closingTitle.split("digitaliser")[0]}
                <span className="gold-text">digitaliser</span>
                {closingTitle.split("digitaliser")[1]}
              </h2>

              <p className="max-w-2xl text-lg text-muted-foreground text-pretty">
                {closingSubtitle}
              </p>

              <a
                href="/auth"
                className="group mt-4 inline-flex items-center justify-center gap-2 rounded-app bg-primary px-8 py-4 text-base font-semibold text-primary-foreground transition-all hover:opacity-90"
              >
                {closingCta}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>

              <p className="mt-2 text-xs text-muted-foreground">{footerNote}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
