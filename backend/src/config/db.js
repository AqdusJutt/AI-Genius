import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Set a quick timeout of 2 seconds for server selection to trigger mock fallback fast
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    global.useMockDb = false;
  } catch (error) {
    console.warn(`\n====================================================================`);
    console.warn(`⚠️  LOCAL MONGODB CONNECTION FAILED: ${error.message}`);
    console.warn(`⚡ Fallback triggered: Starting AI-Genius in MOCK DATABASE MODE.`);
    console.warn(`   All operations (Register, Login, Tokens) will function in-memory.`);
    console.warn(`   Note: Registered user data will reset when the server restarts.`);
    console.warn(`====================================================================\n`);
    global.useMockDb = true;
  }
};

export default connectDB;
