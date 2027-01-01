"use server";

import connectDB from "@/lib/db";
import Contact from "@/lib/models/Contact";

export async function addContactAction(data: {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}) {
  try {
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
