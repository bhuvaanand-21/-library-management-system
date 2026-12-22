const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

let memoryServer = null;

/**
 * Connect to MongoDB using MONGO_URI.
 * - If MONGO_URI is a remote/Atlas URI, connect directly (15s timeout).
 * - If on Render without a remote MONGO_URI, start embedded MongoMemoryServer directly.
 * - On local dev without an external MongoDB on 27017, start persistent local MongoDB
 *   on port 27017 backed by backend/mongodb-data for MongoDB Compass.
 */
const connectDB = async () => {
  const envUri = (process.env.MONGO_URI || '').trim();
  const uri = envUri || 'mongodb://127.0.0.1:27017/library';
  const isLocalUri = /^mongodb:\/\/(127\.0\.0\.1|localhost)(:|\/|$)/i.test(uri);
  const isRender = Boolean(process.env.RENDER);

  // If running on Render without an external Atlas MONGO_URI, start embedded MongoDB directly
  if (isRender && isLocalUri) {
    console.warn('No remote MONGO_URI set on Render. Starting embedded MongoDB...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    const memUri = memoryServer.getUri('library');
    const conn = await mongoose.connect(memUri);
    console.log(`Embedded MongoDB Connected on Render: ${memUri}`);
    return { conn, isMemory: true };
  }

  try {
    const timeoutMs = !isLocalUri ? 15000 : 2500;
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: timeoutMs });
    console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    return { conn, isMemory: false };
  } catch (primaryErr) {
    if (!isLocalUri) {
      throw primaryErr;
    }

    console.warn(`Primary MongoDB unavailable (${primaryErr.message}). Starting persistent local MongoDB on port 27017...`);
    const dbPath = path.join(__dirname, '..', 'mongodb-data');
    if (!fs.existsSync(dbPath)) {
      fs.mkdirSync(dbPath, { recursive: true });
    }

    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create({
      instance: {
        port: 27017,
        dbName: 'library',
        dbPath,
        storageEngine: 'wiredTiger'
      }
    });
    const localUri = 'mongodb://127.0.0.1:27017/library';
    const conn = await mongoose.connect(localUri);
    console.log(`Persistent Local MongoDB Connected: ${localUri} (data saved in ${dbPath})`);
    return { conn, isMemory: true };
  }
};

module.exports = connectDB;
