// backend/models/Story.js
const mongoose = require('mongoose');

const storySchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  description: { type: String },
  coverImage: { type: String }, // Link ảnh bìa
  status: { type: String, enum: ['Đang cập nhật', 'Hoàn thành'], default: 'Đang cập nhật' },
  views: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Story', storySchema);