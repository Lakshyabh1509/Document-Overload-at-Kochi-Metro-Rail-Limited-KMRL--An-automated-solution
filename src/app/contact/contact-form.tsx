"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
      }}
      className="space-y-6 bg-white/70 dark:bg-slate-900/40 backdrop-blur-sm border border-slate-200 dark:border-slate-800 rounded-xl p-8 relative overflow-hidden"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label className="text-sm font-medium">Name</label>
          <input required name="name" className="h-11 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Department</label>
          <input name="department" className="h-11 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50" />
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Email</label>
        <input required type="email" name="email" className="h-11 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Primary Objectives</label>
        <textarea name="objectives" rows={4} className="w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50" placeholder="e.g. reduce reading time for safety circulars, improve traceability, unify procurement & engineering awareness" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium">Approx. Daily Document Volume</label>
        <input name="volume" className="h-11 w-full rounded-md border border-slate-300 dark:border-slate-700 bg-transparent px-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/50" placeholder="e.g. 250 PDFs / 120 emails" />
      </div>
      <div className="pt-2 flex items-center gap-4">
        <Button size="lg" className="gap-2" disabled={submitted}>{submitted ? "Submitted" : "Submit Request"}</Button>
        <p className="text-[11px] text-slate-500 dark:text-slate-400">Prototype only – not persisted.</p>
      </div>
      {submitted && (
        <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 flex items-center justify-center text-sm font-medium">
          Request captured locally.
        </div>
      )}
    </form>
  );
}
