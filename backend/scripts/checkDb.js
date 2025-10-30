const path = require('path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Explicitly load the backend .env regardless of cwd
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const uri = process.env.MONGO_URI;

if (!uri) {
  console.error('MONGO_URI not found in backend/.env');
  process.exit(2);
}

console.log('Using MONGO_URI:', uri.replace(/(:\/\/.*?:)(.*?)(@)/, '$1*****$3'));

const run = async () => {
  try {
    // Use a short server selection timeout so this test completes quickly
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
    console.log('✅ Connection successful (mongoose.connect returned).');
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Connection failed:', err.message);
    process.exit(1);
  }
};

run();
