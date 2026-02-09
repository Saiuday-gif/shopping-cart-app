const express = require('express');

const router = express.Router();

// GET all users
router.get('/', (req, res) => {
    res.json({ message: 'Get all users' });
});

// GET user by ID
router.get('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ message: `Get user ${id}` });
});

// POST create new user
router.post('/', (req, res) => {
    const { name, email } = req.body;
    res.status(201).json({ message: 'User created', name, email });
});

// PUT update user
router.put('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ message: `User ${id} updated` });
});

// DELETE user
router.delete('/:id', (req, res) => {
    const { id } = req.params;
    res.json({ message: `User ${id} deleted` });
});

module.exports = router;