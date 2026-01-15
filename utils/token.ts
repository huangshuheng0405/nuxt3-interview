const KEY = 'hmmj-token'

// useCookie 返回值是一个ref对象

// 获取
export const getToken = () => {
  return useCookie(KEY).value
}

/**
 * 设置 token
 * @param newToken 新的 token
 */
export const setToken = (newToken: string) => {
  // 设置 token，有效期 14 天
  useCookie(KEY, { maxAge: 60 * 60 * 24 * 14 }).value = newToken
}

// 删除
export const delToken = () => {
  useCookie(KEY).value = undefined
}
