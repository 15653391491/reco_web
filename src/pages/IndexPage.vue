<script setup lang="ts">
import {useRouter} from "vue-router";

const router=  useRouter()
function login(){
  router.push("/login")
}
</script>

<template>
  <div>
    <el-button type="primary" @click="login">111</el-button>
  </div>
</template>

<style scoped>

</style>
