const express = require('express');

const router = express.Router();

// GET all cart items
router.get('/', (req, res) => {
    try {
        res.json({ message: 'Get all cart items' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// GET cart item by ID
router.get('/:id', (req, res) => {
    try {
        res.json({ message: `Get cart item ${req.params.id}` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// POST add item to cart
router.post('/', (req, res) => {
    try {
        res.status(201).json({ message: 'Item added to cart' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// PUT update cart item
router.put('/:id', (req, res) => {
    try {
        res.json({ message: `Update cart item ${req.params.id}` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE remove item from cart
router.delete('/:id', (req, res) => {
    try {
        res.json({ message: `Delete cart item ${req.params.id}` });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;