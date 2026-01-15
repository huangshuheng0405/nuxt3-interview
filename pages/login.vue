<script setup lang="ts">
// 表单数据
const form = reactive({
  username: import.meta.env.DEV ? 'itheima' : '',
  password: import.meta.env.DEV ? '123456' : ''
})

// nuxt 服务器没有 localstorage  所以会出错
// console.log(111, localStorage)
// 表单提交
const onSubmit = async () => {
  // console.log(form)

  const res = await request({
    method: 'POST',
    url: '/h5/user/login',
    data: form
  })
  console.log(res)
  // 保存 token 不能使用 localStorage
  setToken(res.data.token)
  showSuccessToast('登录成功')
  navigateTo('/')
}
</script>

<template>
  <div class="login-page">
    <!-- 导航栏部分 -->
    <van-nav-bar title="面经登录" />

    <!-- 一旦form表单提交了，就会触发submit，可以在submit事件中
         根据拿到的表单提交信息，发送axios请求
     -->
    <van-form @submit="onSubmit">
      <!-- 输入框组件 -->
      <!-- \w 字母数字_   \d 数字0-9 -->
      <van-field
        v-model="form.username"
        name="username"
        label="用户名"
        placeholder="用户名"
        :rules="[
          { required: true, message: '请填写用户名' },
          { pattern: /^\w{5,}$/, message: '用户名至少包含5个字符' }
        ]"
      />
      <van-field
        v-model="form.password"
        type="password"
        name="password"
        label="密码"
        placeholder="密码"
        :rules="[
          { required: true, message: '请填写密码' },
          { pattern: /^\w{6,}$/, message: '密码至少包含6个字符' }
        ]"
      />
      <div style="margin: 16px">
        <van-button block type="primary" native-type="submit">提交</van-button>
      </div>
    </van-form>
    <NuxtLink class="link" to="/register">注册账号</NuxtLink>
  </div>
</template>

<style scoped>
.link {
  color: #069;
  font-size: 12px;
  padding-right: 20px;
  float: right;
}
</style>
