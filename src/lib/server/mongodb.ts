import "server-only";
import mongoose from "mongoose";

/*
 * One connection per server process. The promise lives on `globalThis`, which
 * survives hot reloads in development and is reused by warm serverless functions.
 */
const store = globalThis as typeof globalThis & { mongooseConnection?: Promise<typeof mongoose> };

/** Throws when the database is not configured or cannot be reached. The next call tries again. */
export async function connectToDatabase(): Promise<typeof mongoose> {
  const url = process.env.MONGODB_URL;
  if (!url) throw new Error("MONGODB_URL is not set");

  store.mongooseConnection ??= mongoose.connect(url, {
    autoIndex: false, // built explicitly, see `ensureContactIndexes`
    bufferCommands: false,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 8_000,
  });

  try {
    return await store.mongooseConnection;
  } catch (error) {
    store.mongooseConnection = undefined;
    throw error;
  }
}
