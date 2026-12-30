import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { SiteSettings } from "@/lib/models/SiteSettings";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const settings = await SiteSettings.findOne({}).lean();
    return NextResponse.json({ success: true, settings });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const settings = await SiteSettings.create(body);
    return NextResponse.json({ success: true, settings }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}