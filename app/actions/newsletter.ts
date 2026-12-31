"use server";

import connectDB from "@/lib/db";
import NewsLetter from "@/lib/models/NewsLetter";
import { revalidatePath } from "next/cache";
import { verifyRecaptcha } from "./recaptcha";

export async function subscribeToNewsletterAction(data: { email: string; recaptchaToken: string }) {
  try {
    const isVerified = await verifyRecaptcha(data.recaptchaToken);
    if (!isVerified) {
      return { success: false, message: "Failed reCAPTCHA verification" };
    }

    await connectDB();
    const subscription = await NewsLetter.create({ email: data.email });
    
    return { success: true, subscription: JSON.parse(JSON.stringify(subscription)) };
  } catch (error: any) {
    console.error("Subscription error:", error);
    return { success: false, message: error.message || "Something went wrong." };
  }
}

export async function getNewsletterEmailsAction() {
  try {
    await connectDB();
    const emails = await NewsLetter.find({}).sort({ createdAt: -1 }).lean();
    return { success: true, emails: JSON.parse(JSON.stringify(emails)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

