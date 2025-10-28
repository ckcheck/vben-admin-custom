import { BasicLayout } from '#/layouts';

const routes = [
  {
    path: '/form2',
    name: 'Form2',
    component: BasicLayout,
    meta: {
      title: '表单页面2',
      icon: 'ic:baseline-edit-note', // 图标
      order: 10, // 菜单排序，数字越小越靠前
    },
    children: [
      {
        path: 'basic2',
        name: 'BasicForm2',
        component: () => import('#/views/form/basic.vue'),
        meta: {
          title: '基础表单处理',
        },
      },
      {
        path: 'search-table2',
        name: 'SearchTableDemo2',
        component: () => import('#/views/demo/search-table.vue'),
        meta: {
          title: 'SearchTable示例',
        },
      },
    ],
  },
];

export default routes;
