const express = require('express');
const router = express.Router();
const SaveForLater = require('../models/SaveForLater');
const auth = require('../middleware/auth');

// GET /api/saveforlater - get customer's saved items
router.get('/', auth, async (req, res) => {
  try {
    const savedItems = await SaveForLater.find({ userId: req.user.id })
      .populate('productId');
    res.json(savedItems);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/saveforlater - save a product for later
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { productId } = req.body;

    // Check if already saved
    const existing = await SaveForLater.findOne({
      userId: req.user.id,
      productId
    });

    if (existing) {
      return res.status(400).json({ message: 'Product already saved' });
    }

    const savedItem = new SaveForLater({
      userId: req.user.id,
      productId
    });

    await savedItem.save();
    res.status(201).json(savedItem);

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/saveforlater/:id - remove saved item
router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const savedItem = await SaveForLater.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!savedItem) {
      return res.status(404).json({ message: 'Saved item not found' });
    }

    res.json({ message: 'Item removed from saved list' });

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;