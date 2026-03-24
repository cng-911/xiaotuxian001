<script setup>
import { RouterLink } from 'vue-router';
import { useScroll } from '@vueuse/core';
import { useCategoryStore } from '@/stores/category';
const usecategory=useCategoryStore()
const {y} = useScroll(window)

</script>

<template>
  <div class="w" :class="{show: y > 78}">
    <div class="contain">
        <RouterLink class="logo" to="/"></RouterLink>
        <div class="main">
            <ul>
                <li v-for="item in usecategory.categoryList" :key="item.id">
                    <RouterLink :to="`/category/${item.id}`" class="router">{{ item.name }}</RouterLink>
                </li>
        </ul>
    </div>
        <div class="new">
        <ul>
            <li><RouterLink to="/" class="router1">品牌</RouterLink></li>
            <li><RouterLink to="/" class="router1">专题</RouterLink></li>
        </ul>
    </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
   .w{
    width:2032.8px;
    height: 132px;
    background-color: azure;
    position:fixed;
    top: 0;
    left: 0;
    z-index: 999;
    transform: translateY(-100%);
    opacity: 0;
    &.show{
        transition: transform  0.2s ease,opacity 0.3s ease;
        transform:none;
        opacity:1;
    }
    .contain{
        width: 1240px;
        height: 132px;
        margin: 0 auto;
        display:flex;
        justify-content: center;
        align-items: center;
        .logo{
            width: 195px;
            height: 132px;
            margin-left: 0;
            background-image: url(../../../assets/images/logo.png);
            background-repeat: no-repeat;
            background-position: center;
            background-size: contain;
        }
        .main{
            width: 820px;
            height: 30px;
            margin-left: 30px;
            ul{

                display: flex;
                flex-direction: row;
                flex-wrap: nowrap;
                align-items: center;
                justify-content: center;
                list-style: none;
            }
            li{
             width:82px;

             .router{
                font-size: 14px;
                height: 32px;
                width: 82px;
                line-height: 32px;
                text-align: center;
                color: #333;
                display:inline-block;
                border-bottom: 2px solid transparent;
                &:hover{
                    color: #27ba9b;
                    border-bottom-color: #27ba9b;
                }
             }
            }
        }
        .new{
            width: 220px;
            height: 132px;
            ul{
                height: 132px;
                display: flex;
                justify-content: center;
                align-items: center;
                list-style: none;
                li{
                    width: 110px;
                    height: 20px;
                    .router1{
                      display: inline-block;
                      height: 20px;
                      width: 110px;
                      line-height: 20px;
                      text-align: center;
                      font-size:14px;
                      border-bottom: 2px solid transparent;
                      &:hover{
                        color: #27ba9b;
                        border-bottom-color: #27ba9b;
                      }

                    }
                }
            }
        }
        }
    }


</style>
