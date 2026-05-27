<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios' // 引入 axios

// 当前选中的分类
const activeCategory = ref('food')
// 用来存放从后端拿到的数据
const healthData = ref([])
// 加一个加载状态，数据没回来前可以显示“加载中...”
const isLoading = ref(true)

// 封装一个从后端获取数据的方法
const fetchHealthData = async (category) => {
  isLoading.value = true
  try {
    // 请求后端接口，带上分类参数
    const response = await axios.get(`http://localhost:3000/api/health?category=${category}`)
    // 把后端返回的数据赋值给 healthData
    healthData.value = response.data.data
  } catch (error) {
    console.error('获取数据失败:', error)
  } finally {
    isLoading.value = false
  }
}

// 页面刚加载时，先获取一次默认分类（food）的数据
onMounted(() => {
  fetchHealthData(activeCategory.value)
})

// 切换分类时，重新调用接口获取新数据
const switchCategory = (category) => {
  activeCategory.value = category
  fetchHealthData(category)
}

// 计算属性保持不变，用来在模板里渲染数据
const filteredData = computed(() => {
  return healthData.value
})

// 动态边框颜色的方法也保持不变
const getBorderColor = (category) => {
  const colors = {
    food: '#4a6c5a',    
    sugar: '#4a6c8a',   
    firstaid: '#c94c4c' 
  }
  return colors[category] || '#4a6c5a'
}
</script>

    <template>
  <div class="page">
    <h2>👴👵 爸妈健康指南</h2>
    <p class="subtitle">药食同源 · 关注血糖 · 中式急救</p>
    
    <!-- 分类导航按钮保持不变 -->
    <div class="category-nav">
      <button :class="['nav-btn', { active: activeCategory === 'food' }]" @click="switchCategory('food')">🌿 药食同源</button>
      <button :class="['nav-btn', { active: activeCategory === 'sugar' }]" @click="switchCategory('sugar')">📊 血糖知识</button>
      <button :class="['nav-btn', { active: activeCategory === 'firstaid' }]" @click="switchCategory('firstaid')">🚑 中式急救</button>
    </div>

    <!-- 内容展示区：加上加载状态的判断 -->
    <div class="content-list">
      <div v-if="isLoading" class="loading-tip">顺应自然，数据加载中...</div>
      
      <template v-else>
        <div v-for="item in filteredData" :key="item.id" class="card" :style="{ borderLeftColor: getBorderColor(item.category) }">
          <h3>{{ item.title }}</h3>
          <p>{{ item.desc }}</p>
        </div>
        <div v-if="filteredData.length === 0" class="empty-tip">
          暂无相关内容，顺应自然，敬请期待...
        </div>
      </template>
    </div>

    <router-link to="/" class="back-link">⬅ 返回首页</router-link>
  </div>
</template>


<style scoped>
.page { padding: 30px 20px; max-width: 700px; margin: 0 auto; text-align: center; }
.subtitle { color: #666; margin-bottom: 30px; font-size: 16px; }

/* 分类导航样式 */
.category-nav { display: flex; justify-content: center; gap: 15px; margin-bottom: 30px; flex-wrap: wrap; }
.nav-btn {
  padding: 10px 20px;
  border: 1px solid #4a6c5a;
  background: transparent;
  color: #4a6c5a;
  border-radius: 25px;
  cursor: pointer;
  font-size: 16px;
  font-family: inherit;
  transition: all 0.3s;
}
.nav-btn:hover { background: #e8f0eb; }
.nav-btn.active { background: #4a6c5a; color: #fff; box-shadow: 0 4px 10px rgba(74, 108, 90, 0.3); }

/* 内容卡片样式 */
.content-list { text-align: left; }
.card {
  background: #fff;
  padding: 20px;
  margin-bottom: 15px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  border-left: 5px solid #4a6c5a;
}
.card h3 { margin: 0 0 10px; color: #333; }
.card p { margin: 0; color: #555; line-height: 1.8; }
.empty-tip { text-align: center; color: #999; padding: 20px; }

.back-link { display: inline-block; margin-top: 30px; color: #4a6c5a; text-decoration: none; }
</style>