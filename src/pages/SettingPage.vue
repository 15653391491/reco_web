<script setup lang="ts">

</script>

<template>
  <div class="page flex flex-row w-full">
    <el-splitter>
      <el-splitter-panel size="50%" :min="500">
        <div class="left flex flex-col">
          <el-form inline>
            <el-form-item>
              <el-select></el-select>
            </el-form-item>
            <el-form-item>
              <span>重载模板</span>
            </el-form-item>
            <el-form-item>
              <span>新增模板</span>
            </el-form-item>
            <el-form-item>
              <span>保存模板</span>
            </el-form-item>
          </el-form>
          <span>模板样式</span>
          <el-form>
            <el-form-item label="模板编码">
              <el-input></el-input>
            </el-form-item>
            <el-form-item label="模板名称">
              <el-input></el-input>
            </el-form-item>
          </el-form>
        </div>
      </el-splitter-panel>
      <el-splitter-panel :min="500">
        <div class="right flex flex-col">
          <div class="flex flex-row align-center justify-between">
            <span>字段列表</span>
            <el-button type="primary">添加字段</el-button>
          </div>
          <el-table>
            <el-table-column label="字段"></el-table-column>
            <el-table-column label="字段名"></el-table-column>
            <el-table-column label="主子表"></el-table-column>
            <el-table-column label="子表"></el-table-column>
            <el-table-column label="方向"></el-table-column>
            <el-table-column label="偏移量"></el-table-column>
            <el-table-column label="类型"></el-table-column>
            <el-table-column label="操作"></el-table-column>
          </el-table>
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
    </el-splitter>
  </div>
</template>

<style lang="scss" scoped>
.page {
  .left {
    padding: .25rem;
  }
  .right {
    padding: .25rem;
  }
}
</style>
