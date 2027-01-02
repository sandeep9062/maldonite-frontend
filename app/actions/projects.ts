"use server";

import connectDB from "@/lib/db";
import Project from "@/lib/models/Projects";

export async function getProjects() {
  await connectDB();
  const projects = await Project.find({}).lean();
  // console.log("Fetched projects types:", projects.map(p => p.type));
  return JSON.parse(JSON.stringify(projects));
}
export async function getProjectBySlug(slug: string) {
  await connectDB();
  const project = await Project.findOne({ slug }).lean();
  return project ? JSON.parse(JSON.stringify(project)) : null;
}

