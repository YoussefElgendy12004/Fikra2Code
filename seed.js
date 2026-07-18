const admin = require('firebase-admin');
require('dotenv').config();

/**
 * Seed Script for Firestore
 * Creates sample data for testing Fikra 2Code
 * Run with: node seed.js
 */

// Initialize Firebase Admin for seeding
const serviceAccount = {
  project_id: process.env.FIREBASE_PROJECT_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n') : '',
  client_email: process.env.FIREBASE_CLIENT_EMAIL
};

if (!process.env.FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID === 'your-firebase-project-id') {
  console.log('⚠️  Please set FIREBASE_PROJECT_ID, FIREBASE_PRIVATE_KEY, and FIREBASE_CLIENT_EMAIL in .env first');
  console.log('   Then run: npm run seed');
  process.exit(0);
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();
const bcrypt = require('bcryptjs');

async function seedDatabase() {
  try {
    console.log('Starting Firestore seeding...');
    
    // Clear existing collections (optional - comment out if you don't want to delete)
    // Note: Firestore doesn't have a simple "drop collection" command
    // We'll just add new data with new IDs
    
    // Create admin user
    const adminHash = await bcrypt.hash('admin123', 10);
    const adminRef = await db.collection('users').add({
      name: 'Admin User',
      email: 'admin@fikra2code.com',
      password: adminHash,
      role: 'admin',
      createdAt: new Date()
    });
    console.log('✅ Admin created:', adminRef.id);

    // Create student user
    const studentHash = await bcrypt.hash('student123', 10);
    const studentRef = await db.collection('users').add({
      name: 'Ahmed Ali',
      email: 'ahmed@student.com',
      password: studentHash,
      role: 'student',
      createdAt: new Date()
    });
    console.log('✅ Student created:', studentRef.id);

    // Create Scratch tasks
    const scratchTask1 = await db.collection('tasks').add({
      title: 'Make the Cat Dance!',
      description: 'Create a Scratch project where a cat dances when you click it. Add at least 3 dance moves!',
      category: 'scratch',
      scratchLink: 'https://scratch.mit.edu/projects/123456789/',
      difficulty: 'easy',
      isActive: true,
      createdAt: new Date()
    });
    console.log('✅ Scratch task 1 created');

    const scratchTask2 = await db.collection('tasks').add({
      title: 'Catch the Apple!',
      description: 'Make a game where a cat catches falling apples. Count how many apples you catch!',
      category: 'scratch',
      scratchLink: 'https://scratch.mit.edu/projects/987654321/',
      difficulty: 'medium',
      isActive: true,
      createdAt: new Date()
    });
    console.log('✅ Scratch task 2 created');

    const scratchTask3 = await db.collection('tasks').add({
      title: 'Space Adventure',
      description: 'Create a space story with a rocket, planets, and aliens. Make it interactive!',
      category: 'scratch',
      scratchLink: 'https://scratch.mit.edu/projects/555555555/',
      difficulty: 'hard',
      isActive: true,
      createdAt: new Date()
    });
    console.log('✅ Scratch task 3 created');

    // Create Python tasks
    const pythonTask1 = await db.collection('tasks').add({
      title: 'Hello Python!',
      description: 'Write a Python script that prints "Hello, Fikra 2Code!" and asks for the user\'s name.',
      category: 'python',
      starterCode: '# Start your code here!\nprint("Hello!")',
      difficulty: 'easy',
      isActive: true,
      createdAt: new Date()
    });
    console.log('✅ Python task 1 created');

    const pythonTask2 = await db.collection('tasks').add({
      title: 'Number Guessing Game',
      description: 'Create a simple number guessing game. The computer picks a number between 1 and 10, and the player tries to guess it.',
      category: 'python',
      starterCode: '# Guessing game starter\nimport random\nprint("Welcome to the game!")',
      difficulty: 'medium',
      isActive: true,
      createdAt: new Date()
    });
    console.log('✅ Python task 2 created');

    // Create a sample submission for the student
    await db.collection('submissions').add({
      student: studentRef.id,
      task: scratchTask1.id,
      scratchRemixLink: 'https://scratch.mit.edu/projects/999999999/',
      isCompleted: true,
      submittedAt: new Date()
    });
    console.log('✅ Sample submission created');

    console.log('\n🎉 Firestore seeding complete!');
    console.log('Login credentials:');
    console.log('Admin: admin@fikra2code.com / admin123');
    console.log('Student: ahmed@student.com / student123');

  } catch (error) {
    console.error('❌ Seeding error:', error);
  } finally {
    process.exit(0);
  }
}

seedDatabase();
