<script setup lang="ts">
import CleanIcon from "@/assets/img.png"

const props = withDefaults(defineProps<{
  icon: string,
  label: string,
}>(), {
  icon: CleanIcon,
  label: "清理卡",
})

const emit = defineEmits(["click"])

/**
 * 跳转
 */
function click() {
  emit("click")
}
</script>

<template>
  <div @click="click" class="comp flex flex-col align-center cursor-pointer">
    <img :src="props.icon" alt="icon" class="icon"/>
    <span class="label">{{ props.label }}</span>
  </div>
</template>

<style lang="scss" scoped>
.comp {
  margin-right: 4rem;

  &:last-child {
    margin-right: 0;
  }

  .icon {
    width: 2.81rem;
    height: 2.81rem;
  }

  .label {
    font-size: 1.13rem;
    font-family: Source Han Sans CN, sans-serif;
  }
}
</style>
