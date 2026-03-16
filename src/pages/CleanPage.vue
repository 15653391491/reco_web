<script lang="ts" setup xmlns="http://www.w3.org/1999/html">
/**
 * 模版识别界面
 * @description 根据模板识别
 */

import {Files} from "@element-plus/icons-vue";
import RecoRange from "@/components/comp/recoRange/RecoRange.vue";
import {onMounted, ref} from "vue";
import {ElMessage, UploadFile} from "element-plus";
import JSZip from "jszip";
import {RangeInfoListItem, useCanvasTools} from "@/scripts/useCanvasTools.ts";
import {useWebSocket} from "@/scripts/useWebsocket.ts";
import {MinSub} from "@/scripts/dictionary.ts";

// --- 加载模型 ---

// 当前模型
const curr_model = ref<string>()

/**
 * 加载模型
 * @param file
 */
async function handleLoadModel(file: UploadFile) {
  const zip = new JSZip()
  const zipContent = await zip.loadAsync(file.raw)
  for (let fileName of Object.keys(zipContent.files)) {
    const fileObj = zipContent.files[fileName]
    if (fileName.endsWith(".json")) {
      const jsonText = await fileObj.async("text")
      loadJson(jsonText)
    }
  }
}

interface SubValue {
  row: number,
  value: string
}

interface Labels {
  field: string,
  value: string | SubValue[],
  fieldName: string,
  minSub: MinSub
}

// 标签
const labels = ref([])
// 识别结果
const recognizeResult = ref<Labels[]>([])

/**
 * 加载json
 * @param jsonStr
 */
function loadJson(jsonStr: string) {
  const jsonData = JSON.parse(jsonStr)
  curr_model.value = jsonData.name
  labels.value = jsonData.data.data
  const rangeInfoList: RangeInfoListItem[] = labels.value.map(label => {
    return label.rangeInfo
  })
  recoRange.value.loadRangeList(rangeInfoList)
}

// --- 识别 ---
// 识别loading
const recoLoading = ref(false)

// 识别区域组件
const recoRange = ref()


// 当前页面
const curr_Image = ref<HTMLImageElement>()

/**
 * 上传图片
 * @param file
 */
function handleUploadImage(file: UploadFile) {
  if (curr_model.value) {
    const imgUrl = URL.createObjectURL(file.raw)
    const img = new Image()
    img.onload = () => {
      recoRange.value.loadImage(img)
      URL.revokeObjectURL(imgUrl)
      curr_Image.value = img
    }
    img.src = imgUrl
  } else {
    ElMessage.warning("请先加载模型")
  }
}

const {imgToBase64} = useCanvasTools()

/**
 * 识别
 */
function recognize() {
  if (curr_Image.value) {
    const scale = recoRange.value.scale
    const imgBase64 = imgToBase64(curr_Image.value)
    const data = {
      imgBase64,
      labels: labels.value,
      scale
    }
    recoLoading.value = true
    send(JSON.stringify(data))
  } else {
    ElMessage.warning("请上传图片")
  }
}

// --- 连接websocket ---
const {connect, send, isConnected} = useWebSocket()
onMounted(() => {
  reConnect()
})

/**
 * 重新连接
 */
function reConnect() {
  connect((event) => {
    recoLoading.value = false
    recognizeResult.value = JSON.parse(event.data as string)
  }, () => {
    ElMessage.warning("已断开")
  }, "ws://127.0.0.1:1213")
}
</script>

<template>
  <div class="page flex flex-col">
    <!--  选择模板 start  -->
    <div class="choose-model flex flex-row justify-end mb-10">
      <span class="mr-5">{{ curr_model }}</span>
      <el-tag v-if="isConnected" class="mr-5" type="success">连接中</el-tag>
      <el-button v-else class="mr-5 cursor-pointer" size="small" type="warning" @click="reConnect">重新连接</el-button>
      <el-upload
          :auto-upload="false"
          :on-change="handleLoadModel"
          :show-file-list="false"
          accept=".zip"
          action="#"
      >
        <template #trigger>
          <el-button size="small" type="primary">
            <template #icon>
              <el-icon>
                <files/>
              </el-icon>
            </template>
            <span>选择模板</span>
          </el-button>
        </template>
      </el-upload>
    </div>
    <!--  选择模板 end  -->
    <el-table class="mb-10">
      <el-table-column label="序列号"></el-table-column>
      <el-table-column label="包装袋类型"></el-table-column>
      <el-table-column label="净度纯度"></el-table-column>
      <el-table-column label="种子情况"></el-table-column>
      <el-table-column label="进一步处理"></el-table-column>
      <el-table-column label="清理方法"></el-table-column>
      <el-table-column label="清理人"></el-table-column>
      <el-table-column label="操作"></el-table-column>
    </el-table>
    <!--  底部区域 start  -->
    <div v-loading="recoLoading" class="bottom flex flex-row ">
      <!--   扫描区 start   -->
      <div class="sm flex flex-col mr-5">
        <!--    扫描区操作 start    -->
        <div class="mb-5 flex flex-row">
          <span class="label mr-10">扫描区</span>
          <el-upload
              :auto-upload="false"
              :on-change="handleUploadImage"
              :show-file-list="false"
              accept="image/*"
              action="#"
          >
            <template #trigger>
              <el-button class="mr-5" size="small" type="primary">上传图片</el-button>
            </template>
          </el-upload>
          <el-button size="small" type="primary" @click="recognize">识别</el-button>
        </div>
        <!--    扫描区操作 end    -->
        <reco-range ref="recoRange"/>
      </div>
      <!--   扫描区 end   -->
      <div class="flex flex-col">
        <div class="flex flex-col">
          <!--     扫描结果 start     -->
          <el-descriptions :column="3" border title="扫描结果">
            <el-descriptions-item
                v-for="(label, index) in recognizeResult"
                :key="index"
                :label="label.fieldName">
              <span v-if="label.minSub===MinSub.min">
              {{ label.value }}
              </span>
              <div v-else>
                <div v-for="row in label.value as SubValue[]" :key="row.row">
                  <span>{{ row.row + 1 }}</span>.<span> {{ row.value }}</span>
                  <br/>
                </div>
              </div>
            </el-descriptions-item>
          </el-descriptions>
          <!--     扫描结果 end     -->
        </div>
      </div>
    </div>
    <!--  底部区域 end  -->
  </div>
</template>

<style lang="scss" scoped>
.page {
  padding-top: 0.94rem;

  .choose-model {
    .default {
      .icon {
        width: 1rem;
        height: 1rem;
      }
    }
  }

  .table-head {
    font-family: Source Han Sans CN, sans-serif;

    .add-icon {
      width: 1rem;
      height: 1rem;
    }
  }

  .bottom {
    .sm {
      .label {
        font-family: Source Han Sans CN, sans-serif;
      }

      .range {
        width: 26.52rem;
        height: 18.75rem;
        background: rgba(196, 196, 196, 1);
      }
    }

    .result-item {
      .label {
        width: 4rem;
      }

      .input {
        width: 16.5rem;
      }
    }
  }
}
</style>
