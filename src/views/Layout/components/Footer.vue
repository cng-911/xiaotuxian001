<script setup>

</script>

<template>
    <div class="footer">
    <div class="foot1">
  <div class="container">
    <div class="f-top">
        <ul>
        <li><span><a href="">客服服务</a></span>
        <div class="t-left"><i class="iconfont icon-gouwuchekong"><p>在线客服</p></i></div><div class="t-right"><i class="iconfont icon-gouwuchekong"></i><p>问题反馈</p></div></li>
        <li><span><a href="">关注我们</a></span>
            <div class="t-left"><i class="iconfont icon-gouwuchekong"><p>公众号</p></i></div><div class="t-right"><i class="iconfont icon-gouwuchekong"></i><p>微博</p></div></li>
        <li><span><a href="">下载app</a></span>
            <div class="t-left"><img src="../../../assets/images/qrcode.jpg" alt=""></div><div class="t-right"><p>扫描二维码</p><p>立马下载APP</p></div></li>
        <li class="si1"><span><a href="">服务热线</a></span>
            <div class="si"><p class="p1">400-0000-000</p>
        <p class="p2">周一至周日 8:00-18:00</p></div>
    </li>
</ul></div> 
</div>
</div>
    <div class="fo1">
    <div class="f-bottom1">
            <ul class="f1">
            <li><span><a href="">价格亲民</a></span></li>
            <li><span><a href="">物流快捷</a></span></li>
            <li><span><a href="">品质新鲜</a></span></li>
        </ul>
    </div>
    </div>
    <div class="fo2">
        <div class="f-bottom2">
        <ul>
            <li><a href="">关于我们</a></li>
            <li><a href="">帮助中心</a></li>
            <li><a href="">售后服务</a></li>
            <li><a href="">配送与验收</a></li>
            <li><a href="">商务合作</a></li>
            <li><a href="">搜索推荐</a></li>
            <li><a href="">友情链接</a></li>
        </ul>
        <p>
            CopyRight@小兔鲜儿
        </p>
    </div>
    </div>
  </div>


</template>

<style scoped lang="scss">
.footer{
    width: 2032.8px;
    background-color: #3f30301f;
}
.foot1{
    width: 2032.8px;
    height: 290px;
    background-color: azure;
}
.fo2{
    width: 2032.8px;
    height: 290px;
    background-color:#231e1e23;
}
.s1{
    width: 100%;
    background-color: azure;
}
 .f-top{
    width: 1240px;
    height: 290px;
    margin: 0;
    padding: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    ul{
     width: 100%;
     height: 100%;
     display: flex;
     justify-content: center;
     align-items: center;
     li{
        width: 25%;
        height: 100%;
        display: grid;
        grid-template-columns: repeat(2, 92px);
        grid-auto-rows: min-content;
        justify-content: center;
        align-content: center;
        row-gap: 30px;
        column-gap: 10px;
        span{
            display: block;
            grid-column: 1 / -1;
            width: 100%;
            height: 60px;
            text-align: center;
            line-height: 60px;
            a{
                font-size:20px;
                font-weight: 900;
             }
        }
        div{
            width: 92px;
            height: 92px;
            border: 1px solid #000;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;

        }
        .t-left,.t-right{
           
            i{   
                display: inline-block;
                font-size: 45px;
            }
            p{
                width: 100%;
                height: 20px;
                line-height: 20px;
                font-size: 15px;
                text-align: center;
            }
           
        }
        
     }
  .si1{
    width: 25%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    .si{
            width: 100%;
            height:80px;
            line-height: 80px;
            text-align: center;
            border: 0;
            .p2{
              width: 100%;
              height: 30px;
              font-size: 12px;
              }
            .p1{
                width: 100%;
                height: 50px;
                font-size:20px;
                font-weight: 900;
            }
            

            }
        }
  }
    }
    .fo1{
        width: 2032.8px;
        height: 290px;
        background-color:#231e1e23;
        border-bottom: 1px solid #000;
    }
    
    .f-bottom1{
        width: 1240px;
        margin: 0 auto;
        ul{
              display: flex;
             justify-content: center;
             align-items: center;
        }
            li{
                 width: 33%;
                 height: 178px;
                 line-height: 178px;
                 text-align: center;
                 a{
                    font-size: 30px;
                    font-weight:900;
                 }
            }
            p{
                width: 2032.8px;
                height: 1px;
                background-color: #000;
            }
    }
    
    .f-bottom2{
        width: 1240px;
        margin: 0 auto;
        ul{
            width: 1240px;
            height:70px;
            display: flex;
            justify-content: center;
            align-items: flex-end;
            li{
                width: 100px;
                height: 20px;
                line-height: 20px;
                text-align: center;
                &:nth-child(-n+6){
                border-right: 1px solid #000;
                }
                a{
                    font-size: 16px;
                    color:aliceblue
                }
            }
        }
        p{
            width: 100%;
            height: 40px;
            line-height: 40px;
            font-size: 16px;
            text-align: center;

        }
    }
 
</style>
