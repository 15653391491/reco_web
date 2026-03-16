<script lang="ts" setup>
import type {ThingsTableItem} from "@/scripts/modelTypes.ts";
import {ref} from "vue";

// 表格数据
const tableData = ref<ThingsTableItem[]>([])

/**
 * 加载表格数据
 * @param data
 */
function loadTableData(data: ThingsTableItem[]) {
  tableData.value = data;
}

defineExpose({
  loadTableData,
})
</script>

<template>
  <el-table :data="tableData">
    <el-table-column align="center" label="类型名称" prop="typeName"></el-table-column>
    <el-table-column align="center" label="计划数" prop="planNumber"></el-table-column>
    <el-table-column align="center" label="实际数" prop="actualNumber"></el-table-column>
    <el-table-column :width="220" align="center" label="序列号" prop="serialNumber"></el-table-column>
    <el-table-column align="center" label="库位" prop="warehouseLocation"></el-table-column>
    <el-table-column align="center" label="操作">
      <template #default>
        <el-button size="small" type="text">打印</el-button>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped>

</style>