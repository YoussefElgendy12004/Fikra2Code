const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');

/**
 * GET /api/tasks
 * Get all active tasks from Firestore
 */
router.get('/', async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const tasksSnapshot = await db.collection('tasks')
      .where('isActive', '==', true)
      .orderBy('createdAt', 'desc')
      .get();
    
    const tasks = tasksSnapshot.docs.map(doc => ({
      _id: doc.id,
      ...doc.data()
    }));
    
    res.json({ tasks });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * GET /api/tasks/:id
 * Get a single task by ID from Firestore
 */
router.get('/:id', async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const taskDoc = await db.collection('tasks').doc(req.params.id).get();
    
    if (!taskDoc.exists) {
      return res.status(404).json({ message: 'Task not found' });
    }
    
    res.json({ task: { _id: taskDoc.id, ...taskDoc.data() } });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * POST /api/tasks
 * Create a new task (Admin only) in Firestore
 */
router.post('/', auth, adminOnly, async (req, res) => {
  try {
    const db = req.app.get('firestore');
    const { title, description, category, scratchLink, starterCode, difficulty } = req.body;

    if (!title || !description || !category) {
      return res.status(400).json({ message: 'Title, description, and category are required' });
    }

    const newTask = {
      title,
      description,
      category,
      scratchLink: scratchLink || '',
      starterCode: starterCode || '',
      difficulty: difficulty || 'easy',
      isActive: true,
      createdAt: new Date()
    };

    const docRef = await db.collection('tasks').add(newTask);
    const createdDoc = await docRef.get();
    
    res.status(201).json({
      message: 'Task created!',
      task: { _id: docRef.id, ...createdDoc.data() }
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * PUT /api/tasks/:id
 * Update a task (Admin only) in Firestore
 */
router.put('/:id', auth, adminOnly, async (req, res) => {
  try {
    const db = req.app.get('firestore');
    await db.collection('tasks').doc(req.params.id).update(req.body);
    const updatedDoc = await db.collection('tasks').doc(req.params.id).get();
    
    res.json({
      message: 'Task updated!',
      task: { _id: updatedDoc.id, ...updatedDoc.data() }
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

/**
 * DELETE /api/tasks/:id
 * Delete a task (Admin only) from Firestore
 */
router.delete('/:id', auth, adminOnly, async (req, res) => {
  try {
    const db = req.app.get('firestore');
    await db.collection('tasks').doc(req.params.id).delete();
    res.json({ message: 'Task deleted!' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
