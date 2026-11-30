import { Plus } from "lucide-react";

export interface FaqItem {
  question: string;
  answer: string;
}

export default function FaqAccordion({
  heading = "Häufige Fragen",
  items,
}: {
  heading?: string;
  items: FaqItem[];
}) {
  return (
    <section id="faq" className="scroll-mt-24 py-12 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{heading}</h2>
        <div className="mt-6 space-y-2.5">
          {items.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              className="group rounded-xl border border-line bg-surface transition-colors open:border-cobalt/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-bold text-ink [&::-webkit-details-marker]:hidden">
                <span className="text-sm sm:text-base">{faq.question}</span>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-canvas text-slate">
                  <Plus className="size-4 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                </span>
              </summary>
              <div className="border-t border-line/60 px-5 py-4 text-sm leading-relaxed text-slate">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
