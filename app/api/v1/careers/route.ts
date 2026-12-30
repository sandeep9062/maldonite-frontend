import { NextResponse, NextRequest } from "next/server";
import connectDB from "@/lib/db";
import Career from "@/lib/models/Career";


// GET /api/v1/careers - Public
export async function GET(request: NextRequest) {
  await connectDB();
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const skip = (page - 1) * limit;

  const filter: any = { isActive: true, isPublished: true };
  const department = searchParams.get("department");
  if (department) {
    filter.department = department;
  }

  const [careers, total] = await Promise.all([
    Career.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean()
      .maxTimeMS(5000),
    Career.countDocuments(filter),
  ]);

  return NextResponse.json({
    success: true,
    careers,
    pagination: { page, limit, total, pages: Math.ceil(total / limit) },
  });
}

