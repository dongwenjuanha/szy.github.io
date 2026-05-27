<script setup>
    import { ref } from 'vue'

// 这里可以放一些道家理念的金句
const quotes = ref([
  '人法地，地法天，天法道，道法自然。',
  '致虚极，守静笃。万物并作，吾以观复。',
  '无眼耳鼻舌身意，无色声香味触法。'
])
</script>

<template>
  <div class="home-container">
    <header class="hero">
      <h1>颐养 · 顺应自然</h1>
      <p class="subtitle">爸妈健康 | 宝宝养育 | 中式急救</p>
    </header>

    <section class="philosophy">
      <h2>🌿 道家理念</h2>
      <div class="quote-card" v-for="(quote, index) in quotes" :key="index">
        <p>“{{ quote }}”</p>
      </div>
    </section>

    <section class="nav-cards">
      <router-link to="/parents" class="nav-card parents">
        <h3>👴👵 爸妈健康</h3>
        <p>药食同源，关注血糖，中式急救</p>
      </router-link>
      <router-link to="/baby" class="nav-card baby">
        <h3>👶 宝宝养育</h3>
        <p>1-12个月中式养育与急救指南</p>
      </router-link>
    </section>
  </div>
</template>

<style scoped>
.home-container { padding: 40px 20px; max-width: 800px; margin: 0 auto; text-align: center; }
.hero { margin-bottom: 50px; }
.hero h1 { font-size: 36px; color: #4a6c5a; margin-bottom: 10px; letter-spacing: 2px; }
.subtitle { color: #888; font-size: 16px; }

.philosophy { margin-bottom: 50px; }
.philosophy h2 { color: #333; margin-bottom: 20px; }
.quote-card {
  background: #fff;
  padding: 20px;
  margin: 15px 0;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);
  font-style: italic;
  color: #555;
  border-left: 4px solid #d4af37; /* 金色边框，体现道家尊贵 */
}

.nav-cards { display: flex; gap: 20px; justify-content: center; flex-wrap: wrap; }
.nav-card {
  flex: 1;
  min-width: 250px;
  background: #fff;
  padding: 30px;
  border-radius: 15px;
  text-decoration: none;
  color: #333;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  transition: transform 0.3s, box-shadow 0.3s;
}
.nav-card:hover { transform: translateY(-5px); box-shadow: 0 8px 25px rgba(0,0,0,0.12); }
.parents { border-top: 5px solid #4a6c5a; }
.baby { border-top: 5px solid #e8a87c; }
.nav-card h3 { margin: 0 0 10px; }
.nav-card p { color: #666; font-size: 14px; margin: 0; }
</style>