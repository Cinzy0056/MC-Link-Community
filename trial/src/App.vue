<template>
  <div id="app">
    <transition name="loader-fade">
      <div v-if="loading" class="page-loader">
        <div class="loader-cube">
          <span></span><span></span><span></span>
          <span></span><span></span><span></span>
          <span></span><span></span><span></span>
        </div>
        <p class="loader-text">MC-LINK · 正在加载方块世界</p>
        <div class="loader-bar"><i></i></div>
      </div>
    </transition>

    <router-view :key="$route.fullPath" class="animate__animated animate__fadeIn" />
  </div>
</template>

<script>
import { getBootstrap } from '@/api'
import { applyBootstrap, applyBootstrapError } from '@/store'

export default {
  name: 'App',
  data() {
    return { loading: true }
  },
  mounted() {
    const started = Date.now()
    getBootstrap()
      .then((data) => {
        if (data) applyBootstrap(data)
      })
      .catch((error) => applyBootstrapError(error))
      .then(() => {
        const rest = Math.max(0, 900 - (Date.now() - started))
        setTimeout(() => { this.loading = false }, rest)
      })
  }
}
</script>

<style scoped>
.page-loader {
  position: fixed;
  inset: 0;
  z-index: 3000;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 18px;
  background: linear-gradient(135deg, var(--mc-ink), var(--mc-deep) 60%, var(--mc-cyan));
}

.loader-cube {
  display: grid;
  grid-template-columns: repeat(3, 18px);
  gap: 5px;
  animation: loader-spin 2.4s linear infinite;
}

.loader-cube span {
  width: 18px;
  height: 18px;
  background: rgba(255, 255, 255, 0.25);
  animation: loader-pulse 1.2s ease-in-out infinite alternate;
}

.loader-cube span:nth-child(5) { background: #ffffff; animation-delay: 0.15s; }
.loader-cube span:nth-child(2),
.loader-cube span:nth-child(4),
.loader-cube span:nth-child(6),
.loader-cube span:nth-child(8) { animation-delay: 0.3s; }

.loader-text {
  margin: 0;
  color: #ffffff;
  font-size: 16px;
  letter-spacing: 4px;
}

.loader-bar {
  width: 220px;
  height: 6px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.22);
}

.loader-bar i {
  display: block;
  width: 40%;
  height: 100%;
  background: var(--grass);
  animation: loader-slide 1s ease-in-out infinite;
}

.loader-fade-leave-active { transition: opacity 0.5s ease; }
.loader-fade-leave-to { opacity: 0; }

@keyframes loader-spin { to { transform: rotate(360deg); } }
@keyframes loader-pulse { to { background: #ffffff; transform: scale(1.12); } }
@keyframes loader-slide { from { transform: translateX(-100%); } to { transform: translateX(350%); } }
</style>
