import mongoose from 'mongoose';

// Ensure the MongoDB URI is set
const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable in your .env file');
}

/** Maintain a cached connection to prevent reconnection during hot reloads. */
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Add types for the global object to allow caching
declare global {
  var mongooseCache: MongooseCache;
}

// Initialize the cache if it doesn't already exist
const cached = global.mongooseCache || { conn: null, promise: null };

if (!global.mongooseCache) {
  global.mongooseCache = cached;  // Initialize the global cache
}

export async function connectDB(): Promise<typeof mongoose> {
  // If there's a cached connection, return it
  if (cached.conn) {
    return cached.conn;
  }

  // If there's no cached promise, create one
  if (!cached.promise) {
    const opts = {
      bufferCommands: false, // Prevent MongoDB from buffering commands while the connection is being established
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      // Once the connection is established, store it in the cache
      cached.conn = mongooseInstance;
      return mongooseInstance;
    });
  }

  // Wait for the promise to resolve and return the connection
  return cached.promise;
}

export function getMongoDbClient() {
  return cached.conn?.connection.getClient();
}