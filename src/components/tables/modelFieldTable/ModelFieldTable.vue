<script lang="ts" setup>
import {computed, ref} from "vue"
import type {ModelField} from "@/scripts/modelTypes";
import {DirectionMap, MinSubMap, FieldTypeMap} from "@/scripts/dictionary";
import ModelFieldForm from "@/components/forms/ModelFieldForm.vue";
import {ElMessageBox} from "element-plus";
import type {RangeInfoListItem} from "@/scripts/useCanvasTools.ts";

// 表格数据
const tableData = ref<ModelField[]>([])
const currRangeInfo = ref()

/**
 * 添加行
 */
function handleAdd(rangeInfo: RangeInfoListItem) {
  currFormType.value = FormType.add
  visiable.value = true
  currRangeInfo.value = rangeInfo
}

/**
 * 添加行
 * @param row
 */
function addRow(row: ModelField) {
  tableData.value.push(row)
}

/**
 * 获取表格数据
 */
function getTableData() {
  return tableData.value
}

/**
 * 加载表格数据
 * @param initData
 */
function loadTableData(initData: Array<ModelField>) {
  tableData.value = initData
  emit("init", tableData.value)
}

defineExpose({
  addRow,
  getTableData,
  loadTableData,
  handleAdd
})


// --- 添加与修改 ---
// 表单类型
enum FormType {
  edit,
  add
}

// 当前表单类型
const currFormType = ref<FormType>(FormType.add)
// 对话框开关
const visiable = ref<boolean>(false)
// 对话框标题
const dialogTitle = computed<string>(() => {
  switch (currFormType.value) {
    case FormType.add:
      return "添加字段"
    case FormType.edit:
      return "编辑字段"
    default:
      return ""
  }
})
// 字段表单
const modelFieldForm = ref<ModelFieldForm>()

/**
 * 表单提交
 */
function handleSubmit() {
  const currData = JSON.parse(JSON.stringify(modelFieldForm.value.getFormData()))
  console.log("currData", currData)
  switch (currFormType.value) {
    case FormType.add:
      tableData.value.push(currData)
      emit("change", tableData.value)
      break
    case FormType.edit:
      tableData.value[currRowIndex.value] = currData
      emit("change", tableData.value)
      break
    default:
      break
  }
  visiable.value = false
}

// 当前表单
const currFormData = ref<ModelField>()
// 当前行号
const currRowIndex = ref<number>(0)

/**
 * 编辑
 * @param row 航数据
 * @param index 索引
 */
function handleEdit(row: ModelField, index: number) {
  currFormType.value = FormType.edit
  visiable.value = true
  currFormData.value = row
  currRowIndex.value = index
}

/**
 * 编辑时弹窗打开后
 */
function handleEditOpened() {
  switch (currFormType.value) {
    case FormType.edit:
      modelFieldForm.value.setFormData(currFormData.value)
      break
    case FormType.add:
      modelFieldForm.value.initFormData()
      modelFieldForm.value.setRangeInfo(currRangeInfo.value)
      break
    default:
      break
  }
}

// 抛出事件
const emit = defineEmits(["del", "close", "change", "init"])

/**
 * 删除行
 * @param index
 */
function handleDelete(index: number) {
  ElMessageBox.confirm("确认要删除吗?")
      .then(() => {
        emit("del", tableData.value[index])
        tableData.value.splice(index, 1)
        emit("change", tableData.value)
      })
}

/**
 * 处理对话框意外关闭
 */
function handleDialogClose() {
  emit("close", tableData.value.length)
}
</script>
<template>
  <div>
    <!--  表格 start  -->
    <el-table :data="tableData" :height="450">
      <el-table-column align="center" label="字段" prop="field"></el-table-column>
      <el-table-column align="center" label="字段名" prop="fieldName"></el-table-column>
      <el-table-column align="center" label="主子表" prop="minSub">
        <template #default="scope">
          {{ MinSubMap[scope.row.minSub] }}
        </template>
      </el-table-column>
      <el-table-column align="center" label="子表名" prop="subName"></el-table-column>
      <el-table-column align="center" label="方向" prop="direction">
        <template #default="scope">
          {{ DirectionMap[scope.row.direction] }}
        </template>
      </el-table-column>
      <el-table-column align="center" label="偏移量" prop="offset"></el-table-column>
      <el-table-column align="center" label="最大偏移量" prop="maxOffset" width="120"></el-table-column>
      <el-table-column align="center" label="字段类型" prop="fieldType">
        <template #default="scope">
          {{ FieldTypeMap[scope.row.fieldType] }}
        </template>
      </el-table-column>
      <el-table-column align="center" label="操作" width="120">
        <template #default="scope">
          <el-button type="text" @click="handleEdit(scope.row,scope.$index)">修改</el-button>
          <el-button type="text" @click="handleDelete(scope.$index)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!--  表格 end∂  -->
    <!--  字段信息表单 start  -->
    <el-dialog v-model="visiable" :title="dialogTitle" @close="handleDialogClose" @open="handleEditOpened">
      <model-field-form ref="modelFieldForm"/>
      <template #footer>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
    <!--  字段信息表单 end  -->
  </div>
</template>

<style lang="scss" scoped>

</style>
