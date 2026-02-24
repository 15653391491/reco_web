<script setup lang="ts">
/**
 * 图片框选组件
 * @description 通过canvas实现
 */
import {ref} from "vue";
import {RangeInfo, useCanvasTools} from "@/scripts/canvasTools";
// --- 加载图片 ---
// 画板
const canvas = ref()

// 绘制矩形 绘制图片
const {drawRange, drawImg, currImg, scale} = useCanvasTools()

/**
 * 加载图片
 * @param img
 */
function loadImage(img: HTMLImageElement) {
  const ctx = canvas.value.getContext("2d");
  drawImg(img, ctx)
}

defineExpose({
  loadImage,
  getCurrImg
})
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
  if (!currImg.value) {
    return
  }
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
    const width = (event.clientX - startX.value - left)
    const height = (event.clientY - startY.value - top)
    const drawInfo: RangeInfo = {
      x: startX.value,
      y: startY.value,
      width,
      height
    }
    // --- 开始绘制框选区域 ---
    drawImg(currImg.value, ctx)
    drawRange(drawInfo, ctx)
    // --- 记录区域数据 ---
    rangeX.value = startX.value
    rangeY.value = startY.value
    rangeWidth.value = width
    rangeHeight.value = height
  }
}

const emit = defineEmits(["rangeUp"])

/**
 * 鼠标抬起
 */
function handleMouseUp() {
  const rangeInfo: RangeInfo = {
    x: rangeX.value,
    y: rangeY.value,
    width: rangeWidth.value,
    height: rangeHeight.value,
  }
  startRange.value = false
  emit("rangeUp", rangeInfo)
}

/**
 * 获取当前图片的base64格式
 */
function getCurrImg() {
  return canvas.value.toDataURL("image/png", 1);
}
</script>

<template>
  <div>
    <canvas
      @mousemove="handleMouseMove"
      @mousedown="handleMouseDown"
      @mouseup="handleMouseUp"
      :width="550" :height="400" ref="canvas"></canvas>
  </div>
</template>

<style scoped lang="scss">

</style>
