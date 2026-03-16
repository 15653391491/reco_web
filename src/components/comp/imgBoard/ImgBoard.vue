<script lang="ts" setup>
import {ref} from "vue";
import {useCanvasTools} from "@/scripts/useCanvasTools.ts";

const canvas = ref<HTMLCanvasElement>()
const {drawImg, imgToBase64, currImg} = useCanvasTools()

/**
 * 绘制图片
 * @param img
 */
function loadImage(img: HTMLImageElement) {
  const ctx = canvas.value.getContext("2d");
  drawImg(img, ctx)
}

/**
 * 获取图片base64
 */
function getImageData() {
  return imgToBase64(currImg.value)
}

defineExpose({
  loadImage,
  getImageData,
})
</script>

<template>
  <div>
    <canvas ref="canvas"></canvas>
  </div>
</template>

<style lang="scss" scoped>

</style>