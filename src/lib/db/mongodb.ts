import "server-only";
import { MongoClient, type Db } from "mongodb";

interface MongoGlobal {
  _defotoMongoClientPromise?: Promise<MongoClient>;
}

const g = globalThis as unknown as MongoGlobal;

const options = {
  maxPoolSize: 10,
  minPoolSize: 2,
  maxIdleTimeMS: 30_000,
  connectTimeoutMS: 10_000,
  socketTimeoutMS: 45_000,
};

export function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI ist nicht konfiguriert.");
  }

  if (!g._defotoMongoClientPromise) {
    const client = new MongoClient(uri, options);
    g._defotoMongoClientPromise = client.connect();
  }
  return g._defotoMongoClientPromise;
}

const DB_NAME = process.env.MONGODB_DB || process.env.MONGODB_DB_NAME || "de_foto";

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(DB_NAME);
}
