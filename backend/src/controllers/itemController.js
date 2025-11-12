const Item = require('../models/Item');

const createItem = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });
    const item = await Item.create({ owner: req.user.id, title, description });
    res.json({ item });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const listItems = async (req, res) => {
  try {
    const { q, page = 1, limit = 10 } = req.query;
    const filter = {};
    if (req.user.role !== 'Admin') filter.owner = req.user.id;
    if (q) filter.title = { $regex: q, $options: 'i' };
    const skip = (page - 1) * limit;
    const items = await Item.find(filter).skip(Number(skip)).limit(Number(limit)).sort({ createdAt: -1 });
    const total = await Item.countDocuments(filter);
    res.json({ items, total, page: Number(page), limit: Number(limit) });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const getItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'Admin' && item.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    res.json({ item });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const updateItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'Admin' && item.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    item.title = req.body.title ?? item.title;
    item.description = req.body.description ?? item.description;
    await item.save();
    res.json({ item });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const deleteItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    if (req.user.role !== 'Admin' && item.owner.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    await item.deleteOne();
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

module.exports = { createItem, listItems, getItem, updateItem, deleteItem };
