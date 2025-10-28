import { defineOverridesPreferences } from '@vben/preferences';

/**
 * @description 项目配置文件
 * 只需要覆盖项目中的一部分配置，不需要的配置不用覆盖，会自动使用默认配置
 * !!! 更改配置后请清空缓存，否则可能不生效
 */
export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    name: import.meta.env.VITE_APP_TITLE,
    accessMode: 'frontend', // 前端控制路由权限
    defaultHomePath: '/form/basic', // 设置默认首页为表单页面
    enablePreferences: false, // 隐藏设置按钮
  },
  widget: {
    fullscreen: true, // 全屏
    globalSearch: true, // 全局搜索
    languageToggle: true, // 语言切换
    lockScreen: true, // 锁屏
    notification: false, // 通知
    refresh: true, // 保留刷新
    sidebarToggle: true, // 保留侧边栏折叠
    themeToggle: true, // 主题切换
  },
});
