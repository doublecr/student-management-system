const mongoose = require('mongoose');
const Module = require('./models/Module');
const connectDB = require('./config/db');

const seedModules = async () => {
  try {
    await connectDB();
    
    // Clear existing modules
    await Module.deleteMany({});

    // Create sample modules
    const modules = [
      {
        moduleCode: 'CS101',
        moduleName: 'Introduction to Computer Science',
        description: 'Basic concepts of programming and computer science',
        credits: 3,
        fee: 250000,
        availableSeats: 30,
      },
      {
        moduleCode: 'MATH201',
        moduleName: 'Calculus II',
        description: 'Advanced calculus and differential equations',
        credits: 4,
        fee: 300000,
        availableSeats: 25,
      },
      {
        moduleCode: 'PHY101',
        moduleName: 'Physics Fundamentals',
        description: 'Introduction to classical mechanics and thermodynamics',
        credits: 3,
        fee: 280000,
        availableSeats: 20,
      },
    ];

    await Module.insertMany(modules);
    console.log('Modules seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding modules:', error);
    process.exit(1);
  }
};

seedModules();