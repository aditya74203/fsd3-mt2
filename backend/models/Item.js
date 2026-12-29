const mongoose = require('mongoose');

const REPORT_TYPES = ['Lost', 'Found'];
const ITEM_CATEGORIES = [
  'Electronics',
  'ID Card',
  'Books',
  'Bags',
  'Accessories',
  'Other',
];
const ITEM_STATUSES = ['Open', 'Claimed', 'Returned'];

const itemSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    reportType: {
      type: String,
      required: [true, 'Report type is required'],
      enum: {
        values: REPORT_TYPES,
        message: 'reportType must be either Lost or Found',
      },
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: ITEM_CATEGORIES,
        message:
          'category must be one of Electronics, ID Card, Books, Bags, Accessories, Other',
      },
    },
    location: {
      type: String,
      required: [true, 'Location is required'],
      trim: true,
    },
    reportDate: {
      type: Date,
      required: [true, 'Report date is required'],
    },
    studentName: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
    },
    rollNumber: {
      type: String,
      required: [true, 'Roll number is required'],
      trim: true,
    },
    contactEmail: {
      type: String,
      required: [true, 'Contact email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid contact email'],
    },
    status: {
      type: String,
      enum: {
        values: ITEM_STATUSES,
        message: 'status must be one of Open, Claimed, or Returned',
      },
      default: 'Open',
    },
  },
  {
    timestamps: true,
    collection: 'items',
  }
);

module.exports = mongoose.model('Item', itemSchema);
module.exports.REPORT_TYPES = REPORT_TYPES;
module.exports.ITEM_CATEGORIES = ITEM_CATEGORIES;
module.exports.ITEM_STATUSES = ITEM_STATUSES;
