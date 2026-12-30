import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import QuoteRequest from "@/lib/models/QuoteRequest";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const quoteRequests = await QuoteRequest.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, quoteRequests });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const quoteRequest = await QuoteRequest.create(body);
    return NextResponse.json({ success: true, quoteRequest }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}