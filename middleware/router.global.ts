const whiteList = ['/login', '/register']

// 定义一个全局的路由中间件
export default defineNuxtRouteMiddleware((to, from) => {
  // 如果访问的时 ‘/’ 重定向到'/article'
  if (to.path === '/') {
    return navigateTo('/article')
  }

  // 获取 token
  const token = getToken()
  if (!token && !whiteList.includes(to.path)) {
    return navigateTo('/login')
  }
})
