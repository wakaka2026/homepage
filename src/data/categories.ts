// 作品分类的唯一来源：新增分类只改这里 + 后台 config.yml 的 options。
export const categories = [
  {
    id: 'web',
    label: '网页',
    icon: 'globe',
    cover: 'web',
    intro: '从落地页到小工具，把想法做成能在浏览器里打开的东西。',
  },
  {
    id: 'miniapp',
    label: '小程序',
    icon: 'phone',
    cover: 'phone',
    intro: '从需求到上线，把小工具做成别人真的能用的东西。',
  },
  {
    id: 'sticker',
    label: '微信表情包',
    icon: 'smile',
    cover: 'sticker',
    intro: '画一组有情绪的表情，让聊天多一点好玩。',
  },
  {
    id: 'finance',
    label: '财务分析',
    icon: 'chart',
    cover: 'chart',
    intro: '把数据、规则和计算写成程序，让分析更清楚也更省时间。',
  },
  {
    id: 'other',
    label: '其他尝试',
    icon: 'layers',
    cover: 'other',
    intro: '一些零散的、还在探索中的小实验。',
  },
] as const;

export type CategoryId = (typeof categories)[number]['id'];

export const categoryIds = categories.map((c) => c.id) as [CategoryId, ...CategoryId[]];

export function getCategory(id: string) {
  return categories.find((c) => c.id === id) ?? categories[categories.length - 1];
}
