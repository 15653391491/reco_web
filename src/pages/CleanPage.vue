<script setup lang="ts">

</script>

<template>
  <div class="page flex flex-col">
    <!--  选择模板 start  -->
    <div class="choose-model flex flex-row justify-end mb-10">
      <el-dropdown>
        <template #default>
          <div class="default flex flex-row align-center">
            <img src="@/assets/clean/img.png" class="icon mr-10" alt="icon"/>
            <span class="mr-10">选择模板</span>
            <img src="@/assets/clean/img_1.png" class="icon" alt="icon_1"/>
          </div>
        </template>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item>模板1</el-dropdown-item>
            <el-dropdown-item>模板2</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
    <!--  选择模板 end  -->
    <!--  扫描结果表头 start  -->
    <div class="table-head flex flex-row justify-between mb-5">
      <span>扫描结果清单</span>
      <el-button type="primary" size="small">
        <template #icon>
          <img src="@/assets/clean/img_2.png" class="add-icon" alt="icon"/>
        </template>
        提交
      </el-button>
    </div>
    <!--  扫描结果表头 end  -->
    <el-table class="mb-10">
      <el-table-column label="序列号"></el-table-column>
      <el-table-column label="包装袋类型"></el-table-column>
      <el-table-column label="净度纯度"></el-table-column>
      <el-table-column label="种子情况"></el-table-column>
      <el-table-column label="进一步处理"></el-table-column>
      <el-table-column label="清理方法"></el-table-column>
      <el-table-column label="清理人"></el-table-column>
      <el-table-column label="操作"></el-table-column>
    </el-table>
    <!--  底部区域 start  -->
    <div class="bottom flex flex-row ">
      <!--   扫描区 start   -->
      <div class="sm flex flex-col mr-5">
        <span class="label mb-5">扫描区</span>
        <div class="range"></div>
      </div>
      <!--   扫描区 end   -->
      <div class="flex flex-col">
        <div class="flex flex-row justify-between mb-5">
          <span>扫描结果</span>
          <el-button size="small" type="primary">确认</el-button>
        </div>
        <div class="flex flex-col">
          <!--     扫描结果 start     -->
          <!--          <div class="result-item flex flex-row align-center">-->
          <!--            <span class="label">三标签</span>-->
          <!--            <el-input/>-->
          <!--            <div class="label">三标签</div>-->
          <!--            <el-input/>-->
          <!--          </div>-->
          <el-form class="result-item" inline>
            <el-form-item label="三标签">
              <el-input class="input"/>
            </el-form-item>
            <el-form-item label="三标签">
              <el-input class="input"/>
            </el-form-item>
            <el-form-item label="三标签">
              <el-input class="input"/>
            </el-form-item>
            <el-form-item label="三标签">
              <el-input class="input"/>
            </el-form-item>
            <el-form-item label="三标签">
              <el-input class="input"/>
            </el-form-item>
            <el-form-item label="三标签">
              <el-input class="input"/>
            </el-form-item>
            <el-form-item label="三标签">
              <el-input class="input"/>
            </el-form-item>
          </el-form>
          <!--     扫描结果 end     -->
        </div>
      </div>
    </div>
    <!--  底部区域 end  -->
  </div>
</template>

<style scoped lang="scss">
.page {
  padding-top: 0.94rem;

  .choose-model {
    .default {
      .icon {
        width: 1rem;
        height: 1rem;
      }
    }
  }

  .table-head {
    font-family: Source Han Sans CN, sans-serif;

    .add-icon {
      width: 1rem;
      height: 1rem;
    }
  }

  .bottom {
    .sm {
      .label {
        font-family: Source Han Sans CN, sans-serif;
      }

      .range {
        width: 26.52rem;
        height: 18.75rem;
        background: rgba(196, 196, 196, 1);
      }
    }

    .result-item {
      .label {
        width: 4rem;
      }

      .input {
        width: 16.5rem;
      }
    }
  }
}
</style>
