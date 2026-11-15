import Image from 'next/image';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { Icon } from './ui';

const links: { label: string; href: string; chevron?: boolean }[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services', chevron: true },
  { label: 'Projects', href: '/projects' },
  { label: 'Careers', href: '/careers' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5"
      aria-label="SyntexFlow home"
    >
      <Image
        src="/figma/header/logo.png"
        width={49}
        height={44}
        alt=""
        priority
        className="h-[44px] w-[49px]"
      />
      <span className="flex flex-col items-center leading-normal">
        <span className="flex font-outfit text-[20px] font-extrabold tracking-[-0.4px]">
          <span className={dark ? 'text-white' : 'text-[#0b192c]'}>SYNTEX</span>
          <span className="bg-linear-to-r from-[#0066ff] to-[#00c2ff] bg-clip-text text-transparent">
            FLOW
          </span>
        </span>
        <span className="font-jakarta text-[9px] font-semibold uppercase tracking-[1.98px] text-[#475569]">
          SOFTWARE AGENCY
        </span>
      </span>
    </Link>
  );
}

export default function Navbar({ current = 'Home' }: { current?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-black/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 w-full max-w-[1280px] items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center lg:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.href}
              className={`mr-2 flex items-center gap-1 rounded-lg border-[0.8px] px-3 py-1.5 text-sm leading-5 transition-colors last:mr-0 ${
                l.label === current
                  ? 'border-[rgba(190,219,255,0.7)] bg-[#eff6ff] px-3.5 font-bold text-brand'
                  : 'border-transparent font-semibold text-[#1d293d] hover:text-brand'
              }`}
              aria-current={l.label === current ? 'page' : undefined}
            >
              {l.label}
              {l.chevron && <Icon src="header/chevron.svg" size={16} />}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/contact"
            className="flex items-center gap-2 rounded-xl bg-brand px-[18px] py-2.5 shadow-[0_1px_1.5px_rgba(0,0,0,0.1)] transition-colors hover:bg-[#0052cc]"
          >
            <Icon src="header/sparkle.svg" size={14} />
            <span className="whitespace-nowrap text-xs font-bold leading-4 text-white">
              Start New Project
            </span>
            <Icon src="header/arrow.svg" size={14} />
          </Link>
        </div>
      </div>
    </header>
  );
}
