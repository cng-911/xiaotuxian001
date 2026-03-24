<script setup name="Layout">
import { RouterView } from 'vue-router'
import Nav from './components/Nav.vue'
import Footer from './components/Footer.vue'
import Header from './components/Header.vue'
import Fixed from './components/Fixed.vue'
import { useCategoryStore } from '@/stores/category';
import {onMounted} from 'vue'
const usecategory=useCategoryStore()
onMounted(()=>usecategory.CategoryAPI())

</script>

<template>
  <div class="layout">
    <Fixed/>
    <Nav/>
    <Header />
    <main class="layout-main">
      <!-- 解决路由缓存问题 -->
      <RouterView :key="$route.fullPath" />
    </main>
    <Footer />
  </div>
</template>

<style scoped lang="scss">
.layout {
  width: 100%;
}

.layout-main {
  width: 100%;
}
</style>