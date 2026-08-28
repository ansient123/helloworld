import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { CommunityPost, LanguageCode } from '../types';
import { storage, uid } from '../lib/storage';
import { useAuth } from './AuthContext';
import { SEED_POSTS } from '../data/community';

interface CommunityContextValue {
  posts: CommunityPost[];
  createPost: (language: LanguageCode, title: string, content: string, tags: string[]) => { ok: boolean; error?: string };
  toggleLike: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
}

const CommunityContext = createContext<CommunityContextValue | null>(null);

export function CommunityProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [posts, setPosts] = useState<CommunityPost[]>([]);

  useEffect(() => {
    const stored = storage.get<CommunityPost[] | null>('community', null);
    if (stored && stored.length) {
      setPosts(stored);
    } else {
      storage.set('community', SEED_POSTS);
      setPosts(SEED_POSTS);
    }
  }, []);

  function persist(next: CommunityPost[]) {
    storage.set('community', next);
    setPosts(next);
  }

  const createPost: CommunityContextValue['createPost'] = (language, title, content, tags) => {
    if (!user) return { ok: false, error: '请先登录' };
    if (!title.trim() || !content.trim()) return { ok: false, error: '标题和内容不能为空' };
    const post: CommunityPost = {
      id: uid('p_'),
      userId: user.id,
      username: user.username,
      avatar: user.avatar,
      language,
      title: title.trim(),
      content: content.trim(),
      createdAt: Date.now(),
      likes: 0,
      likedBy: [],
      comments: [],
      tags,
    };
    persist([post, ...posts]);
    return { ok: true };
  };

  const toggleLike = (postId: string) => {
    if (!user) return;
    const next = posts.map(p => {
      if (p.id !== postId) return p;
      const liked = p.likedBy.includes(user.id);
      return {
        ...p,
        likedBy: liked ? p.likedBy.filter(id => id !== user.id) : [...p.likedBy, user.id],
        likes: liked ? p.likes - 1 : p.likes + 1,
      };
    });
    persist(next);
  };

  const addComment = (postId: string, content: string) => {
    if (!user || !content.trim()) return;
    const next = posts.map(p => {
      if (p.id !== postId) return p;
      return {
        ...p,
        comments: [
          ...p.comments,
          { id: uid('c_'), userId: user.id, username: user.username, avatar: user.avatar, content: content.trim(), createdAt: Date.now() },
        ],
      };
    });
    persist(next);
  };

  return (
    <CommunityContext.Provider value={{ posts, createPost, toggleLike, addComment }}>
      {children}
    </CommunityContext.Provider>
  );
}

export function useCommunity() {
  const ctx = useContext(CommunityContext);
  if (!ctx) throw new Error('useCommunity must be used within CommunityProvider');
  return ctx;
}
