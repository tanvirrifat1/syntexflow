import type { Metadata } from "next";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ServiceView from "../components/ServiceView";
import { services } from "../data/services";
import { getProjects } from "../lib/public-data";

const service = services[0];

export const metadata: Metadata = {
  title: `${service.label} — SyntexFlow`,
  description: service.tagline,
};

export default async function ServicesPage() {
  const projects = await getProjects();
  return (
    <>
      <Navbar current="Services" />
      <main>
        <ServiceView service={service} projects={projects} />
      </main>
      <Footer />
    </>
  );
}
