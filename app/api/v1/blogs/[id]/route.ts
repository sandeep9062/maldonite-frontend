import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Blog from "@/lib/models/Blog";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const blog = await Blog.findById(id);
  if (!blog) return NextResponse.json({ success: false, message: "Blog not found" }, { status: 404 });
  return NextResponse.json({ success: true, blog });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const blog = await Blog.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json({ success: true, blog });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  await Blog.findByIdAndDelete(id);
  return NextResponse.json({ success: true, message: "Blog deleted" });
}