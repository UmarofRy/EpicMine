import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Blog = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedPost, setSelectedPost] = useState(null);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState('');
  const [likedPosts, setLikedPosts] = useState(new Set());
  const { user } = useAuth();

  const API_BASE = 'https://68add6e9a0b85b2f2cf4d20e.mockapi.io/EpicMinePost';

  useEffect(() => {
    fetchPosts();
    const savedLikes = localStorage.getItem('epicmine_liked_posts');
    if (savedLikes) {
      setLikedPosts(new Set(JSON.parse(savedLikes)));
    }
  }, []);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE}/post`);
      const data = await response.json();
      
      // Sort posts by date (newest first)
      const sortedPosts = data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setPosts(sortedPosts);
      
      // Fetch comments for each post
      const commentsData = {};
      for (const post of sortedPosts) {
        if (post.comments) {
          commentsData[post.id] = post.comments;
        }
      }
      setComments(commentsData);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const postDate = new Date(dateString);
    const diffInSeconds = Math.floor((now - postDate) / 1000);

    if (diffInSeconds < 60) return 'Hozir';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} daqiqa oldin`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} soat oldin`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} kun oldin`;
    return `${Math.floor(diffInSeconds / 2592000)} oy oldin`;
  };

  const handleLike = async (postId) => {
    if (!user) {
      const notification = document.createElement('div');
      notification.textContent = 'Like qilish uchun tizimga kirish kerak';
      notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-2xl shadow-lg z-50 animate-fadeIn';
      document.body.appendChild(notification);
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 3000);
      return;
    }

    try {
      const post = posts.find(p => p.id === postId);
      const isLiked = likedPosts.has(postId);
      const newLikeCount = isLiked ? (post.likes || 0) - 1 : (post.likes || 0) + 1;

      // Update post likes
      await fetch(`${API_BASE}/post/${postId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...post,
          likes: Math.max(0, newLikeCount)
        }),
      });

      // Update local state
      setPosts(posts.map(p => 
        p.id === postId ? { ...p, likes: Math.max(0, newLikeCount) } : p
      ));

      // Update liked posts
      const newLikedPosts = new Set(likedPosts);
      if (isLiked) {
        newLikedPosts.delete(postId);
      } else {
        newLikedPosts.add(postId);
      }
      setLikedPosts(newLikedPosts);
      localStorage.setItem('epicmine_liked_posts', JSON.stringify([...newLikedPosts]));

    } catch (error) {
      console.error('Error updating likes:', error);
    }
  };

  const handleComment = async (postId) => {
    if (!user) {
      const notification = document.createElement('div');
      notification.textContent = 'Izoh qoldirish uchun tizimga kirish kerak';
      notification.className = 'fixed top-4 right-4 bg-red-500 text-white px-6 py-3 rounded-2xl shadow-lg z-50 animate-fadeIn';
      document.body.appendChild(notification);
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 3000);
      return;
    }

    if (!newComment.trim()) {
      const notification = document.createElement('div');
      notification.textContent = 'Izoh bo\'sh bo\'lishi mumkin emas';
      notification.className = 'fixed top-4 right-4 bg-orange-500 text-white px-6 py-3 rounded-2xl shadow-lg z-50 animate-fadeIn';
      document.body.appendChild(notification);
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 3000);
      return;
    }

    try {
      const post = posts.find(p => p.id === postId);
      const existingComments = post.comments || [];
      
      const newCommentObj = {
        id: Date.now().toString(),
        text: newComment.trim(),
        author: user.nickname || user.firstName,
        authorAvatar: user.avatar || `https://crafatar.com/avatars/${user.nickname}?overlay`,
        createdAt: new Date().toISOString()
      };

      const updatedComments = [...existingComments, newCommentObj];

      // Update post with new comment
      await fetch(`${API_BASE}/post/${postId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...post,
          comments: updatedComments,
          commentCount: updatedComments.length
        }),
      });

      // Update local state
      setComments({
        ...comments,
        [postId]: updatedComments
      });

      setPosts(posts.map(p => 
        p.id === postId 
          ? { ...p, comments: updatedComments, commentCount: updatedComments.length }
          : p
      ));

      setNewComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-gray-600 border-t-yellow-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400 dark:text-gray-500">Maqolalar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 dark:bg-gray-950 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 text-shadow-minecraft font-orbitron">
            Blog & Yangiliklar
          </h1>
          <p className="text-xl text-gray-400 dark:text-gray-500">
            EPICMINE.FUN serveri bo'yicha so'nggi yangilanishlar va maqolalar
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-8xl mb-8">📝</div>
            <h2 className="text-3xl font-bold text-white mb-6 font-orbitron">Hali maqolalar yo'q</h2>
            <p className="text-gray-400 dark:text-gray-500">
              Tez orada qiziqarli maqolalar paydo bo'ladi!
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {posts.map((post) => (
              <article 
                key={post.id}
                className="bg-gray-800 dark:bg-gray-900 rounded-3xl border border-gray-700 dark:border-gray-600 overflow-hidden card-hover shadow-2xl backdrop-blur-sm"
              >
                {/* Post Image */}
                {post.image && (
                  <div className="aspect-video bg-gray-700 dark:bg-gray-800">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                )}

                {/* Post Content */}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <span className="text-lg font-bold text-gray-900">A</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Admin</p>
                        <p className="text-sm text-gray-400 dark:text-gray-500">{getTimeAgo(post.createdAt)}</p>
                      </div>
                    </div>
                    <div className="text-sm text-yellow-400 bg-yellow-500/10 px-4 py-2 rounded-full border border-yellow-500/20">
                      Yangilik
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-6 font-orbitron">{post.title}</h2>
                  <p className="text-gray-300 dark:text-gray-400 mb-8 leading-relaxed">{post.description}</p>

                  {/* Post Actions */}
                  <div className="flex items-center justify-between border-t border-gray-700 dark:border-gray-600 pt-6">
                    <div className="flex items-center space-x-6">
                      <button
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center space-x-2 transition-colors duration-300 hover:scale-105 ${
                          likedPosts.has(post.id) 
                            ? 'text-red-400' 
                            : 'text-gray-400 dark:text-gray-500 hover:text-red-400'
                        }`}
                      >
                        <svg className="w-6 h-6" fill={likedPosts.has(post.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <span className="font-medium">{post.likes || 0}</span>
                      </button>

                      <button
                        onClick={() => setSelectedPost(selectedPost === post.id ? null : post.id)}
                        className="flex items-center space-x-2 text-gray-400 dark:text-gray-500 hover:text-yellow-400 transition-colors duration-300 hover:scale-105"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span className="font-medium">{post.commentCount || 0} izoh</span>
                      </button>
                    </div>

                    <button className="flex items-center space-x-2 text-gray-400 dark:text-gray-500 hover:text-yellow-400 transition-colors duration-300 hover:scale-105">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                      <span className="font-medium">Ulashish</span>
                    </button>
                  </div>

                  {/* Comments Section */}
                  {selectedPost === post.id && (
                    <div className="mt-8 border-t border-gray-700 dark:border-gray-600 pt-8 animate-fadeIn">
                      {/* Comment Form */}
                      {user ? (
                        <div className="mb-8">
                          <div className="flex space-x-3">
                            <img
                              src={user.avatar || `https://crafatar.com/avatars/${user.nickname}?overlay`}
                              alt={user.nickname}
                              className="w-10 h-10 rounded-2xl border border-gray-600 dark:border-gray-700"
                            />
                            <div className="flex-1">
                              <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Izoh yozing..."
                                className="w-full px-4 py-3 bg-gray-700 dark:bg-gray-800 border border-gray-600 dark:border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none transition-all duration-300"
                                rows="3"
                              />
                              <button
                                onClick={() => handleComment(post.id)}
                                disabled={!newComment.trim()}
                                className="mt-3 px-6 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-gray-900 rounded-xl font-medium hover:from-yellow-400 hover:to-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg shadow-yellow-500/25"
                              >
                                Izoh qoldirish
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="mb-8 p-6 bg-gray-700 dark:bg-gray-800 rounded-2xl text-center border border-gray-600 dark:border-gray-700">
                          <p className="text-gray-400 dark:text-gray-500 mb-3">Izoh qoldirish uchun tizimga kiring</p>
                          <a href="/login" className="text-yellow-400 hover:text-yellow-300 transition-colors duration-300 font-medium hover:underline">
                            Tizimga kirish
                          </a>
                        </div>
                      )}

                      {/* Comments List */}
                      <div className="space-y-4">
                        {(comments[post.id] || []).map((comment) => (
                          <div key={comment.id} className="flex space-x-3">
                            <img
                              src={comment.authorAvatar}
                              alt={comment.author}
                              className="w-10 h-10 rounded-2xl border border-gray-600 dark:border-gray-700"
                              onError={(e) => {
                                e.target.src = `https://ui-avatars.com/api/?name=${comment.author}&background=FCD34D&color=1F2937&size=40`;
                              }}
                            />
                            <div className="flex-1 bg-gray-700 dark:bg-gray-800 rounded-2xl p-4 border border-gray-600 dark:border-gray-700">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-white">{comment.author}</span>
                                <span className="text-xs text-gray-400 dark:text-gray-500">{getTimeAgo(comment.createdAt)}</span>
                              </div>
                              <p className="text-gray-300 dark:text-gray-400">{comment.text}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Load More Button */}
        {posts.length > 0 && (
          <div className="text-center mt-16">
            <button 
              onClick={fetchPosts}
              className="px-8 py-3 bg-gray-800 dark:bg-gray-900 border border-gray-700 dark:border-gray-600 text-white rounded-2xl font-medium hover:bg-gray-700 dark:hover:bg-gray-800 transition-all duration-300 shadow-lg"
            >
              🔄 Yangilash
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
