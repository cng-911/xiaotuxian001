import { getBannerAPI } from '@/apis/home';
import {ref,onMounted} from 'vue'

export function useBanner(){
const bannerList=ref([])
const BannerAPI=async()=>{
    const res=await getBannerAPI(
      {
        params:{
          distributionSite:'2'
    }
  }
    )
    bannerList.value=res.data.result
}
onMounted(()=>{
    BannerAPI()
})
return {bannerList}
}