"use server";

import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";
import Testimonial from "@/lib/models/Testimonial";
import Lead from "@/lib/models/Lead";
import { revalidatePath } from "next/cache";

// Product Actions
export async function getProductsAction() {
  await connectDB();
  const products = await Product.find({}).sort({ createdAt: -1 }).lean();
  return { success: true, products: JSON.parse(JSON.stringify(products)) };
}

export async function createProductAction(data: any) {
  await connectDB();
  const product = await Product.create(data);
  revalidatePath("/admin/products");
  return { success: true, product: JSON.parse(JSON.stringify(product)) };
}

// Testimonial Actions
export async function getTestimonialsAction() {
  await connectDB();
  const testimonials = await Testimonial.find({}).sort({ createdAt: -1 }).lean();
  return { success: true, testimonials: JSON.parse(JSON.stringify(testimonials)) };
}

export async function createTestimonialAction(data: any) {
  await connectDB();
  const testimonial = await Testimonial.create(data);
  revalidatePath("/admin/testimonials");
  return { success: true, testimonial: JSON.parse(JSON.stringify(testimonial)) };
}

// Lead Actions
export async function getLeadsAction() {
  await connectDB();
  const leads = await Lead.find({}).sort({ createdAt: -1 }).lean();
  return { success: true, leads: JSON.parse(JSON.stringify(leads)) };
}

export async function createLeadAction(data: any) {
  await connectDB();
  const lead = await Lead.create(data);
  revalidatePath("/admin/leads");
  return { success: true, lead: JSON.parse(JSON.stringify(lead)) };
}
