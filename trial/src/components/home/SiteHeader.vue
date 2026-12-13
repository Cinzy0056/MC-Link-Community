<template>
  <header class="hero">
    <el-carousel
      ref="carousel"
      class="hero-carousel"
      height="600px"
      :interval="6000"
      trigger="click"
      arrow="hover"
      indicator-position="none"
      @change="activeIndex = $event"
    >
      <el-carousel-item v-for="slide in resolvedSlides" :key="slide.id">
        <div class="hero-slide" :style="{ backgroundImage: `url(${slide.image})` }">
          <div class="hero-shade"></div>
          <div class="hero-caption">
            <span class="hero-kicker animate__animated animate__fadeInDown">MC-LINK · 联机与服务器社区</span>
            <h1 class="animate__animated animate__fadeInUp" style="animation-delay: 0.12s">{{ slide.title }}</h1>
            <p class="animate__animated animate__fadeInUp" style="animation-delay: 0.22s">{{ slide.subtitle }}</p>
            <el-button
              class="mc-btn hero-cta animate__animated animate__fadeInUp"
              style="animation-delay: 0.32s"
              type="primary"
              @click="goTo(slide.id)"
            >
              {{ slide.cta }} <i class="el-icon-right"></i>
            </el-button>
          </div>
        </div>
      </el-carousel-item>
    </el-carousel>

    <div class="hero-indicators" aria-label="轮播图手动切换">
      <button
        v-for="(slide, index) in resolvedSlides"
        :key="slide.id"
        :class="['hero-dot', { active: activeIndex === index }]"
        :aria-label="`切换到第 ${index + 1} 张`"
        @click="selectSlide(index)"
      >
        <span>0{{ index + 1 }}</span>
      </button>
    </div>

    <div :class="['nav-shell', { 'is-solid': solid }]">
      <div class="nav-inner mc-container">
        <div class="brand animate__animated animate__fadeInDown" style="animation-delay: 0.05s">
          <span class="brand-cube">M</span>
          <span class="brand-name">MC-LINK</span>
        </div>

        <el-menu
          class="nav-menu"
          mode="horizontal"
          router
          text-color="#ffffff"
          active-text-color="#ffffff"
          :default-active="menuActive"
          @select="handleSelect"
        >
          <el-menu-item index="/" class="nav-enter animate__animated animate__fadeInDown" style="animation-delay: 0.15s">
            首页
          </el-menu-item>
          <el-submenu
            v-for="(group, index) in navGroups"
            :key="group.title"
            :index="`group-${index}`"
            popper-class="mc-menu-popper"
            class="nav-enter animate__animated animate__fadeInDown"
            :style="{ animationDelay: `${0.25 + index * 0.1}s` }"
          >
            <template slot="title">{{ group.title }}</template>
            <el-menu-item v-for="child in group.children" :key="child.path + child.label" :index="child.path">
              {{ child.label }}
            </el-menu-item>
          </el-submenu>
        </el-menu>

        <el-button
          class="mc-btn nav-cta animate__animated animate__fadeInRight"
          style="animation-delay: 0.65s"
          size="small"
          @click="goTo(2)"
        >
          <i class="el-icon-headset"></i> 找主播开黑
        </el-button>
      </div>
    </div>
  </header>
</template>

<script>
import { banners, navGroups } from '@/data/home'
import { store } from '@/store'

export default {
  name: 'SiteHeader',
  props: {
    slides: { type: Array, default: null },
    activeMenu: { type: String, default: '' },
    contentAnchor: { type: String, default: '' }
  },
  data() {
    return {
      navGroups,
      activeIndex: 0,
      solid: false,
      ticking: false
    }
  },
  computed: {
    resolvedSlides() {
      const apiBanners = store.bootstrap && store.bootstrap.home && store.bootstrap.home.banners
      return this.slides || apiBanners || banners
    },
    menuActive() {
      return this.activeMenu || this.$route.path
    }
  },
  mounted() {
    this.onScroll()
    window.addEventListener('scroll', this.onScroll, { passive: true })
    window.addEventListener('keydown', this.onKeydown)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.onScroll)
    window.removeEventListener('keydown', this.onKeydown)
  },
  methods: {
    onScroll() {
      if (this.ticking) return
      this.ticking = true
      window.requestAnimationFrame(() => {
        this.solid = window.scrollY > 60
        this.ticking = false
      })
    },
    onKeydown(event) {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return
      if (event.key === 'ArrowRight') this.$refs.carousel.next()
      if (event.key === 'ArrowLeft') this.$refs.carousel.prev()
    },
    selectSlide(index) {
      this.$refs.carousel.setActiveItem(index)
    },
    goTo(id) {
      if (this.contentAnchor) {
        const target = document.getElementById(this.contentAnchor)
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
      const target = { 1: 'server-demo', 2: 'streamer-team', 3: 'news-zone' }[id]
      const element = document.getElementById(target)
      if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    },
    handleSelect(index) {
      if (index === '/') window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
}
</script>

<style scoped>
.hero { position: relative; }

.hero-carousel { width: 100%; }
.hero-carousel :deep(.el-carousel__container) { height: 600px; }

.hero-slide {
  width: 100%;
  height: 600px;
  background-position: center;
  background-size: cover;
  position: relative;
}

.hero-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, rgba(9, 59, 58, 0.78) 0%, rgba(9, 59, 58, 0.35) 52%, transparent 100%),
    linear-gradient(0deg, rgba(9, 59, 58, 0.65), transparent 45%);
}

.hero-caption {
  position: absolute;
  left: 10%;
  bottom: 120px;
  max-width: 640px;
  color: #ffffff;
  text-align: left;
}

.hero-kicker {
  display: inline-block;
  padding: 5px 12px;
  margin-bottom: 16px;
  border-left: 4px solid var(--grass);
  background: rgba(11, 92, 87, 0.6);
  font-size: 13px;
  letter-spacing: 3px;
}

.hero-caption h1 {
  margin: 0;
  font-size: 48px;
  line-height: 58px;
  letter-spacing: 4px;
  text-shadow: 4px 4px 0 rgba(11, 92, 87, 0.75);
}

.hero-caption p {
  margin: 18px 0 26px;
  font-size: 20px;
  line-height: 32px;
  color: rgba(255, 255, 255, 0.92);
}

.hero-cta { padding: 12px 26px; font-size: 15px; }

.hero-indicators {
  position: absolute;
  left: 10%;
  bottom: 46px;
  z-index: 12;
  display: flex;
  gap: 10px;
}

.hero-dot {
  width: 54px;
  height: 32px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  background: rgba(11, 92, 87, 0.45);
  color: rgba(255, 255, 255, 0.8);
  font-size: 13px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.25s ease;
}

.hero-dot:hover { border-color: #ffffff; transform: translateY(-3px); }

.hero-dot.active {
  background: var(--mc-cyan);
  border-color: #ffffff;
  color: #ffffff;
  box-shadow: 3px 3px 0 var(--mc-deep);
}

.nav-shell {
  position: absolute;
  top: 0;
  left: 50%;
  z-index: 100;
  width: 80%;
  height: 60px;
  transform: translateX(-50%);
  background: rgba(23, 163, 152, 0.7);
  border-bottom: 2px solid rgba(255, 255, 255, 0.4);
  transition: width 0.3s ease, background-color 0.3s ease, left 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}

.nav-shell.is-solid {
  position: fixed;
  left: 0;
  width: 100%;
  transform: none;
  background: var(--mc-deep);
  border-bottom: 2px solid var(--mc-cyan);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.28);
}

.nav-inner {
  width: 100%;
  max-width: none;
  height: 60px;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 10px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 0 0 auto;
  color: #ffffff;
}

.brand-cube {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  background: var(--mc-deep);
  border: 2px solid #ffffff;
  box-shadow: 3px 3px 0 rgba(255, 255, 255, 0.4);
  font-weight: 800;
}

.brand-name { font-size: 18px; font-weight: 800; letter-spacing: 2px; }

.nav-menu {
  flex: 1;
  height: 60px;
  background: transparent !important;
  border-bottom: 0 !important;
}

.nav-menu :deep(.el-menu-item),
.nav-menu :deep(.el-submenu__title) {
  height: 60px;
  line-height: 60px;
  border-bottom: 0 !important;
  font-size: 14px;
  font-weight: 600;
}

.nav-menu :deep(.el-menu-item:hover),
.nav-menu :deep(.el-submenu__title:hover) { background: rgba(255, 255, 255, 0.16) !important; }

.nav-menu :deep(.el-menu-item.is-active) { background: rgba(255, 255, 255, 0.2) !important; }

.nav-cta { flex: 0 0 auto; }

@media (max-width: 991px) {
  .hero-slide, .hero-carousel :deep(.el-carousel__container) { height: 600px; }
  .hero-caption { left: 6%; bottom: 130px; max-width: 88%; }
  .hero-caption h1 { font-size: 34px; line-height: 44px; }
  .hero-caption p { font-size: 15px; line-height: 24px; }
  .hero-indicators { left: 6%; }
  .nav-shell { width: 100%; }
  .brand-name, .nav-cta { display: none; }
}
</style>
