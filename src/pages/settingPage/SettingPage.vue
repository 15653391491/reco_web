<script setup lang="ts">
import {Refresh, CirclePlus, DocumentChecked} from "@element-plus/icons-vue";
import ChooseRange from "@/components/comp/chooseRange/ChooseRange.vue";
import {UploadFile} from "element-plus";
import {ref} from "vue";
import FieldForm from "@/components/forms/ModelFieldForm.vue";
import {ModelField} from "@/scripts/modelTypes";
import ModelFieldTable from "@/components/tables/modelFieldTable/ModelFieldTable.vue";
import dayjs from "dayjs"
import {usePackageDownload, type BlobToZipItem, type BlobZipOptions} from "@/scripts/usePackageDownload.ts";
// --- 新增模板 ---
// 模板加载完成标识
const modelLoadedFlag = ref(false);
// 框选组件
const chooseRange = ref()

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
const {createJsonBlob, createImageBlobFromImgElement, packBlobsToZip} = usePackageDownload()

/**
 * 保存模板
 */
async function saveModel() {
  const data = modelFieldTable.value.getTableData()
  // 当前图片
  const currImg: HTMLImageElement = chooseRange.value.getCurrImg()
  // 模型json
  const modelJson = {
    name: "表格数据",
    version: "1.0.0",
    createTime: dayjs().format("YYYY-MM-DD HH:mm:ss"),
    data: {
      img: "cover.png",
      data
    },
  }

  // --- 准备打包文件 ---
  // json
  const jsonBlob: Blob = createJsonBlob(modelJson)
  // 图片
  const imgBlob: Blob = await createImageBlobFromImgElement(currImg, "png", 1.0)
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
  packBlobsToZip(blobList);

}
</script>

<template>
  <div class="page flex flex-col">
    <el-form inline>
      <el-form-item>
        <el-dropdown>
          <template #default>
            <div class="default flex flex-row align-center">
              <img src="../../assets/clean/img.png" class="icon mr-10" alt="icon"/>
              <span class="mr-10">选择模板</span>
              <img src="../../assets/clean/img_1.png" class="icon" alt="icon_1"/>
            </div>
          </template>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>模板1</el-dropdown-item>
              <el-dropdown-item>模板2</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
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
          action="#"
          accept="image/*"
          :show-file-list="false"
          :on-change="addModel"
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
        <el-button @click="saveModel" size="small">
          <template #icon>
            <el-icon>
              <document-checked/>
            </el-icon>
          </template>
          <span>保存模板</span>
        </el-button>
      </el-form-item>
    </el-form>
    <el-splitter>
      <!--   左侧模板 start   -->
      <el-splitter-panel size="50%" :min="500">
        <div class="left flex flex-col">
          <span class="mb-5">模板样式</span>
          <!--     表单 start     -->
          <el-form inline>
            <el-form-item label="模板编码">
              <el-input/>
            </el-form-item>
            <el-form-item label="模板名称">
              <el-input/>
            </el-form-item>
          </el-form>
          <!--     表单 end     -->
          <choose-range @range-up="addField" ref="chooseRange"/>
        </div>
      </el-splitter-panel>
      <!--   左侧模板 end   -->
      <!--   右侧字段 start   -->
      <el-splitter-panel :min="500">
        <div class="right flex flex-col">
          <div class="flex flex-row align-center justify-between">
            <span>字段列表</span>
            <el-button @click="addFieldTip" type="primary">添加字段</el-button>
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
      <el-tour-step title="添加字段" description="从此处框选字段区域" :target="chooseRange.$el">
      </el-tour-step>
    </el-tour>
    <!--  引导 end  -->
    <!--  字段信息表单 start  -->
    <el-dialog title="字段信息" v-model="filedVisiable">
      <field-form ref="fieldForm"/>
      <template #footer>
        <el-button @click="submitForm" type="primary">确定</el-button>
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
