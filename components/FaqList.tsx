import { faqs } from "@/lib/site";

export function FaqList() {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-3xl border border-line bg-card">
      {faqs.map((item) => (
        <details key={item.question} className="faq-item group px-5 py-2">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-xl tracking-wide text-ink">
            {item.question}
            <span className="text-orange-deep group-open:hidden" aria-hidden="true">
              +
            </span>
            <span className="hidden text-orange-deep group-open:inline" aria-hidden="true">
              −
            </span>
          </summary>
          <p className="pb-4 leading-7 text-bronze">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
