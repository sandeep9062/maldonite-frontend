import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Service from "@/lib/models/Services";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const service = await Service.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json({ success: true, service });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  await Service.findByIdAndDelete(id);
  return NextResponse.json({ success: true, message: "Service deleted" });
}