<script lang="ts" setup>
import {reactive, ref} from "vue";
// 表单
const modelForm = reactive({
  code: "",
  name: "",
})

const rules = ref({
  name: [
    {
      required: true,
      message: "请输入模板名称",
      trigger: "blur"
    }
  ],
  code:[
    {
      required: true,
      message:"请输入编码",
      trigger: "blur"
    }
  ]
})
defineExpose({
  validate,
  modelForm
})
// 表单组件
const form = ref()

/**
 * 提交表单
 */
async function validate() {
  return await form.value.validate()
}
</script>

<template>
  <el-form ref="form" :model="modelForm" :rules="rules" inline>
    <el-form-item label="模板编码" prop="code">
      <el-input v-model="modelForm.code"/>
    </el-form-item>
    <el-form-item label="模板名称" prop="name">
      <el-input v-model="modelForm.name"/>
    </el-form-item>
  </el-form>
</template>

<style lang="scss" scoped>

</style>