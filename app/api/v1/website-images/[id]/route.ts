import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import WebsiteImage from "@/lib/models/WebsiteImage";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const image = await WebsiteImage.findById(id);
  if (!image) return NextResponse.json({ success: false, message: "Image not found" }, { status: 404 });
  return NextResponse.json({ success: true, image });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const image = await WebsiteImage.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json({ success: true, image });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  await WebsiteImage.findByIdAndDelete(id);
  return NextResponse.json({ success: true, message: "Image deleted" });
}