const mongoose = require('mongoose');
const Item = require('../models/Item');

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * POST /api/items
 * Create a new lost or found item report with initial status "Open".
 */
const createItem = async (req, res, next) => {
  try {
    const {
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
    } = req.body;

    const item = await Item.create({
      itemName,
      description,
      reportType,
      category,
      location,
      reportDate,
      studentName,
      rollNumber,
      contactEmail,
      status: 'Open',
    });

    return res.status(201).json(item);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    return next(error);
  }
};

/**
 * GET /api/items
 * Retrieve all item reports, with optional search, reportType, category, and status filters.
 */
const getAllItems = async (req, res, next) => {
  try {
    const { search, reportType, category, status } = req.query;
    const query = {};

    if (search && search.trim()) {
      query.itemName = { $regex: search.trim(), $options: 'i' };
    }
    if (reportType && reportType !== 'All') {
      query.reportType = reportType;
    }
    if (category && category !== 'All') {
      query.category = category;
    }
    if (status && status !== 'All') {
      query.status = status;
    }

    const items = await Item.find(query).sort({ createdAt: -1 });
    return res.status(200).json(items);
  } catch (error) {
    return next(error);
  }
};

/**
 * GET /api/items/:id
 * Retrieve a single item report by ID.
 */
const getItemById = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const item = await Item.findById(id);
    if (!item) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json(item);
  } catch (error) {
    return next(error);
  }
};

/**
 * PUT /api/items/:id
 * Update item details or status.
 */
const updateItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const allowedFields = [
      'itemName',
      'description',
      'reportType',
      'category',
      'location',
      'reportDate',
      'studentName',
      'rollNumber',
      'contactEmail',
      'status',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ message: 'No valid fields provided for update' });
    }

    const updatedItem = await Item.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json(updatedItem);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    return next(error);
  }
};

/**
 * DELETE /api/items/:id
 * Delete an item report by ID.
 */
const deleteItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid item ID format' });
    }

    const deletedItem = await Item.findByIdAndDelete(id);
    if (!deletedItem) {
      return res.status(404).json({ message: 'Item report not found' });
    }

    return res.status(200).json({
      message: 'Item report deleted successfully',
      id: deletedItem._id,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};
