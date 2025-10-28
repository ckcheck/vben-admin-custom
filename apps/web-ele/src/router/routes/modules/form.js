import { BasicLayout } from '#/layouts';

const routes = [
  {
    path: '/form',
    name: 'Form',
    component: BasicLayout,
    meta: {
      title: '表单页面',
      icon: 'ic:baseline-edit-note', // 图标
      order: 10, // 菜单排序，数字越小越靠前
    },
    children: [
      {
        path: 'basic',
        name: 'BasicForm',
        component: () => import('#/views/form/basic.vue'),
        meta: {
          title: '基础表单处理',
        },
      },
      {
        path: 'search-table',
        name: 'SearchTableDemo',
        component: () => import('#/views/demo/search-table.vue'),
        meta: {
          title: 'SearchTable示例',
        },
      },
    ],
  },
];

export default routes;
