//axios基础封装
import axios from 'axios'
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'
import { useUserStore } from '@/stores/user'
import {useRouter} from 'vue-router'
const httpInstance = axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 5000
})

//拦截器

// 添加请求拦截器
httpInstance.interceptors.request.use(function (config) {
  // 携带token
  const userStore = useUserStore()
  const token = userStore.userInfo.token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  // 在发送请求之前做些什么
  return config;
}, function (error) {
  // 对请求错误做些什么
  return Promise.reject(error);
});

// 添加响应拦截器
httpInstance.interceptors.response.use(function (response) {

  // 对响应数据做点什么
  return response;
}, function (error) {
  const userStore = useUserStore()

  const router = useRouter()
  // 对响应错误做点什么
  ElMessage.error(error.response.data.msg)
if (error.response.status===401) {
   userStore.clearUserStore()
    router.push('/login')
  }
  return Promise.reject(error);
});

export default httpInstance
