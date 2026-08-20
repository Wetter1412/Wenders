import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

export default function ReadChapter() {
  const { storyId, chapterNumber } = useParams();
  const [chapter, setChapter] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/stories/${storyId}/chapter/${chapterNumber}`)
      .then(res => res.json())
      .then(data => setChapter(data));
  }, [storyId, chapterNumber]);

  if (!chapter) return <div className="text-center p-10">Đang tải nội dung...</div>;

  return (
    <div className="max-w-4xl mx-auto p-4 bg-[#f4f4f4]">
      {/* Khung đọc truyện chuẩn UX */}
      <div className="bg-white p-6 md:p-10 rounded-lg shadow">
        <h1 className="text-3xl font-bold text-center mb-6">{chapter.title}</h1>
        
        {/* Nội dung text truyện */}
        <div className="text-lg leading-relaxed text-gray-800 font-serif whitespace-pre-wrap">
          {chapter.content}
        </div>

        {/* Nút chuyển chương */}
        <div className="flex justify-between mt-10 pt-4 border-t">
          <Link to={`/story/${storyId}/chapter/${Number(chapterNumber) - 1}`} className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
            &larr; Chương trước
          </Link>
          <Link to={`/story/${storyId}/chapter/${Number(chapterNumber) + 1}`} className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
            Chương tiếp &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}