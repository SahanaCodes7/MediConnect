const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/healthcare_appointments';
    await mongoose.connect(uri, {
      dbName: process.env.MONGO_DB_NAME || undefined
    });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error', err.message);
    throw err;
  }
};

module.exports = connectDB;