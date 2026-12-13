<template>
  <section class="mc-section topic-section">
    <div class="mc-container">
      <h2 class="mc-section-title">
        专题栏目
        <span class="mc-section-sub">精选合集，一次看个够</span>
        <span class="topic-arrows">
          <el-button size="mini" icon="el-icon-arrow-left" circle @click="$refs.carousel.prev()"></el-button>
          <el-button size="mini" icon="el-icon-arrow-right" circle @click="$refs.carousel.next()"></el-button>
        </span>
      </h2>

      <el-carousel ref="carousel" class="topic-carousel" height="100px" :interval="5000" indicator-position="none" arrow="never">
        <el-carousel-item v-for="(page, pageIndex) in pages" :key="pageIndex">
          <div class="topic-row">
            <article v-for="(topic, index) in page" :key="topic.title" class="mc-card topic-card" v-fade-in="pageIndex * 120 + index * 60">
              <img :src="topic.image" :alt="topic.title" loading="lazy" />
              <div class="topic-copy">
                <strong>{{ topic.title }}</strong>
                <span>{{ topic.count }}</span>
              </div>
            </article>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
  </section>
</template>

<script>
import { topics as localTopics } from '@/data/home'
import { store } from '@/store'

export default {
  name: 'TopicCarousel',
  computed: {
    topics() {
      const apiHome = store.bootstrap && store.bootstrap.home
      return (apiHome && apiHome.topics) || localTopics
    },
    pages() {
      return [this.topics.slice(0, 4), this.topics.slice(4, 8)]
    }
  }
}
</script>

<style scoped>
.topic-section { padding-top: 30px; padding-bottom: 60px; }
.topic-arrows { display: flex; gap: 6px; }
.topic-arrows .el-button { background: var(--mc-cyan); border-color: var(--mc-cyan); color: #ffffff; }

.topic-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; height: 100px; }

.topic-card {
  height: 100px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  padding: 10px 16px;
}

.topic-card img { width: 58px; height: 58px; object-fit: cover; border: 2px solid var(--mc-cyan); }
.topic-copy { text-align: center; }
.topic-copy strong { display: block; font-size: 14px; color: var(--mc-ink); white-space: nowrap; }
.topic-copy span { display: block; margin-top: 4px; font-size: 12px; color: var(--text-2); }
.topic-card:hover { border-color: var(--mc-cyan); }

@media (max-width: 991px) { .topic-row { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .topic-row { grid-template-columns: 1fr; } }
</style>
