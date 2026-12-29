const mongoose = require('mongoose');

/**
 * Connect to MongoDB using MONGO_URI (defaults to local CampusLostFoundDB).
 */
const connectDB = async () => {
  const mongoUri =
    process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/CampusLostFoundDB';

  const conn = await mongoose.connect(mongoUri, {
    dbName: 'CampusLostFoundDB',
  });

  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
};

module.exports = connectDB;
