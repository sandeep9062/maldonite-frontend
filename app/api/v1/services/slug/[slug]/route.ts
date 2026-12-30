import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Service from "@/lib/models/Services";

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  await connectDB();
  const { slug } = await params;
  const service = await Service.findOne({ slug });
  if (!service) return NextResponse.json({ success: false, message: "Service not found" }, { status: 404 });
  return NextResponse.json({ success: true, service });
}