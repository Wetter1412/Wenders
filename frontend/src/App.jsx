import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ReadChapter from './pages/ReadChapter';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 text-gray-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/story/:storyId/chapter/:chapterNumber" element={<ReadChapter />} />
        </Routes>
      </div>
    </Router>
  );
}
export default App;