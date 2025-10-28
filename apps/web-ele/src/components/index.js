/**
 * 组件统一导出入口
 * 1. 自动注册 common 下的所有组件为全局组件
 * 2. 支持按需导入单个组件
 */

import { components, registerGlobalComponents } from './register';

// 默认导出：注册函数
export default {
  install(app) {
    registerGlobalComponents(app);
  },
};

// 按需导出：单个组件
export { components };

// 也可以直接导出具体组件
// export { default as SearchForm } from './common/SearchForm';
