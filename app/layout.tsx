import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, Playfair } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
const playfair = Playfair({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["800"],
  style: ["normal"],
});

export const metadata: Metadata = {
  title: "SyntexFlow — Software & AI Agency",
  description:
    "We engineer enterprise-grade web applications, high-performance mobile apps, and custom AI systems that accelerate revenue and scale your business effortlessly.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} ${playfair.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Apply the saved/system theme before first paint to avoid a light flash. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{var t=localStorage.getItem('theme');if(t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')}catch(e){}",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-jakarta">{children}</body>
    </html>
  );
}
