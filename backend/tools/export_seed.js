const fs = require('fs')
const path = require('path')

const trialDataDir = path.resolve(__dirname, '..', '..', 'trial', 'src', 'data')
const outputFile = path.resolve(__dirname, '..', 'seed_data.json')

const loadDataModule = (fileName, exportNames) => {
  let code = fs.readFileSync(path.join(trialDataDir, fileName), 'utf8')
  code = code.replace(/^export const /gm, 'const ')
  code += `\nmodule.exports = { ${exportNames.join(', ')} }`

  const module = { exports: {} }
  const localRequire = (id) => {
    if (typeof id === 'string' && id.startsWith('@/assets/img/')) {
      return `/assets/img/${path.basename(id)}`
    }
    return require(id)
  }

  new Function('require', 'module', 'exports', code)(localRequire, module, module.exports)
  return module.exports
}

const home = loadDataModule('home.js', [
  'banners', 'navGroups', 'features', 'scenes', 'streamers', 'newsTabs', 'topics'
])
const tutorials = loadDataModule('tutorials.js', ['tutorials'])
const info = loadDataModule('infoPages.js', ['infoGroups'])

const withBanners = (item, groupLabel) => ({
  ...item,
  banners: [
    { id: 1, image: item.slides[0].image, title: item.title, subtitle: item.subtitle, cta: '开始阅读' },
    { id: 2, image: '/assets/img/scene-1.webp', title: `${groupLabel} · 社区精选`, subtitle: '由玩家整理，实测可用的一站式指南', cta: '查看更多内容' },
    { id: 3, image: '/assets/img/banner-3.webp', title: '和伙伴一起，把世界建起来', subtitle: '找到服务器、主播与攻略，随时开黑', cta: '返回首页' }
  ]
})

const seed = {
  home,
  tutorials: tutorials.tutorials.map((item) => withBanners(item, '联机教程')),
  server: info.infoGroups.server.items.map((item) => withBanners(item, '服务器推荐')),
  streamer: info.infoGroups.streamer.items.map((item) => withBanners(item, '主播专区')),
  about: info.infoGroups.about.items.map((item) => withBanners(item, '关于我们'))
}

fs.writeFileSync(outputFile, JSON.stringify(seed, null, 2), 'utf8')
console.log(`seed exported: ${outputFile}`)
