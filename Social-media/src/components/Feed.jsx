import { useState, useEffect } from 'react';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [likes, setLikes] = useState({});
  const [loading, setLoading] = useState(true);

  // ✅ FETCH POSTS FROM YOUR BACKEND (port 4000)
  useEffect(() => {
    fetch('http://localhost:4000/api/posts')
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Backend error:', err);
        // Fallback to sample data if backend not ready
        setPosts([
          {
            _id: '1',
            user: 'Priya Sharma',
            videoUrl: 'https://youtu.be/5vEhd4iJtik?si=w_YXvZyVgphEb5b8',
            story: 'Doubled tomato yield using drip irrigation! Applied PMKSY scheme.',
            schemes: ['PMKSY', 'RKVY'],
            likes: 45,
            comments: [{ text: 'Great job!' }, { text: 'How to apply?' }]
          },
          {
            _id: '2',
            user: 'Rani Devi',
            videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
            story: 'Got 30% premium via FPO! Thanks PKVY.',
            schemes: ['PKVY', 'PMFBY'],
            likes: 128,
            comments: [{ text: 'Inspiring!' }, { text: 'FPO link?' }]
          }
        ]);
        setLoading(false);
      });
  }, []);

  // ✅ REAL LIKE API CALL TO YOUR BACKEND
  const toggleLike = async (postId) => {
    setLikes(prev => ({ ...prev, [postId]: !prev[postId] }));
    
    try {
      await fetch(`http://localhost:4000/api/posts/like/${postId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include'
      });
    } catch (err) {
      console.error('Like failed:', err);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-800">📱 Success Stories</h2>
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
          <p className="mt-4 text-gray-600">Loading posts from backend...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">📱 Success Stories</h2>
      {posts.map(post => (
        <div key={post._id || post.id} className="bg-white p-6 rounded-2xl shadow-lg border border-green-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold">
              👩‍🌾
            </div>
            <div>
              <h3 className="font-semibold text-xl">{post.user}</h3>
              <p className="text-sm text-gray-500">2 hours ago</p>
            </div>
          </div>
          
          <video 
            src={post.videoUrl || post.video} 
            className="w-full h-64 object-cover rounded-xl mb-4 shadow-lg" 
            controls 
          />
          
          <p className="text-lg mb-4">{post.story}</p>
          
          <div className="flex flex-wrap gap-2 mb-6">
            {post.schemes.map(s => (
              <span key={s} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                #{s}
              </span>
            ))}
          </div>
          
          <div className="flex items-center gap-6 pb-4 border-b border-gray-200">
            <button 
              onClick={() => toggleLike(post._id || post.id)} 
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-medium transition-all ${
                likes[post._id || post.id] 
                  ? 'bg-blue-500 text-white shadow-lg' 
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              👍 Like {post.likes + (likes[post._id || post.id] ? 1 : 0)}
            </button>
            <button className="flex items-center gap-2 text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-full">
              💬 {post.comments?.length || 0} Comments
            </button>
            <button className="flex items-center gap-2 text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-full">
              ↗️ Share
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
