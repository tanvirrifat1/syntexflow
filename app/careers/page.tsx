import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import CareersView from "../components/CareersView";
import Footer from "../components/Footer";
import { getJobs } from "../lib/public-data";

export const metadata: Metadata = {
  title: "Careers — SyntexFlow",
  description: "Join a senior-only, remote-first team building production software and AI.",
};

export default async function CareersPage() {
  const jobs = await getJobs();
  return (
    <>
      <Navbar current="Careers" />
      <main>
        <CareersView jobs={jobs} />
      </main>
      <Footer />
    </>
  );
}
