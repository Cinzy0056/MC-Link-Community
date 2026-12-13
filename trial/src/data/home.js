const img = (name) => require(`@/assets/img/${name}.webp`)

export const banners = [
  {
    id: 1,
    image: img('banner-1'),
    title: '开启你的方块世界',
    subtitle: '一键联机 · 百服在线 · 与好友即刻开荒',
    cta: '立即找服'
  },
  {
    id: 2,
    image: img('banner-2'),
    title: '本周热门：空岛生存季',
    subtitle: '20+ 优质空岛服限时开放，新手礼包免费领取',
    cta: '查看推荐'
  },
  {
    id: 3,
    image: img('banner-3'),
    title: '主播天团 在线开荒',
    subtitle: '今晚 20:00 与 5 位人气主播挑战末影龙',
    cta: '进入主播专区'
  }
]

export const navGroups = [
  {
    title: '联机教程',
    children: [
      { label: '联机基础入门', path: '/tutorial/basics' },
      { label: '局域网联机', path: '/tutorial/lan' },
      { label: '公网联机与端口映射', path: '/tutorial/port-forwarding' },
      { label: '联机平台与工具', path: '/tutorial/platforms' },
      { label: '常见联机问题排查', path: '/tutorial/troubleshooting' },
      { label: '联机安全与礼仪', path: '/tutorial/safety-etiquette' }
    ]
  },
  {
    title: '服务器推荐',
    children: [
      { label: '热门生存服', path: '/server/survival' },
      { label: '建筑创造服', path: '/server/building' },
      { label: '小游戏服', path: '/server/minigame' },
      { label: '模组整合服', path: '/server/modpack' }
    ]
  },
  {
    title: '主播专区',
    children: [
      { label: '正在直播', path: '/streamer/live' },
      { label: '人气主播榜', path: '/streamer/rankings' },
      { label: '精彩录像', path: '/streamer/videos' },
      { label: '主播入驻', path: '/streamer/join' }
    ]
  },
  {
    title: '关于我们',
    children: [
      { label: '团队介绍', path: '/about/team' },
      { label: '商务合作', path: '/about/business' },
      { label: '用户协议', path: '/about/terms' },
      { label: '意见反馈', path: '/about/feedback' }
    ]
  }
]

export const features = {
  intro: '不用再为“连不上、进不去、延迟高”发愁。我们提供从局域网直连到公网端口映射的完整指引，复制房间地址即可邀请好友进入同一个世界。内置延迟检测与版本校验，进服前就能发现问题；新手也能在 3 分钟内完成全部设置，把时间留给建造和冒险。',
  tags: ['局域网直连', '端口映射向导', '一键复制地址', '延迟检测'],
  demos: [
    { image: img('scene-1'), title: '主城全景', desc: '千人同屏 · 主城大厅' },
    { image: img('scene-2'), title: '生存基地', desc: '从零开荒 · 玩家自建家园' },
    { image: img('scene-3'), title: '红石机关城', desc: '全自动农场 · 红石黑科技' }
  ],
  news: [
    { date: '11-18', title: '1.21 版本更新前瞻：全新生物群系曝光' },
    { date: '11-17', title: '周末联机活动：三人成队赢限定皮肤' },
    { date: '11-16', title: '光影材质包排行：这 5 款让画面焕然一新' },
    { date: '11-15', title: '服务器反作弊系统升级公告' },
    { date: '11-14', title: '玩家投稿：我的空中花园建造日记' }
  ]
}

export const scenes = [
  { title: '主城大厅', desc: '千人同屏，交易与组队枢纽', image: img('scene-1') },
  { title: '生存基地', desc: '从零开荒，搭起第一间木屋', image: img('scene-2') },
  { title: '红石机关城', desc: '自动农场与复杂机械乐园', image: img('scene-3') },
  { title: '末地要塞', desc: '末影龙决战现场实录', image: img('scene-4') },
  { title: '天空之城', desc: '云层之上的空岛建筑群', image: img('scene-5') },
  { title: '地下矿洞', desc: '深岩层中的稀有矿脉', image: img('scene-6') },
  { title: '村民集市', desc: '最热闹的玩家交易街', image: img('scene-7') },
  { title: '主题乐园', desc: '跑酷、解谜与小游戏地图', image: img('scene-8') }
]

export const streamers = [
  { name: '方块老K', bio: '八年建筑党，擅长复刻现实地标，直播间常驻教学。', avatar: img('avatar-1'), live: true },
  { name: '钻石小明', bio: '极限生存挑战者，零装备通关末影龙的第一人。', avatar: img('avatar-2'), live: true },
  { name: '红石阿姨', bio: '红石机械大佬，把自动农场做成了一门艺术。', avatar: img('avatar-3'), live: false },
  { name: '末影阿飞', bio: '小游戏区人气主播，跑酷记录保持者，笑声比操作更出名。', avatar: img('avatar-4'), live: false }
]

export const newsTabs = [
  {
    label: '联机技巧专区',
    image: img('news-1'),
    articles: [
      { title: '三步完成局域网联机，和室友秒进同一个世界', date: '2026-11-16', author: '方块老K', summary: '从版本一致到房间开放，手把手带你避开关联机最常见的坑。' },
      { title: '端口映射不再难：路由器设置图文详解', date: '2026-11-14', author: '网络小助手', summary: '主流路由器后台截图演示，一次配置，以后联机不用反复折腾。' },
      { title: '正版账号与离线登录的区别，一次讲清楚', date: '2026-11-12', author: '管理员', summary: '正版验证、皮肤同步与服务器准入规则，新手最容易混淆的三件事。' },
      { title: '联机延迟高？这 6 个设置帮你降到 20ms', date: '2026-11-10', author: '钻石小明', summary: '从内网带宽到游戏内视距，逐项排查卡顿来源。' }
    ]
  },
  {
    label: '服务器评测专区',
    image: img('news-2'),
    articles: [
      { title: '百人生存服深度评测：肝度与福利的平衡', date: '2026-11-17', author: '评测组', summary: '连续游玩 30 小时，从新手保护期一路测到后期资源体系。' },
      { title: '空岛服经济系统实测：三天毕业可行吗', date: '2026-11-15', author: '钻石小明', summary: '记录市场物价与产出效率，给想入坑的玩家一份参考。' },
      { title: '建筑服权限与地块机制对比', date: '2026-11-13', author: '方块老K', summary: '对比五家热门建筑服的创世规则，找到最适合你的那一个。' },
      { title: '小游戏服反作弊体验报告', date: '2026-11-11', author: '评测组', summary: '玩家视角实测作弊拦截率与误判情况。' }
    ]
  },
  {
    label: '模组资源专区',
    image: img('news-3'),
    articles: [
      { title: '5 款必装优化模组，低配电脑也能 60 帧', date: '2026-11-18', author: '模组菌', summary: '帧数提升实测，兼顾画质与流畅度的搭配方案。' },
      { title: '沉浸式地形模组推荐：地貌更加真实', date: '2026-11-16', author: '模组菌', summary: '山脉、河流与群系重做，让探索重新变得有趣。' },
      { title: '新手友好整合包：安装即玩不折腾', date: '2026-11-14', author: '红石阿姨', summary: '一键启动器配置全解析，附常见问题排查清单。' },
      { title: '材质包周榜：像素风也能很精致', date: '2026-11-12', author: '编辑部', summary: '本周下载量最高的五款材质包，风格与适配版本一览。' }
    ]
  }
]

const topicNames = ['新人开荒指南', '建筑大赛', '服务器测评', '模组整合包', '红石教程', '主播挑战赛', '生存日记', '玩家故事']
const topicCounts = ['12 篇教程', '8 个作品', '16 篇评测', '24 个整合包', '10 篇教程', '6 场挑战', '30 篇日记', '18 个故事']

export const topics = topicNames.map((title, index) => ({
  title,
  count: topicCounts[index],
  image: img(`scene-${(index % 8) + 1}`)
}))
