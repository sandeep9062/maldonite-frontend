import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const blog = await Blog.findByIdAndUpdate(
    id,
    { $push: { comments: body } },
    { new: true }
  );
  return NextResponse.json({ success: true, comments: blog?.comments });
}