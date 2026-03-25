import { defineStore } from 'pinia'
import { ref,computed } from 'vue'

export const useCartStore=defineStore('cartstore', () => {
  const cartList = ref([])
  // 添加购物车
  // 1. 先判断是否有相同的商品
  // 2. 如果有，就增加数量
  // 3. 如果没有，就添加到购物车
  const addCart = (goods) => {
    const item = cartList.value.find((item)=>goods.id===item.id)
    if (item) {
      item.count++
    }
    else {
     cartList.value.push(goods)
    }
  }
  // 删除购物车
  // 1. 先判断是否有相同的商品
  // 2. 如果有，就删除
  const delCart = (id) => {
    const idx=cartList.value.findIndex((item)=>id===item.id)
     cartList.value.splice(idx,1)
  }
const allCount =  computed(() => {
  return cartList.value.reduce((a,c)=>a+c.count,0)
})
const allPrice = computed(() => {
    return cartList.value.reduce((a,c)=>a+c.count*c.price,0)
})
  const isAll = computed(() => {
  return cartList.value.every((item)=>item.selected===true)
})
const Checkselected = (id,selected) => {
  const item=cartList.value.find((item)=>id===item.id)
  if (item) {
    item.selected=selected
  }
}
const checkAll=(selected)=>{
 cartList.value.forEach((item)=>item.selected=selected)
  }
  // 已选择数量
 const selectedCount = computed(() => {
    return cartList.value.filter((item)=>item.selected).reduce((a,c)=>a+c.count,0)
  })
//  已选择金额
 const selectedPrice = computed(() => {
    return cartList.value.filter((item)=>item.selected).reduce((a,c)=>a+c.count*c.price,0)
  })
  return { cartList, addCart, delCart,allCount,allPrice,Checkselected,checkAll,isAll,selectedCount,selectedPrice }
},

 {
    persist: true,
  })

