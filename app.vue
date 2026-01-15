<script setup lang="ts">
useSeoMeta({
  // title: 'Home',
  titleTemplate: (title) => {
    return title
      ? `${title} - 黑马面经`
      : '黑马面经 - 找工作神器|笔试题库|面试经验'
  },
  description:
    '求职之前，先上黑马面经，就业找工作一站解决。全面提升求职竞争力，找到好工作，拿到好offer。',
  keywords: '黑马面经, 找工作神器, 笔试题库, 面试经验'
})
</script>

<template>
  <div>
    <!-- 相当于router-view -->
    <NuxtPage :keepalive="{ max: 10 }" />
  </div>
</template>

<style>
:root {
  --van-primary-color: #ff7d00 !important;
}
</style>
