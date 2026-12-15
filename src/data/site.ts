// 站点文字来自 site.json（可由 /admin 后台编辑），这里只做导入和导出。
import data from './site.json';

export const site = data;

export const nav = [
  { href: '/', label: '首页' },
  { href: '/miniapps', label: '小程序' },
  { href: '/finance', label: '财务分析' },
  { href: '/likes', label: '喜欢的东西' },
  { href: '/about', label: '关于' },
];
