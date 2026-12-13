const { defineConfig } = require('@vue/cli-service')

const API_TARGET = process.env.VUE_APP_API_BASE || 'http://localhost:5000'

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      '/api': {
        target: API_TARGET,
        changeOrigin: true,
        ws: false
      }
    }
  }
})
