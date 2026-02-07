<script setup lang="ts">
/**
 * 图片框选组件
 * @description 通过canvas实现
 */
import {ref} from "vue";
import {UploadFile} from "element-plus";
import {useCanvasTools} from "@/scripts/canvasTools";

// 画板
const canvas = ref()

const {drawRange,draw,currImg} = useCanvasTools(canvas)

// --- 上传 ---
/**
 * 上传图片并绘制
 * @param file
 */
function handleUpload(file: UploadFile) {
  // --- 创建图片 ---
  // drawImg(file.raw)
  const imgUrl = URL.createObjectURL(file.raw)
  const img = new Image()
  img.onload = () => {
    draw(img)
    URL.revokeObjectURL(imgUrl)
  }
  img.onerror = (err) => {
    console.error(err)
  }
  img.src = imgUrl
}

// const currImg = ref()
//
// /**
//  * 绘制图片
//  * @param img
//  */
// function draw(img: HTMLImageElement) {
//   const ctx = canvas.value.getContext("2d")
//   ctx.drawImage(img, 0, 0, canvas.value.width, canvas.value.height)
//   currImg.value = img
// }

// --- 框选 ---
const startX = ref(0)
const startY = ref(0)
const startRange = ref(false)

/**
 * 开始框选
 * @param event
 */
function handleMouseDown(event: MouseEvent) {
  if (startRange.value === false) {
    const {left, top} = canvas.value.getBoundingClientRect()
    const currentX = Math.abs(event.clientX - left)
    const currentY = Math.abs(event.clientY - top)
    startX.value = currentX
    startY.value = currentY
    startRange.value = true
  }
}

const rangeWidth = ref(0)
const rangeHeight = ref(0)
const rangeX = ref(0)
const rangeY = ref(0)

/**
 * 鼠标移动
 * @param event
 */
function handleMouseMove(event: MouseEvent) {
  if (startRange.value) {
    const ctx = canvas.value.getContext("2d")
    const {left, top} = canvas.value.getBoundingClientRect()
    const width = Math.abs(event.clientX - startX.value - left)
    const height = Math.abs(event.clientY - startY.value - top)
    ctx.clearRect(0, 0, canvas.value.width, canvas.value.height)
    // draw(currImg.value)
    drawRange({startX: startX.value, startY: startY.value, width, height})
    // --- 记录区域数据 ---
    rangeX.value = startX.value
    rangeY.value = startY.value
    rangeWidth.value = width
    rangeHeight.value = height
  }
}

/**
 * 鼠标抬起
 */
function handleMouseUp() {
  startRange.value = false
  console.log("range", {
    x: rangeX.value,
    y: rangeY.value,
    width: rangeWidth.value,
    height: rangeHeight.value,
  })
}

// --- 绘制函数 ---
</script>

<template>
  <div>
    <el-upload
      :auto-upload="false"
      action="#"
      accept="image/*"
      :show-file-list="false"
      :on-change="handleUpload">上传
    </el-upload>
    <canvas
      @mousemove="handleMouseMove"
      @mousedown="handleMouseDown"
      @mouseup="handleMouseUp"
      :width="800" :height="800" ref="canvas"></canvas>
  </div>
</template>

<style scoped lang="scss">

</style>
