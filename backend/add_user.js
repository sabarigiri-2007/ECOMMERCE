require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');

const addUser = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to database');

    const email = 'sabari@123';
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log('User already exists, updating password and role...');
      existingUser.password = '123';
      existingUser.role = 'seller'; // Give seller role so they can test the dashboard
      await existingUser.save();
      console.log('User updated successfully!');
    } else {
      await User.create({
        name: 'Sabari',
        email,
        password: '123',
        role: 'seller', // Making it a seller to test seller column as they were doing
        storeName: 'Sabari Store',
        phone: '1234567890'
      });
      console.log('User created successfully!');
    }

    process.exit(0);
  } catch (error) {
    console.error('Error adding user:', error);
    process.exit(1);
  }
};

addUser();
