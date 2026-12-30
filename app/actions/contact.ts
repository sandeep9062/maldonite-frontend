"use server";

import connectDB from "@/lib/db";
import Contact from "@/lib/models/Contact";
import { verifyRecaptcha } from "./recaptcha";

export async function addContactAction(data: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  recaptchaToken: string;
}) {
  try {
    const isVerified = await verifyRecaptcha(data.recaptchaToken);
    if (!isVerified) {
      return { success: false, message: "Failed reCAPTCHA verification" };
    }

    await connectDB();
    const contact = await Contact.create({
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
    });

    return { success: true, message: "Message sent successfully", contact: JSON.parse(JSON.stringify(contact)) };
  } catch (error: any) {
    console.error("Contact form error:", error.message);
    return { success: false, message: error.message };
  }
}
