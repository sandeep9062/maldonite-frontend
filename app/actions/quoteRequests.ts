"use server";

import connectDB from "@/lib/db";
import QuoteRequest from "@/lib/models/QuoteRequest";
import { revalidatePath } from "next/cache";
import { verifyRecaptcha } from "./recaptcha";

export async function getQuoteRequestsAction() {
  try {
    await connectDB();
    const quoteRequests = await QuoteRequest.find({}).sort({ createdAt: -1 }).lean();
    return { success: true, quoteRequests: JSON.parse(JSON.stringify(quoteRequests)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function getQuoteRequestByIdAction(id: string) {
  try {
    await connectDB();
    const quoteRequest = await QuoteRequest.findById(id).lean();
    if (!quoteRequest) return { success: false, message: "QuoteRequest not found" };
    return { success: true, quoteRequest: JSON.parse(JSON.stringify(quoteRequest)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function createQuoteRequestAction(data: FormData) {
  try {
    const recaptchaToken = data.get("recaptchaToken") as string | null;

    if (recaptchaToken) {
      const isVerified = await verifyRecaptcha(recaptchaToken);
      if (!isVerified) {
        return { success: false, message: "Failed reCAPTCHA verification" };
      }
    }

    await connectDB();

    const formDataObj: Record<string, any> = {};
    for (const [key, value] of data.entries()) {
      if (key === "files" || key === "recaptchaToken") continue;
      formDataObj[key] = value;
    }

    const quoteRequest = await QuoteRequest.create(formDataObj);
    revalidatePath("/admin/quote-requests");
    return { success: true, quoteRequest: JSON.parse(JSON.stringify(quoteRequest)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function updateQuoteRequestAction(id: string, data: any) {
  try {
    await connectDB();
    const quoteRequest = await QuoteRequest.findByIdAndUpdate(id, data, { new: true });
    revalidatePath(`/admin/quote-requests/${id}`);
    return { success: true, quoteRequest: JSON.parse(JSON.stringify(quoteRequest)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function deleteQuoteRequestAction(id: string) {
  try {
    await connectDB();
    await QuoteRequest.findByIdAndDelete(id);
    revalidatePath("/admin/quote-requests");
    return { success: true, message: "QuoteRequest deleted" };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}
