import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import ServiceView from "../../components/ServiceView";
import { getService, serviceHref, services } from "../../data/services";
import { getProjects } from "../../lib/public-data";

export function generateStaticParams() {
  return services.slice(1).map((s) => ({ slug: s.id }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const s = getService(slug);
  return s ? { title: `${s.label} — SyntexFlow`, description: s.tagline } : {};
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const service = getService(slug);
  if (!service) notFound();
  if (serviceHref(service.id) !== `/services/${slug}`) redirect(serviceHref(service.id)); // /services/web -> /services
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
