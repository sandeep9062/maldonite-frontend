import { createSeoMetadata } from "@/lib/seo";
import BottomCTA from "../services/BottomCTA/BottomCTA";
import Newsletter from "@/components/NewsLetter";
import BlogList from "./BlogList";
import { getBlogsAction } from "@/app/actions/blog";


export const metadata = createSeoMetadata({
  path: "/blog",
  title: "Maldonite Journal | Software & Product Insights",
  description:
    "Read Maldonite’s journal for practical perspectives on software, product design, SaaS, web development, AI, and building digital products.",
});

async function getBlogs() {
  const result = await getBlogsAction(1, 1000);
  if (!result.success) {
    throw new Error(result.message || "Failed to fetch blogs");
  }
  return result.blogs;
}

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <>
      <main className="bg-white text-dark">
        <section className="relative overflow-hidden border-b border-border-warm bg-cream pt-32 pb-14 sm:pt-40 sm:pb-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted-warm">
              <span className="h-px w-8 bg-marigold" />
              Maldonite Journal <span className="text-marigold">/</span> Ideas in practice
            </p>
            <div className="grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
              <h1 className="max-w-4xl font-heading text-5xl font-bold leading-[0.98] tracking-[-0.05em] text-dark sm:text-7xl lg:text-[6.5rem]">
                Better ideas. <span className="text-marigold">Built</span> to last.
              </h1>
              <div className="max-w-md lg:justify-self-end">
                <p className="text-lg leading-relaxed text-muted-warm">
                  Field notes on software, product craft, AI, and the decisions that turn ambitious ideas into useful things.
                </p>
                <p className="mt-6 border-l-2 border-marigold pl-4 text-sm font-medium text-dark">
                  Practical thinking from the Maldonite team.
                </p>
              </div>
            </div>
          </div>
        </section>
        <BlogList blogs={blogs} />
      </main>
      <Newsletter />
      <BottomCTA />
    </>
  );
}
