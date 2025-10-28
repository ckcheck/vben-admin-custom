/**
 * 自动注册 common 目录下的所有组件
 * 组件名称规则：文件夹名称转为 PascalCase
 * 例如：SearchForm -> SearchForm
 *      UserTable -> UserTable
 */

// 自动导入 common 目录下所有组件的 index.js
const modules = import.meta.glob('./common/**/index.js', { eager: true });

// 存储所有组件
const components = {};

// 遍历模块
Object.keys(modules).forEach((path) => {
  const module = modules[path];
  const component = module.default;

  if (component) {
    // 从路径提取组件名称
    // ./common/SearchForm/index.js -> SearchForm
    const match = path.match(/\/common\/(.+)\/index\.js$/);
    if (match && match[1]) {
      const componentName = match[1];
      components[componentName] = component;
    }
  }
});

/**
 * 注册所有组件到 Vue 实例
 * @param {App} app - Vue 应用实例
 */
export function registerGlobalComponents(app) {
  Object.keys(components).forEach((name) => {
    app.component(name, components[name]);
  });
}

// 导出组件，支持按需引入
export { components };
export default components;
