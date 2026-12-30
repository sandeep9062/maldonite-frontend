"use server";

import connectDB from "@/lib/db";
import WebsiteImage from "@/lib/models/WebsiteImage";

export async function getWebsiteImageByContext(context: string) {
  await connectDB();
  const image = await WebsiteImage.findOne({ context }).lean();
  return JSON.parse(JSON.stringify(image));
}

export async function getProcessBackgroundImage() {
  return await getWebsiteImageByContext("process-background");
}

