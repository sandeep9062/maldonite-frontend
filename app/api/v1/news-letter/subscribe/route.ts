import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import NewsLetter from "@/lib/models/NewsLetter";

export async function POST(req: NextRequest) {
  await connectDB();
  const body = await req.json();
  const subscription = await NewsLetter.create(body);
  return NextResponse.json({ success: true, subscription }, { status: 201 });
}