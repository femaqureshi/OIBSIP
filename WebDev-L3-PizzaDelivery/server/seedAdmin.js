require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  try {
    // 1. Delete any broken/old admin account with this email
    await User.deleteOne({ email: 'admin@pizzaexpress.com' });

    // 2. Hash the password 'admin123'
    const hashed = await bcrypt.hash('admin123', 10);

    // 3. Create the fresh Admin user with role: 'admin'
    await User.create({
      name: 'Admin',
      email: 'admin@pizzaexpress.com',
      password: hashed,
      role: 'admin'
    });

    console.log('✅ Success! Admin account created: admin@pizzaexpress.com / admin123');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding admin:', err.message);
    process.exit(1);
  }
});