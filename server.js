const express = require('express');
const admin = require('firebase-admin');
const cors = require('cors');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');
const submissionRoutes = require('./routes/submissions');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Firebase Admin SDK with Firestore
// The private key from the service account JSON needs newlines handled properly
let serviceAccount = {
  project_id: process.env.FIREBASE_PROJECT_ID,
  private_key: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  client_email: process.env.FIREBASE_CLIENT_EMAIL
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: `https://${process.env.FIREBASE_PROJECT_ID}.firebaseio.com`
});

const db = admin.firestore(); // This is our Firestore database

// Make db available to routes
app.set('firestore', db);

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Fikra 2Code Firebase API is running!',
    version: '2.0.0-firebase',
    database: 'Firestore',
    endpoints: {
      auth: '/api/auth',
      tasks: '/api/tasks',
      submissions: '/api/submissions'
    }
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/submissions', submissionRoutes);

// Start server (no MongoDB connection needed - Firebase connects automatically)
app.listen(PORT, () => {
  console.log('✅ Firebase Admin SDK initialized');
  console.log('✅ Firestore database connected');
  console.log(`🚀 Fikra 2Code Firebase Server running on port ${PORT}`);
  console.log(`🔗 Health check: http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  process.exit(0);
});
