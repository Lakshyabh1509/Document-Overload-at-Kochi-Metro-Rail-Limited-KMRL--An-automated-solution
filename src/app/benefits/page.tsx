import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Gauge, Clock3, ShieldCheck, Network, BookOpen, FileSearch } from "lucide-react";

const kpis = [
  { icon: Clock3, value: "< 60s", label: "Avg summary latency", desc: "From arrival to usable brief." },
  { icon: Gauge, value: "85%+", label: "Reading time saved", desc: "On multi-page technical docs." },
  { icon: ShieldCheck, value: "100%", label: "Source traceability", desc: "Every summary sentence links back." },
  { icon: Network, value: "4x", label: "Cross-team sync speed", desc: "Faster alignment cycles." },
];

const values = [
  { icon: FileSearch, title: "Unified Visibility", text: "Single pane for operational, safety & regulatory flows." },
  { icon: BookOpen, title: "Preserved Memory", text: "Structured knowledge graph prevents loss during turnover." },
  { icon: Network, title: "Coordinated Action", text: "Shared context eliminates duplicate summarization work." },
  { icon: ShieldCheck, title: "Assured Compliance", text: "Deadlines & directives surfaced with audit evidence." },
];

export const metadata = {
  title: "Benefits | KMRL DocFlow",
  description: "Quantified and qualitative value delivered by the document intelligence platform.",
};

export default function BenefitsPage() {
  return (
    <div className="pb-24">
      <section className="pt-16 pb-10 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_30%,rgba(0,91,150,0.15),transparent_65%)]" />
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Outcome Metrics</h1>
          <p className="mt-5 text-slate-600 dark:text-slate-300 max-w-2xl text-sm md:text-base leading-relaxed">
            Acceleration and assurance indicators targeted during the first deployment phase. Values indicative—final baselines established during pilot.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-6xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map(k => (
            <Card key={k.label} className="relative overflow-hidden">
              <CardHeader className="space-y-3 p-6">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center">
                    <k.icon className="h-5 w-5 text-[var(--primary)]" />
                  </div>
                  <div>
                    <div className="text-2xl font-semibold tracking-tight">{k.value}</div>
                    <p className="text-xs uppercase tracking-wide font-medium text-slate-500 dark:text-slate-400">{k.label}</p>
                  </div>
                </div>
                <CardDescription className="text-[11px] leading-relaxed">{k.desc}</CardDescription>
              </CardHeader>
              <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--primary)]/40 to-transparent" />
            </Card>
          ))}
        </div>
      </section>

      <section className="pt-16">
        <div className="max-w-5xl mx-auto px-4 space-y-10">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Strategic Value Pillars</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map(v => (
              <Card key={v.title} className="group relative overflow-hidden">
                <CardHeader className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-md bg-[var(--secondary)]/10 flex items-center justify-center">
                      <v.icon className="h-5 w-5 text-[var(--secondary)]" />
                    </div>
                    <CardTitle>{v.title}</CardTitle>
                  </div>
                  <CardDescription className="text-[0.8rem] md:text-sm leading-relaxed">{v.text}</CardDescription>
                </CardHeader>
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--secondary)]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
