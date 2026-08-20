import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    // Gọi API từ Backend
    fetch('http://localhost:5000/api/stories')
      .then(res => res.json())
      .then(data => setStories(data));
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6 border-b-2 border-blue-500 pb-2">Truyện Mới Cập Nhật</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stories.map(story => (
          <Link to={`/story/${story._id}`} key={story._id} className="bg-white p-3 rounded shadow hover:shadow-lg transition">
            <img src={story.coverImage} alt={story.title} className="w-full h-48 object-cover rounded" />
            <h3 className="font-semibold mt-2 text-lg truncate">{story.title}</h3>
            <p className="text-sm text-gray-500">{story.author}</p>
            <p className="text-xs text-blue-500 mt-1">👁 {story.views} lượt đọc</p>
          </Link>
        ))}
      </div>
    </div>
  );
}