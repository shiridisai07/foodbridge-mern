const mongoose = require('mongoose');

/**
 * Connects to MongoDB using the MONGO_URI environment variable.
 * Exits the process with failure code 1 if the initial connection fails.
 */
const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri || uri.includes('USERNAME:PASSWORD@cluster.mongodb.net')) {
    console.error(
      'MongoDB Connection Error: MONGO_URI is missing or still uses placeholder credentials in backend/.env.'
    );
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);

    mongoose.connection.on('error', (err) => {
      console.error(`MongoDB Runtime Error: ${err.message}`);
    });
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
