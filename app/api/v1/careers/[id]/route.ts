import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Career from "@/lib/models/Career";

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const { id } = await params;
  const career = await Career.findById(id);
  if (!career) return NextResponse.json({ success: false, message: "Career not found" }, { status: 404 });
  return NextResponse.json({ success: true, career });
}