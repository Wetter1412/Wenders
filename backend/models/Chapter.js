// backend/models/Chapter.js
const mongoose = require('mongoose');

const chapterSchema = new mongoose.Schema({
  storyId: { type: mongoose.Schema.Types.ObjectId, ref: 'Story', required: true },
  chapterNumber: { type: Number, required: true },
  title: { type: String, required: true }, // VD: "Chương 1: Xuyên không"
  content: { type: String, required: true }, // Chứa nội dung text của truyện
}, { timestamps: true });

module.exports = mongoose.model('Chapter', chapterSchema);