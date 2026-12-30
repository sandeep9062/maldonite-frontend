import mongoose from "mongoose";

// Exponential backoff cap for retries
const MAX_RETRY_DELAY_MS = 30_000;
let attempt = 0;

// Global variable to cache the connection in development
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: true,
      maxPoolSize: 10,
      minPoolSize: 2,
      heartbeatFrequencyMS: 10_000,
      maxIdleTimeMS: 60_000,
      socketTimeoutMS: 45_000,
      serverSelectionTimeoutMS: 5_000,
      retryWrites: true,
      w: "majority" as const,
      autoIndex: process.env.NODE_ENV !== "production",
    };

    cached.promise = mongoose.connect(process.env.MONGO_DB!, opts).then((mongoose) => {
      console.log("✅ MONGODB Connected");
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectDB;
