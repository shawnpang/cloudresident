import type { CollectionEntry } from 'astro:content';

export const categories = {
  identity: {
    title: '身份与居留',
    number: '01',
    description: '整理身份与居留主题的资料，建立清晰的查询起点。',
    short: '身份 · 居留 · 出行',
  },
  finance: {
    title: '金融基建',
    number: '02',
    description: '从日常金融需求出发，归档值得核对的基础信息。',
    short: '账户 · 资金 · 日常',
  },
  network: {
    title: '网络与节点',
    number: '03',
    description: '梳理网络与节点相关概念，记录配置和维护思路。',
    short: '网络 · 节点 · 工具',
  },
  ai: {
    title: 'AI接入',
    number: '04',
    description: '围绕 AI 工具的使用场景，整理接入与使用资料。',
    short: '工具 · 接入 · 工作流',
  },
} as const;

export type Category = keyof typeof categories;

export const scenarios = [
  { slug: 'account-opening', title: '开户', description: '从开户场景开始查找相关资料。', number: '01' },
  { slug: 'ai-subscription', title: '订阅AI', description: '查看与 AI 订阅场景相关的内容。', number: '02' },
  { slug: 'visa', title: '签证', description: '按签证场景浏览身份相关资料。', number: '03' },
  { slug: 'content-creation', title: '做内容', description: '查找内容创作场景涉及的工具与资料。', number: '04' },
] as const;

export function articleUrl(article: CollectionEntry<'articles'>): string {
  return `/articles/${article.id.split('/').map(encodeURIComponent).join('/')}/`;
}

export function tagSlug(tag: string): string {
  return `t-${Array.from(tag, (character) =>
    /^[\p{L}\p{N}]$/u.test(character) ? character : `_${character.codePointAt(0)!.toString(16)}_`,
  ).join('')}`;
}

export function tagUrl(tag: string): string {
  return `/tags/${encodeURIComponent(tagSlug(tag))}/`;
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function sortArticles(articles: CollectionEntry<'articles'>[]): CollectionEntry<'articles'>[] {
  return [...articles].sort((a, b) => b.data.lastVerified.valueOf() - a.data.lastVerified.valueOf() || a.data.title.localeCompare(b.data.title, 'zh-CN'));
}
