<script setup>
import { ref } from 'vue'
import axios from 'axios'

// 表单绑定的数据
const form = ref({
  category: 'food',
  title: '',
  desc: ''
})

const message = ref('') // 用来显示提交后的提示

// 提交数据到后端
const submitData = async () => {
  if (!form.value.title || !form.value.desc) {
    message.value = '⚠️ 标题和描述不能为空哦！'
    return
  }

  try {
    // 请求后端的 POST 接口，把数据发给 Node.js
    await axios.post('http://localhost:3000/api/health', form.value)
    message.value = '✅ 提交成功！数据已存入云端数据库！'
    // 清空输入框
    form.value.title = ''
    form.value.desc = ''
  } catch (error) {
    message.value = '❌ 提交失败，请检查后端服务是否开启。'
    console.error(error)
  }
}
</script>

<template>
  <div class="admin-page">
    <h2>📝 养生知识录入后台</h2>
    <p class="tip">在这里添加的数据，会直接存入你的 MongoDB 云端数据库</p>

    <div class="form-card">
      <div class="form-item">
        <label>分类：</label>
        <select v-model="form.category">
          <option value="food">🌿 药食同源</option>
          <option value="sugar">📊 血糖知识</option>
          <option value="firstaid">🚑 中式急救</option>
        </select>
      </div>

      <div class="form-item">
        <label>标题：</label>
        <input type="text" v-model="form.title" placeholder="例如：山药" />
      </div>

      <div class="form-item">
        <label>描述：</label>
        <textarea v-model="form.desc" rows="4" placeholder="例如：性平味甘，健脾益胃..."></textarea>
      </div>

      <button @click="submitData" class="submit-btn">提交到数据库</button>

      <p v-if="message" class="message">{{ message }}</p>
    </div>

    <router-link to="/" class="back-link">⬅ 返回首页</router-link>
  </div>
</template>

<style scoped>
.admin-page { max-width: 600px; margin: 40px auto; padding: 20px; text-align: center; }
.tip { color: #888; font-size: 14px; margin-bottom: 30px; }
.form-card { background: #fff; padding: 30px; border-radius: 15px; box-shadow: 0 4px 15px rgba(0,0,0,0.08); text-align: left; }
.form-item { margin-bottom: 20px; }
.form-item label { display: block; margin-bottom: 8px; font-weight: bold; color: #333; }
.form-item input, .form-item select, .form-item textarea {
  width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 8px; font-size: 14px; box-sizing: border-box;
}
.submit-btn {
  width: 100%; padding: 12px; background: #4a6c5a; color: #fff; border: none; border-radius: 8px; font-size: 16px; cursor: pointer;
}
.submit-btn:hover { background: #3a5a4a; }
.message { margin-top: 20px; color: #4a6c5a; font-weight: bold; text-align: center; }
.back-link { display: inline-block; margin-top: 20px; color: #666; text-decoration: none; }
</style>