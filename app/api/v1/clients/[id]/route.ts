import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Client from "@/lib/models/Client";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const client = await Client.findById(id);
  if (!client) return NextResponse.json({ success: false, message: "Client not found" }, { status: 404 });
  return NextResponse.json({ success: true, client });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const client = await Client.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json({ success: true, client });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  await Client.findByIdAndDelete(id);
  return NextResponse.json({ success: true, message: "Client deleted" });
}