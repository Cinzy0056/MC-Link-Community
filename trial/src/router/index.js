import Vue from 'vue'
import VueRouter from 'vue-router'
import HomePage from '@/components/HomePage.vue'
import TutorialPage from '@/components/TutorialPage.vue'
import InfoDetailPage from '@/components/InfoDetailPage.vue'
import { getTutorial } from '@/data/tutorials'
import { getInfoGroup, getInfoPage } from '@/data/infoPages'

Vue.use(VueRouter)

const HOME_TITLE = 'MC-LINK｜我的世界联机与服务器社区'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: { title: HOME_TITLE }
  },
  {
    path: '/tutorial/:slug',
    name: 'tutorial',
    component: TutorialPage,
    meta: { requiresTutorial: true }
  },
  {
    path: '/server/:slug',
    name: 'server-detail',
    component: InfoDetailPage,
    meta: { section: 'server' }
  },
  {
    path: '/streamer/:slug',
    name: 'streamer-detail',
    component: InfoDetailPage,
    meta: { section: 'streamer' }
  },
  {
    path: '/about/:slug',
    name: 'about-detail',
    component: InfoDetailPage,
    meta: { section: 'about' }
  },
  {
    path: '*',
    redirect: '/'
  }
]

const router = new VueRouter({
  mode: 'hash',
  routes,
  scrollBehavior(to) {
    if (to.hash) return { selector: to.hash, behavior: 'smooth' }
    return { x: 0, y: 0 }
  }
})

router.beforeEach((to, from, next) => {
  if (to.meta.requiresTutorial && !getTutorial(to.params.slug)) {
    next('/tutorial/basics')
    return
  }

  if (to.meta.section) {
    const group = getInfoGroup(to.meta.section)
    if (!group || !getInfoPage(to.meta.section, to.params.slug)) {
      next(`/${to.meta.section}/${group ? group.defaultSlug : ''}`)
      return
    }
  }

  next()
})

router.afterEach((to) => {
  if (to.name === 'tutorial') {
    const tutorial = getTutorial(to.params.slug)
    document.title = tutorial ? `${tutorial.title}｜联机教程 - MC-LINK` : HOME_TITLE
    return
  }

  if (to.meta.section) {
    const page = getInfoPage(to.meta.section, to.params.slug)
    const group = getInfoGroup(to.meta.section)
    document.title = page && group ? `${page.title}｜${group.label} - MC-LINK` : HOME_TITLE
    return
  }

  document.title = HOME_TITLE
})

export default router
