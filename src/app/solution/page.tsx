import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Layers3, Cog, Sparkles, Share2, Search, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";

const stages = [
  { key: "ingest", icon: Layers3, title: "Ingest", text: "Multi-channel capture: Email, SharePoint, Maximo, scans, WhatsApp, SFTP." },
  { key: "classify", icon: Cog, title: "Classify", text: "Document type, language (EN/ML), priority, department routing." },
  { key: "summarize", icon: Sparkles, title: "Summarize", text: "Role-specific (Exec / Ops / Safety) abstractive + key bullet synthesis." },
  { key: "enrich", icon: ShieldCheck, title: "Enrich", text: "Entity extraction, risk flags, version linking & regulation cross-ref." },
  { key: "distribute", icon: Share2, title: "Distribute", text: "Dashboards, email digests, alert channels, API & UNS integration." },
  { key: "search", icon: Search, title: "Search", text: "Traceable semantic + metadata retrieval w/ original source anchors." },
];

export const metadata = {
  title: "Solution | KMRL DocFlow",
  description: "Automated pipeline architecture for document intelligence at Kochi Metro Rail Limited.",
};

export default function SolutionPage() {
  return (
    <div className="pb-28">
      <section className="pt-16 pb-12 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_60%_25%,rgba(0,184,176,0.15),transparent_65%)]" />
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Automation Architecture</h1>
          <p className="mt-5 text-slate-600 dark:text-slate-300 max-w-2xl text-sm md:text-base leading-relaxed">
            DocFlow creates a governed pathway from raw unstructured inflow to role-aligned, traceable insight—accelerating operational, safety and procurement decisions while preserving regulatory assurance.
          </p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 lg:grid-cols-6 gap-5">
          {stages.map(s => (
            <Card key={s.key} className="relative overflow-hidden">
              <CardHeader className="space-y-2 p-5">
                <div className="h-10 w-10 rounded-md bg-[var(--primary)]/10 flex items-center justify-center">
                  <s.icon className="h-5 w-5 text-[var(--primary)]" />
                </div>
                <CardTitle className="text-sm font-medium tracking-tight">{s.title}</CardTitle>
                <CardDescription className="text-[11px] md:text-xs leading-relaxed">{s.text}</CardDescription>
              </CardHeader>
              <div className="absolute bottom-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[var(--primary)]/40 to-transparent" />
            </Card>
          ))}
        </div>
      </section>

      {/* Architecture blocks */}
      <section className="pt-20">
        <div className="max-w-6xl mx-auto px-4 space-y-14">
          {[{
            title: "Ingestion Fabric",
            body: "Connectors normalize inbound data (PDF/OCR, spreadsheets, email bodies, images) into a canonical event schema with source signatures & checksum tracking.",
            items: ["OCR w/ Malayalam support", "Virus & integrity scan", "Channel attribution", "Priority pre-tags"],
          },{
            title: "Classification & Policy Layer",
            body: "ML models assign document type, confidentiality level, routing domains & escalation flags with human-in-loop override UI.",
            items: ["Content embeddings", "Department routing", "Risk heuristics", "Feedback loop"],
          },{
            title: "Summarization & Enrichment",
            body: "Hybrid LLM + rules generate multi-level summaries (exec, operational, safety) plus entity graph enrichment for assets, vendors & regulatory clauses.",
            items: ["Multi-tone outputs", "Entity graph link", "Version diffs", "Compliance phrase detection"],
          },{
            title: "Distribution & Interfaces",
            body: "Role-aware delivery surfaces: web dashboards, daily digests, push alerts, UNS topics & REST APIs enable system interoperability.",
            items: ["Alert throttling", "Access control", "Observability metrics", "API schema governance"],
          },{
            title: "Unified Search & Traceability",
            body: "Vector + metadata hybrid search with time slicing & chain-of-custody panel linking every summary token back to source evidence.",
            items: ["Semantic + keyword", "Source anchors", "Retention controls", "Audit export"],
          }].map(section => (
            <div key={section.title} className="grid md:grid-cols-3 gap-8 items-start">
              <div className="md:col-span-1 space-y-3">
                <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{section.body}</p>
              </div>
              <ul className="md:col-span-2 grid sm:grid-cols-2 gap-4">
                {section.items.map(it => (
                  <li key={it} className="flex items-start gap-2 text-xs md:text-sm text-slate-600 dark:text-slate-400">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-24">
        <div className="max-w-4xl mx-auto px-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-10 bg-white/70 dark:bg-slate-900/40 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_30%,var(--primary),transparent_65%)]" />
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Delivery in Phases</h2>
            <p className="mt-4 text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              Start with ingestion + summarization for high-volume operational & safety documents; incrementally enable enrichment, distribution automation and compliance dashboards.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button asChild size="lg">
                <Link href="/benefits" className="flex items-center gap-2">See Benefits <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/contact">Request Pilot</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
