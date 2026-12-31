import { getBlogBySlugAction } from "@/app/actions/blog";
import BlogDetails from "./BlogDetails";
import { notFound } from "next/navigation";
import { createSeoMetadata, toSeoText } from "@/lib/seo";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const result = await getBlogBySlugAction(slug);
  const blog = result.success ? result.blog : null;

  if (!blog) {
    return createSeoMetadata({
      path: `/blog/${slug}`,
      title: "Story Not Found | Maldonite Journal",
      description: "This Maldonite Journal story could not be found.",
      noIndex: true,
    });
  }

  const authoredTitle = toSeoText(blog.seoMetaTitle || blog.title, 70);
  const title = /maldonite/i.test(authoredTitle)
    ? authoredTitle
    : `${toSeoText(authoredTitle, 46)} | Maldonite Journal`;
  const description = toSeoText(
    blog.seoMetaDescription || blog.desc || blog.content,
    160,
  );
  return createSeoMetadata({
    path: `/blog/${blog.slug}`,
    title,
    description,
    image: blog.image || undefined,
    imageAlt: blog.title,
    type: "article",
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getBlogBySlugAction(slug);

  if (!result.success || !result.blog) {
    notFound();
  }

  return <BlogDetails blog={result.blog} />;
}
