const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

let memoryServer = null;

/**
 * Connect to MongoDB using MONGO_URI. If no external MongoDB is running on 27017,
 * start a persistent local MongoDB instance on port 27017 backed by backend/mongodb-data
 * so MongoDB Compass can connect directly to mongodb://127.0.0.1:27017/library.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/library';
  try {
    const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 });
    console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    return { conn, isMemory: false };
  } catch (primaryErr) {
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
