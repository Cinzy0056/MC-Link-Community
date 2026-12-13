<template>
  <section id="streamer-team" class="mc-section team-section">
    <div class="mc-container">
      <h2 class="mc-section-title">
        知名主播团队
        <span class="mc-section-sub">每晚都在开荒，随时有人陪你玩</span>
      </h2>

      <div class="team-grid">
        <article v-for="(streamer, index) in streamers" :key="streamer.name" class="mc-card streamer-card" v-fade-in="index * 100">
          <div class="avatar-wrap">
            <img :src="streamer.avatar" :alt="streamer.name" loading="lazy" />
            <span v-if="streamer.live" class="live-badge"><i></i> 直播中</span>
            <span v-else class="live-badge offline"><i></i> 录播</span>
          </div>
          <h3>{{ streamer.name }}</h3>
          <p>{{ streamer.bio }}</p>
          <el-button class="mc-btn streamer-btn" type="primary" size="mini" plain>
            {{ streamer.live ? '进入直播间' : '观看回放' }}
          </el-button>
        </article>
      </div>
    </div>
  </section>
</template>

<script>
import { streamers as localStreamers } from '@/data/home'
import { store } from '@/store'

export default {
  name: 'StreamerTeam',
  computed: {
    streamers() {
      const apiHome = store.bootstrap && store.bootstrap.home
      return (apiHome && apiHome.streamers) || localStreamers
    }
  }
}
</script>

<style scoped>
.team-section { background: linear-gradient(180deg, transparent, rgba(23, 163, 152, 0.06), transparent); }
.team-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
.streamer-card { padding: 28px 18px 22px; text-align: center; }

.avatar-wrap { position: relative; width: 96px; margin: 0 auto 16px; }

.avatar-wrap img {
  display: block;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--mc-cyan);
  box-shadow: 0 0 0 4px rgba(23, 163, 152, 0.12);
}

.live-badge {
  position: absolute;
  bottom: -6px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  background: var(--grass);
  color: #ffffff;
  font-size: 11px;
  white-space: nowrap;
}

.live-badge i { width: 6px; height: 6px; border-radius: 50%; background: #ffffff; animation: blink 1.4s infinite; }
.live-badge.offline { background: var(--dirt); }
.live-badge.offline i { animation: none; opacity: 0.7; }

.streamer-card h3 { margin: 18px 0 8px; font-size: 17px; color: var(--mc-ink); }
.streamer-card p { min-height: 60px; margin: 0 0 14px; font-size: 12px; line-height: 20px; color: var(--text-2); }
.streamer-btn { width: 80%; }

@keyframes blink { 50% { opacity: 0.25; } }

@media (max-width: 991px) { .team-grid { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 600px) { .team-grid { grid-template-columns: 1fr; } }
</style>
