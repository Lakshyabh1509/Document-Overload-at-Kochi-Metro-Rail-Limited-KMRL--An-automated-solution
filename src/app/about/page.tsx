export const metadata = {
  title: "About | KMRL DocFlow",
  description: "Purpose and context behind the DocFlow initiative for Kochi Metro Rail Limited.",
};

export default function AboutPage() {
  return (
    <div className="pb-24">
      <section className="pt-16 pb-10 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_35%_25%,rgba(0,123,95,0.12),transparent_60%)]" />
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">About the Initiative</h1>
          <p className="mt-5 text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
            DocFlow is an enabling layer for Kochi Metro Rail Limited—reducing administrative drag while strengthening safety & regulatory responsiveness as the network expands.
          </p>
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-4xl mx-auto px-4 space-y-10 text-sm md:text-base leading-relaxed text-slate-600 dark:text-slate-400">
          <div>
            <h2 className="text-xl font-semibold tracking-tight mb-3">Context</h2>
            <p>
              Since 2017 KMRL has evolved into a multi-disciplinary organisation handling rolling stock engineering, energy systems, passenger services, procurement, compliance and urban integration. Document surfaces multiplied—emails, SharePoint, Maximo exports, scanned correspondence, bilingual manuals & regulatory directives—creating latency between information arrival and operational action.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight mb-3">Mission</h2>
            <p>
              Provide every role—from station controller to executive director—with fast, trustworthy snapshots of the documents that matter, while preserving full traceability to the original source and ensuring data governance.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight mb-3">Design Principles</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Role specificity over generic summarization.</li>
              <li>Metadata & provenance captured at ingestion—not retrofitted.</li>
              <li>Human-in-loop override for classification & critical summaries.</li>
              <li>Search transparency: every sentence links back to anchored evidence.</li>
              <li>Composable API surface for future UNS / IoT alignment.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight mb-3">Scope (Phase 1)</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>High-volume operational & safety documents.</li>
              <li>Baseline metrics: reading time, action latency, duplicate summarization count.</li>
              <li>Foundational ingestion + summarization + distribution.</li>
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold tracking-tight mb-3">Expansion (Phase 2+)</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Knowledge graph enrichment & risk scoring.</li>
              <li>Predictive alerting (expiring compliance, maintenance correlation).</li>
              <li>Deeper integration with asset condition streams & UNS topics.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
