import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import QuoteRequest from "@/lib/models/QuoteRequest";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const quoteRequest = await QuoteRequest.findById(id);
  if (!quoteRequest) return NextResponse.json({ success: false, message: "QuoteRequest not found" }, { status: 404 });
  return NextResponse.json({ success: true, quoteRequest });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const body = await req.json();
  const quoteRequest = await QuoteRequest.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json({ success: true, quoteRequest });
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  await QuoteRequest.findByIdAndDelete(id);
  return NextResponse.json({ success: true, message: "QuoteRequest deleted" });
}