<script setup lang="ts">
import {reactive, ref} from "vue";
import {User} from "@/store/types";
import {useUserStore} from "@/store";
import {ElMessage, FormRules} from "element-plus";
import {useRoute, useRouter} from "vue-router";

const loginForm = reactive<User>({
  username: "",
  password: "",
})

const userStore = useUserStore()
const router = useRouter()

const loginF = ref()
const route = useRoute()

/**
 * 登录
 */
function login() {
  loginF.value.validate().then(() => {
    if (loginForm.username === "admin" && loginForm.password === "admin123") {
      userStore.setUserInfo(loginForm)
      ElMessage.success("登录成功")
      const query = route.query
      if (query.redirect) {
        router.push(query.redirect)
      } else {
        router.push("/clean")
      }
    } else {
      ElMessage.error("用户名或密码错误")
    }
  })
}

// 表单规则
const rules = reactive<FormRules>({
  username: [
    {required: true, message: "请输入用户名", trigger: "blur"}
  ],
  password: [
    {
      required: true,
      message: "请输入密码",
      trigger: "blur"
    }
  ]
})
</script>

<template>
  <div class="page flex flex-col align-center justify-center">
    <!--  窗口 start  -->
    <div class="con flex flex-col">
      <!--   head start   -->
      <div class="head flex flex-row justify-between">
        <div class="title">用户登录</div>
        <div class="close cursor-pointer">
          <img src="../assets/退出按钮.png" alt="close" class="icon"/>
        </div>
      </div>
      <!--   head end   -->
      <span class="tips">请输入用户账号密码</span>
      <el-form ref="loginF" :rules="rules" :model="loginForm">
        <el-form-item label="用户账号" prop="username">
          <el-input v-model="loginForm.username" placeholder="请输入"/>
        </el-form-item>
        <el-form-item label="用户密码" prop="password">
          <el-input @keydown.enter="login" type="password" v-model="loginForm.password" placeholder="请输入"/>
        </el-form-item>
        <el-form-item>
          <div class="flex flex-row justify-end w-full">
            <el-button @click="login" type="primary">确定</el-button>
          </div>
        </el-form-item>
      </el-form>
    </div>
    <!--  窗口 end  -->
  </div>
</template>

<style lang="scss" scoped>
.page {
  .con {
    width: 37.5rem;
    margin-top: 7.69rem;
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08),
    0 2px 8px rgba(0, 0, 0, 0.04),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
    padding: 1.25rem;

    .head {
      padding: 0 0 0.63rem 0;
      margin-bottom: 1.5rem;

      .title {
        font-size: 1.13rem;
        font-weight: 400;
        font-family: Source Han Sans CN, sans-serif;
      }

      .close {
        .icon {
          width: 1rem;
          height: 1rem;
        }
      }
    }

    .tips {
      color: rgba(96, 98, 102, 1);
      font-size: 0.88rem;
      margin-bottom: 1.5rem;
    }
  }
}
</style>
