<script lang="ts" setup>
import {computed, ref} from "vue"
import type {ModelField} from "@/scripts/modelTypes";
import {DirectionMap, MinSubMap, FieldTypeMap} from "@/scripts/dictionary";
import FieldForm from "@/components/forms/ModelFieldForm.vue";

const tableData = ref<Array<ModelField>>([])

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
}

defineExpose({
  addRow,
  getTableData,
  loadTableData,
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
const dialogTitle = computed<string>(()=>{
  switch (currFormType.value){
    case "add":
      return "添加字段"
    case "edit":
      return "编辑字段"
    default:
      return ""
  }
})
// 字段表单
const form = ref<FieldForm>()

/**
 * 表单提交
 */
function handleSubmit() {

}

/**
 * 编辑
 * @param row
 */
function handleEdit(row: ModelField) {
  currFormType.value = FormType.edit
  form.value.formData = {
    ...row
  }
  visiable.value = true
}

function handleDelete(row: ModelField) {

}
</script>

<template>
  <div>
    <!--  表格 start  -->
    <el-table :data="tableData">
      <el-table-column align="center" label="字段" prop="field"></el-table-column>
      <el-table-column align="center" label="字段名" prop="fieldName"></el-table-column>
      <el-table-column align="center" label="主子表" prop="minSub">
        <template #default="scope">
          {{ MinSubMap[scope.row.minSub] }}
        </template>
      </el-table-column>
      <el-table-column align="center" label="子表" prop="subName"></el-table-column>
      <el-table-column align="center" label="方向" prop="direction">
        <template #default="scope">
          {{ DirectionMap[scope.row.direction] }}
        </template>
      </el-table-column>
      <el-table-column align="center" label="偏移量" prop="offset"></el-table-column>
      <el-table-column align="center" label="类型" prop="fieldType">
        <template #default="scope">
          {{ FieldTypeMap[scope.row.fieldType] }}
        </template>
      </el-table-column>
      <el-table-column align="center" label="操作" width="120">
        <template #default="scope">
          <el-button type="text" @click="handleEdit(scope.row)">修改</el-button>
          <el-button type="text" @click="handelDelete(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!--  表格 end∂  -->
    <!--  字段信息表单 start  -->
    <el-dialog v-model="visiable" :title="dialogTitle">
      <field-form ref="form"/>
      <template #footer>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
    <!--  字段信息表单 end  -->
  </div>
</template>

<style lang="scss" scoped>

</style>
