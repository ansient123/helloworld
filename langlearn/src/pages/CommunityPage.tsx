import { useState } from 'react';
import { Heart, MessageCircle, Plus, Send, Hash, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCommunity } from '../context/CommunityContext';
import { LANGUAGES, LANGUAGE_LIST } from '../data/languages';
import Modal from '../components/Modal';
import { formatTimeAgo } from '../lib/storage';
import type { LanguageCode } from '../types';

export default function CommunityPage() {
  const { user } = useAuth();
  const { posts, createPost, toggleLike, addComment } = useCommunity();
  const [modalOpen, setModalOpen] = useState(false);
  const [filterLang, setFilterLang] = useState<LanguageCode | 'all'>('all');
  const [newPost, setNewPost] = useState({ language: (user?.learningLanguage ?? 'en') as LanguageCode, title: '', content: '', tags: '' });
  const [error, setError] = useState('');
  const [commentText, setCommentText] = useState<Record<string, string>>({});
  const [expandedComments, setExpandedComments] = useState<Set<string>>(new Set());

  if (!user) return null;

  const filtered = filterLang === 'all' ? posts : posts.filter(p => p.language === filterLang);

  const submit = () => {
    setError('');
    const tags = newPost.tags.split(/[,，\s]+/).map(t => t.trim()).filter(Boolean);
    const res = createPost(newPost.language, newPost.title, newPost.content, tags);
    if (res.ok) {
      setModalOpen(false);
      setNewPost({ language: user.learningLanguage, title: '', content: '', tags: '' });
    } else {
      setError(res.error ?? '发布失败');
    }
  };

  const toggleComments = (postId: string) => {
    setExpandedComments(prev => {
      const next = new Set(prev);
      next.has(postId) ? next.delete(postId) : next.add(postId);
      return next;
    });
  };

  const submitComment = (postId: string) => {
    const text = commentText[postId]?.trim();
    if (!text) return;
    addComment(postId, text);
    setCommentText(t => ({ ...t, [postId]: '' }));
    setExpandedComments(prev => new Set(prev).add(postId));
  };

  return (
    <div className="container-app py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2">
            <Users size={28} className="text-brand-500" /> 学习社区
          </h1>
          <p className="text-slate-500 mt-1">和语伴们一起交流学习心得</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-primary">
          <Plus size={18} /> 发帖
        </button>
      </div>

      {/* 语言筛选 */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setFilterLang('all')}
          className={`badge px-3 py-1.5 text-sm ${filterLang === 'all' ? 'bg-brand-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
        >
          全部
        </button>
        {LANGUAGE_LIST.map(l => (
          <button
            key={l.code}
            onClick={() => setFilterLang(l.code)}
            className={`badge px-3 py-1.5 text-sm ${filterLang === l.code ? 'text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            style={filterLang === l.code ? { backgroundColor: l.accent } : {}}
          >
            {l.flag} {l.name}
          </button>
        ))}
      </div>

      {/* 帖子列表 */}
      <div className="space-y-4 max-w-3xl">
        {filtered.length === 0 ? (
          <div className="card p-12 text-center text-slate-400">
            <Users size={40} className="mx-auto mb-3" />
            <p>还没有帖子，快来发第一条吧！</p>
          </div>
        ) : (
          filtered.map(post => {
            const lang = LANGUAGES[post.language];
            const liked = post.likedBy.includes(user.id);
            const showComments = expandedComments.has(post.id);
            return (
              <article key={post.id} className="card p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-xl shrink-0">{post.avatar}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold">{post.username}</span>
                      <span className="badge" style={{ backgroundColor: lang.accent + '20', color: lang.accent }}>{lang.flag} {lang.name}</span>
                      <span className="text-xs text-slate-400">{formatTimeAgo(post.createdAt)}</span>
                    </div>
                  </div>
                </div>

                <h3 className="font-bold text-lg mb-2">{post.title}</h3>
                <p className="text-slate-700 leading-relaxed whitespace-pre-wrap mb-3">{post.content}</p>

                {post.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {post.tags.map(tag => (
                      <span key={tag} className="badge bg-slate-100 text-slate-500">
                        <Hash size={11} /> {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-4 pt-3 border-t border-slate-100">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 text-sm transition-colors ${liked ? 'text-red-500' : 'text-slate-500 hover:text-red-500'}`}
                  >
                    <Heart size={17} fill={liked ? 'currentColor' : 'none'} /> {post.likes}
                  </button>
                  <button
                    onClick={() => toggleComments(post.id)}
                    className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-brand-600 transition-colors"
                  >
                    <MessageCircle size={17} /> {post.comments.length}
                  </button>
                </div>

                {/* 评论区 */}
                {showComments && (
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-3 animate-fade-in">
                    {post.comments.length === 0 ? (
                      <p className="text-sm text-slate-400 text-center py-2">还没有评论，来说点什么吧</p>
                    ) : (
                      post.comments.map(c => (
                        <div key={c.id} className="flex gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-base shrink-0">{c.avatar}</div>
                          <div className="flex-1 bg-slate-50 rounded-xl px-3 py-2">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-sm font-medium">{c.username}</span>
                              <span className="text-xs text-slate-400">{formatTimeAgo(c.createdAt)}</span>
                            </div>
                            <p className="text-sm text-slate-700">{c.content}</p>
                          </div>
                        </div>
                      ))
                    )}
                    <div className="flex gap-2">
                      <input
                        className="input flex-1 !py-2"
                        placeholder="写下你的评论..."
                        value={commentText[post.id] ?? ''}
                        onChange={e => setCommentText(t => ({ ...t, [post.id]: e.target.value }))}
                        onKeyDown={e => e.key === 'Enter' && submitComment(post.id)}
                      />
                      <button onClick={() => submitComment(post.id)} className="btn-primary !px-3">
                        <Send size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {/* 发帖弹窗 */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="发布新帖" size="md">
        <div className="space-y-4">
          <div>
            <label className="label">语言分类</label>
            <div className="grid grid-cols-3 gap-2">
              {LANGUAGE_LIST.map(l => (
                <button
                  key={l.code}
                  type="button"
                  onClick={() => setNewPost(p => ({ ...p, language: l.code }))}
                  className={`card p-2.5 text-center transition-all ${newPost.language === l.code ? 'ring-2 ring-brand-500' : 'hover:border-slate-300'}`}
                >
                  <div className="text-xl">{l.flag}</div>
                  <div className="text-xs font-medium">{l.name}</div>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">标题</label>
            <input className="input" placeholder="一句话概括你的主题" value={newPost.title} onChange={e => setNewPost(p => ({ ...p, title: e.target.value }))} />
          </div>
          <div>
            <label className="label">内容</label>
            <textarea className="input min-h-[120px] resize-y" placeholder="分享你的学习心得、提问、或发起讨论..." value={newPost.content} onChange={e => setNewPost(p => ({ ...p, content: e.target.value }))} />
          </div>
          <div>
            <label className="label">标签（用空格或逗号分隔）</label>
            <input className="input" placeholder="例如：日语 发音 求助" value={newPost.tags} onChange={e => setNewPost(p => ({ ...p, tags: e.target.value }))} />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex gap-3 justify-end">
            <button onClick={() => setModalOpen(false)} className="btn-secondary">取消</button>
            <button onClick={submit} className="btn-primary">发布</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
