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
        <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">{heading}</h2>
        <div className="mt-6 space-y-2.5">
          {items.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              className="faq-item group rounded-2xl bg-white ring-1 ring-gray-200"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-semibold text-black transition-colors hover:text-amber-700 [&::-webkit-details-marker]:hidden">
                <span className="text-sm sm:text-base">{faq.question}</span>
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600">
                  <Plus className="size-4 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                </span>
              </summary>
              <div className="border-t border-gray-100 px-5 py-4 text-sm leading-relaxed text-gray-600">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
