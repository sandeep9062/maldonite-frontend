import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import NewsLetter from "@/lib/models/NewsLetter";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const emails = await NewsLetter.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, emails });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const subscription = await NewsLetter.create(body);
    return NextResponse.json({ success: true, subscription }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}