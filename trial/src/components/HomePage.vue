<template>
  <div class="home-page">
    <SiteHeader />

    <main>
      <CoreFeatures />
      <PromoBar />
      <SceneGallery />
      <StreamerTeam />
      <NewsZone />
      <TopicCarousel />
    </main>

    <SiteFooter />
  </div>
</template>

<script>
import SiteHeader from './home/SiteHeader.vue'
import CoreFeatures from './home/CoreFeatures.vue'
import PromoBar from './home/PromoBar.vue'
import SceneGallery from './home/SceneGallery.vue'
import StreamerTeam from './home/StreamerTeam.vue'
import NewsZone from './home/NewsZone.vue'
import TopicCarousel from './home/TopicCarousel.vue'
import SiteFooter from './home/SiteFooter.vue'

export default {
  name: 'HomePage',
  components: {
    SiteHeader,
    CoreFeatures,
    PromoBar,
    SceneGallery,
    StreamerTeam,
    NewsZone,
    TopicCarousel,
    SiteFooter
  }
}
</script>

<style scoped>
.home-page { min-height: 100vh; overflow: hidden; }
</style>
