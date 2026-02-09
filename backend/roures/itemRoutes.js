const express = require('express');

const router = express.Router();

// Get all items
router.get('/', (req, res) => {
    res.json({ message: 'Get all items' });
});

// Get item by ID
router.get('/:id', (req, res) => {
    res.json({ message: `Get item ${req.params.id}` });
});

// Create new item
router.post('/', (req, res) => {
    res.json({ message: 'Create new item' });
});

// Update item
router.put('/:id', (req, res) => {
    res.json({ message: `Update item ${req.params.id}` });
});

// Delete item
router.delete('/:id', (req, res) => {
    res.json({ message: `Delete item ${req.params.id}` });
});

module.exports = router;