require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');

/**
 * Create or update an Admin user in MongoDB.
 * Usage:
 *   node createAdmin.js <userName> <password> [fullName] [adminEmail]
 * Example:
 *   node createAdmin.js anand MyPass@123 "Anand Patel" anand@gmail.com
 */
async function createAdmin() {
  const userName = (process.argv[2] || process.env.ADMIN_USERNAME || 'anand').trim();
  const password = process.argv[3] || process.env.ADMIN_PASSWORD || 'anand@12345';
  const fullName = (process.argv[4] || process.env.ADMIN_FULLNAME || 'anand bhuva').trim();
  const adminEmail = (process.argv[5] || process.env.ADMIN_EMAIL || '@gmail.com').trim().toLowerCase();

  await connectDB();

  let admin = await Admin.findOne({ userName });
  if (admin) {
    admin.password = password;
    admin.fullName = fullName;
    admin.adminEmail = adminEmail;
    await admin.save();
    console.log(`Admin "${userName}" updated successfully!`);
  } else {
    admin = await Admin.create({
      userName,
      password,
      fullName,
      adminEmail
    });
    console.log(`Admin "${admin.userName}" created successfully!`);
  }

  console.log(`Login -> Username: ${admin.userName} | Email: ${admin.adminEmail}`);
  await mongoose.disconnect();
}

createAdmin().catch(async (err) => {
  console.error('Failed to create admin:', err.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
