<template>
  <div class="app-container">
    <!-- 全局导航栏 -->
    <nav class="global-nav">
      <router-link to="/">首页</router-link>
      <router-link to="/parents">爸妈健康</router-link>
      <router-link to="/baby">宝宝养育</router-link> <!-- 记得提前建好 Baby.vue 哦 -->
    </nav>

    <!-- 路由出口：页面内容显示在这里 -->
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<style>
body {
  margin: 0;
  font-family: "楷体", "KaiTi", "Microsoft YaHei", serif;
  background-color: #fcfcf7; /* 牙色背景 */
  color: #333;
}
.global-nav {
  background-color: #4a6c5a; /* 竹青色导航栏 */
  padding: 15px 0;
  text-align: center;
}
.global-nav a {
  color: #fff;
  text-decoration: none;
  margin: 0 20px;
  font-size: 18px;
  padding-bottom: 5px;
}
/* 路由激活时的样式（当前所在页面） */
.global-nav a.router-link-active {
  border-bottom: 2px solid #f0c987; /* 杏黄色下划线 */
  color: #f0c987;
}
.content {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}
</style>