import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Contact from "@/lib/models/Contact";
import axios from "axios";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { name, email, phone, subject, message, recaptchaToken } = await req.json();

    if (!recaptchaToken) {
      return NextResponse.json(
        { success: false, message: "reCAPTCHA token missing" },
        { status: 400 }
      );
    }

    // Verify reCAPTCHA
    const secretKey = process.env.RECAPTCHA_SECRET_KEY;
    const params = new URLSearchParams({
      secret: secretKey!,
      response: recaptchaToken,
    });

    const response = await axios.post(
      "https://www.google.com/recaptcha/api/siteverify",
      params.toString(),
      { headers: { "Content-Type": "application/x-www-form-urlencoded" } }
    );

    if (!response.data.success) {
      return NextResponse.json(
        { success: false, message: "Failed reCAPTCHA verification" },
        { status: 400 }
      );
    }

    // Save contact to DB
    const contact = new Contact({ name, email, phone, subject, message });
    await contact.save();

    return NextResponse.json(
      { success: true, message: "Message sent successfully", contact },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Contact form error:", error.message);
    return NextResponse.json(
      { success: false, message: error.message },
      { status: 500 }
    );
  }
}