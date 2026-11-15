import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import ProjectsView from "../components/ProjectsView";
import Footer from "../components/Footer";
import { getProjects } from "../lib/public-data";

export const metadata: Metadata = {
  title: "Projects — SyntexFlow",
  description: "From early-stage startups to enterprise teams - real products, real results, real impact.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <Navbar current="Projects" />
      <main>
        <ProjectsView projects={projects} />
      </main>
      <Footer />
    </>
  );
}
