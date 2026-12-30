"use server";

import connectDB from "@/lib/db";
import { SiteSettings } from "@/lib/models/SiteSettings";
import Service from "@/lib/models/Services";

export async function getNavbarData() {
  await connectDB();
  
  const [siteSettings, services] = await Promise.all([
    SiteSettings.findOne({}).lean(),
    Service.find({}).lean(),
  ]);

  return {
    siteSettings: JSON.parse(JSON.stringify(siteSettings)),
    services: JSON.parse(JSON.stringify(services)),
  };
}
