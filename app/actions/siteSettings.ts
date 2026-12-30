"use server";

import { revalidatePath } from "next/cache";
import connectDB from "@/lib/db";
import { SiteSettings } from "@/lib/models/SiteSettings";

export async function getSiteSettingsAction() {
  try {
    await connectDB();
    const settings = await SiteSettings.findOne({}).lean();
    return { success: true, settings: JSON.parse(JSON.stringify(settings)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function updateSiteSettingsAction(id: string, data: any) {
  try {
    await connectDB();
    const updatedSettings = await SiteSettings.findByIdAndUpdate(id, data, { new: true });
    revalidatePath("/", "layout"); 
    return { success: true, settings: JSON.parse(JSON.stringify(updatedSettings)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function createSiteSettingsAction(data: any) {
  try {
    await connectDB();
    const newSettings = await SiteSettings.create(data);
    revalidatePath("/", "layout");
    return { success: true, settings: JSON.parse(JSON.stringify(newSettings)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}
