const addVisibleClass = (el) => {
  el.classList.add('is-visible', 'animate__animated', 'animate__fadeInUp')
}

export const fadeIn = {
  inserted(el, binding) {
    const delay = Number(binding.value) || 0
    el.style.animationDelay = `${delay}ms`
    el.classList.add('reveal')

    if (!('IntersectionObserver' in window)) {
      addVisibleClass(el)
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          addVisibleClass(el)
          observer.unobserve(el)
        }
      })
    }, { threshold: 0.15 })

    observer.observe(el)
    el.__fadeInObserver = observer
  },
  unbind(el) {
    if (el.__fadeInObserver) {
      el.__fadeInObserver.disconnect()
      delete el.__fadeInObserver
    }
  }
}

export default fadeIn
