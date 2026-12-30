"use server";

import connectDB from "@/lib/db";
import Client from "@/lib/models/Client";
import { revalidatePath } from "next/cache";

export async function getClientsAction() {
  try {
    await connectDB();
    const clients = await Client.find({}).sort({ createdAt: -1 }).lean();
    return { success: true, clients: JSON.parse(JSON.stringify(clients)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function getClientByIdAction(id: string) {
  try {
    await connectDB();
    const client = await Client.findById(id).lean();
    if (!client) return { success: false, message: "Client not found" };
    return { success: true, client: JSON.parse(JSON.stringify(client)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function createClientAction(data: any) {
  try {
    await connectDB();
    const client = await Client.create(data);
    revalidatePath("/admin/clients");
    return { success: true, client: JSON.parse(JSON.stringify(client)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function updateClientAction(id: string, data: any) {
  try {
    await connectDB();
    const client = await Client.findByIdAndUpdate(id, data, { new: true });
    revalidatePath(`/admin/clients/${id}`);
    return { success: true, client: JSON.parse(JSON.stringify(client)) };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function deleteClientAction(id: string) {
  try {
    await connectDB();
    await Client.findByIdAndDelete(id);
    revalidatePath("/admin/clients");
    return { success: true, message: "Client deleted" };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}
