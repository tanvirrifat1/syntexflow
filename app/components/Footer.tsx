import Image from "next/image";
import Link from "next/link";
import { getSiteSettings } from "../lib/public-data";
import FooterNewsletter from "./FooterNewsletter";
import SecretLogin from "./SecretLogin";
import { Icon } from "./ui";

const services = [
  "Web Development",
  "App Development",
  "DevOps & Cloud",
  "UI/UX Design",
  "LMS & Integrations",
  "QA & Automation",
  "AI & Machine Learning",
];

const resources = [
  { label: "About Us", href: "/about", tag: { text: "Team", cls: "border-[rgba(43,127,255,0.3)] bg-[rgba(43,127,255,0.2)] text-[#38bdf8]" } },
  { label: "Case Studies", href: "/projects" },
  { label: "Careers", href: "/careers", tag: { text: "Hiring", cls: "border-[rgba(0,188,125,0.3)] bg-[rgba(0,188,125,0.2)] text-[#00d492]" } },
  { label: "Engineering Blog", href: "/blog" },
  { label: "Schedule Call", href: "/contact" },
];

const socials = [
  { icon: "footer/facebook.svg", label: "Facebook" },
  { icon: "footer/github.svg", label: "GitHub" },
  { icon: "footer/linkedin.svg", label: "LinkedIn" },
  { icon: "footer/twitter.svg", label: "Twitter / X" },
];

const linkCls = "text-sm leading-5 text-[#90a1b9] transition-colors hover:text-white";

export default async function Footer() {
  const settings = await getSiteSettings();
  const socialLinks = [
    { ...socials[0], href: settings.facebook },
    { ...socials[1], href: settings.github },
    { ...socials[2], href: settings.linkedin },
    { ...socials[3], href: settings.twitter },
  ].filter((l) => l.href);
  return (
    <footer className="theme-fixed bg-[#050b18] px-5 py-[60px] lg:px-10 xl:px-[160px]">
      <div className="mx-auto flex max-w-[1216px] flex-col gap-6">
        {/* top row */}
        <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/" className="flex items-center gap-2.5" aria-label="SyntexFlow home">
              <Image src="/figma/footer/logo.svg" width={44} height={44} alt="" className="size-9" />
              <span className="flex flex-col justify-center">
                <span className="flex font-outfit text-xl font-extrabold leading-7 tracking-[-0.4px]">
                  <span className="text-white">SYNTEX</span>
                  <span className="bg-linear-to-r from-[#0066ff] to-[#00c2ff] bg-clip-text text-transparent">FLOW</span>
                </span>
                <span className="flex items-center gap-1.5 pt-0.5">
                  <span className="h-px w-3 bg-[rgba(0,102,255,0.4)]" />
                  <span className="text-[9px] font-semibold uppercase leading-[9px] tracking-[1.98px] text-white/70">
                    SOFTWARE AGENCY
                  </span>
                  <span className="h-px min-w-px flex-1 bg-[rgba(0,102,255,0.4)]" />
                </span>
              </span>
            </Link>
            <span aria-hidden className="hidden text-base text-[#314158] sm:block">
              •
            </span>
            <p className="max-w-[448px] text-xs leading-4 text-[#90a1b9]">
              Senior engineering agency delivering enterprise software, custom AI systems, and cloud infrastructure.
            </p>
          </div>
          <div className="flex items-center gap-2 rounded-xl border-[0.8px] border-[#1d293d] bg-[#0a1326] px-3 py-1.5">
            <Stars />
            <span className="text-xs font-bold leading-4 text-white">5.0</span>
            <span className="text-[11px] font-medium leading-[14.667px] text-[#90a1b9]">Verified Client Reviews (30+)</span>
          </div>
        </div>

        {/* columns */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[274px_274px_169px_1fr]">
          <div>
            <h4 className="font-outfit text-lg font-bold leading-7 text-white">Info</h4>
            <ul className="flex flex-col gap-3 pt-4">
              <li className="flex items-center gap-2">
                <Icon src="footer/mail.svg" size={16} />
                <a href={`mailto:${settings.email}`} className={linkCls}>
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Icon src="footer/phone.svg" size={16} />
                <a href={`tel:${settings.phone.replace(/\s/g, "")}`} className={linkCls}>
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <span className="pt-0.5">
                  <Icon src="footer/pin.svg" size={16} />
                </span>
                <span className="max-w-[250px] text-sm leading-[19.25px] text-[#90a1b9]">
                  {settings.address}
                </span>
              </li>
              <li>
                <Link
                  href={settings.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs leading-4 text-[#38bdf8]"
                >
                  Google Maps &amp; HQ Guide <span className="text-[10px]">›</span>
                </Link>
              </li>
              {["Privacy Policy", "Terms of Service", "Security & Compliance"].map((l) => (
                <li key={l}>
                  <Link href="#" className={linkCls}>
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-outfit text-lg font-bold leading-7 text-white">Services</h4>
            <ul className="flex flex-col gap-3 pt-4">
              {services.map((l) => (
                <li key={l}>
                  <Link href="/#services" className={linkCls}>
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-outfit text-lg font-bold leading-7 text-white">Resources</h4>
            <ul className="flex flex-col gap-3 pt-4">
              {resources.map((r) => (
                <li key={r.label} className="flex items-center gap-2">
                  <Link href={r.href} className={linkCls}>
                    {r.label}
                  </Link>
                  {r.tag && (r.label !== "Careers" || settings.hiring) && (
                    <span className={`rounded border-[0.8px] px-1.5 text-[10px] font-bold leading-[14.286px] ${r.tag.cls}`}>
                      {r.tag.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="max-w-[379px]">
            <h4 className="font-outfit text-lg font-bold leading-7 text-white">Newsletter</h4>
            <p className="pt-4 text-sm leading-[22.75px] text-[#90a1b9]">
              Subscribe to our newsletter for a weekly dose of news, updates, helpful tips, and exclusive offers.
            </p>
            <FooterNewsletter />
            <div className="flex items-center gap-5 pt-7">
              {socialLinks.map((s) => (
                <Link key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon src={s.icon} size={20} />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* bottom row */}
        <div className="flex flex-col items-start justify-between gap-3 pt-2 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-3 text-xs leading-4">
            <SecretLogin>
              <span className="font-semibold text-[#cad5e2]">© 2026 SyntexFlow. All rights reserved.</span>
            </SecretLogin>
            <span aria-hidden className="text-[#45556c]">
              •
            </span>
            <span className="text-[#90a1b9]">Enterprise Software &amp; AI Solutions</span>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs leading-4 text-[#90a1b9]">
            <span className="flex items-center gap-1.5">
              <Icon src="footer/shield.svg" size={14} />
              SOC2 &amp; ISO 27001 Aligned
            </span>
            <span aria-hidden className="text-[#45556c]">
              •
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-brand opacity-57" />
              Global Client Availability
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Stars() {
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} src="footer/star.svg" size={12} />
      ))}
    </span>
  );
}
