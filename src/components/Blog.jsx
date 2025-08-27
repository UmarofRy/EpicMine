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
      alert('Like qilish uchun tizimga kirish kerak');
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
      alert('Izoh qoldirish uchun tizimga kirish kerak');
      return;
    }

    if (!newComment.trim()) {
      alert('Izoh bo\'sh bo\'lishi mumkin emas');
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
      <div className="min-h-screen bg-epic-dark flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-gray-400">Maqolalar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-epic-dark py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 minecraft-text">
            Blog & Yangiliklar
          </h1>
          <p className="text-xl text-gray-400">
            EPICMINE.FUN serveri bo'yicha so'nggi yangilanishlar va maqolalar
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-6">📝</div>
            <h2 className="text-2xl font-bold text-white mb-4">Hali maqolalar yo'q</h2>
            <p className="text-gray-400">
              Tez orada qiziqarli maqolalar paydo bo'ladi!
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {posts.map((post) => (
              <article 
                key={post.id}
                className="bg-epic-gray rounded-2xl border border-epic-gray-light overflow-hidden card-hover"
              >
                {/* Post Image */}
                {post.image && (
                  <div className="aspect-video bg-epic-darker">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                )}

                {/* Post Content */}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-epic-yellow rounded-lg flex items-center justify-center">
                        <span className="text-lg font-bold text-epic-darker">A</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">Admin</p>
                        <p className="text-sm text-gray-400">{getTimeAgo(post.createdAt)}</p>
                      </div>
                    </div>
                    <div className="text-sm text-epic-yellow bg-epic-yellow/10 px-3 py-1 rounded-full">
                      Yangilik
                    </div>
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-4">{post.title}</h2>
                  <p className="text-gray-300 mb-6 leading-relaxed">{post.description}</p>

                  {/* Post Actions */}
                  <div className="flex items-center justify-between border-t border-epic-gray-light pt-4">
                    <div className="flex items-center space-x-6">
                      <button
                        onClick={() => handleLike(post.id)}
                        className={`flex items-center space-x-2 transition-colors duration-200 ${
                          likedPosts.has(post.id) 
                            ? 'text-red-400' 
                            : 'text-gray-400 hover:text-red-400'
                        }`}
                      >
                        <svg className="w-5 h-5" fill={likedPosts.has(post.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <span>{post.likes || 0}</span>
                      </button>

                      <button
                        onClick={() => setSelectedPost(selectedPost === post.id ? null : post.id)}
                        className="flex items-center space-x-2 text-gray-400 hover:text-epic-yellow transition-colors duration-200"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span>{post.commentCount || 0} izoh</span>
                      </button>
                    </div>

                    <button className="flex items-center space-x-2 text-gray-400 hover:text-epic-yellow transition-colors duration-200">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                      <span>Ulashish</span>
                    </button>
                  </div>

                  {/* Comments Section */}
                  {selectedPost === post.id && (
                    <div className="mt-6 border-t border-epic-gray-light pt-6">
                      {/* Comment Form */}
                      {user ? (
                        <div className="mb-6">
                          <div className="flex space-x-3">
                            <img
                              src={user.avatar || `https://crafatar.com/avatars/${user.nickname}?overlay`}
                              alt={user.nickname}
                              className="w-8 h-8 rounded-lg"
                            />
                            <div className="flex-1">
                              <textarea
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                placeholder="Izoh yozing..."
                                className="w-full px-4 py-3 bg-epic-darker border border-epic-gray-light rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-epic-yellow focus:border-transparent resize-none"
                                rows="3"
                              />
                              <button
                                onClick={() => handleComment(post.id)}
                                disabled={!newComment.trim()}
                                className="mt-2 px-4 py-2 bg-epic-yellow text-epic-darker rounded-lg font-medium hover:bg-epic-yellow-light disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                              >
                                Izoh qoldirish
                              </button>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="mb-6 p-4 bg-epic-darker rounded-lg text-center">
                          <p className="text-gray-400 mb-2">Izoh qoldirish uchun tizimga kiring</p>
                          <a href="/login" className="text-epic-yellow hover:text-epic-yellow-light">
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
                              className="w-8 h-8 rounded-lg"
                              onError={(e) => {
                                e.target.src = `https://ui-avatars.com/api/?name=${comment.author}&background=FFD700&color=0D1117&size=32`;
                              }}
                            />
                            <div className="flex-1 bg-epic-darker rounded-lg p-4">
                              <div className="flex items-center justify-between mb-2">
                                <span className="font-medium text-white">{comment.author}</span>
                                <span className="text-xs text-gray-400">{getTimeAgo(comment.createdAt)}</span>
                              </div>
                              <p className="text-gray-300">{comment.text}</p>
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
          <div className="text-center mt-12">
            <button 
              onClick={fetchPosts}
              className="px-6 py-3 bg-epic-gray border border-epic-gray-light text-white rounded-lg font-medium hover:bg-epic-gray-light transition-all duration-200"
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
