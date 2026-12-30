"use server";

import connectDB from "@/lib/db";
import Service from "@/lib/models/Services";

export async function getServices() {
  await connectDB();
  const services = await Service.find({}).lean();
  return JSON.parse(JSON.stringify(services));
}
export async function likeService(slug: string) {
  await connectDB();
  const service = await Service.findOneAndUpdate(
    { slug },
    { $inc: { likes: 1 } },
    { new: true }
  ).lean();
  return JSON.parse(JSON.stringify(service));
}
export async function getServiceBySlug(slug: string) {
  await connectDB();
  const service = await Service.findOne({ slug }).lean();
  return JSON.parse(JSON.stringify(service));
}


