// 全站唯一需要改的配置文件：名字、简介、联系方式都在这里。
export const site = {
  name: '你的名字',
  role: '独立开发者',
  title: '你的名字 · 个人作品集',
  description: '做网站、小程序和财务分析程序。这里放我的作品、实践记录，和喜欢的东西。',
  intro:
    '主要做网站和小程序，也在写财务分析相关的程序。这里放我的作品、一些实践记录，和喜欢的东西。',
  email: 'hello@example.com',
  github: '', // 例如 https://github.com/yourname ，留空则不显示
  wechat: '', // 可选的微信号
};

export const nav = [
  { href: '/', label: '首页' },
  { href: '/miniapps', label: '小程序' },
  { href: '/finance', label: '财务分析' },
  { href: '/likes', label: '喜欢的东西' },
  { href: '/about', label: '关于' },
];
