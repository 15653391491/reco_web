<script setup lang="ts">
import {ref} from "vue";
import {RangeInfoListItem, useCanvasTools} from "@/scripts/useCanvasTools.ts";

/**
 * 识别区域
 * @description 加载图片后按照模板json切割图片发给后端进行识别然后返回结果
 */

// 画板
const canvas = ref()

const {drawRange, drawImg, currImg,scale} = useCanvasTools()

/**
 * 加载图片
 * @param image
 */
function loadImage(image: HTMLImageElement) {
  currImg.value = image
  reDraw()
}

/**
 * 重新绘制
 */
function reDraw() {
  const ctx = canvas.value.getContext("2d");
  if (currImg.value) {
    drawImg(currImg.value, ctx)
  }
  rangeList.value.forEach((range) => {
    drawRange(range, ctx)
  })
}

const rangeList = ref<RangeInfoListItem[]>([])

/**
 * 加载区域信息
 * @param rangeInfos
 */
function loadRangeList(rangeInfos: RangeInfoListItem[]) {
  rangeList.value = rangeInfos
  reDraw()
}


defineExpose({
  loadImage,
  loadRangeList,
  scale
})
</script>

<template>
  <div>
    <canvas
      :width="550" :height="400" ref="canvas"/>
  </div>
</template>

<style scoped lang="scss">

</style>
