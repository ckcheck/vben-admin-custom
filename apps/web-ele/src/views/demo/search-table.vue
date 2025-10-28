<script setup>
import { reactive, ref } from 'vue';

import { ElMessage } from 'element-plus';

const searchTableRef = ref();

// 处理编辑
const handleEdit = (row) => {
  console.log('编辑:', row);
  ElMessage.info(`编辑用户: ${row.username}`);
};

// 处理删除
const handleDelete = (row) => {
  console.log('删除:', row);
  ElMessage.warning(`删除用户: ${row.username}`);
};

// 搜索表单配置
const searchConfig = [
  {
    key: 'username',
    type: 'input',
    label: '用户名',
    placeholder: '请输入用户名',
    clearable: true,
    width: '200px',
  },
  {
    key: 'status',
    type: 'select',
    label: '状态',
    placeholder: '请选择状态',
    clearable: true,
    options: [
      { label: '启用', value: 1 },
      { label: '禁用', value: 0 },
    ],
    width: '150px',
  },
  {
    key: 'createTime',
    type: 'daterange',
    label: '创建时间',
    placeholder: '选择日期范围',
    valueFormat: 'YYYY-MM-DD',
    width: '300px',
  },
];

// 表格列配置
const tableColumns = [
  {
    prop: 'id',
    label: 'ID',
    width: 80,
    sortable: true,
  },
  {
    prop: 'username',
    label: '用户名',
    minWidth: 120,
    showOverflowTooltip: true,
  },
  {
    prop: 'email',
    label: '邮箱',
    minWidth: 180,
    showOverflowTooltip: true,
  },
  {
    prop: 'status',
    label: '状态',
    width: 100,
    formatter: (row) => {
      return row.status === 1 ? '启用' : '禁用';
    },
  },
  {
    prop: 'createTime',
    label: '创建时间',
    width: 180,
    sortable: true,
  },
  {
    prop: 'operation',
    label: '操作',
    width: 200,
    fixed: 'right',
    // 使用 slots 标记需要自定义渲染
    slots: true,
  },
];

// 表格属性配置
const tableProps = reactive({
  stripe: true,
  border: true,
  showSelection: true,
  showIndex: true,
  size: 'default',
});

// 分页配置
const paginationProps = reactive({
  show: true,
  currentPage: 1,
  pageSize: 10,
  total: 0,
  pageSizes: [10, 20, 50, 100],
  layout: 'total, sizes, prev, pager, next, jumper',
  background: true,
});

// 模拟数据请求
const fetchData = (searchForm, pagination) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // 模拟数据
      const mockData = Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        username: `用户${i + 1}`,
        email: `user${i + 1}@example.com`,
        status: i % 2,
        createTime: '2024-01-01 10:00:00',
      }));

      // 模拟分页
      const start = (pagination.currentPage - 1) * pagination.pageSize;
      const end = start + pagination.pageSize;
      const pageData = mockData.slice(start, end);

      resolve({
        data: pageData,
        total: mockData.length,
      });
    }, 500);
  });
};

// 处理搜索
const handleSearch = (searchForm) => {
  console.log('搜索条件:', searchForm);
  ElMessage.success('查询成功');
};

// 处理选中变化
const handleSelectionChange = (selection) => {
  console.log('选中的数据:', selection);
};
</script>

<template>
  <div class="search-table-demo" style="width: 100%; height: 100%">
    <NewSearchTable
      ref="searchTableRef"
      :search-config="searchConfig"
      :table-columns="tableColumns"
      :table-props="tableProps"
      :pagination-props="paginationProps"
      :request="fetchData"
      @search="handleSearch"
      @selection-change="handleSelectionChange"
    >
      <!-- 操作列插槽 -->
      <template #operation="{ row }">
        <el-button type="primary" size="small" @click="handleEdit(row)">
          编辑
        </el-button>
        <el-button type="danger" size="small" @click="handleDelete(row)">
          删除
        </el-button>
      </template>
    </NewSearchTable>
  </div>
</template>

<style scoped>
.search-table-demo {
  padding: 20px;
}
</style>
