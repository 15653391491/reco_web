<script setup lang="ts">

import MenuBtn from "@/components/PageContain/comp/MenuBtn.vue";
</script>

<template>
  <el-container class="comp">
    <el-header>
      <div class="header flex flex-row justify-between">
        <div class="logo-con flex flex-col">
          <img src="../../assets/icon.png" alt="logo" class="logo"/>
          <span class="logo-title">分区识别测试</span>
        </div>
        <div class="flex flex-row">
          <menu-btn/>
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
  .logo-con {
    .logo {
      width: 4.72rem;
      height: 4.72rem;
    }
  }
}
</style>
