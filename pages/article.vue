<script setup lang="ts">
import type { ArticleItem } from '~/types/article'

const list = ref<ArticleItem[]>([])

// 分页查询参数
const pageParams = ref({
  pageSize: 10,
  current: 1,
  sorter: 'weight_desc'
})

const loading = ref(false)
const finished = ref(false)

// 获取列表
const getList = async () => {
  // axios 不会等服务器渲染完成 直接返回空页面 对 SEO 不友好
  // const res = await request({
  //   method: 'GET',
  //   url: '/admin/interview/query',
  //   headers: {
  //     Authorization: `Bearer ${getToken()}`
  //   }
  // })
  // list.value.push(...res.data.rows)
  // console.log(222)

  // 用useFetch 等服务器端渲染完成在返回页面
  // const res = await useFetch<any>('/admin/interview/query', {
  //   baseURL: 'http://interview-api-t.itheima.net',
  //   method: 'GET',
  //   headers: {
  //     Authorization: `Bearer ${getToken()}`
  //   }
  // })
  // // console.log(res.data.value.data.rows)
  // list.value.push(...res.data.value.data.rows)

  // useRequest 默认会监听 params 的变化，导致每次加载更多都会重新请求，这里设置 watch: false 禁用监听
  const res = await useRequest('/admin/interview/query', {
    params: pageParams,
    watch: false
  })
  console.log(res)
  list.value.push(...res.rows)

  // 加载状态结束
  loading.value = false

  // 页面累加
  pageParams.value.current++

  // 数据全部加载完成
  if (pageParams.value.current >= res.pageTotal) {
    finished.value = true
  }
}

getList()
</script>

<template>
  <NuxtLayout name="tabbar">
    <div class="article-page">
      <nav class="my-nav van-hairline--bottom">
        <a href="javascript:;">推荐</a>
        <a href="javascript:;">最新</a>
      </nav>
      <!-- vant 列表组件 -->
      <van-list
        v-model:loading="loading"
        :finished="finished"
        finished-text="没有更多了~"
        @load="getList"
      >
        <ArticleItem v-for="item in list" :key="item.id" :item="item" />
      </van-list>
    </div>
  </NuxtLayout>
</template>

<style lang="less" scoped>
.article-page {
  margin-bottom: 50px;
  margin-top: 44px;
  .my-nav {
    height: 44px;
    position: fixed;
    left: 0;
    top: 0;
    width: 100%;
    z-index: 999;
    background: #fff;
    display: flex;
    align-items: center;
    > a {
      color: #999;
      font-size: 14px;
      line-height: 44px;
      margin-left: 20px;
      position: relative;
      transition: all 0.3s;
      &::after {
        content: '';
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        bottom: 0;
        width: 0;
        height: 2px;
        background: #222;
        transition: all 0.3s;
      }
      &.active {
        color: #222;
        &::after {
          width: 14px;
        }
      }
    }
    .logo {
      flex: 1;
      display: flex;
      justify-content: flex-end;
      > img {
        width: 64px;
        height: 28px;
        display: block;
        margin-right: 10px;
      }
    }
  }
}
.article-item {
  .head {
    display: flex;
    img {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      overflow: hidden;
    }
    .con {
      flex: 1;
      overflow: hidden;
      padding-left: 10px;
      p {
        margin: 0;
        line-height: 1.5;
        &.title {
          width: 280px;
        }
        &.other {
          font-size: 10px;
          color: #999;
        }
      }
    }
  }
  .body {
    font-size: 14px;
    color: #666;
    line-height: 1.6;
    margin-top: 10px;
  }
  .foot {
    font-size: 12px;
    color: #999;
    margin-top: 10px;
  }
}
</style>
