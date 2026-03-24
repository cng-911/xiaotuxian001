// 把component全局注册
import GoodsItem from './GoodsItem.vue'
export const componentOut = {
  install(app) {
    app.component('xtxGoodsItem', GoodsItem)
  }
}
