<script setup lang="ts">
/**
 * 图片框选组件
 * @description 通过canvas实现
 */
import {reactive, ref} from "vue";
import {UploadFile} from "element-plus";
import {RangeInfo, StyleInfo, useCanvasTools} from "@/scripts/canvasTools";

// 画板
const canvas = ref()

// 绘制矩形 绘制图片
const {drawRange, drawImg, currImg} = useCanvasTools()

// --- 上传 ---
/**
 * 上传图片并绘制
 * @param file
 */
function handleUpload(file: UploadFile) {
  // --- 创建图片 ---
  const imgUrl = URL.createObjectURL(file.raw)
  const img = new Image()
  const ctx = canvas.value.getContext("2d");
  img.onload = () => {
    drawImg(img, ctx)
    URL.revokeObjectURL(imgUrl)
  }
  img.onerror = (err) => {
    console.error(err)
  }
  img.src = imgUrl
}

// --- 框选 ---
// 起始x
const startX = ref(0)
// 起始y
const startY = ref(0)
//开始绘制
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

// 框选区域宽
const rangeWidth = ref(0)
// 框选区域高
const rangeHeight = ref(0)
// 框选区域x
const rangeX = ref(0)
// 框选区域y
const rangeY = ref(0)

/**
 * 鼠标移动
 * @param event
 */
function handleMouseMove(event: MouseEvent) {
  if (startRange.value) {
    const ctx = canvas.value.getContext("2d")
    // --- 计算线框位置宽高信息 ---
    const {left, top} = canvas.value.getBoundingClientRect()
    const width = event.clientX - startX.value - left
    const height = event.clientY - startY.value - top
    const drawInfo: RangeInfo = {
      x: startX.value,
      y: startY.value,
      width,
      height
    }
    // --- 开始绘制框选区域 ---
    ctx.clearRect(0, 0, canvas.value.width, canvas.value.height)
    drawImg(currImg.value, ctx)
    drawRange(drawInfo, ctx)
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
