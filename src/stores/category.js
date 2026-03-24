import { defineStore } from "pinia";
import {getCateGoryAPI} from '../apis/layout'
import {ref} from 'vue'

export const useCategoryStore=defineStore('category',()=>{
   
    const categoryList=ref([])
    const CategoryAPI= async()=>{
         const res=await getCateGoryAPI()
         categoryList.value=res.data.result
    }
   
    return {categoryList,CategoryAPI}
})
