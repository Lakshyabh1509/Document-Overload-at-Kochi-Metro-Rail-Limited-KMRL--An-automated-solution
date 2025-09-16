import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, FileText, Sparkles, ShieldCheck, Clock3, Network } from "lucide-react";
import Link from "next/link";

const problemPoints = [
  {
    icon: <Clock3 className="h-5 w-5 text-[var(--primary)]" />,
    title: "Information Latency",
    desc: "Managers skim pages for a few actionable lines—decisions stall and shift readiness suffers.",
  },
  {
    icon: <Network className="h-5 w-5 text-[var(--primary)]" />,
    title: "Siloed Awareness",
    desc: "Procurement, Engineering, HR & Safety operate on unsynced realities—coordination lags.",
  },
  {
    icon: <ShieldCheck className="h-5 w-5 text-[var(--primary)]" />,
    title: "Compliance Risk",
    desc: "Regulatory circulars get buried—deadlines slip, audit exposure increases.",
  },
];

const solutionSteps = [
  {
    step: "01",
    title: "Ingest",
    text: "Emails, PDFs, scans, Maximo exports & WhatsApp shares unified into a single secure pipeline.",
  },
  {
    step: "02",
    title: "Classify",
    text: "Models detect document type, language (English/Malayalam) & priority routing tags.",
  },
  { step: "03", title: "Summarize", text: "Targeted executive, operational & safety-ready summaries generated." },
  { step: "04", title: "Enrich", text: "Entity + date extraction, risk flags, cross-references with existing knowledge." },
  { step: "05", title: "Distribute", text: "Role-aware delivery to dashboards, alerts & APIs (UNS/IoT context)." },
  { step: "06", title: "Search", text: "Traceable semantic + metadata search across the institutional memory." },
];

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,123,95,0.18),transparent_60%),radial-gradient(circle_at_80%_30%,rgba(0,184,176,0.18),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/40 px-4 py-1 text-xs font-medium backdrop-blur">
              <Sparkles className="h-4 w-4 text-[var(--accent)]" /> Intelligent Document Flow for Metro Ops
            </span>
            <h1 className="mt-6 text-4xl md:text-5xl font-semibold leading-[1.12] tracking-tight text-balance">
              Turning Kochi Metro&#39;s document overload into 30-second clarity
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              A unified platform to ingest, classify, summarize and route multilingual (EN / ML) operational, safety, procurement & regulatory documents—so decisions happen faster, safer and with full traceability.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/solution" className="flex items-center gap-2">
                  Explore Platform <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/contact">Request Pilot</Link>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
              {["<60s summaries", "+ Cross-department sync", "Regulatory assurance", "Searchable memory"].map(x => (
                <div key={x} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
                  <span className="text-slate-600 dark:text-slate-400">{x}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem Snapshot */}
      <section className="py-10 md:py-20 bg-slate-50 dark:bg-slate-900/30 border-y border-slate-200/60 dark:border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4">
          <div className="md:flex items-end justify-between mb-12 gap-8">
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">The silent productivity tax</h2>
              <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm md:text-base">
                Thousands of multi-format, bilingual documents fragment awareness and slow operational tempo across Engineering, Operations, Finance & Safety.
              </p>
            </div>
            <div className="mt-6 md:mt-0 flex gap-4">
              <Button asChild variant="ghost" size="sm">
                <Link href="/problem" className="flex items-center gap-1">Deep dive <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {problemPoints.map(p => (
              <Card key={p.title} className="group relative overflow-hidden">
                <CardHeader className="pr-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-md bg-[var(--primary)]/10 flex items-center justify-center">
                      {p.icon}
                    </div>
                    <CardTitle>{p.title}</CardTitle>
                  </div>
                  <CardDescription className="mt-2 leading-relaxed">{p.desc}</CardDescription>
                </CardHeader>
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--primary)]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pipeline */}
      <section className="py-16 md:py-24 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(0,123,95,0.15),transparent_70%)]" />
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-2xl mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Automated document intelligence pipeline</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm md:text-base">
              From ingestion to traceable search—built for regulatory rigor, multilingual context and cross-functional velocity.
            </p>
          </div>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {solutionSteps.map(s => (
              <div key={s.step} className="relative p-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40 backdrop-blur-sm">
                <div className="text-xs font-mono text-[var(--primary)] mb-2">{s.step}</div>
                <h3 className="font-medium text-sm mb-1">{s.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Button asChild variant="accent" size="lg">
              <Link href="/solution" className="flex items-center gap-2">See full architecture <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 p-10 md:p-14 bg-gradient-to-br from-[var(--primary)] via-[var(--secondary)] to-[var(--accent)] text-white">
            <div className="absolute inset-0 opacity-20 mix-blend-overlay bg-[radial-gradient(circle_at_30%_20%,white,transparent_60%),radial-gradient(circle_at_70%_60%,white,transparent_60%)]" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Unlock real-time operational clarity</h2>
              <p className="mt-4 text-white/90 text-sm md:text-base leading-relaxed">
                Pilot DocFlow with a focused corridor or depot cluster—measure cycle time reduction, compliance responsiveness and cross-team decision velocity within 4 weeks.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild size="lg" variant="default" className="bg-white text-[var(--secondary)] hover:brightness-95">
                  <Link href="/contact" className="flex items-center gap-2">Start a Pilot <FileText className="h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="ghost" className="bg-white/10 hover:bg-white/20 backdrop-blur">
                  <Link href="/benefits" className="flex items-center gap-2">View KPIs <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
