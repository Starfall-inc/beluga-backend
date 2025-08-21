import mongoose from 'mongoose';
import dotenv from 'dotenv';
import readline from 'readline';
import Admin from './src/models/Admin';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI as string;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const prompt = (query: string) => new Promise<string>((resolve) => rl.question(query, resolve));

const seedAdmin = async () => {
  try {
    const username = await prompt('Enter admin username: ');
    const password = await prompt('Enter admin password: ');
    const name = await prompt('Enter admin name: ');
    const bio = await prompt('Enter admin bio (optional): ');

    await mongoose.connect(MONGODB_URI);

    await Admin.deleteMany({});

    const admin = new Admin({
      username,
      password,
      name,
      bio,
    });

    await admin.save();

    console.log('Admin user created successfully!');
    mongoose.connection.close();
    rl.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
    rl.close();
  }
};

seedAdmin();
