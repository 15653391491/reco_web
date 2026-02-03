<script setup lang="ts">
import CleanIcon from "@/assets/img.png"
import {useRouter} from "vue-router";

const props = withDefaults(defineProps<{
  icon: string,
  label: string,
  url: string,
}>(), {
  icon: CleanIcon,
  label: "清理卡",
  url: "/clean"
})

const router = useRouter()

/**
 * 跳转
 */
function goto() {
  router.push({
    path: props.url
  })
}
</script>

<template>
  <div @click="goto" class="comp flex flex-col align-center">
    <img :src="props.icon" alt="icon" class="icon"/>
    <span class="label">{{ props.label }}</span>
  </div>
</template>

<style scoped>

</style>
