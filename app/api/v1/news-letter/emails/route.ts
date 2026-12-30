import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import NewsLetter from "@/lib/models/NewsLetter";

export async function GET(req: NextRequest) {
  await connectDB();
  const emails = await NewsLetter.find({}).sort({ createdAt: -1 }).lean();
  return NextResponse.json({ success: true, emails });
}