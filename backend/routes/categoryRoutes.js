const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const { protectAdmin } = require('../middleware/auth');

// GET /api/categories
router.get('/', async (req, res) => {
  try {
    const filter = req.query.activeOnly === 'true' ? { status: 1 } : {};
    const categories = await Category.find(filter).sort({ createdAt: -1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/categories/:id
router.get('/:id', protectAdmin, async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/categories
router.post('/', protectAdmin, async (req, res) => {
  try {
    const { categoryName, status } = req.body;
    if (!categoryName || !categoryName.trim()) {
      return res.status(400).json({ message: 'Category name is required' });
    }
    const category = await Category.create({
      categoryName: categoryName.trim(),
      status: status !== undefined ? Number(status) : 1
    });
    res.status(201).json({ message: 'Category listed successfully', category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/categories/:id
router.put('/:id', protectAdmin, async (req, res) => {
  try {
    const { categoryName, status } = req.body;
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    if (categoryName !== undefined) category.categoryName = categoryName.trim();
    if (status !== undefined) category.status = Number(status);
    await category.save();
    res.json({ message: 'Category updated successfully', category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/categories/:id
router.delete('/:id', protectAdmin, async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json({ message: 'Category deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
