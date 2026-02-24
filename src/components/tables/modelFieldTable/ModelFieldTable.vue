<script setup lang="ts">
import {ref} from "vue"
import type {ModelField} from "@/scripts/modelTypes";

const tableData = ref<Array<ModelField>>([])

/**
 * 添加行
 * @param row
 */
function addRow(row: ModelField) {
  tableData.value.push(row)
}

defineExpose({
  addRow
})
</script>

<template>
  <el-table :data="tableData">
    <el-table-column label="字段" prop="field"></el-table-column>
    <el-table-column label="字段名" prop="fieldName"></el-table-column>
    <el-table-column label="主子表" prop="minSub"></el-table-column>
    <el-table-column label="子表" prop="subName"></el-table-column>
    <el-table-column label="方向" prop="direction"></el-table-column>
    <el-table-column label="偏移量" prop="offset"></el-table-column>
    <el-table-column label="类型" prop="fieldType"></el-table-column>
    <el-table-column label="操作"></el-table-column>
  </el-table>
</template>

<style scoped lang="scss">

</style>
