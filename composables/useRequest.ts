/*
 * @param url 请求地址
 * @param options 请求参数
 * @returns
 */

import type { UseFetchOptions } from '#app'

export const useRequest = async <T = any>(
  url: string,
  options?: UseFetchOptions<any>
) => {
  const { data, error } = await useFetch<any>(url, {
    baseURL: 'http://interview-api-t.itheima.net',
    headers: {
      Authorization: `Bearer ${getToken()}`
    },
    ...options
  })

  // 如果有错误，返回 Promise.reject 防止继续执行
  if (error.value) {
    return Promise.reject(error.value)
  }
  // 通过 as 断言数据类型
  return data.value.data as T
}
