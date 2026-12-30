import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { SiteSettings } from "@/lib/models/SiteSettings";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const settings = await SiteSettings.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json({ success: true, settings });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  await SiteSettings.findByIdAndDelete(id);
  return NextResponse.json({ success: true, message: "SiteSettings deleted" });
}