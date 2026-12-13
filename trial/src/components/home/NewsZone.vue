<template>
  <section id="news-zone" class="mc-section news-zone" v-fade-in>
    <div class="mc-container">
      <h2 class="mc-section-title">
        资讯专区
        <span class="mc-section-sub">技巧 · 评测 · 资源，一站式攻略库</span>
      </h2>

      <el-tabs v-model="activeTab" class="news-tabs">
        <el-tab-pane v-for="tab in newsTabs" :key="tab.label" :label="tab.label" :name="tab.label">
          <div class="news-panel animate__animated animate__fadeIn">
            <div class="news-feature">
              <img :src="tab.image" :alt="tab.label" loading="lazy" />
              <span class="feature-badge">本期推荐</span>
            </div>
            <div class="news-right">
              <div class="article-list">
                <article v-for="article in tab.articles" :key="article.title" class="article-item">
                  <h4 class="mc-ellipsis">{{ article.title }}</h4>
                  <div class="article-meta">{{ article.date }} · {{ article.author }}</div>
                  <p>{{ article.summary }}</p>
                </article>
              </div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
    </div>
  </section>
</template>

<script>
import { newsTabs as localNewsTabs } from '@/data/home'
import { store } from '@/store'

export default {
  name: 'NewsZone',
  data() {
    return { activeTab: localNewsTabs[0].label }
  },
  computed: {
    newsTabs() {
      const apiHome = store.bootstrap && store.bootstrap.home
      return (apiHome && apiHome.newsTabs) || localNewsTabs
    }
  }
}
</script>

<style scoped>
.news-zone { background: rgba(23, 163, 152, 0.04); }
.news-tabs :deep(.el-tabs__header) { margin-bottom: 22px; }
.news-tabs :deep(.el-tabs__nav-wrap::after) { height: 2px; background-color: var(--border); }
.news-tabs :deep(.el-tabs__item) { height: 50px; line-height: 50px; font-size: 15px; }

.news-panel { display: flex; width: 100%; height: 400px; background: var(--surface); border: 1px solid var(--border); box-shadow: var(--shadow); }

.news-feature { position: relative; width: 40%; height: 100%; overflow: hidden; }
.news-feature img { width: 100%; height: 100%; object-fit: cover; display: block; }
.feature-badge {
  position: absolute;
  top: 18px;
  left: 0;
  padding: 6px 14px;
  background: var(--mc-cyan);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  box-shadow: 3px 3px 0 var(--mc-deep);
}

.news-right { width: 60%; display: flex; align-items: center; justify-content: center; }

.article-list {
  width: 100%;
  height: 300px;
  overflow-y: auto;
  padding: 4px 20px;
  text-align: center;
  border: 1px solid var(--border);
  box-shadow: var(--shadow);
  background: #ffffff;
}

.article-item { padding: 10px 0; border-bottom: 1px dashed var(--border); }
.article-item:last-child { border-bottom: 0; }
.article-item h4 { margin: 0 auto 4px; max-width: 10em; font-size: 14px; color: var(--mc-ink); }
.article-item:hover h4 { color: var(--mc-cyan); }
.article-meta { font-size: 11px; color: var(--mc-cyan); margin-bottom: 4px; }
.article-item p { margin: 0; font-size: 12px; line-height: 18px; color: var(--text-2); }

@media (max-width: 991px) {
  .news-panel { flex-direction: column; height: auto; }
  .news-feature { width: 100%; height: 220px; }
  .news-right { width: 100%; padding: 20px 0; }
  .article-list { width: 92%; }
}
</style>
