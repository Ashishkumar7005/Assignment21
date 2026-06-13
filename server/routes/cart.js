const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const auth = require('../middleware/auth');

// GET /api/cart - get customer's cart
router.get('/', auth, async (req, res) => {
  try {
    const cartItems = await Cart.find({ userId: req.user.id })
      .populate('productId');
    res.json(cartItems);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/cart - add product to cart
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const { productId } = req.body;

    // Check if product already in cart
    const existing = await Cart.findOne({
      userId: req.user.id,
      productId
    });

    if (existing) {
      existing.quantity += 1;
      await existing.save();
      return res.json(existing);
    }

    const cartItem = new Cart({
      userId: req.user.id,
      productId,
      quantity: 1
    });

    await cartItem.save();
    res.status(201).json(cartItem);

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/cart/:id - update quantity
router.put('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const cartItem = await Cart.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { quantity: req.body.quantity },
      { new: true }
    );

    if (!cartItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    res.json(cartItem);

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/cart/:id - remove product from cart
router.delete('/:id', auth, async (req, res) => {
  try {
    if (req.user.role !== 'customer') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const cartItem = await Cart.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!cartItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    res.json({ message: 'Item removed from cart' });

  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

