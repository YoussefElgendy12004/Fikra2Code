const mongoose = require('mongoose');

/**
 * User Model
 * Stores student accounts for Fikra 2Code academy
 * Each student has a basic profile with authentication details
 */
const userSchema = new mongoose.Schema({
  // Student's full name
  name: {
    type: String,
    required: true,
    trim: true
  },
  // Student's email - used for login
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: [/\S+@\S+\.\S+/, 'Please use a valid email address']
  },
  // Hashed password (never store plain text passwords!)
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  // Role: 'student' or 'admin' (for future admin features)
  role: {
    type: String,
    enum: ['student', 'admin'],
    default: 'student'
  },
  // When the student joined
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('User', userSchema);
