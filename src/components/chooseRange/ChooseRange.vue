<script setup lang="ts">
import {ref} from "vue";
import {UploadFile} from "element-plus";

const canvas = ref()

// --- 上传 ---
/**
 * 上传图片并绘制
 * @param file
 */
function handleUpload(file: UploadFile) {
  // --- 创建图片 ---
  const imgUrl = URL.createObjectURL(file)
  const img = new Image()
  img.src = imgUrl
  img.onload = () => {
    drawImg(img)
    URL.revokeObjectURL(imgUrl)
  }
  return false
}

/**
 * 绘制图片
 * @param img
 */
function drawImg(img: HTMLImageElement) {
  const ctx = canvas.value.getContext("2d")
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

}
</script>

<template>
  <div>
    <el-upload action="#" accept="image/*" :before-upload="handleUpload">上传</el-upload>
    <canvas :width="300" :height="400" ref="canvas"></canvas>
  </div>
</template>

<style scoped lang="scss">

</style>
