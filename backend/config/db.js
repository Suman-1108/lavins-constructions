import mongoose from 'mongoose';

let memoryServer = null;
let connectPromise = null;

export async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }
  if (connectPromise) {
    return connectPromise;
  }

  connectPromise = (async () => {
    const useMemory = process.env.USE_IN_MEMORY_DB === 'true';
    let uri = process.env.MONGODB_URI;

    if (useMemory || !uri) {
      if (process.env.NODE_ENV === 'production' && !useMemory) {
        throw new Error('MONGODB_URI must be configured in production.');
      }
      const { MongoMemoryServer } = await import('mongodb-memory-server');
      memoryServer = await MongoMemoryServer.create();
      uri = memoryServer.getUri();
      console.log('[DB] Using in-memory MongoDB instance for local development/testing');
    }

    mongoose.set('strictQuery', true);
    await mongoose.connect(uri, {
      dbName: process.env.MONGODB_DB_NAME || 'lavins_constructions',
    });
    console.log('[DB] Connected to MongoDB');
  })();

  try {
    await connectPromise;
  } catch (err) {
    connectPromise = null;
    throw err;
  }
}

export async function disconnectDB() {
  connectPromise = null;
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
