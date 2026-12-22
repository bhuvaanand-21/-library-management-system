const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

let memoryServer = null;

/**
 * Connect to MongoDB using MONGO_URI.
 * On remote/cloud deployments (e.g. Render + MongoDB Atlas), wait up to 15s and
 * never fall back to downloading an embedded MongoDB binary.
 * Only fall back to persistent local MongoDB on port 27017 for localhost dev.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/library';
  const isLocalUri = /^mongodb:\/\/(127\.0\.0\.1|localhost)(:|\/|$)/i.test(uri);
  const isCloudEnv = Boolean(process.env.RENDER || process.env.NODE_ENV === 'production');

  try {
    const timeoutMs = !isLocalUri || isCloudEnv ? 15000 : 2500;
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: timeoutMs });
    console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    return { conn, isMemory: false };
  } catch (primaryErr) {
    if (!isLocalUri || isCloudEnv) {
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
