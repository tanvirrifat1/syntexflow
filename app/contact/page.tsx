import type { Metadata } from "next";
import { Suspense } from "react";
import Navbar from "../components/Navbar";
import ContactView, { ContactWithParams } from "../components/ContactView";
import Footer from "../components/Footer";
import { getSiteSettings } from "../lib/public-data";

export const metadata: Metadata = {
  title: "Contact — SyntexFlow",
  description: "Tell us about your technical goals and we'll respond with a roadmap within 24 hours.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <Navbar current="Contact" />
      <main>
        <Suspense fallback={<ContactView settings={settings} />}>
          <ContactWithParams settings={settings} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
