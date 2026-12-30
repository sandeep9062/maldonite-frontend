import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  await connectDB();
  const { slug } = await params;
  const blog = await Blog.findOne({ slug });
  if (!blog) return NextResponse.json({ success: false, message: "Blog not found" }, { status: 404 });
  return NextResponse.json({ success: true, blog });
}