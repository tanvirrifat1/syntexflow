import { Badge, Blue, Icon, Section, Stars } from "./ui";

const reviews = [
  { name: "Abraham", handle: "abraham", initials: "AB", text: "Fixed the bug quickly and professionally. Excellent communication and fast delivery" },
  { name: "reginald", handle: "reginald", initials: "RE", text: "Great communication and excellent delivery." },
  { name: "moise", handle: "moise", initials: "MO", text: "Clean design, delivered on time, great communication. Highly recommended!" },
  {
    name: "omarfaruk",
    handle: "omarfaruk",
    initials: "OM",
    text: "Amazing experience! The seller built a high-quality medicine selling app with clean design and flawless functionality. Absolutely worth it!",
  },
  {
    name: "marc",
    handle: "marc",
    initials: "MA",
    text: "Amazing work! The seller delivered a clean business website with smooth functionality and a perfectly integrated AI chatbot. Super fast delivery and great quality!",
  },
  { name: "fabriz", handle: "fabriz", initials: "FA", text: "Top! Really happy to find him to star my project and fix some first issues! I recommend him 100%" },
  { name: "alessandroo", handle: "alessandroo", initials: "AL", text: "great seller. Quick response, a pleasure to deal with." },
  {
    name: "theclubbers",
    handle: "theclubbers",
    initials: "TH",
    text: "Was able to help me quickly and solve the existing problem together with me. Thank you for the good and fast cooperation!",
  },
  { name: "vince", handle: "vince", initials: "VI", text: "Quick delivery and job done has promised!" },
];

export default function Reviews() {
  return (
    <Section>
      <div className="flex flex-col items-center gap-16">
        <div className="flex w-full max-w-[768px] flex-col items-center gap-4 text-center">
          <Badge icon="reviews/sparkle.svg">Client Reviews</Badge>
          <div className="flex flex-col items-center gap-4">
            <h2 className="font-playfair text-[32px] font-extrabold leading-[1.15] tracking-[-1.2px] text-[#0f172b] md:text-[48px] md:leading-[48px]">
              What Clients Say About <Blue>Our Work</Blue>
            </h2>
            <p className="text-lg leading-[29.25px] text-[#45556c]">
              From e-commerce to enterprise platforms - verified feedback from founders and tech leaders who build with
              SyntexFlow.
            </p>
          </div>
        </div>

        <ul className="grid w-full items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <li
              key={r.handle}
              className="flex min-h-[207.9px] flex-col justify-between rounded-2xl border-[0.8px] border-[#e2e8f0] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]"
            >
              <figure>
                <Icon src="reviews/quote.svg" size={24} className="rotate-180" />
                <blockquote className="pb-6 pt-4 text-sm leading-[22.75px] text-[#314158]">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="flex items-center justify-between border-t-[0.8px] border-[#f1f5f9] pt-4">
                  <span className="flex items-center gap-2.5">
                    <span className="flex size-8 items-center justify-center rounded-lg border-[0.8px] border-[#dbeafe] bg-[#eff6ff] text-xs font-bold leading-4 text-brand">
                      {r.initials}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs font-bold leading-[15px] text-[#0f172b]">{r.name}</span>
                      <span className="font-mono text-[10px] leading-[15px] text-[#62748e]">@{r.handle}</span>
                    </span>
                  </span>
                  <Stars src="reviews/star.svg" size={14} />
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
