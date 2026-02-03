<script setup lang="ts">

</script>

<template>
  <div class="page flex flex-col align-center justify-center">
    <!--  窗口 start  -->
    <div class="con flex flex-col">
      <!--   head start   -->
      <div class="head flex flex-row justify-between">
        <div class="title">用户登录</div>
        <div class="close cursor-pointer">
          <img src="../assets/退出按钮.png" alt="close" class="icon" />
        </div>
      </div>
      <!--   head end   -->
      <span class="tips">请输入用户账号密码</span>
      <el-form>
        <el-form-item label="用户账号">
          <el-input placeholder="请输入"/>
        </el-form-item>
        <el-form-item label="用户密码">
          <el-input placeholder="请输入"/>
        </el-form-item>
        <el-form-item>
          <div class="flex flex-row justify-end w-full">
            <el-button>取消</el-button>
            <el-button type="primary">确定</el-button>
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
        .icon{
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
