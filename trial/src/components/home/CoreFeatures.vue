<template>
  <section class="mc-section core-section">
    <div class="mc-container">
      <h2 class="mc-section-title">
        核心功能
        <span class="mc-section-sub">一键联机 · 优质服务器 · 圈内资讯</span>
      </h2>

      <div class="feature-grid">
        <article class="mc-card feature-card" v-fade-in="0">
          <span class="card-index">01</span>
          <h3>一键联机，随时开荒</h3>
          <p class="feature-intro">{{ features.intro }}</p>
          <div class="tag-list">
            <el-tag v-for="tag in features.tags" :key="tag" size="small" effect="plain" type="success">{{ tag }}</el-tag>
          </div>
          <el-button class="mc-btn feature-btn" type="primary" size="small" @click="scrollToNews">查看完整教程 <i class="el-icon-right"></i></el-button>
        </article>

        <article id="server-demo" class="mc-card feature-card demo-card" v-fade-in="120">
          <span class="card-index">02</span>
          <h3>服务器演示</h3>
          <el-carousel class="demo-carousel" height="240px" indicator-position="outside" :interval="5000">
            <el-carousel-item v-for="demo in features.demos" :key="demo.title">
              <div class="demo-slide" :style="{ backgroundImage: `url(${demo.image})` }">
                <div class="demo-caption"><strong>{{ demo.title }}</strong><span>{{ demo.desc }}</span></div>
              </div>
            </el-carousel-item>
          </el-carousel>
          <div class="demo-stats">在线 1,284 人 ｜ 延迟 28ms ｜ 推荐指数 ★★★★★</div>
        </article>

        <article class="mc-card feature-card news-card" v-fade-in="240">
          <span class="card-index">03</span>
          <div class="card-heading">
            <h3>游戏圈内资讯</h3>
            <a href="#news-zone">更多 &gt;</a>
          </div>
          <ul class="news-list">
            <li v-for="item in features.news" :key="item.title">
              <span class="news-date">{{ item.date }}</span>
              <span class="mc-ellipsis news-title">{{ item.title }}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
import { features as localFeatures } from '@/data/home'
import { store } from '@/store'

export default {
  name: 'CoreFeatures',
  computed: {
    features() {
      const apiHome = store.bootstrap && store.bootstrap.home
      return (apiHome && apiHome.features) || localFeatures
    }
  },
  methods: {
    scrollToNews() {
      const element = document.getElementById('news-zone')
      if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }
}
</script>

<style scoped>
.core-section { padding-top: 46px; padding-bottom: 46px; }

.feature-grid {
  display: grid;
  grid-template-columns: 3fr 4fr 3fr;
  gap: 24px;
  min-height: 400px;
}

.feature-card {
  position: relative;
  padding: 24px;
  min-width: 0;
  overflow: hidden;
}

.feature-card::after {
  content: "";
  position: absolute;
  right: -18px;
  bottom: -18px;
  width: 72px;
  height: 72px;
  background: rgba(23, 163, 152, 0.07);
  transform: rotate(45deg);
}

.card-index {
  position: absolute;
  top: 12px;
  right: 16px;
  font-size: 30px;
  font-weight: 800;
  color: rgba(23, 163, 152, 0.16);
}

.feature-card h3 { margin: 0 0 18px; font-size: 20px; color: var(--mc-ink); }

.feature-intro {
  margin: 0 0 18px;
  font-size: 14px;
  line-height: 20px;
  color: var(--text-2);
}

.tag-list { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 22px; }
.feature-btn { width: 100%; }

.demo-carousel { margin: 0 -8px; }
.demo-slide {
  height: 240px;
  margin: 0 8px;
  background-position: center;
  background-size: cover;
  position: relative;
}

.demo-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 10px 14px;
  background: linear-gradient(transparent, rgba(9, 59, 58, 0.9));
  color: #ffffff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}

.demo-stats {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px dashed var(--border);
  text-align: center;
  font-size: 13px;
  color: var(--mc-deep);
  font-weight: 600;
}

.card-heading { display: flex; justify-content: space-between; align-items: center; }
.card-heading h3 { margin-bottom: 14px; }
.card-heading a { font-size: 12px; color: var(--mc-cyan); margin-bottom: 14px; }

.news-list { list-style: none; padding: 0; margin: 0; }
.news-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 11px 0;
  border-bottom: 1px dashed var(--border);
}
.news-list li:last-child { border-bottom: 0; }
.news-date { flex: 0 0 auto; font-size: 12px; color: var(--mc-cyan); font-weight: 700; }
.news-title { font-size: 13px; color: var(--text); }
.news-list li:hover .news-title { color: var(--mc-deep); }

@media (max-width: 991px) {
  .feature-grid { grid-template-columns: 1fr; }
  .feature-card { min-height: auto; }
}
</style>
