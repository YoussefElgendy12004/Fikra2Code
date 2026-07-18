const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();

/**
 * POST /api/auth/signup
 * Create a new student account in Firestore
 */
router.post('/signup', async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Please provide name, email, and password' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    // Check if user already exists in Firestore
    const usersSnapshot = await db.collection('users').where('email', '==', email.toLowerCase()).get();
    if (!usersSnapshot.empty) {
      return res.status(400).json({ message: 'This email is already registered' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user document in Firestore
    const userRef = await db.collection('users').add({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: 'student',
      createdAt: new Date()
    });

    const userId = userRef.id;
    const userData = { id: userId, name, email: email.toLowerCase(), role: 'student' };

    // Create JWT token
    const token = jwt.sign(
      { id: userId, email: userData.email, role: userData.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Account created successfully!',
      token,
      user: userData
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error during signup' });
  }
});

/**
 * POST /api/auth/login
 * Student logs in with email and password (Firestore)
 */
router.post('/login', async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password' });
    }

    // Find user in Firestore by email
    const usersSnapshot = await db.collection('users').where('email', '==', email.toLowerCase()).get();
    if (usersSnapshot.empty) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const userDoc = usersSnapshot.docs[0];
    const user = userDoc.data();
    const userId = userDoc.id;

    // Compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: userId, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful!',
      token,
      user: { id: userId, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

/**
 * GET /api/auth/me
 * Get current logged-in user info from Firestore
 */
router.get('/me', async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const userDoc = await db.collection('users').doc(req.user.id).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const userData = userDoc.data();
    res.json({
      user: {
        id: req.user.id,
        name: userData.name,
        email: userData.email,
        role: userData.role
      }
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
