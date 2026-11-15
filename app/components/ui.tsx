import Image from "next/image";
import type { ReactNode } from "react";

/** Figma-exported icon. The exported SVGs carry their own width/height, so pass them through unchanged. */
export function Icon({
  src,
  size,
  className = "",
  alt = "",
}: {
  src: string;
  size: number | [number, number];
  className?: string;
  alt?: string;
}) {
  const [w, h] = Array.isArray(size) ? size : [size, size];
  return <Image src={`/figma/${src}`} width={w} height={h} alt={alt} className={`shrink-0 ${className}`} />;
}

/** Centered section wrapper: 1088px content inside the Figma 224px side padding. */
export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`border-b border-black/10 py-[60px] ${className}`}>
      <div className="mx-auto w-full max-w-[1088px] px-5">{children}</div>
    </section>
  );
}

export function Badge({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border-[0.8px] border-[rgba(0,102,255,0.25)] bg-[rgba(0,102,255,0.12)] px-3.5 py-1">
      <Icon src={icon} size={12} />
      <span className="font-jakarta text-xs font-semibold uppercase leading-4 tracking-[0.6px] text-brand">
        {children}
      </span>
    </div>
  );
}

export function Stars({ src, count = 5, size }: { src: string; count?: number; size: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`} role="img">
      {Array.from({ length: count }, (_, i) => (
        <Icon key={i} src={src} size={size} />
      ))}
    </div>
  );
}

export function Blue({ children }: { children: ReactNode }) {
  return <span className="text-brand">{children}</span>;
}
