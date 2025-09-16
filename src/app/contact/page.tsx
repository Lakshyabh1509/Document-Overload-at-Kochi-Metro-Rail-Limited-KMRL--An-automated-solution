import { Suspense } from "react";
import ContactForm from "./contact-form";

export const metadata = {
  title: "Contact | KMRL DocFlow",
  description: "Request a pilot or more information about the DocFlow platform.",
};

export default function ContactPage() {
  return (
    <div className="pb-24">
      <section className="pt-16 pb-8 relative">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_25%,rgba(0,184,176,0.15),transparent_65%)]" />
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Get in Touch</h1>
          <p className="mt-5 text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
            Request a pilot evaluation or ask about technical &amp; operational integration details. Provide basic context—typical document volumes, priority departments &amp; objectives.
          </p>
        </div>
      </section>
      <section className="py-6">
        <div className="max-w-3xl mx-auto px-4">
          <Suspense fallback={<div className="text-sm text-slate-500">Loading form...</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
