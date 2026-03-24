import {getCateGoryAPI} from '@/apis/category'
import {ref,onMounted} from 'vue'
// 通过useRoute来获取当前路由id
import {useRoute} from 'vue-router'


export function useCategory(){
    const cateGoryList=ref({})
// 接收
const route=useRoute()
const cateListAPI =async()=>{
   const res=await getCateGoryAPI(route.params.id)
   cateGoryList.value=res.data.result
}

onMounted(()=>{
  cateListAPI()
})

return {cateGoryList}
}