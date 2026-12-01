import { Phone } from "lucide-react";
import { agentInfo } from "@/lib/site-config";
import { BUYER_CONSULT_LABEL, calendlyUrl } from "@/lib/calendly";

type BuyerConsultStripProps = {
  /** utm_content placement tag */
  placement?: string;
  eyebrow?: string;
  headline?: string;
  support?: string;
};

/**
 * Plain-link engagement strip (no Calendly script/embed).
 * Place immediately after MLS/listings so browse → book is one step.
 */
export default function BuyerConsultStrip({
  placement = "after-listings",
  eyebrow = "Next step",
  headline = "Ready to tour Centennial Hills homes?",
  support = "Book a 30-minute buyer consultation with Dr. Jan Duffy, or call for same-day showings.",
}: BuyerConsultStripProps) {
  const href = calendlyUrl("buyer-consultation-30-min", placement);

  return (
    <section
      className="border-y border-stone-200 bg-gradient-to-b from-sand to-ivory py-12 md:py-16"
      aria-label="Book a buyer consultation"
    >
      <div className="container mx-auto max-w-4xl px-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-display text-3xl italic text-ink md:text-4xl">{headline}</h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-stone-600 md:text-lg">{support}</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-w-[240px] items-center justify-center rounded-xl bg-terracotta px-6 py-3.5 font-semibold text-ink no-underline transition-colors hover:bg-terracotta-dark hover:text-white"
          >
            {BUYER_CONSULT_LABEL}
            <span className="sr-only"> (opens Calendly in a new tab)</span>
          </a>
          <a
            href={agentInfo.phoneTel}
            className="inline-flex min-w-[200px] items-center justify-center gap-2 rounded-xl border border-ink/20 bg-white px-6 py-3.5 font-semibold text-ink no-underline transition-colors hover:border-terracotta hover:text-terracotta-dark"
          >
            <Phone className="h-4 w-4" aria-hidden />
            Call {agentInfo.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
