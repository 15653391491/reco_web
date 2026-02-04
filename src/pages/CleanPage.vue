<script setup lang="ts">

</script>

<template>
  <div class="page flex flex-col">
    <div class="flex flex-row justify-end">
      <el-select>选择模板</el-select>
    </div>
    <div class="flex flex-row justify-between">
      <span>扫描结果清单</span>
      <el-button>提交</el-button>
    </div>
    <el-table>
      <el-table-column label="序列号"></el-table-column>
      <el-table-column label="包装袋类型"></el-table-column>
      <el-table-column label="净度纯度"></el-table-column>
      <el-table-column label="种子情况"></el-table-column>
      <el-table-column label="进一步处理"></el-table-column>
      <el-table-column label="清理方法"></el-table-column>
      <el-table-column label="清理人"></el-table-column>
      <el-table-column label="操作"></el-table-column>
    </el-table>
    <div class="flex flex-row ">
      <div class="flex flex-col">
        <span>扫描区</span>
        <div></div>
      </div>
      <div class="flex flex-col">
        <div class="flex flex-row justify-between">
          <span>扫描结果</span>
          <el-button type="primary">确认</el-button>
        </div>
        <div class="flex flex-col">
          <div class="flex flex-row align-center">
            <div class="label">三标签</div>
            <el-input/>
            <div class="label">三标签</div>
            <el-input/>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.page {
  padding-top: 0.94rem;
}
</style>
