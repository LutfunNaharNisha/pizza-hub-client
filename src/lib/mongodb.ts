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

// Resolve the database name robustly: explicit DB_NAME env wins, then the
// db segment in MONGODB_URI, then the project default "pizzahub".
// (Without this, a URI without a db segment + unset DB_NAME silently
// falls back to the driver's "test" database and logins fail with
// "Invalid email or password" because the users collection isn't there.)
export function resolveDbName(uri: string, explicit?: string): string {
  if (explicit) return explicit;
  try {
    const pathDb = new URL(uri).pathname.replace(/^\//, "");
    if (pathDb) return decodeURIComponent(pathDb);
  } catch {
    // URI may contain unencoded password characters — fall through to default.
  }
  return "pizzahub";
}

export function getDbInstance(): Db {
  return getMongoClientInstance().db(
    resolveDbName(process.env.MONGODB_URI || "", process.env.DB_NAME)
  );
}
