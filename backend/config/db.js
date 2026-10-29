import mongoose from 'mongoose';

// Read at call time — dotenv has not necessarily loaded when this module is imported.
const isProduction = () => process.env.NODE_ENV === 'production';

// Kept in module scope so we can shut the in-memory server down cleanly.
let memoryServer = null;

const registerConnectionEvents = () => {
  mongoose.connection.on('disconnected', () => {
    console.warn('MongoDB disconnected.');
  });

  mongoose.connection.on('error', (error) => {
    console.error(`MongoDB connection error: ${error.message}`);
  });
};

const connectToUri = async (uri) => {
  const conn = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 10000
  });
  console.log(
    `MongoDB connected: ${conn.connection.host}/${conn.connection.name}`
  );
  return conn;
};

const connectToMemoryServer = async () => {
  // Loaded lazily so production installs (which omit devDependencies) never
  // need the `mongodb-memory-server` package.
  try {
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
  } catch (error) {
    throw new Error(
      `Could not start the in-memory MongoDB fallback (${error.message}). ` +
        'Set MONGODB_URI in backend/.env to connect to a real MongoDB instance.'
    );
  }

  const uri = memoryServer.getUri();
  await connectToUri(uri);

  console.warn('WARNING: Using an EPHEMERAL in-memory MongoDB.');
  console.warn('   All data (products, orders, accounts) will be lost when the process stops.');
  console.warn('   Set MONGODB_URI in backend/.env to use persistent MongoDB Atlas storage.');

  return mongoose.connection;
};

export const connectDB = async ({ allowMemoryFallback = true } = {}) => {
  registerConnectionEvents();

  const mongoUri = process.env.MONGODB_URI;
  const fallbackAllowed = allowMemoryFallback && !isProduction();

  if (mongoUri) {
    try {
      return await connectToUri(mongoUri);
    } catch (error) {
      console.error(`MongoDB connection error: ${error.message}`);

      // Never silently swap a real database for throwaway in-memory storage
      // in production or for scripts that write persistent data.
      if (!fallbackAllowed) {
        throw new Error(
          'Could not connect to MONGODB_URI. Refusing to fall back to an in-memory database.'
        );
      }

      console.warn('Falling back to in-memory MongoDB for local development...');

      // Make sure no half-open connection from the failed attempt remains.
      if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect();
      }

      return connectToMemoryServer();
    }
  }

  if (!fallbackAllowed) {
    throw new Error(
      'MONGODB_URI is required. Set it in backend/.env to use a persistent MongoDB instance.'
    );
  }

  console.warn('No MONGODB_URI provided. Starting in-memory MongoDB for development...');
  return connectToMemoryServer();
};

export const disconnectDB = async () => {
  await mongoose.connection.close();

  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
};
