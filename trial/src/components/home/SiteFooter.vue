<template>
  <footer id="site-footer" class="site-footer" v-fade-in>
    <div class="footer-inner mc-container">
      <div class="footer-brand">
        <span class="footer-logo">MC</span>
        <div>
          <strong>MC-LINK</strong>
          <small>我的世界联机与服务器社区</small>
        </div>
      </div>

      <div class="footer-col">
        <strong>联系我们</strong>
        <span>QQ 群 123456789</span>
        <span>service@mc-link.example</span>
      </div>

      <div class="footer-col">
        <strong>快速链接</strong>
        <a href="#server-demo">服务器推荐</a>
        <a href="#streamer-team">主播专区</a>
      </div>

      <div class="footer-col footer-action">
        <el-button class="mc-btn feedback-btn" size="small" @click="dialogVisible = true">
          <i class="el-icon-edit-outline"></i> 意见反馈
        </el-button>
      </div>

      <div class="footer-copy">© 2026 MC-LINK · 玩家社区演示项目，非官方站点</div>
    </div>

    <el-dialog title="意见反馈" :visible.sync="dialogVisible" width="460px" top="20vh">
      <el-form :model="form" label-width="76px">
        <el-form-item label="昵称"><el-input v-model="form.name" placeholder="怎么称呼你" /></el-form-item>
        <el-form-item label="联系方式"><el-input v-model="form.contact" placeholder="QQ 或邮箱" /></el-form-item>
        <el-form-item label="反馈类型">
          <el-select v-model="form.type" placeholder="请选择">
            <el-option label="联机问题" value="联机问题" />
            <el-option label="服务器建议" value="服务器建议" />
            <el-option label="内容投稿" value="内容投稿" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="form.content" type="textarea" :rows="3" placeholder="说说你的想法…" />
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" class="mc-btn" @click="submit">提交反馈</el-button>
      </span>
    </el-dialog>
  </footer>
</template>

<script>
export default {
  name: 'SiteFooter',
  data() {
    return {
      dialogVisible: false,
      form: { name: '', contact: '', type: '', content: '' }
    }
  },
  methods: {
    submit() {
      if (!this.form.content) {
        this.$message.warning('请先填写反馈内容')
        return
      }
      this.dialogVisible = false
      this.$message.success('反馈已收到，感谢你的建议！')
      this.form = { name: '', contact: '', type: '', content: '' }
    }
  }
}
</script>

<style scoped>
.site-footer {
  position: relative;
  z-index: 2;
  min-height: 100px;
  background: var(--mc-cyan);
  border-top: 2px solid var(--mc-deep);
  color: #ffffff;
}

.footer-inner {
  min-height: 100px;
  display: flex;
  align-items: center;
  gap: 24px;
}

.footer-brand { display: flex; align-items: center; gap: 10px; flex: 0 0 auto; }
.footer-brand strong { display: block; font-size: 17px; letter-spacing: 2px; }
.footer-brand small { display: block; font-size: 11px; opacity: 0.85; }

.footer-logo {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  background: var(--mc-deep);
  border: 2px solid #ffffff;
  box-shadow: 3px 3px 0 rgba(255, 255, 255, 0.45);
  font-weight: 800;
}

.footer-col {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 0 22px;
  border-left: 1px solid rgba(255, 255, 255, 0.35);
  font-size: 12px;
}

.footer-col strong { font-size: 13px; margin-bottom: 3px; }
.footer-col a:hover { text-decoration: underline; }
.footer-action { margin-left: auto; }
.feedback-btn { background: #ffffff; color: var(--mc-deep); border-color: #ffffff; }
.footer-copy { font-size: 11px; opacity: 0.85; max-width: 190px; line-height: 18px; }

@media (max-width: 991px) {
  .footer-inner { flex-wrap: wrap; justify-content: center; gap: 12px 22px; padding: 18px 0; text-align: center; }
  .footer-col { border-left: 0; padding: 0; }
  .footer-action { margin: 0; }
  .footer-copy { max-width: none; }
}
</style>
