<script setup name="Layout">
import { RouterView } from 'vue-router'
import { RouterLink } from 'vue-router'
</script>

<template>
  <div>
    <h1>我是首页</h1>
    <RouterView />
    <RouterLink to="category">分类</RouterLink>
    <RouterLink to="">home首页</RouterLink>
  </div>
</template>

<style scoped>

</style>