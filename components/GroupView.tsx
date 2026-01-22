
import React, { useState, useEffect } from 'react';
import { GroupId, GROUPS, Post, Comment, User } from '../types';

interface GroupViewProps {
  groupId: GroupId;
  onBack: () => void;
}

export const GroupView: React.FC<GroupViewProps> = ({ groupId, onBack }) => {
  const group = GROUPS.find(g => g.id === groupId);
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState<string | null>(null);
  const [showReportModal, setShowReportModal] = useState<{ type: 'post' | 'user' | 'comment', id: string } | null>(null);

  useEffect(() => {
    // Mock fetch posts for this group
    const mockPosts: Post[] = [
      {
        id: '1',
        userId: 'user1',
        username: 'Alex_ND',
        groupId,
        content: `Checking in with everyone in ${group?.name}! Hope you're all having a low-sensory day.`,
        timestamp: Date.now() - 3600000,
        comments: [
          { id: 'c1', userId: 'user2', username: 'Sam_Star', content: 'Same here! Just finished a great game.', timestamp: Date.now() - 1800000 }
        ]
      }
    ];
    setPosts(mockPosts);
  }, [groupId, group?.name]);

  const handlePostImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewPostImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const submitPost = () => {
    if (!newPostContent.trim() && !newPostImage) return;

    const savedUserString = localStorage.getItem('ann_user');
    const user: User = savedUserString ? JSON.parse(savedUserString) : { username: 'Anonymous' };

    const newPost: Post = {
      id: Date.now().toString(),
      userId: user.id || 'current',
      username: user.username,
      groupId,
      content: newPostContent,
      imageUrl: newPostImage || undefined,
      timestamp: Date.now(),
      comments: []
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    setNewPostImage(null);
  };

  const handleReport = (type: 'post' | 'user' | 'comment', id: string) => {
    setShowReportModal({ type, id });
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-white/70 hover:text-white flex items-center gap-2 group">
          <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Networks
        </button>
        <h2 className="text-3xl font-bold">{group?.name}</h2>
      </div>

      {/* New Post Creator */}
      <div className="bg-black/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 space-y-4">
        <textarea
          value={newPostContent}
          onChange={(e) => setNewPostContent(e.target.value)}
          placeholder="What's on your mind? This is a safe space."
          className="w-full bg-white/5 border border-white/20 rounded-xl p-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[100px]"
        />
        {newPostImage && (
          <div className="relative w-24 h-24">
            <img src={newPostImage} alt="Preview" className="w-full h-full object-cover rounded-lg" />
            <button onClick={() => setNewPostImage(null)} className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 text-xs">✕</button>
          </div>
        )}
        <div className="flex justify-between items-center">
          <label className="cursor-pointer bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors flex items-center gap-2">
            <span>📷</span> Add Image
            <input type="file" accept="image/jpeg,image/jpg" className="hidden" onChange={handlePostImage} />
          </label>
          <button 
            onClick={submitPost}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-lg font-bold transition-all"
          >
            Post
          </button>
        </div>
      </div>

      {/* Post Feed */}
      <div className="space-y-6">
        {posts.map(post => (
          <div key={post.id} className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/5 overflow-hidden">
            <div className="p-4 border-b border-white/5 flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-lg">
                  {post.username[0]}
                </div>
                <div>
                  <h4 className="font-bold">{post.username}</h4>
                  <p className="text-xs text-white/50">{new Date(post.timestamp).toLocaleString()}</p>
                </div>
              </div>
              <button 
                onClick={() => handleReport('post', post.id)}
                className="text-white/40 hover:text-red-400 text-sm transition-colors"
              >
                Report Post
              </button>
            </div>
            
            <div className="p-4 space-y-4">
              <p className="whitespace-pre-wrap">{post.content}</p>
              {post.imageUrl && (
                <img src={post.imageUrl} alt="Post Attachment" className="max-h-96 w-full object-contain rounded-xl bg-black/20" />
              )}
            </div>

            {/* Comments */}
            <div className="bg-black/20 p-4 space-y-4">
              <div className="space-y-3">
                {post.comments.map(comment => (
                  <div key={comment.id} className="flex gap-3 text-sm">
                    <div className="w-8 h-8 rounded-full bg-purple-500/50 flex-shrink-0 flex items-center justify-center font-bold">
                      {comment.username[0]}
                    </div>
                    <div className="bg-white/5 rounded-xl px-3 py-2 flex-grow">
                      <div className="flex justify-between">
                        <span className="font-bold text-blue-300">{comment.username}</span>
                        <button onClick={() => handleReport('comment', comment.id)} className="text-[10px] text-white/30 hover:text-red-400">Report</button>
                      </div>
                      <p className="text-white/90">{comment.content}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Write a comment..."
                  className="bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm flex-grow focus:outline-none focus:ring-1 focus:ring-blue-500"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      // Logic to add comment...
                      e.currentTarget.value = '';
                    }
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-white/20 p-6 rounded-2xl max-w-md w-full">
            <h3 className="text-xl font-bold mb-4">Report Violation</h3>
            <p className="text-sm text-white/70 mb-4">
              Help us keep A-Neuro-Network safe. Why are you reporting this {showReportModal.type}?
            </p>
            <div className="space-y-2 mb-6">
              {['Bullying or Harassment', 'Scam or Spam', 'Explicit Content', 'Violates Neuro-Safe Rules'].map(reason => (
                <button 
                  key={reason}
                  onClick={() => {
                    alert('Thank you for your report. Our moderators will review this immediately.');
                    setShowReportModal(null);
                  }}
                  className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
                >
                  {reason}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setShowReportModal(null)}
              className="w-full text-center text-white/50 hover:text-white"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
