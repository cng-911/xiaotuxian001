import { defineStore } from 'pinia'
import { LoginAPI } from '@/apis/user'
import { ref } from 'vue'

export const useUserStore = defineStore('useUserStore', () => {
  // 定义管理用户的数据
  const userInfo = ref({})
  // 定义获取接口数据的action函数
  const getUserInfo = async ({ account, password }) => {
    const res = await LoginAPI({ account, password })
    userInfo.value = res.data.result
  }
  const clearUserStore = () => {
       userInfo.value={}
    }
  // 把数据和方法return出去
  return { userInfo, getUserInfo,clearUserStore }
}, {
  persist: true,
})
