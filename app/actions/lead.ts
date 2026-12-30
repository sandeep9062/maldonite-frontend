"use server";

import connectDB from "@/lib/db";
import Lead from "@/lib/models/Lead";
import { verifyRecaptcha } from "./recaptcha";

export async function addLeadAction(data: {
  name: string;
  email: string;
  query: string;
  recaptchaToken: string;
}) {
  try {
    const isVerified = await verifyRecaptcha(data.recaptchaToken);
    if (!isVerified) {
      return { success: false, message: "Failed reCAPTCHA verification" };
    }

    await connectDB();
    
    // The Lead model requires phone and projectType, which are not in the form.
    // Providing default values.
    const lead = await Lead.create({
      name: data.name,
      email: data.email,
      projectType: "General Inquiry",
      phone: "0000000000",
      requirements: data.query,
    });

    return { success: true, message: "Lead submitted successfully", lead: JSON.parse(JSON.stringify(lead)) };
  } catch (error: any) {
    console.error("Lead submission error:", error.message);
    return { success: false, message: error.message };
  }
}
