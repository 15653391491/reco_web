<script lang="ts" setup>
import {Refresh, CirclePlus, DocumentChecked, Files} from "@element-plus/icons-vue";
import ChooseRange from "@/components/comp/chooseRange/ChooseRange.vue";
import {UploadFile} from "element-plus";
import {ref} from "vue";
import ModelFieldTable from "@/components/tables/modelFieldTable/ModelFieldTable.vue";
import dayjs from "dayjs"
import {usePackageDownload, type BlobToZipItem} from "@/scripts/usePackageDownload.ts";
import JSZip from "jszip";
import {RangeInfoListItem, RangeInfo} from "@/scripts/useCanvasTools.ts";
import ModelInfoForm from "@/components/forms/ModelInfoForm.vue";
import type {ModelField} from "@/scripts/modelTypes.ts";

// 页面loading
const loading = ref<boolean>(false)

// --- 新增模板 ---

// 模板加载完成标识
const modelLoadedFlag = ref(false);

// 框选组件
const chooseRange = ref()

// 导出工具
const {createJsonBlob, createImageBlobFromImgElement, packBlobsToZip} = usePackageDownload()

/**
 * 新增模板
 * @param file
 */
function addModel(file: UploadFile) {
  modelLoadedFlag.value = false;
  // --- 创建图片 ---
  const imgUrl = URL.createObjectURL(file.raw)
  const img = new Image()
  img.onload = () => {
    chooseRange.value.loadImage(img)
    URL.revokeObjectURL(imgUrl)
    modelLoadedFlag.value = true
  }
  img.onerror = (err) => {
    console.error(err)
  }
  img.src = imgUrl
}

// 模板信息表单
const modelInfoForm = ref<ModelInfoForm>()

/**
 * 保存模板
 */
async function saveModel() {
  const validate = await modelInfoForm.value.validate()
  if (validate) {
    const data = modelFieldTable.value.getTableData()
    // 当前图片
    const currImg: HTMLImageElement = chooseRange.value.getCurrImg()
    const modelForm = modelInfoForm.value.modelForm
    const packageJson = {
      name: modelForm.name,
      code: modelForm.code,
      version: "1.0.0",
      createTime: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      data: {
        img: "cover.png",
        data
      },
    }
    // 打包模型
    await packageModel(packageJson, currImg)
  }
}

/**
 * 打包模型
 * @param json
 * @param img
 */
async function packageModel(json, img: HTMLImageElement) {
  loading.value = true
  // json打包
  const jsonBlob: Blob = createJsonBlob(json)
  // 图片打包
  const imgBlob: Blob = await createImageBlobFromImgElement(img, "png", 1.0)
  let blobList: BlobToZipItem[] = [
    {
      path: "/model.json",
      blob: jsonBlob,
      remark: "model.json"
    },
    {
      path: "/cover.png",
      blob: imgBlob,
      remark: "cover.png"
    }
  ];
  packBlobsToZip(blobList, {
    zipFileName: `${modelInfoForm.value.modelForm.name}-${new Date().getTime()}.zip`,
    enableLog: false,
    compressionLevel: 6
  })
      .finally(() => {
        loading.value = false
      })
}

// --- 添加字段 ---

// 提示开关
const tipVisiable = ref(false)

/**
 * 添加字段提示
 */
function addFieldTip() {
  tipVisiable.value = true
}

// 当前区域信息
const curr_rangeInfo = ref<RangeInfo>()

/**
 * 添加字段
 */
function addField(rangeData: RangeInfo) {
  if (modelLoadedFlag.value) {
    modelFieldTable.value.handleAdd(rangeData)
    curr_rangeInfo.value = rangeData
  }
}

// 字段列表表格
const modelFieldTable = ref()


//  --- 加载模板 ---
// 当前模型
const currModel = ref<UploadFile>()

/**
 * 加载模板
 * @param file
 */
async function loadModel(file: UploadFile) {
  currModel.value = file
  loading.value = true
  const zip = new JSZip()
  const zipContent = await zip.loadAsync(file.raw)
  for (let fileName of Object.keys(zipContent.files)) {
    const fileObj = zipContent.files[fileName]
    if (fileName.endsWith(".json")) {
      const jsonText = await fileObj.async("text")
      loadFormData(jsonText)
    } else if (fileName.endsWith(".png")) {
      const arrayBuffer = await fileObj.async("arraybuffer")
      loadCoverData(arrayBuffer)
    }
  }
  loading.value = false
}

/**
 * 加载模版json
 * @param jsonText
 */
function loadFormData(jsonText: string) {
  const jsonData = JSON.parse(jsonText)
  modelInfoForm.value.modelForm.name = jsonData.name
  modelInfoForm.value.modelForm.code = jsonData.code
  const tableData = jsonData.data.data

  modelFieldTable.value.loadTableData(tableData)
  const rangeInfoList: RangeInfoListItem[] = tableData.map(item => {
    return item.rangeInfo
  })
  chooseRange.value.loadRangeInfo(rangeInfoList)
}

/**
 * 加载图片信息
 * @param imgData
 */
function loadCoverData(imgData: ArrayBuffer) {
  const blob = new Blob([imgData], {type: "image/png"})
  const blobUrl = URL.createObjectURL(blob)
  const imgEl = new Image()
  imgEl.src = blobUrl
  imgEl.alt = ""
  imgEl.onload = () => {
    chooseRange.value.loadImageFromModel(imgEl)
    URL.revokeObjectURL(blobUrl)
    modelLoadedFlag.value = true
    handleModelFieldChange(currModelFieldList.value)
  }
}

/**
 * 重新加载模型
 */
function reloadModel() {
  loadModel(currModel.value)
}

// --- 删除联动 ---
/**
 * 删除字段
 * @param info
 */
function handleDelField(info: ModelField) {
  chooseRange.value.delRange(info.rangeInfo.id)
}

/**
 * 处理新增失败
 * @param fieldLength
 */
function handleFailed(fieldLength: number) {
  const rangeInfoListLength = chooseRange.value.getRangeInfoListLength()
  if (fieldLength !== rangeInfoListLength) {
    chooseRange.value.handleFailed()
  }
  handleModelFieldChange(currModelFieldList.value)
}

// 当前模型字段
const currModelFieldList = ref<ModelField[]>([])

/**
 * 添加模型字段
 * @param modelFieldList
 */
function handleModelFieldChange(modelFieldList: ModelField[]) {
  chooseRange.value.drawOffsetRangeFromModelField(modelFieldList)
  currModelFieldList.value = modelFieldList
}

/**
 * 字段变化
 * @param modelFieldList
 */
function handleChange(modelFieldList: ModelField[]) {
  chooseRange.value.reDraw()
  handleModelFieldChange(modelFieldList)
}
</script>

<template>
  <div class="page flex flex-col">
    <!--  操作区域 start  -->
    <el-form inline>
      <!--   选择模板 start   -->
      <el-form-item>
        <el-upload
            :auto-upload="false"
            :on-change="loadModel"
            :show-file-list="false"
            accept=".zip"
            action="#"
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
      </el-form-item>
      <!--   选择模板 end   -->
      <!--   重载模板 start   -->
      <el-form-item>
        <el-button size="small" @click="reloadModel">
          <template #icon>
            <el-icon>
              <refresh/>
            </el-icon>
          </template>
          <span>重载模板</span>
        </el-button>
      </el-form-item>
      <!--   重载模板 end   -->
      <el-form-item>
        <el-upload
            :auto-upload="false"
            :on-change="addModel"
            :show-file-list="false"
            accept="image/*"
            action="#"
        >
          <template #trigger>
            <el-button size="small">
              <template #icon>
                <el-icon>
                  <circle-plus/>
                </el-icon>
              </template>
              <span>新增模板</span>
            </el-button>
          </template>
        </el-upload>
      </el-form-item>
      <el-form-item>
        <el-button size="small" @click="saveModel">
          <template #icon>
            <el-icon>
              <document-checked/>
            </el-icon>
          </template>
          <span>保存模板</span>
        </el-button>
      </el-form-item>
    </el-form>
    <!--  操作区域 end  -->
    <el-splitter>
      <!--   左侧模板 start   -->
      <el-splitter-panel :min="500" size="35%">
        <div v-loading="loading" class="left flex flex-col">
          <span class="mb-5">模板样式</span>
          <model-info-form ref="modelInfoForm"/>
          <choose-range ref="chooseRange" @range-up="addField"/>
        </div>
      </el-splitter-panel>
      <!--   左侧模板 end   -->
      <!--   右侧字段 start   -->
      <el-splitter-panel :min="500">
        <div v-loading="loading" class="right flex flex-col">
          <!--     字段列表 start     -->
          <div class="flex flex-row align-center justify-between mb-10">
            <span>字段列表</span>
            <el-button size="small" type="primary" @click="addFieldTip">添加字段</el-button>
          </div>
          <model-field-table
              ref="modelFieldTable"
              class="mb-10"
              @change="handleChange"
              @close="handleFailed"
              @del="handleDelField"
              @init="handleModelFieldChange"/>
          <!--     字段列表 end     -->
          <div class="flex flex-row align-center justify-between mb-10">
            <span>区域列表</span>
            <el-button size="small" type="primary">添加区域</el-button>
          </div>
          <el-table>
            <el-table-column label="区域"></el-table-column>
            <el-table-column label="名称"></el-table-column>
            <el-table-column label="取值"></el-table-column>
            <el-table-column label="操作"></el-table-column>
          </el-table>
        </div>
      </el-splitter-panel>
      <!--   右侧字段 end   -->
    </el-splitter>
    <!--  引导 start  -->
    <el-tour v-model="tipVisiable">
      <el-tour-step :target="chooseRange.$el" description="从此处框选字段区域" title="添加字段">
      </el-tour-step>
    </el-tour>
    <!--  引导 end  -->
  </div>
</template>
<style scoped>
.page {
  --el-color-primary-light-3: rgba(48, 19, 51, 1);
}
</style>
<style lang="scss" scoped>
.page {
  padding-top: 0.94rem;


  .icon {
    width: 1rem;
    height: 1rem;
  }

  .left {
    padding: .25rem;
  }

  .right {
    padding: .75rem;
  }
}
</style>
