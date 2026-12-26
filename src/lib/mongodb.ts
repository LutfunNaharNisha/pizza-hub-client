import { MongoClient, Db } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClient: MongoClient | undefined;
}

export function getMongoClientInstance(): MongoClient {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set");
  if (!global._mongoClient) {
    // Fail fast (5s) so Vercel functions return errors instead of timing out.
    global._mongoClient = new MongoClient(process.env.MONGODB_URI, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });
  }
  return global._mongoClient;
}

export function getDbInstance(): Db {
  return getMongoClientInstance().db(process.env.DB_NAME || undefined);
}
