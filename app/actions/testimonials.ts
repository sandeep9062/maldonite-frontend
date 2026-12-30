"use server";

import connectDB from "@/lib/db";
import Testimonial from "@/lib/models/Testimonial";

export async function getTestimonials() {
  await connectDB();
  const testimonials = await Testimonial.find({}).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(testimonials));
}
