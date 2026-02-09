<script setup lang="ts">
import {reactive} from "vue";
import type {ModelField} from "@/components/forms/modelTypes";
// 表单数据
const formData = reactive<ModelField>({
  field: "",
  fieldName: "",
  minSub: "1",
  subName: "",
  direction: "3",
  offset: 0,
  maxOffset: 0,
  fieldType: "3"
})

/**
 * 获取表单数据
 */
function getFormData(): ModelField {
  return formData;
}

defineExpose({
  getFormData
})
</script>

<template>
  <el-form label-width="100px" label-position="left">
    <el-form-item label="字段">
      <el-input v-model="formData.field"/>
    </el-form-item>
    <el-form-item label="字段名">
      <el-input v-model="formData.fieldName"/>
    </el-form-item>
    <el-form-item label="主子表">
      <el-select v-model="formData.minSub">
        <el-option value="1" label="主表"></el-option>
        <el-option value="2" label="子表"></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="子表名">
      <el-input v-model="formData.subName"/>
    </el-form-item>
    <el-form-item label="方向">
      <el-select v-model="formData.direction">
        <el-option value="1" label="无"></el-option>
        <el-option value="2" label="向上"></el-option>
        <el-option value="3" label="向下"></el-option>
        <el-option value="4" label="向左"></el-option>
        <el-option value="5" label="向右"></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="偏移量">
      <el-input-number v-model="formData.offset" :precision="2"></el-input-number>
    </el-form-item>
    <el-form-item label="最大偏移量">
      <el-input-number v-model="formData.maxOffset" :precision="2"></el-input-number>
    </el-form-item>
    <el-form-item label="字段类型">
      <el-select v-model="formData.fieldType">
        <el-option value="1" label="条形码"></el-option>
        <el-option value="2" label="二维码"></el-option>
        <el-option value="3" label="文本"></el-option>
        <el-option value="4" label="数值"></el-option>
        <el-option value="5" label="开关"></el-option>
        <el-option value="6" label="单选"></el-option>
        <el-option value="7" label="多选"></el-option>
        <el-option value="8" label="图片"></el-option>
      </el-select>
    </el-form-item>
  </el-form>
</template>

<style scoped lang="scss">

</style>
