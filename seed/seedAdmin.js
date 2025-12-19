import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Admin } from '../models/Admin.js';
import { dbConnection } from '../config/dbConnection.js';
import { firebaseConnection } from '../config/firebaseConnection.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    // Connect to database
    await firebaseConnection();
    
    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ userName: 'admin' });
    
    if (existingAdmin) {
      console.log('Admin user already exists');
      await mongoose.connection.close();
      process.exit(0);
    }
    
    // Create admin user
    const admin = await Admin.create({
      userName: 'admin',
      password: 'Library$'
    });
    
    console.log('Admin user created successfully:', admin.userName);
    
    // Close connection
    await mongoose.connection.close();
    console.log('Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedAdmin();



