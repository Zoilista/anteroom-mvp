import { MongoClient, MongoClientOptions } from "mongodb";

const uri = process.env.MONGODB_URI as string;
const options: MongoClientOptions = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
  // Extend NodeJS.Global for hot-reload safe singleton
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (!uri) {
  // Not throwing here so the Next.js dev server can still start
  // without env vars. The API route will return 500 when called.
  console.warn(
    "[mongodb] MONGODB_URI is not set. Database operations will fail."
  );
}

if (process.env.NODE_ENV === "development") {
  // In development, use a global variable so the MongoClient
  // isn't re-created on every hot-reload.
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri || "mongodb://placeholder", options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production, it's best to not use a global variable.
  client = new MongoClient(uri || "mongodb://placeholder", options);
  clientPromise = client.connect();
}

export default clientPromise;
