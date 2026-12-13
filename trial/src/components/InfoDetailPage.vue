<template>
  <div class="info-page">
    <SiteHeader :slides="bannerSlides" :active-menu="$route.path" content-anchor="info-content" />

    <main id="info-content" class="info-main mc-container">
      <nav class="breadcrumb" aria-label="面包屑导航">
        <router-link to="/">首页</router-link>
        <i class="el-icon-arrow-right"></i>
        <span>{{ group.label }}</span>
        <i class="el-icon-arrow-right"></i>
        <span class="current">{{ page.title }}</span>
      </nav>

      <div :class="['info-columns', { reverse: reverseLayout }]">
        <section class="mc-card text-column" v-fade-in="0">
          <header class="detail-head">
            <span class="detail-badge">{{ page.category }}</span>
            <h2>{{ page.title }}</h2>
            <p>{{ page.lead }}</p>
          </header>

          <article
            v-for="(section, index) in page.sections"
            :key="section.heading"
            :class="['content-block', { 'figure-left': index % 2 === 1 }]"
          >
            <div class="block-text">
              <h3>{{ section.heading }}</h3>
              <p v-for="(paragraph, pIndex) in section.paragraphs" :key="pIndex">{{ paragraph }}</p>
              <div class="point-list">
                <span v-for="point in section.points" :key="point"><i class="el-icon-check"></i>{{ point }}</span>
              </div>
            </div>
            <figure class="inline-figure">
              <img :src="section.image" :alt="section.caption" loading="lazy" />
              <figcaption>{{ section.caption }}</figcaption>
            </figure>
          </article>

          <el-alert class="detail-note" title="社区提示" type="success" :closable="false" show-icon>
            内容由玩家社区整理，具体规则请以对应服务器或平台的公告为准。
          </el-alert>
        </section>

        <aside class="mc-card carousel-column" v-fade-in="160">
          <div class="aside-head">
            <h3>图文速览</h3>
            <span>点击切换 · {{ page.slides.length }} 张</span>
          </div>

          <el-carousel class="detail-carousel" height="340px" indicator-position="outside" arrow="always" trigger="click">
            <el-carousel-item v-for="slide in page.slides" :key="slide.title">
              <div class="carousel-slide" :style="{ backgroundImage: `url(${slide.image})` }">
                <div class="carousel-caption">
                  <strong>{{ slide.title }}</strong>
                  <span>{{ slide.desc }}</span>
                </div>
              </div>
            </el-carousel-item>
          </el-carousel>

          <div class="related-block">
            <h4>查看更多{{ group.label }}</h4>
            <router-link v-for="item in related" :key="item.slug" :to="`/${$route.meta.section}/${item.slug}`" class="related-link">
              <i class="el-icon-right"></i>{{ item.title }}
            </router-link>
          </div>
        </aside>
      </div>

      <div class="layout-toolbar">
        <el-button class="mc-btn" size="small" @click="reverseLayout = !reverseLayout">
          <i class="el-icon-sort"></i> {{ reverseLayout ? '恢复默认顺序' : '切换左右顺序' }}
        </el-button>
        <span>左右栏目可随时互换，适应不同阅读习惯</span>
      </div>
    </main>

    <SiteFooter />
  </div>
</template>

<script>
import SiteHeader from './home/SiteHeader.vue'
import SiteFooter from './home/SiteFooter.vue'
import { getInfoGroup, getInfoPage, infoBanners } from '@/data/infoPages'
import { store } from '@/store'

export default {
  name: 'InfoDetailPage',
  components: { SiteHeader, SiteFooter },
  data() {
    return { reverseLayout: false }
  },
  computed: {
    section() {
      return this.$route.meta.section
    },
    group() {
      return getInfoGroup(this.section)
    },
    sectionList() {
      return (store.bootstrap && store.bootstrap[this.section]) || this.group.items
    },
    page() {
      const slug = this.$route.params.slug
      return this.sectionList.find((item) => item.slug === slug) || getInfoPage(this.section, slug) || this.group.items[0]
    },
    bannerSlides() {
      return this.page.banners && this.page.banners.length
        ? this.page.banners
        : infoBanners(this.section, this.page)
    },
    related() {
      return this.sectionList.filter((item) => item.slug !== this.page.slug).slice(0, 3)
    }
  },
  watch: {
    '$route.params.slug'() {
      this.reverseLayout = false
    }
  }
}
</script>

<style scoped>
.info-main { padding: 60px 0 70px; }

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 26px;
  font-size: 13px;
  color: var(--text-2);
}
.breadcrumb a:hover { color: var(--mc-cyan); }
.breadcrumb .current { color: var(--mc-deep); font-weight: 700; }

.info-columns { display: flex; align-items: flex-start; gap: 24px; transition: all 0.35s ease; }
.info-columns.reverse { flex-direction: row-reverse; }

.text-column { flex: 0 0 62%; padding: 30px; min-width: 0; }
.carousel-column { flex: 1; padding: 24px; position: sticky; top: 80px; min-width: 0; }

.detail-head { position: relative; padding-bottom: 20px; border-bottom: 2px dashed var(--border); }
.detail-badge {
  display: inline-block;
  padding: 4px 10px;
  background: var(--mc-cyan);
  color: #ffffff;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  box-shadow: 3px 3px 0 var(--mc-deep);
}
.detail-head h2 { margin: 14px 0 10px; font-size: 30px; color: var(--mc-ink); letter-spacing: 2px; }
.detail-head p { margin: 0; font-size: 14px; line-height: 24px; color: var(--text-2); }

.content-block { display: flex; gap: 18px; align-items: flex-start; margin: 26px 0; }
.content-block.figure-left { flex-direction: row-reverse; }
.block-text { flex: 1; min-width: 0; }
.block-text h3 { margin: 0 0 10px; font-size: 18px; color: var(--mc-deep); }
.block-text p { margin: 0 0 10px; font-size: 14px; line-height: 22px; color: var(--text-2); text-align: justify; }

.point-list { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.point-list span {
  padding: 4px 9px;
  background: rgba(23, 163, 152, 0.09);
  border-left: 3px solid var(--mc-cyan);
  color: var(--mc-deep);
  font-size: 12px;
}

.inline-figure { flex: 0 0 170px; margin: 0; text-align: center; }
.inline-figure img {
  display: block;
  width: 100%;
  height: 116px;
  object-fit: cover;
  border: 1px solid var(--border);
  box-shadow: 0 2px 8px rgba(9, 74, 70, 0.12);
}
.inline-figure figcaption { margin-top: 6px; font-size: 11px; color: var(--text-2); line-height: 16px; }

.detail-note { margin-top: 24px; }

.aside-head { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 14px; }
.aside-head h3 { margin: 0; font-size: 19px; color: var(--mc-ink); }
.aside-head span { font-size: 11px; color: var(--text-2); }

.carousel-slide {
  height: 340px;
  background-position: center;
  background-size: cover;
  position: relative;
}
.carousel-caption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 12px 14px;
  background: linear-gradient(transparent, rgba(9, 59, 58, 0.92));
  color: #ffffff;
}
.carousel-caption strong { display: block; font-size: 16px; margin-bottom: 3px; }
.carousel-caption span { font-size: 12px; opacity: 0.9; }

.related-block { margin-top: 22px; padding-top: 16px; border-top: 1px dashed var(--border); }
.related-block h4 { margin: 0 0 10px; font-size: 15px; color: var(--mc-ink); }
.related-link {
  display: block;
  padding: 8px 10px;
  margin-bottom: 6px;
  background: var(--mint);
  border-left: 3px solid var(--mc-cyan);
  font-size: 13px;
  color: var(--text);
}
.related-link:hover { background: rgba(23, 163, 152, 0.14); color: var(--mc-deep); }

.layout-toolbar { display: flex; align-items: center; gap: 14px; margin-top: 26px; }
.layout-toolbar span { font-size: 12px; color: var(--text-2); }

@media (max-width: 991px) {
  .info-columns { flex-direction: column; }
  .info-columns.reverse { flex-direction: column-reverse; }
  .text-column, .carousel-column { flex: 1 1 100%; width: 100%; position: static; }
}

@media (max-width: 640px) {
  .text-column { padding: 20px 16px; }
  .content-block, .content-block.figure-left { flex-direction: column; }
  .inline-figure { flex: 1 1 100%; width: 100%; }
  .inline-figure img { height: 150px; }
  .detail-head h2 { font-size: 24px; }
}
</style>
