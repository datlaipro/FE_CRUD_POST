// App.js
import { Routes, Route } from 'react-router-dom';
import Navbar from './navbar';
import Post from './post';

import EditPost from './editPost';
import AuthForm from './auth';
import PostList from './postList';
import StoryDetail from './postDetail';
function App() {
  return (
    <div >
      <Navbar />
      <Routes>
        <Route path="/post" element={<Post />} />
        <Route path="/editPost" element={<EditPost />} />
        <Route path="/auth" element={<AuthForm />} />
        <Route path="/postList" element={<PostList />} />
        <Route path="/StoryDetail" element={<StoryDetail />} />
        {/* Dòng này sẽ giúp Tailwind build ra tất cả class bạn cần */}

      </Routes>
    </div>
  );
}

export default App;
