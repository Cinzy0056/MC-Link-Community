<template>
  <section class="promo-bar" v-fade-in>
    <div class="promo-inner mc-container">
      <span class="promo-tag">限时活动</span>
      <p class="promo-text">🎮 新服开荒季：注册即领钻石套装，前 100 名再送限定称号！</p>
      <el-button class="mc-btn promo-btn" size="mini" @click="dialogVisible = true">立即参与</el-button>
    </div>

    <el-dialog title="新服开荒季" :visible.sync="dialogVisible" width="440px" top="24vh">
      <div class="promo-dialog-body">
        <p>活动时间：2026-11-18 至 2026-11-30</p>
        <p>注册新账号并进入任意推荐服务器，即可领取钻石套装 ×1；前 100 名玩家额外获得限定称号「开荒先锋」。</p>
        <p class="promo-note">奖励将在进入服务器后通过游戏内邮件发放。</p>
      </div>
      <span slot="footer"><el-button type="primary" class="mc-btn" @click="dialogVisible = false">我知道了</el-button></span>
    </el-dialog>
  </section>
</template>

<script>
export default {
  name: 'PromoBar',
  data() {
    return { dialogVisible: false }
  }
}
</script>

<style scoped>
.promo-bar {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 50px;
  background-color: var(--mc-cyan);
  background-image: repeating-linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0, rgba(255, 255, 255, 0.08) 10px, transparent 10px, transparent 20px);
  border-top: 1px solid var(--mc-deep);
  border-bottom: 1px solid var(--mc-deep);
  color: #ffffff;
}

.promo-inner { height: 50px; display: flex; align-items: center; gap: 16px; }
.promo-tag { padding: 3px 8px; background: var(--mc-deep); font-size: 11px; font-weight: 700; letter-spacing: 1px; }
.promo-text { flex: 1; margin: 0; font-size: 15px; font-weight: 600; }
.promo-btn { background: #ffffff; color: var(--mc-deep); border-color: #ffffff; }
.promo-dialog-body p { margin: 8px 0; font-size: 14px; line-height: 22px; }
.promo-note { color: var(--text-2); font-size: 12px !important; }

@media (max-width: 767px) {
  .promo-text { font-size: 12px; }
  .promo-tag { display: none; }
}
</style>
