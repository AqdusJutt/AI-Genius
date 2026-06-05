import dotenv from 'dotenv';
// Load environment variables first
dotenv.config();

import app from './src/app.js';
import connectDB from './src/config/db.js';
import User from './src/models/User.js';

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.log('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.log(err.name, err.message, err.stack);
  process.exit(1);
});

// Connect to Database
await connectDB();

// Database Seeding Logic
const seedDatabase = async () => {
  try {
    const seedUsers = [
      {
        fullName: 'System Administrator',
        email: 'admin@aigenius.com',
        password: 'Admin@123',
        role: 'Admin',
      },
      {
        fullName: 'Premium User',
        email: 'premium@aigenius.com',
        password: 'Premium@123',
        role: 'Premium_User',
      },
      {
        fullName: 'Free Tier User',
        email: 'free@aigenius.com',
        password: 'Free@123',
        role: 'Free_User',
      },
    ];

    for (const u of seedUsers) {
      const exists = await User.findOne({ email: u.email });
      if (!exists) {
        // Pre-save hook will hash this password
        await User.create(u);
        console.log(`Seeded user: ${u.email} (${u.role})`);
      }
    }
  } catch (error) {
    console.error(`Database seeding failed: ${error.message}`);
  }
};

// Seed users
await seedDatabase();

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled rejections
process.on('unhandledRejection', (err) => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
