"use server";

import connectDB from "@/lib/db";
import Project from "@/lib/models/Projects";
import Career from "@/lib/models/Career";
import Service from "@/lib/models/Services";
import WebsiteImage from "@/lib/models/WebsiteImage";
import { revalidatePath } from "next/cache";

// Project Actions
export async function getProjectsAction() {
  await connectDB();
  const projects = await Project.find({}).sort({ createdAt: -1 }).lean();
  return { success: true, projects: JSON.parse(JSON.stringify(projects)) };
}

export async function createProjectAction(data: any) {
  await connectDB();
  const project = await Project.create(data);
  revalidatePath("/admin/projects");
  return { success: true, project: JSON.parse(JSON.stringify(project)) };
}

// Career Actions
export async function getCareersAction(page = 1, limit = 20, department?: string) {
  await connectDB();
  const skip = (page - 1) * limit;
  const filter: any = { isActive: true, isPublished: true };
  if (department) filter.department = department;

  const [careers, total] = await Promise.all([
    Career.find(filter).sort({ order: 1, createdAt: -1 }).skip(skip).limit(limit).lean(),
    Career.countDocuments(filter),
  ]);
  return { success: true, careers: JSON.parse(JSON.stringify(careers)), total };
}

// Service Actions
export async function getServicesAction() {
  await connectDB();
  const services = await Service.find({}).sort({ order: 1 }).lean();
  return { success: true, services: JSON.parse(JSON.stringify(services)) };
}

export async function createServiceAction(data: any) {
  await connectDB();
  const service = await Service.create(data);
  revalidatePath("/admin/services");
  return { success: true, service: JSON.parse(JSON.stringify(service)) };
}

// WebsiteImage Actions
export async function getWebsiteImagesAction() {
  await connectDB();
  const images = await WebsiteImage.find({}).sort({ createdAt: -1 }).lean();
  return { success: true, images: JSON.parse(JSON.stringify(images)) };
}

export async function createWebsiteImageAction(data: any) {
  await connectDB();
  const image = await WebsiteImage.create(data);
  revalidatePath("/admin/website-images");
  return { success: true, image: JSON.parse(JSON.stringify(image)) };
}
