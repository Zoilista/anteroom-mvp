import { MongoClient, MongoClientOptions } from "mongodb";

const uri = process.env.MONGODB_URI as string;

if (!uri) {
  // Not throwing here so the Next.js dev server can still start
  // without env vars. The API route will return 500 when called.
  console.warn(
    "[mongodb] MONGODB_URI is not set. Database operations will fail."
  );
}

const options: MongoClientOptions = {
  // Keep the pool small for serverless — avoids hitting M0 connection limits.
  maxPoolSize: 10,
  minPoolSize: 0,
  // Release idle connections quickly between serverless invocations.
  maxIdleTimeMS: 10000,
};

declare global {
  // Extend the NodeJS global so the cached promise survives hot-reloads
  // in development AND persists across invocations in production (same process).
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

// Attach to `global` in ALL environments — this is the pattern recommended by
// MongoDB's official Next.js / Vercel integration guide. Serverless runtimes
// may reuse the same Node.js process across invocations; caching here prevents
// a new TLS handshake + connection from being opened on every request.
if (!global._mongoClientPromise) {
  const client = new MongoClient(uri || "mongodb://placeholder", options);
  global._mongoClientPromise = client.connect();
}

const clientPromise: Promise<MongoClient> = global._mongoClientPromise;

export default clientPromise;
