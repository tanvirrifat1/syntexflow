import Link from "next/link";
import { requireAdmin } from "../../lib/auth";
import {
  applicationsStore,
  inquiriesStore,
  jobsStore,
  postsStore,
  projectsStore,
  subscribersStore,
} from "../../lib/store";
import { Card, PageHeader, PrimaryLink } from "../_components/ui";

export const instant = false;

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

export default async function Overview() {
  await requireAdmin();
  const [projects, posts, jobs, inquiries, applications, subscribers] = await Promise.all([
    projectsStore.list(),
    postsStore.list(),
    jobsStore.list(),
    inquiriesStore.list(),
    applicationsStore.list(),
    subscribersStore.list(),
  ]);
  const live = (xs: { published?: boolean }[]) => xs.filter((x) => x.published !== false).length;

  const stats = [
    { label: "Projects", value: projects.length, sub: `${live(projects)} live`, href: "/admin/projects" },
    { label: "Blog posts", value: posts.length, sub: `${live(posts)} live`, href: "/admin/posts" },
    { label: "Open roles", value: jobs.length, sub: `${live(jobs)} live`, href: "/admin/jobs" },
    { label: "Contact messages", value: inquiries.length, sub: `${inquiries.filter((i) => !i.read).length} unread`, href: "/admin/contacts" },
    { label: "Applications", value: applications.length, sub: `${applications.filter((i) => !i.read).length} unread`, href: "/admin/applications" },
    { label: "Subscribers", value: subscribers.length, sub: "newsletter", href: "/admin/subscribers" },
  ];

  return (
    <>
      <PageHeader title="Overview" sub="Everything on the website, in one place." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {stats.map((s) => (
          <li key={s.label}>
            <Link href={s.href} className="block h-full">
              <Card className="h-full transition-shadow hover:shadow-lg">
                <p className="text-xs font-bold uppercase tracking-[0.5px] text-[#62748e]">{s.label}</p>
                <p className="pt-2 font-outfit text-3xl font-extrabold leading-9 text-brand">{s.value}</p>
                <p className="text-xs text-[#62748e]">{s.sub}</p>
              </Card>
            </Link>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-3 pt-6">
        <PrimaryLink href="/admin/projects/new">+ New project</PrimaryLink>
        <PrimaryLink href="/admin/posts/new">+ New blog post</PrimaryLink>
        <PrimaryLink href="/admin/jobs/new">+ New job</PrimaryLink>
      </div>

      <div className="grid gap-6 pt-8 lg:grid-cols-2">
        <Card>
          <h2 className="flex items-center justify-between font-outfit text-base font-bold text-[#0f172b]">Latest contact messages <Link href="/admin/contacts" className="text-xs text-brand">View all</Link></h2>
          <ul className="flex flex-col divide-y-[0.8px] divide-[#f1f5f9] pt-3">
            {inquiries.slice(0, 5).map((i) => (
              <li key={i.id} className="py-2.5 text-sm">
                <p className="flex items-center justify-between gap-3">
                  <span className="font-bold text-[#0f172b]">
                    {!i.read && <span className="mr-2 inline-block size-2 rounded-full bg-brand align-middle" />}
                    {i.name}
                  </span>
                  <span className="text-xs text-[#62748e]">{fmt(i.createdAt)}</span>
                </p>
                <p className="truncate text-xs text-[#62748e]">{i.message}</p>
              </li>
            ))}
            {!inquiries.length && <li className="py-4 text-sm text-[#62748e]">No enquiries yet.</li>}
          </ul>
        </Card>
        <Card>
          <h2 className="flex items-center justify-between font-outfit text-base font-bold text-[#0f172b]">Latest applications <Link href="/admin/applications" className="text-xs text-brand">View all</Link></h2>
          <ul className="flex flex-col divide-y-[0.8px] divide-[#f1f5f9] pt-3">
            {applications.slice(0, 5).map((a) => (
              <li key={a.id} className="py-2.5 text-sm">
                <p className="flex items-center justify-between gap-3">
                  <span className="font-bold text-[#0f172b]">
                    {!a.read && <span className="mr-2 inline-block size-2 rounded-full bg-brand align-middle" />}
                    {a.name}
                  </span>
                  <span className="text-xs text-[#62748e]">{fmt(a.createdAt)}</span>
                </p>
                <p className="truncate text-xs text-[#62748e]">{a.jobTitle}</p>
              </li>
            ))}
            {!applications.length && <li className="py-4 text-sm text-[#62748e]">No applications yet.</li>}
          </ul>
        </Card>
      </div>
    </>
  );
}
