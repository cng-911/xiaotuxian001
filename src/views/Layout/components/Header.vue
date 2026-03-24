<script setup>

import { RouterLink } from 'vue-router';
import { useCategoryStore } from '@/stores/category';

const usecategory=useCategoryStore()
</script>

<template>
    <div class="container">
        <div class="header">
    <RouterLink to="/" class="logo"></RouterLink>
    <ul class="menu">
        <li v-for="item in usecategory.categoryList" :key="item.id">
        <RouterLink :to="`/category/${item.id}`" active-class="active1" class="active">{{ item.name }}</RouterLink>
         </li>
    </ul>
    <div class="sou">
        <i class="iconfont icon-sousuo" ></i>
        <input type="search" placeholder="搜一搜" class="search">
    </div>

   <div class="gouwuche">
    <a href=""><i class="iconfont icon-gouwuchekong"></i></a>
    <span class="em">0</span>
    </div>

  </div>
    </div>

</template>

<style scoped lang="scss">

.header{
    width: 1240px;
    height: 132px;
    display: flex;
    align-items: center;
    background-color: azure;
    .logo{
        display: block;
        width: 195px;
        height: 132px;
        margin-left: 0;
        background-image: url(../../../assets/images/logo.png);
        background-repeat: no-repeat;
        background-position: center;
        background-size:contain;
    }
    .menu{
        flex: 1;
        max-width: 780px;
        height: 60px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin: 0 24px;
        padding: 0;
        list-style: none;
        li{
            min-width: 44px;
            text-align: center;
            .active{
                display: inline-block;
                height: 32px;
                line-height: 32px;
                text-decoration: none;
                font-size: 14px;
                color:#333;
                border-bottom: 2px solid transparent;
                &:hover{
                    color: #27ba9b;
                    border-bottom-color: #27ba9b;
                }
            }
            .active1{
                color:$xtxColor;
                border-bottom:1px solid $xtxColor;
            }

        }
    }
.sou{
    position: relative;
    width: 195px;
    height: 36px;
    display: flex;
    justify-content: center;
    align-items: center;
    i{
        position: absolute;
        left: 10px;
        top: 50%;
        transform: translateY(-50%);
        z-index: 1;
    }
    .search{
        position: absolute;
        left: 0;
        width:195px;
        height: 36px;
        line-height: 36px;
        padding-left: 40px;
        background-color:aliceblue;
        border: 1px solid #49a5e8;
        border-radius: 20px;
        transition:transform 0.2s ease,box-shadow 0.2s ease,boder 0.2s ease ;
        &:hover{
            transform: translateY(-2px);
            box-shadow:0 8px 20px #2d49d5;
            border: 2px solid #fa24de;
        }
    }

}
   .gouwuche{
    position: relative;
    width: 48px;
    height: 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    a{
       display: block;
       width: 22px;
       height: 22px;
       i{
        width: 22px;
        height: 22px;
       }
    }
    .em{
        display: inline-block;
        position: absolute;
        right: 0;
        top: 0;
        width: 20px;
        height: 15px;
        background-color: #ee8a39;
        border-radius: 50%;
        font-size: 10px;
        text-align: center;
        line-height: 15px;
        color: azure;

      }

   }
}
</style>
