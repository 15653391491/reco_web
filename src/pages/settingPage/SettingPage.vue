<script lang="ts" setup>
import {Refresh, CirclePlus, DocumentChecked, Files} from "@element-plus/icons-vue";
import ChooseRange from "@/components/comp/chooseRange/ChooseRange.vue";
import {UploadFile} from "element-plus";
import {reactive, ref} from "vue";
import FieldForm from "@/components/forms/ModelFieldForm.vue";
import {ModelField} from "@/scripts/modelTypes";
import ModelFieldTable from "@/components/tables/modelFieldTable/ModelFieldTable.vue";
import dayjs from "dayjs"
import {usePackageDownload, type BlobToZipItem} from "@/scripts/usePackageDownload.ts";
import JSZip from "jszip";
import {RangeInfoListItem} from "@/scripts/canvasTools.ts";
import ModelFieldForm from "@/components/forms/ModelFieldForm.vue";
import ModelInfoForm from "@/components/forms/ModelInfoForm.vue";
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
    // 打包模型
    await packageModel({
      name: modelForm.name,
      code: modelForm.code,
      version: "1.0.0",
      createTime: dayjs().format("YYYY-MM-DD HH:mm:ss"),
      data: {
        img: "cover.png",
        data
      },
    }, currImg)
  }
  // modelInfoForm.value.validate((valid) => {
  //   if (valid) {
  //     const data = modelFieldTable.value.getTableData()
  //     // 当前图片
  //     const currImg: HTMLImageElement = chooseRange.value.getCurrImg()
  //
  //     // 打包模型
  //     await packageModel({
  //       name: modelForm.name,
  //       code: modelForm.code,
  //       version: "1.0.0",
  //       createTime: dayjs().format("YYYY-MM-DD HH:mm:ss"),
  //       data: {
  //         img: "cover.png",
  //         data
  //       },
  //     }, currImg)
  //   }
  // })
}

/**
 * 打包模型
 * @param json
 * @param img
 */
async function packageModel(json: string, img: HTMLImageElement) {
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

// 字段添加弹窗
const filedVisiable = ref(false)

// 当前区域信息
const curr_rangeInfo = ref<RangeInfo>()

/**
 * 添加字段
 */
function addField(rangeData: RangeInfo) {
  if (modelLoadedFlag.value) {
    filedVisiable.value = true
    curr_rangeInfo.value = rangeData
  }
}

// 模板字段表单
const fieldForm = ref()
// 字段列表
const modelFieldTable = ref()

/**
 * 提交表单
 */
function submitForm() {
  const formData: ModelField = fieldForm.value.getFormData()
  modelFieldTable.value.addRow({...formData, rangeInfo: curr_rangeInfo.value})
  filedVisiable.value = false
}

// --- 导出数据 ---
//  --- 加载模板 ---

/**
 * 加载模板
 * @param file
 */
async function loadModel(file: UploadFile) {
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
  modelForm.name = jsonData.name
  modelForm.code = jsonData.code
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
  }
}
</script>

<template>
  <div class="page flex flex-col">
    <!--  操作区域 start  -->
    <el-form inline>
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
      <el-form-item>
        <el-button size="small">
          <template #icon>
            <el-icon>
              <refresh/>
            </el-icon>
          </template>
          <span>重载模板</span>
        </el-button>
      </el-form-item>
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
      <el-splitter-panel :min="500" size="50%">
        <div v-loading="loading" class="left flex flex-col">
          <span class="mb-5">模板样式</span>
          <model-info-form ref="modelInfoForm" />
<!--          <model-field-form ref="modelFieldForm" />-->
<!--          &lt;!&ndash;     表单 start     &ndash;&gt;-->
<!--          <el-form ref="modelInfoForm" :model="modelForm" inline>-->
<!--            <el-form-item label="模板编码" prop="code">-->
<!--              <el-input v-model="modelForm.code"/>-->
<!--            </el-form-item>-->
<!--            <el-form-item :rules="[{required:true,message:'请输入模板名称',trigger:'blur'}]" label="模板名称"-->
<!--                          prop="name">-->
<!--              <el-input v-model="modelForm.name"/>-->
<!--            </el-form-item>-->
<!--          </el-form>-->
<!--          &lt;!&ndash;     表单 end     &ndash;&gt;-->
          <choose-range ref="chooseRange" @range-up="addField"/>
        </div>
      </el-splitter-panel>
      <!--   左侧模板 end   -->
      <!--   右侧字段 start   -->
      <el-splitter-panel :min="500">
        <div v-loading="loading" class="right flex flex-col">
          <div class="flex flex-row align-center justify-between">
            <span>字段列表</span>
            <el-button type="primary" @click="addFieldTip">添加字段</el-button>
          </div>
          <model-field-table ref="modelFieldTable"/>
          <div class="flex flex-row align-center justify-between">
            <span>区域列表</span>
            <el-button type="primary">添加区域</el-button>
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
    <!--  字段信息表单 start  -->
    <el-dialog v-model="filedVisiable" title="字段信息">
      <field-form ref="fieldForm"/>
      <template #footer>
        <el-button type="primary" @click="submitForm">确定</el-button>
      </template>
    </el-dialog>
    <!--  字段信息表单 end  -->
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
    padding: .25rem;
  }
}
</style>
