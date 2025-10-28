<script setup>
import { onMounted, reactive, ref } from 'vue';

import {
  ElButton,
  ElCard,
  ElDatePicker,
  ElForm,
  ElFormItem,
  ElInput,
  ElInputNumber,
  ElOption,
  ElPagination,
  ElSelect,
  ElSwitch,
  ElTable,
  ElTableColumn,
} from 'element-plus';

const props = defineProps({
  // 搜索表单配置
  searchConfig: {
    type: Array,
    default: () => [],
  },
  // 搜索表单 label 宽度
  searchLabelWidth: {
    type: String,
    default: '80px',
  },
  // 表格列配置
  tableColumns: {
    type: Array,
    required: true,
    default: () => [],
  },
  // 表格属性配置
  tableProps: {
    type: Object,
    default: () => ({
      stripe: true,
      border: false,
      height: null,
      maxHeight: null,
      size: 'default',
      rowKey: 'id',
      showSelection: false,
      showIndex: false,
      defaultExpandAll: false,
      treeProps: null,
    }),
  },
  // 分页配置
  paginationProps: {
    type: Object,
    default: () => ({
      show: true,
      currentPage: 1,
      pageSize: 10,
      total: 0,
      pageSizes: [10, 20, 50, 100],
      layout: 'total, sizes, prev, pager, next, jumper',
      background: true,
    }),
  },
  // 是否自动加载数据
  autoLoad: {
    type: Boolean,
    default: true,
  },
  // 数据请求方法
  request: {
    type: Function,
    default: null,
  },
});

const emit = defineEmits([
  'search',
  'reset',
  'selection-change',
  'sort-change',
  'page-change',
  'size-change',
]);

// 引用
const searchFormRef = ref();
const tableRef = ref();

// 搜索表单数据
const searchForm = reactive({});
const tableData = ref([]);
const loading = ref(false);
const selectedRows = ref([]);

// 初始化搜索表单数据
const initSearchForm = () => {
  if (props.searchConfig && props.searchConfig.length > 0) {
    props.searchConfig.forEach((item) => {
      searchForm[item.key] =
        item.defaultValue === undefined ? '' : item.defaultValue;
    });
  }
};

// 处理搜索
const handleSearch = () => {
  if (props.request) {
    loading.value = true;
    props
      .request(searchForm, props.paginationProps)
      .then((res) => {
        tableData.value = res.data || [];
        props.paginationProps.total = res.total || 0;
      })
      .finally(() => {
        loading.value = false;
      });
  }
  emit('search', searchForm);
};

// 处理重置
const handleReset = () => {
  initSearchForm();
  if (props.request) {
    props.paginationProps.currentPage = 1;
    handleSearch();
  }
  emit('reset', searchForm);
};

// 处理选中变化
const handleSelectionChange = (selection) => {
  selectedRows.value = selection;
  emit('selection-change', selection);
};

// 处理排序变化
const handleSortChange = ({ column, prop, order }) => {
  emit('sort-change', { column, prop, order });
};

// 处理页码变化
const handlePageChange = (page) => {
  props.paginationProps.currentPage = page;
  if (props.request) {
    handleSearch();
  }
  emit('page-change', page);
};

// 处理每页条数变化
const handleSizeChange = (size) => {
  props.paginationProps.pageSize = size;
  props.paginationProps.currentPage = 1; // 重置到第一页
  if (props.request) {
    handleSearch();
  }
  emit('size-change', size);
};

// 暴露方法
defineExpose({
  // 获取搜索表单数据
  getSearchForm: () => searchForm,
  // 重置搜索表单
  resetSearchForm: handleReset,
  // 执行搜索
  search: handleSearch,
  // 获取选中的行
  getSelectedRows: () => selectedRows.value,
  // 设置表格数据
  setTableData: (data) => {
    tableData.value = data;
  },
  // 清空选中
  clearSelection: () => {
    tableRef.value?.clearSelection();
  },
});

// 初始化
onMounted(() => {
  initSearchForm();
  if (props.autoLoad && props.request) {
    handleSearch();
  }
});
</script>

<template>
  <div class="new-search-table">
    <!-- 搜索表单区域 -->
    <ElCard
      v-if="searchConfig && searchConfig.length > 0"
      shadow="never"
      class="search-card"
    >
      <ElForm
        ref="searchFormRef"
        :model="searchForm"
        :inline="true"
        :label-width="searchLabelWidth"
        class="search-form"
      >
        <ElFormItem
          v-for="item in searchConfig"
          :key="item.key"
          :label="item.label"
          :prop="item.key"
        >
          <!-- 输入框 -->
          <ElInput
            v-if="item.type === 'input'"
            v-model="searchForm[item.key]"
            :placeholder="item.placeholder"
            :clearable="item.clearable"
            :style="{ width: item.width || '200px' }"
          />

          <!-- 选择器 -->
          <ElSelect
            v-else-if="item.type === 'select'"
            v-model="searchForm[item.key]"
            :placeholder="item.placeholder"
            :clearable="item.clearable"
            :filterable="item.filterable"
            :style="{ width: item.width || '200px' }"
          >
            <ElOption
              v-for="opt in item.options"
              :key="opt.value"
              :label="opt.label"
              :value="opt.value"
            />
          </ElSelect>

          <!-- 日期选择器 -->
          <ElDatePicker
            v-else-if="item.type === 'date' || item.type === 'daterange'"
            v-model="searchForm[item.key]"
            :type="item.type"
            :placeholder="item.placeholder"
            :value-format="item.valueFormat || 'YYYY-MM-DD'"
            :style="{ width: item.width || '200px' }"
          />

          <!-- 数字输入框 -->
          <ElInputNumber
            v-else-if="item.type === 'number'"
            v-model="searchForm[item.key]"
            :placeholder="item.placeholder"
            :min="item.min"
            :max="item.max"
            :style="{ width: item.width || '200px' }"
          />

          <!-- 开关 -->
          <ElSwitch
            v-else-if="item.type === 'switch'"
            v-model="searchForm[item.key]"
          />
        </ElFormItem>

        <!-- 操作按钮区域 -->
        <ElFormItem class="search-buttons">
          <ElButton type="primary" @click="handleSearch"> 查询 </ElButton>
          <ElButton @click="handleReset"> 重置 </ElButton>
        </ElFormItem>
      </ElForm>
    </ElCard>

    <!-- 表格区域 -->
    <ElCard shadow="never" class="table-card">
      <!-- 表格 -->
      <ElTable
        ref="tableRef"
        :data="tableData"
        :stripe="tableProps.stripe"
        :border="tableProps.border"
        :height="tableProps.height"
        :max-height="tableProps.maxHeight"
        :size="tableProps.size"
        :row-key="tableProps.rowKey"
        :default-expand-all="tableProps.defaultExpandAll"
        :tree-props="tableProps.treeProps"
        v-loading="loading"
        element-loading-text="加载中..."
        @selection-change="handleSelectionChange"
        @sort-change="handleSortChange"
        style="width: 100%"
      >
        <!-- 多选列 -->
        <ElTableColumn
          v-if="tableProps.showSelection"
          type="selection"
          width="55"
          align="center"
        />

        <!-- 序号列 -->
        <ElTableColumn
          v-if="tableProps.showIndex"
          type="index"
          label="序号"
          width="80"
          align="center"
        />

        <!-- 数据列 -->
        <ElTableColumn
          v-for="column in tableColumns"
          :key="column.prop"
          :prop="column.prop"
          :label="column.label"
          :width="column.width"
          :min-width="column.minWidth"
          :fixed="column.fixed"
          :sortable="column.sortable"
          :show-overflow-tooltip="column.showOverflowTooltip"
          :formatter="column.formatter"
        >
          <!-- 自定义列内容 - 支持插槽 -->
          <template v-if="column.slots" #default="scope">
            <slot :name="column.prop" v-bind="scope">
              <!-- 默认内容 -->
              {{ scope.row[column.prop] }}
            </slot>
          </template>
        </ElTableColumn>
      </ElTable>

      <!-- 分页 -->
      <ElPagination
        v-if="paginationProps.show"
        v-model:current-page="paginationProps.currentPage"
        v-model:page-size="paginationProps.pageSize"
        :total="paginationProps.total"
        :page-sizes="paginationProps.pageSizes"
        :layout="paginationProps.layout"
        :background="paginationProps.background"
        @size-change="handleSizeChange"
        @current-change="handlePageChange"
        style="margin-top: 20px; text-align: right"
      />
    </ElCard>
  </div>
</template>

<style scoped lang="scss">
.new-search-table {
  .search-card {
    margin-bottom: 20px;

    .search-form {
      :deep(.el-form-item) {
        margin-bottom: 18px;
      }

      .search-buttons {
        margin-left: auto;
      }
    }
  }

  .table-card {
    :deep(.el-card__body) {
      padding: 20px;
    }
  }
}
</style>
