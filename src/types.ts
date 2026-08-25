export type CategoryId = 
  | 'all'
  | 'featured'
  | 'xianxia'
  | 'urban'
  | 'history'
  | 'mystery'
  | 'scifi'
  | 'anime'
  | 'books'
  | 'tools'
  | 'favorites';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  icon: string;
  badge?: string;
}

export interface ResourceItem {
  id: string;
  title: string;
  cleanTitle: string;
  url: string;
  code?: string;
  category: CategoryId;
  subCategory?: string;
  anchor?: string; // 主播
  episodes?: string; // 集数
  isFinished?: boolean; // 是否完结
  description?: string; // 推荐文案 / 简介
  tags: string[];
  isFeatured?: boolean; // 是否精选推荐
  date?: string;
  type: 'audiobook' | 'anime' | 'book' | 'tool' | 'collection';
}
