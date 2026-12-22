export const SITE_TITLE = '梯子vpn';
export const SITE_SUBTITLE = '专线实测 · 代理协议 · 隐私安全博客';
export const SITE_DESCRIPTION =
  '梯子vpn 专注于分享主流 VPN 与专线机场实测数据、套餐价格对比、代理协议解析与个人网络隐私防护教程。';

export const NAV_LINKS = [
  { label: '首页', href: '/' },
  { label: '推荐品牌', href: '/brands' },
  { label: '全部文章', href: '/blog' },
  { label: '分类专栏', href: '/categories' },
  { label: '关于本站', href: '/about' },
];

export interface BrandItem {
  name: string;
  url: string;
  shortTag?: string;
}

export const RECOMMENDED_BRANDS: BrandItem[] = [
  {
    name: '隐形人',
    url: 'https://varnexa.invisibleaff.com/#/?code=JF4seZUy',
    shortTag: '隐藏真实网络痕迹',
  },
  {
    name: '暮光加速',
    url: 'https://varnexa.twilightaff.com/#/?code=tAzDEny5',
    shortTag: '稳定跨境网络加速',
  },
  {
    name: '微风网络 Breezenet',
    url: 'https://edp01.breezenetaff.com/#/?code=4KDOroY0',
    shortTag: '轻量高速连接体验',
  },
  {
    name: '飞猫云',
    url: 'https://flycat1.flycatvipaff.cc/#/?code=Os3T3OxW',
    shortTag: '多平台兼容节点服务',
  },
  {
    name: '大佬云',
    url: 'https://vip.dalaocloud.com/#/?code=05KusH3b',
    shortTag: '高速专线稳定访问',
  },
  {
    name: '梯子云 LadderCloud',
    url: 'https://varnexa.ladderaff.com/#/?code=KSmLLEnR',
    shortTag: '全球线路灵活切换',
  },
  {
    name: '飞V',
    url: 'https://varnexa.flyvaff.com/#/?code=IC0p64fi',
    shortTag: '极速低延迟网络通道',
  },
  {
    name: '浪网 WaveNet',
    url: 'https://varnexa.wavenetaff.com/#/?code=j468t9eF',
    shortTag: '流畅稳定的跨境访问',
  },
  {
    name: '灵动云',
    url: 'https://varnexa.lingdongaff.com/#/?code=QcRK6OPG',
    shortTag: '智能分流快速连接',
  },
];

export const CATEGORIES = [
  { name: '协议解析', slug: '协议解析', description: 'WireGuard、VLESS、Trojan、Hysteria2 等传输协议深度对比与原理剖析' },
  { name: '隐私安全', slug: '隐私安全', description: 'DNS 泄漏防护、WebRTC 保护、数字指纹与端到端加密实践' },
  { name: '使用指南', slug: '使用指南', description: '各平台客户端配置教程、分流规则编写与网络性能优化' },
  { name: '站务公告', slug: '站务公告', description: '梯子vpn 博客更新日志、内容规划与站点说明' },
];
