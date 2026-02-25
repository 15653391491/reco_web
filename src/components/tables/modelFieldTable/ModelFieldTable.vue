<script setup lang="ts">
import {ref} from "vue"
import type {ModelField} from "@/scripts/modelTypes";
import {DirectionMap, MinSubMap, FieldTypeMap} from "@/scripts/dictionary";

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
</script>

<template>
  <el-table :data="tableData">
    <el-table-column label="字段" prop="field" align="center"></el-table-column>
    <el-table-column label="字段名" prop="fieldName" align="center"></el-table-column>
    <el-table-column label="主子表" prop="minSub" align="center">
      <template #default="scope">
        {{ MinSubMap[scope.row.minSub] }}
      </template>
    </el-table-column>
    <el-table-column label="子表" prop="subName" align="center"></el-table-column>
    <el-table-column label="方向" prop="direction" align="center">
      <template #default="scope">
        {{ DirectionMap[scope.row.direction] }}
      </template>
    </el-table-column>
    <el-table-column label="偏移量" prop="offset" align="center"></el-table-column>
    <el-table-column label="类型" prop="fieldType" align="center">
      <template #default="scope">
        {{ FieldTypeMap[scope.row.fieldType] }}
      </template>
    </el-table-column>
    <el-table-column label="操作" align="center" width="120">
      <template #default="scope">
        <el-button type="text">修改</el-button>
        <el-button type="text">删除</el-button>
      </template>
    </el-table-column>
  </el-table>
</template>

<style scoped lang="scss">

</style>
