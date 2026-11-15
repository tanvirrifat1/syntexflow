import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import AboutView from "../components/AboutView";
import Footer from "../components/Footer";
import { getTeam } from "../lib/public-data";

export const metadata: Metadata = {
  title: "About — SyntexFlow",
  description:
    "A senior-only software and AI studio delivering transparent engineering without the hype tax.",
};

export default async function AboutPage() {
  const team = await getTeam();
  return (
    <>
      <Navbar current="About" />
      <main>
        <AboutView team={team} />
      </main>
      <Footer />
    </>
  );
}
