require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');

const addAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to database');

    const email = 'admin@123';
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log('Admin already exists, updating password and role...');
      existingUser.password = '123';
      existingUser.role = 'admin'; 
      await existingUser.save();
      console.log('Admin updated successfully!');
    } else {
      await User.create({
        name: 'Admin User',
        email,
        password: '123',
        role: 'admin', 
        phone: '1234567890'
      });
      console.log('Admin created successfully!');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error adding admin:', error);
    process.exit(1);
  }
};

addAdmin();
