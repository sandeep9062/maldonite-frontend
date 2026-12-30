import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import WebsiteImage from "@/lib/models/WebsiteImage";

export async function GET(req: NextRequest, { params }: { params: Promise<{ context: string }> }) {
  await connectDB();
  const { context } = await params;
  const image = await WebsiteImage.findOne({ context });
  if (!image) return NextResponse.json({ success: false, message: "Image not found" }, { status: 404 });
  return NextResponse.json({ success: true, data: image });
}