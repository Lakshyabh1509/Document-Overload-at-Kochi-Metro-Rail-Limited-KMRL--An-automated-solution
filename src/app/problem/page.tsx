import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock3, ShieldAlert, Network, FileText, Layers3, Shrink } from "lucide-react";

const painPoints = [
  {
    icon: Clock3,
    title: "Information Latency",
    detail: "Shift, maintenance & finance decisions wait for manual reading and forwarding cycles.",
    impact: "Hours lost per manager per week; slower train availability confirmation.",
  },
  {
    icon: Network,
    title: "Siloed Awareness",
    detail: "Procurement, Engineering, HR & Safety miss context in each other's documents.",
    impact: "Duplicate effort & misaligned timelines for parts, training & safety actions.",
  },
  {
    icon: ShieldAlert,
    title: "Compliance Exposure",
    detail: "Regulatory circulars & CMRS directives buried in inboxes.",
    impact: "Risk of missed deadlines or audit non-conformities.",
  },
  {
    icon: Layers3,
    title: "Knowledge Attrition",
    detail: "Context stays inside static PDFs when staff rotate or retire.",
    impact: "Institutional memory erosion over expansion cycle.",
  },
  {
    icon: FileText,
    title: "Manual Summarization",
    detail: "Multiple teams create their own slide decks from the same source documents.",
    impact: "Duplicated effort & version drift across departments.",
  },
  {
    icon: Shrink,
    title: "Fragmented Sources",
    detail: "Email threads, SharePoint, Maximo exports, WhatsApp PDFs & ad‑hoc links.",
    impact: "No unified traceability or role-aware prioritization.",
  },
];

export const metadata = {
  title: "Problem | KMRL DocFlow",
  description: "Operational & compliance drag from unstructured document overload at KMRL.",
};

export default function ProblemPage() {
  return (
    <div className="pb-24">
      {/* Intro */}
      <section className="pt-16 pb-14 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_30%_20%,rgba(0,123,95,0.12),transparent_65%)]" />
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">The Document Bottleneck</h1>
          <p className="mt-5 text-slate-600 dark:text-slate-300 max-w-2xl text-sm md:text-base leading-relaxed">
            KMRL generates & receives thousands of pages daily across engineering, rolling stock, finance, safety & administration. Format diversity + multilingual content creates friction at every decision checkpoint—slowing operational tempo and diluting accountability.
          </p>
        </div>
      </section>

      {/* Pain point grid */}
      <section className="py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {painPoints.map(p => (
              <Card key={p.title} className="h-full relative overflow-hidden group">
                <CardHeader className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center">
                      <p.icon className="h-5 w-5 text-[var(--primary)]" />
                    </div>
                    <CardTitle>{p.title}</CardTitle>
                  </div>
                  <CardDescription className="leading-relaxed text-[0.8rem] md:text-sm">
                    {p.detail}
                  </CardDescription>
                  <div className="text-[11px] md:text-xs font-medium text-[var(--secondary)] bg-[var(--secondary)]/10 inline-flex px-2 py-1 rounded">
                    Impact: {p.impact}
                  </div>
                </CardHeader>
                <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--primary)]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Flow timeline */}
      <section className="pt-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">Current Fragmented Flow</h2>
          <ol className="relative border-l border-slate-300 dark:border-slate-700 ml-2 pl-6 space-y-10">
            {[
              {
                label: "Source Scatter",
                text: "Documents arrive through 8+ uncontrolled channels (email, SharePoint, Maximo, WhatsApp, scans).",
              },
              {
                label: "Manual Sorting",
                text: "Staff forward / rename / locally save copies; no classification metadata captured.",
              },
              {
                label: "Ad-hoc Reading",
                text: "Individuals skim full PDFs; actionable 5% buried among references & formatting noise.",
              },
              {
                label: "Retelling & Repackaging",
                text: "Multiple summary emails & slide decks—diverging wording & omitted context.",
              },
              {
                label: "Delayed Action",
                text: "Approvals, purchase triggers or safety acknowledgements stall pending clarity.",
              },
              {
                label: "Lost Traceability",
                text: "Original source hard to re‑locate; institutional memory trapped inside attachments.",
              },
            ].map((s, i) => (
              <li key={s.label} className="relative">
                <div className="absolute -left-[35px] top-0 h-7 w-7 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] text-white text-[11px] flex items-center justify-center font-semibold shadow">
                  {i + 1}
                </div>
                <div className="space-y-2">
                  <h3 className="font-medium">{s.label}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Callout */}
      <section className="pt-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-8 md:p-12 bg-white/70 dark:bg-slate-900/40 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_70%_30%,var(--accent),transparent_65%)]" />
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Why it worsens during expansion</h2>
            <p className="mt-4 text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              Additional corridors, depots & IoT telemetry streams multiply document volume and cross-team dependencies. Without automation, latency compounds—affecting service reliability, safety responsiveness & financial control.
            </p>
            <div className="mt-6 text-xs md:text-sm font-medium text-[var(--primary)]">
              Baseline the current drag now to quantify transformation impact.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
