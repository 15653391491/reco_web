<script lang="ts" setup>
import {ElMessage, UploadFile} from "element-plus";
import ImgBoard from "@/components/comp/imgBoard/ImgBoard.vue";
import {onMounted, ref} from "vue";
import {useWebSocket} from "@/scripts/useWebsocket.ts";
import ThingsTable from "@/components/tables/thingsTable/ThingsTable.vue";
import _ from "lodash"
import type {DetectResultItem, ThingsTableItem} from "@/scripts/modelTypes.ts";
import {useTools} from "@/scripts/useTools.ts";

const imgBoard = ref()

/**
 * 上传图片
 * @param file
 */
function uploadImg(file: UploadFile) {
  // --- 创建图片 ---
  const imgUrl = URL.createObjectURL(file.raw)
  const img = new Image()
  img.onload = () => {
    imgBoard.value.loadImage(img)
    URL.revokeObjectURL(imgUrl)
  }
  img.onerror = (err) => {
    console.error(err)
  }
  img.src = imgUrl
}

/**
 * 识别
 */
function reco() {
  if (isConnected.value) {
    const imgData = imgBoard.value.getImageData()
    const jsonData = {
      scale: 1,
      imgBase64: imgData,
      recoType: "2"
    }
    const sendMessage = JSON.stringify(jsonData)
    loading.value = true
    send(sendMessage)
  } else {
    ElMessage.warning("链接已断开")
  }
}

const {connect, send, isConnected, DEBUG} = useWebSocket()
const loading = ref(false)

function reConnect() {
  connect((event) => {
    const message = JSON.parse(event.data as string)
    processMessage(message)
  }, () => {
  }, "ws://127.0.0.1:1213")
}

const {generateId} = useTools()
const thingsTable = ref()

/**
 * 处理websocket发送来的信息
 * @param msg
 */
function processMessage(msg: DetectResultItem[]) {
  loading.value = false
  // 判断结果中有哪些分类
  const allClass = _.map(msg, "cls_name")
  const uniqueCLassName = _.uniq(_.compact(allClass))
  const result: ThingsTableItem[] = []
  uniqueCLassName.forEach((className) => {
    const itemNum = _.filter(msg, item => item.cls_name === className).length;
    result.push({
      actualNumber: itemNum,
      planNumber: 5,
      serialNumber: generateId("serial"),
      typeName: className,
      warehouseLocation: "默认"
    })
  })
  thingsTable.value.loadTableData(result)
}

onMounted(() => {
  DEBUG.value = false
  reConnect()
})
</script>

<template>
  <div class="page-con">
    <el-splitter>
      <el-splitter-panel :min="400" size="35%">
        <div class="flex flex-col p-5">
          <!--     识别操作区     -->
          <div class="flex flex-row justify-between">
            <span class="mr-5">扫描区</span>
            <el-form inline>
              <el-form-item>
                <el-tag v-if="isConnected" type="success">已连接</el-tag>
                <el-tag v-else type="warning">连接断开</el-tag>
              </el-form-item>
              <el-form-item>
                <el-button size="small" @click="reConnect">重新连接</el-button>
              </el-form-item>
              <el-form-item>
                <el-upload
                    :auto-upload="false"
                    :on-change="uploadImg"
                    :show-file-list="false"
                    accept="image/*"
                    action="#"
                >
                  <template #trigger>
                    <el-button size="small" type="primary">上传图片</el-button>
                  </template>
                </el-upload>
              </el-form-item>
              <el-form-item>
                <el-button size="small" type="primary" @click="reco">识别</el-button>
              </el-form-item>
            </el-form>
          </div>
          <div v-loading="loading">
            <img-board ref="imgBoard"/>
          </div>
        </div>
      </el-splitter-panel>
      <el-splitter-panel :min="500">
        <div class="flex flex-col p-5">
          <span>扫描结果</span>
        </div>
        <div v-loading="loading">
          <things-table ref="thingsTable"/>
        </div>
      </el-splitter-panel>
    </el-splitter>
  </div>
</template>

<style lang="scss" scoped>
.page-con {
  padding: 1rem;
}
</style>
