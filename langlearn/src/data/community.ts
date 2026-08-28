import type { CommunityPost } from '../types';

// 预置社区帖子，让社区一开始就有内容氛围
export const SEED_POSTS: CommunityPost[] = [
  {
    id: 'seed-1',
    userId: 'seed-user-1',
    username: '语言小达人',
    avatar: '🦊',
    language: 'ja',
    title: '分享我的日语 N3 备考心得',
    content: '坚持每天背 30 个单词 + 听 1 段 NHK 新闻，三个月从 N4 摸到 N3 边缘。关键是不要中断，哪怕只学 10 分钟也比不学好。大家有什么好用的学习方法吗？',
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
    likes: 24,
    likedBy: [],
    comments: [
      { id: 'c1', userId: 'seed-user-2', username: '韩语小白', avatar: '🐰', content: '说得对，坚持最重要！我也开始每天打卡了。', createdAt: Date.now() - 1000 * 60 * 60 * 3 },
      { id: 'c2', userId: 'seed-user-3', username: '英语角主理人', avatar: '🦉', content: '推荐用影子跟读法练口语，效果不错。', createdAt: Date.now() - 1000 * 60 * 60 * 2 },
    ],
    tags: ['日语', '备考', '学习方法'],
  },
  {
    id: 'seed-2',
    userId: 'seed-user-2',
    username: '韩语小白',
    avatar: '🐰',
    language: 'ko',
    title: '韩语发音太难了求支招',
    content: '紧音和松音总是分不清 ㅃ/ㅂ、ㄸ/ㄷ，听录音也听不出区别。有没有什么辨别技巧？',
    createdAt: Date.now() - 1000 * 60 * 30,
    likes: 12,
    likedBy: [],
    comments: [
      { id: 'c1', userId: 'seed-user-1', username: '语言小达人', avatar: '🦊', content: '多听多模仿，可以先从有气流强弱对比的词组练起。', createdAt: Date.now() - 1000 * 60 * 20 },
    ],
    tags: ['韩语', '发音', '求助'],
  },
  {
    id: 'seed-3',
    userId: 'seed-user-3',
    username: '英语角主理人',
    avatar: '🦉',
    language: 'en',
    title: '每周英语角开始啦，欢迎来练口语',
    content: '本周话题：你最难忘的一次旅行。欢迎用英语分享，不限水平，重在开口。我会逐条点评发音和表达～',
    createdAt: Date.now() - 1000 * 60 * 60 * 24,
    likes: 38,
    likedBy: [],
    comments: [],
    tags: ['英语', '口语', '活动'],
  },
];
