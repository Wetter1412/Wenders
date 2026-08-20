const Story = require('../models/Story');
const Chapter = require('../models/Chapter');

// 1. Lấy danh sách truyện mới cập nhật (Trang chủ)
exports.getAllStories = async (req, res) => {
  try {
    const stories = await Story.find().sort({ updatedAt: -1 }).limit(20);
    res.status(200).json(stories);
  } catch (error) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};

// 2. Lấy nội dung 1 chương cụ thể (Trang đọc truyện)
exports.getChapter = async (req, res) => {
  try {
    const { storyId, chapterNumber } = req.params;
    const chapter = await Chapter.findOne({ storyId, chapterNumber });
    
    if (!chapter) return res.status(404).json({ message: "Không tìm thấy chương!" });
    
    // Tăng lượt view cho truyện
    await Story.findByIdAndUpdate(storyId, { $inc: { views: 1 } });
    
    res.status(200).json(chapter);
  } catch (error) {
    res.status(500).json({ message: "Lỗi Server" });
  }
};