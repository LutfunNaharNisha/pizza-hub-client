import { MongoClient, Db } from "mongodb";

declare global {
  // eslint-disable-next-line no-var
  var _mongoClient: MongoClient | undefined;
}

export function getMongoClientInstance(): MongoClient {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set");
  if (!global._mongoClient) {
    global._mongoClient = new MongoClient(process.env.MONGODB_URI, { maxPoolSize: 10 });
  }
  return global._mongoClient;
}

export function getDbInstance(): Db {
  return getMongoClientInstance().db(process.env.DB_NAME || undefined);
}
