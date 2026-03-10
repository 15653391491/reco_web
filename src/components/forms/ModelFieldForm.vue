<script lang="ts" setup>
import {computed, reactive, ref} from "vue";
import type {ModelField} from "@/scripts/modelTypes";
import {
  dictionaryToList,
  Direction,
  DirectionMap,
  FieldType,
  FieldTypeMap,
  MinSub,
  MinSubMap
} from "@/scripts/dictionary";
import {RangeInfoListItem} from "@/scripts/useCanvasTools.ts";

/**
 * 获取表单数据
 */
function getFormData(): ModelField {
  return formData;
}


// 表单数据
const formData = reactive<ModelField>({
  field: "",
  fieldName: "",
  minSub: MinSub.min,
  subName: "",
  direction: Direction.down,
  offset: 0,
  maxOffset: 0,
  fieldType: FieldType.text,
  rangeInfo: {
    height: 0, id: "", width: 0, x: 0, y: 0
  }
})

/**
 * 设置表单
 * @param data
 * @description 初始化表单
 */
function setFormData(data: ModelField) {
  formData.field = data.field
  formData.fieldName = data.fieldName
  formData.minSub = data.minSub
  formData.subName = data.subName
  formData.direction = data.direction
  formData.offset = data.offset
  formData.maxOffset = data.maxOffset
  formData.rangeInfo = data.rangeInfo
}

/**
 * 设置范围信息
 * @param rangeInfo
 */
function setRangeInfo(rangeInfo: RangeInfoListItem) {
  formData.rangeInfo.height = rangeInfo.height
  formData.rangeInfo.id = rangeInfo.id
  formData.rangeInfo.width = rangeInfo.width
  formData.rangeInfo.x = rangeInfo.x
  formData.rangeInfo.y = rangeInfo.y
}

/**
 * 设置范围信息
 * @param rangeInfo
 */
function setRangeInfo(rangeInfo: RangeInfoListItem) {
  formData.rangeInfo.height = rangeInfo.height
  formData.rangeInfo.id = rangeInfo.id
  formData.rangeInfo.width = rangeInfo.width
  formData.rangeInfo.x = rangeInfo.x
  formData.rangeInfo.y = rangeInfo.y
}

/**
 * 初始化表单
 */
function initFormData() {
  formData.field = ""
  formData.fieldName = ""
  formData.minSub = MinSub.min
  formData.subName = ""
  formData.direction = Direction.down
  formData.offset = 0
  formData.maxOffset = 0
  formData.rangeInfo = {
    height: 0, id: "", width: 0, x: 0, y: 0
  }
}

// 主子表
const minSubList = computed(() => {
  return dictionaryToList(MinSub, MinSubMap)
})

// 方向
const directionList = computed(() => {
  return dictionaryToList(Direction, DirectionMap)
})

// 字段类型
const fieldTypeList = computed(() => {
  return dictionaryToList(FieldType, FieldTypeMap)
})

const rules = ref({
  field: [
    {
      required: true,
      message: "请输入字段",
      trigger: "blur"
    }
  ],
  fieldName: [
    {
      required: true,
      message: "请输入字段名",
      trigger: "blur"
    }
  ]
})

defineExpose({
  getFormData,
  setFormData,
  initFormData,
  setRangeInfo,
})
</script>

<template>
  <el-form :model="formData" :rules="rules" label-position="left" label-width="100px">
    <el-form-item label="字段" prop="field">
      <el-input v-model="formData.field"/>
    </el-form-item>
    <el-form-item label="字段名" prop="fieldName">
      <el-input v-model="formData.fieldName"/>
    </el-form-item>
    <el-form-item label="主子表">
      <el-select v-model="formData.minSub">
        <el-option v-for="item in minSubList" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
    </el-form-item>
    <el-form-item label="子表名">
      <el-input v-model="formData.subName"/>
    </el-form-item>
    <el-form-item label="方向">
      <el-select v-model="formData.direction">
        <el-option v-for="item in directionList" :key="item.value" :label="item.label" :value="item.value"/>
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
        <el-option v-for="item in fieldTypeList" :key="item.value" :label="item.label" :value="item.value"/>
      </el-select>
    </el-form-item>
  </el-form>
</template>

<style lang="scss" scoped>

</style>
