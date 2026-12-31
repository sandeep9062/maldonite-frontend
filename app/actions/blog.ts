"use server";

import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";
import { revalidatePath } from "next/cache";

export async function getBlogsAction(page = 1, limit = 10) {
  try {
    await connectDB();
    const skip = (page - 1) * limit;
    const [blogs, total] = await Promise.all([
      Blog.find({ status: "published" }).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Blog.countDocuments({ status: "published" }),
    ]);
    return { success: true, blogs: JSON.parse(JSON.stringify(blogs)), total };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function getBlogByIdAction(id: string) {
  try {
    await connectDB();
    const blog = await Blog.findById(id).lean();
    if (!blog) return { success: false, message: "Blog not found" };
    return { success: true, blog: JSON.parse(JSON.stringify(blog)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}
export async function getBlogBySlugAction(slug: string) {
  try {
    await connectDB();
    const blog = await Blog.findOne({ slug, status: "published" }).lean();
    if (!blog) return { success: false, message: "Blog not found" };
    return { success: true, blog: JSON.parse(JSON.stringify(blog)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}


export async function createBlogAction(data: any) {
  try {
    await connectDB();
    const blog = await Blog.create(data);
    revalidatePath("/admin/blogs");
    return { success: true, blog: JSON.parse(JSON.stringify(blog)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function updateBlogAction(id: string, data: any) {
  try {
    await connectDB();
    const blog = await Blog.findByIdAndUpdate(id, data, { new: true });
    revalidatePath(`/admin/blogs/${id}`);
    return { success: true, blog: JSON.parse(JSON.stringify(blog)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function deleteBlogAction(id: string) {
  try {
    await connectDB();
    await Blog.findByIdAndDelete(id);
    revalidatePath("/admin/blogs");
    return { success: true, message: "Blog deleted" };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}
