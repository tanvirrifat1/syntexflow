import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import BlogView from "../components/BlogView";
import Footer from "../components/Footer";
import { getPosts } from "../lib/public-data";

export const metadata: Metadata = {
  title: "Engineering Blog — SyntexFlow",
  description:
    "In-depth architectural breakdowns, benchmarks, and real production post-mortems from our senior engineering leads.",
};

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <Navbar current="Blog" />
      <main>
        <BlogView posts={posts} />
      </main>
      <Footer />
    </>
  );
}
