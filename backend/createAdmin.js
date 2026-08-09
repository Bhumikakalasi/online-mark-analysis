require('dotenv').config();
const connectDB = require('./src/config/db');
const User = require('./src/models/User');

async function createAdmin() {
  await connectDB();

  const email = process.env.ADMIN_EMAIL || 'admin1@gmail.com';
  const password = process.env.ADMIN_PASSWORD || 'admin123';
  const name = process.env.ADMIN_NAME || 'Admin User';

  try {
    const existing = await User.findOne({ email });
    if (existing) {
      console.log(`Admin user already exists: ${email}`);
      process.exit(0);
    }

    const user = await User.create({ name, email, password, role: 'admin' });
    console.log('Created admin user:', { email: user.email, name: user.name });
    process.exit(0);
  } catch (err) {
    console.error('Error creating admin user:', err);
    process.exit(1);
  }
}

createAdmin();
