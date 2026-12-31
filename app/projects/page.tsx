import { createSeoMetadata } from "@/lib/seo";
import ProjectsPageClient from "./ProjectsPageClient";
import connectDB from "@/lib/db";
import Project from "@/lib/models/Projects";

export const metadata = createSeoMetadata({
  path: "/projects",
  title: "Software Development Projects | Maldonite",
  description:
    "Explore software projects built by Maldonite across web apps, SaaS, AI, and mobile—see the problem, approach, and details behind each delivery.",
});

async function getProjects() {
  await connectDB();
  const projects = await Project.find({}).lean();
  return JSON.parse(JSON.stringify(projects));
}

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <ProjectsPageClient initialProjects={projects} />;
}
