"use server";

import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";
import WebsiteImage from "@/lib/models/WebsiteImage";

// Blog Slug Actions
export async function getBlogBySlugAction(slug: string) {
  await connectDB();
  const blog = await Blog.findOne({ slug }).lean();
  if (!blog) return { success: false, message: "Blog not found" };
  return { success: true, blog: JSON.parse(JSON.stringify(blog)) };
}

// Blog Comment Actions
export async function addBlogCommentAction(id: string, commentData: any) {
  await connectDB();
  const blog = await Blog.findByIdAndUpdate(
    id,
    { $push: { comments: commentData } },
    { new: true }
  ).lean();
  return { success: true, comments: blog?.comments || [] };
}

// Website Image Context Actions
export async function getWebsiteImageByContextAction(context: string) {
  await connectDB();
  const image = await WebsiteImage.findOne({ context }).lean();
  if (!image) return { success: false, message: "Image not found" };
  return { success: true, data: JSON.parse(JSON.stringify(image)) };
}

// Chat Action (Placeholder)
export async function maldoChatAction(data: { sessionId: string; message: string }) {
  await connectDB();
  // Implementation of chat logic would go here
  return { success: true, reply: `Maldo AI response placeholder for session ${data.sessionId}` };
}
