import type { Language, LanguageCode } from '../types';

export const LANGUAGES: Record<LanguageCode, Language> = {
  en: { code: 'en', name: '英语', nativeName: 'English', flag: '🇬🇧', accent: '#3b82f6' },
  ja: { code: 'ja', name: '日语', nativeName: '日本語', flag: '🇯🇵', accent: '#ef4444' },
  ko: { code: 'ko', name: '韩语', nativeName: '한국어', flag: '🇰🇷', accent: '#6366f1' },
};

export const LANGUAGE_LIST = Object.values(LANGUAGES);

export const SPEECH_LANG: Record<LanguageCode, string> = {
  en: 'en-US',
  ja: 'ja-JP',
  ko: 'ko-KR',
};
