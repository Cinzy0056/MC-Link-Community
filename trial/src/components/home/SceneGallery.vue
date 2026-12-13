<template>
  <section class="mc-section scene-section">
    <div class="mc-container">
      <h2 class="mc-section-title">
        游戏场景展示
        <span class="mc-section-sub">从主城到末地，每一处都值得探索</span>
      </h2>

      <div class="scene-grid">
        <article v-for="(scene, index) in scenes" :key="scene.title" class="mc-card scene-card" v-fade-in="index * 80">
          <div class="scene-image"><img :src="scene.image" :alt="scene.title" loading="lazy" /></div>
          <h3>{{ scene.title }}</h3>
          <p>{{ scene.desc }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
import { scenes as localScenes } from '@/data/home'
import { store } from '@/store'

export default {
  name: 'SceneGallery',
  computed: {
    scenes() {
      const apiHome = store.bootstrap && store.bootstrap.home
      return (apiHome && apiHome.scenes) || localScenes
    }
  }
}
</script>

<style scoped>
.scene-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.scene-card { padding: 12px; text-align: center; }

.scene-image {
  height: 180px;
  overflow: hidden;
  background: var(--mint);
}

.scene-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.35s ease;
}

.scene-card:hover .scene-image img { transform: scale(1.06); }
.scene-card h3 { margin: 14px 0 6px; font-size: 16px; color: var(--mc-ink); }
.scene-card p { margin: 0 0 6px; font-size: 12px; color: var(--text-2); }

@media (max-width: 1199px) { .scene-grid { grid-template-columns: repeat(3, 1fr); } }
@media (max-width: 991px) { .scene-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .scene-grid { grid-template-columns: 1fr; } }
</style>
