<script setup lang="ts">

import MenuBtn from "@/components/layout/pageContain/comp/MenuBtn.vue";
import MarkIcon from "@/assets/img_1.png"
import SetIcon from "@/assets/img_2.png"
import ExitIcon from "@/assets/img_3.png"
import CleanIcon from "@/assets/img.png"
import {useRouter} from "vue-router";
import {useUserStore} from "@/store";

const router = useRouter()

/**
 * 路由跳转
 * @param url
 */
function jumpTo(url: string) {
  router.push(url)
}
const userStore = useUserStore()
/**
 * 退出
 */
function exit() {
  userStore.logout()
  router.push("/login")
}
</script>

<template>
  <el-container class="comp">
    <el-header>
      <div class="header flex flex-row justify-between">
        <div class="logo-con flex flex-row align-center">
          <img src="@/assets/icon.png" alt="logo" class="logo mr-10"/>
          <span class="logo-title mr-10">分区识别测试</span>
          <span>{{ userStore.userInfo.name}}</span>
        </div>
        <div class="flex flex-row align-center">
          <menu-btn @click="jumpTo('/clean')" :icon="CleanIcon" label="分区识别"/>
          <menu-btn @click="jumpTo('/settings')" :icon="SetIcon" label="分区模板"/>
          <menu-btn @click="jumpTo('/mark')" :icon="MarkIcon" label="物品识别"/>
          <menu-btn @click="exit" :icon="ExitIcon" label="退出"/>
        </div>
      </div>
    </el-header>
    <el-main>
      <slot></slot>
    </el-main>
  </el-container>
</template>

<style lang="scss" scoped>
.header {
  padding: .25rem;
  border-bottom: 1px solid #eee;

  .logo-con {
    .logo {
      width: 4.72rem;
      height: 4.72rem;
    }

    .logo-title {
      font-size: 2.72rem;
      color: rgba(47, 142, 206, 1);
      padding-bottom: .75rem;
    }
  }
}
</style>
