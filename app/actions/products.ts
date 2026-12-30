"use server";

import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";

export async function getProducts() {
  await connectDB();
  const products = await Product.find({}).lean();
  return JSON.parse(JSON.stringify(products));
}

export async function getProductBySlugAction(slug: string) {
  await connectDB();
  const product = await Product.findOne({ slug }).lean();
  return product ? JSON.parse(JSON.stringify(product)) : null;
}

