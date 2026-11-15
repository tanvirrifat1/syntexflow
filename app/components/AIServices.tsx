import Link from "next/link";
import { Blue, Icon, Section } from "./ui";

type Card = {
  icon: string;
  title: string;
  pill: string;
  body: string;
  titleW?: string;
  pillW?: string;
  tall?: boolean;
};

const cards: Card[] = [
  {
    icon: "ai/bot.svg",
    title: "LLM Integration",
    pill: "Core Foundation",
    body: "GPT-4, Claude, Gemini - fine-tuned and production-hardened.",
  },
  {
    icon: "ai/database.svg",
    title: "RAG Systems",
    pill: "Zero Hallucination",
    body: "Knowledge retrieval pipelines with vector databases, hybrid search, and hallucination guardrails.",
  },
  {
    icon: "ai/cpu.svg",
    title: "Autonomous Agents",
    pill: "Multi-Agent Swarms",
    body: "Autonomous agents that execute multi-step workflows reliably with real-time tool use.",
  },
  {
    icon: "ai/eye.svg",
    title: "Computer Vision & Multimodal",
    pill: "Edge & Cloud",
    body: "Image recognition, object detection, document processing, and OCR pipelines at scale.",
    titleW: "w-[211px]",
    pillW: "w-[58px]",
    tall: true,
  },
  {
    icon: "ai/branch.svg",
    title: "Production ML Pipelines",
    pill: "Continuous CI/CD",
    body: "Production ML pipelines with monitoring, drift detection, and automated retraining triggers.",
    titleW: "w-[183px]",
    pillW: "w-[85px]",
    tall: true,
  },
  {
    icon: "ai/trend.svg",
    title: "Predictive ML & Analytics",
    pill: "Business ROI",
    body: "Forecasting models, anomaly detection, and recommendation engines deeply integrated into existing ERPs.",
    tall: true,
  },
];

export default function AIServices() {
  return (
    <Section className="!pb-[60px]">
      <div className="flex flex-col items-center gap-[42px]">
        <div className="flex w-full max-w-[768px] flex-col items-center gap-4 text-center">
          <h2 className="font-playfair text-[32px] font-extrabold leading-[1.5] tracking-[-1.2px] text-[#0f172b] md:text-[48px]">
            What We Build with <Blue>Software &amp; AI</Blue>
          </h2>
          <p className="text-lg leading-normal text-[#45556c]">
            We don&apos;t bolt AI onto existing products. We architect modern software platforms where intelligence is
            native - reliable, explainable, and cost-efficient at scale.
          </p>
        </div>

        <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((c) => (
            <article
              key={c.title}
              className={`relative flex flex-col justify-between overflow-hidden rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.05)] ${
                c.tall ? "lg:h-[309.8px]" : "lg:h-[281.8px]"
              }`}
            >
              <div
                aria-hidden
                className="absolute right-0 top-0 size-24 rounded-bl-full bg-[linear-gradient(135deg,rgba(0,102,255,0.1),rgba(0,102,255,0))]"
              />
              <div className="relative flex flex-col">
                <span className="flex size-11 items-center justify-center rounded-xl border-[0.8px] border-[#e2e8f0] bg-[rgba(0,102,255,0.12)]">
                  <Icon src={c.icon} size={20} />
                </span>
                <div className="flex items-center justify-between gap-2 pt-5">
                  <h3
                    className={`font-outfit text-lg font-bold leading-7 text-[#0f172a] ${c.titleW ?? "whitespace-nowrap"}`}
                  >
                    {c.title}
                  </h3>
                  <span
                    className={`shrink-0 rounded-full border-[0.8px] border-[rgba(0,102,255,0.25)] bg-[rgba(0,102,255,0.12)] px-2.5 py-0.5 text-[10px] font-semibold leading-[15px] text-brand ${
                      c.pillW ? `box-content ${c.pillW}` : "whitespace-nowrap"
                    }`}
                  >
                    {c.pill}
                  </span>
                </div>
                <p className="pb-4 pt-2 text-sm leading-[22.75px] text-[#45556c]">{c.body}</p>
              </div>
              <Link href="/#services" className="relative flex items-center justify-between pt-6">
                <span className="text-xs font-medium leading-4 text-[#64748b]">Click to explore architecture</span>
                <Icon src="ai/chevron.svg" size={14} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
