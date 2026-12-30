import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import WebsiteImage from "@/lib/models/WebsiteImage";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const images = await WebsiteImage.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, images });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const image = await WebsiteImage.create(body);
    return NextResponse.json({ success: true, image }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}