<script setup lang="ts">
/**
 * 模版识别界面
 * @description 根据模板识别
 */

import {Files} from "@element-plus/icons-vue";
import RecoRange from "@/components/comp/recoRange/RecoRange.vue";
import {onMounted, ref} from "vue";
import {UploadFile} from "element-plus";
import JSZip from "jszip";
import {RangeInfoListItem} from "@/scripts/canvasTools.ts";
import {useWebSocket} from "@/scripts/useWebsocket.ts";

// --- 加载模型 ---

// 当前模型
const curr_model = ref<string>("")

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

const labels = ref([])

/**
 * 加载json
 * @param jsonStr
 */
function loadJson(jsonStr: string) {
  const jsonData = JSON.parse(jsonStr)
  labels.value = jsonData.data.data
  curr_model.value = jsonData.name
  const rangeInfoList: RangeInfoListItem[] = labels.value.map(label => {
    return label.rangeInfo
  })
  recoRange.value.loadRangeList(rangeInfoList)
}

// --- 识别 ---
const recoRange = ref()

/**
 * 上传图片
 * @param file
 */
function handleUploadImage(file: UploadFile) {
  const imgUrl = URL.createObjectURL(file.raw)
  const img = new Image()
  img.onload = () => {
    recoRange.value.loadImage(img)
    URL.revokeObjectURL(imgUrl)
    send("发送成功")
  }
  img.src = imgUrl
}

// --- 连接websocket ---
const {connect, send} = useWebSocket()
onMounted(() => {
  connect(() => {
  }, () => {
  }, "ws://127.0.0.1:1213")
})
</script>

<template>
  <div class="page flex flex-col">
    <!--  选择模板 start  -->
    <div class="choose-model flex flex-row justify-end mb-10">
      <span class="mr-5">{{ curr_model }}</span>
      <el-upload
        :auto-upload="false"
        action="#"
        accept=".zip"
        :show-file-list="false"
        :on-change="handleLoadModel"
      >
        <template #trigger>
          <el-button size="small">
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
    <div class="bottom flex flex-row ">
      <!--   扫描区 start   -->
      <div class="sm flex flex-col mr-5">
        <span class="label mb-5">扫描区</span>
        <el-upload
          :auto-upload="false"
          action="#"
          accept="image/*"
          :show-file-list="false"
          :on-change="handleUploadImage"
        >
          <template #trigger>
            <reco-range ref="recoRange"/>
          </template>
        </el-upload>
      </div>
      <!--   扫描区 end   -->
      <div class="flex flex-col">
        <div class="flex flex-col">
          <!--     扫描结果 start     -->
          <el-descriptions title="扫描结果" :column="3" border>
            <el-descriptions-item v-for="(label, index) in labels" :key="index" :label="label.fieldName">
              1
            </el-descriptions-item>
          </el-descriptions>
          <!--     扫描结果 end     -->
        </div>
      </div>
    </div>
    <!--  底部区域 end  -->
  </div>
</template>

<style scoped lang="scss">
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
