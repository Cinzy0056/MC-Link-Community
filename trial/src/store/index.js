import Vue from 'vue'

export const store = new Vue({
  data() {
    return {
      bootstrap: null,
      ready: false,
      error: null
    }
  }
})

const normalizeImages = (value) => {
  if (Array.isArray(value)) return value.map(normalizeImages)

  if (value && typeof value === 'object') {
    const result = {}
    Object.keys(value).forEach((key) => {
      result[key] = normalizeImages(value[key])
    })
    return result
  }

  if (typeof value === 'string' && value.indexOf('/assets/img/') === 0) {
    const fileName = value.split('/').pop()
    try {
      return require('@/assets/img/' + fileName)
    } catch (error) {
      return value
    }
  }

  return value
}

export const applyBootstrap = (data) => {
  store.bootstrap = normalizeImages(data)
  store.ready = true
  store.error = null
}

export const applyBootstrapError = (error) => {
  store.error = error && error.message ? error.message : '接口请求失败'
  store.ready = false
}
