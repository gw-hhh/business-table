# BusinessTable

[English](README.en.md) · [在线 Demo](https://gw-hhh.github.io/business-table/) · [贡献指南](CONTRIBUTING.md) · [路线图](ROADMAP.md) · [更新日志](CHANGELOG.md) · [安全问题](SECURITY.md)

企业级、配置驱动的 Vue 3 通用业务表格二次封装。业务页面只负责数据、列定义、持久化适配器和业务操作；分页、列设置、视图、格式化与操作布局由组件提供。

## 本地运行 Demo

建议使用 Node.js 22.22.2+（22.x）和 pnpm 10.17.1。

```bash
git clone https://github.com/gw-hhh/business-table.git
cd business-table
npx pnpm@10.17.1 install --frozen-lockfile
npx pnpm@10.17.1 run dev --host 127.0.0.1
```

打开 http://127.0.0.1:5173/ 。Demo 使用演示数据，不需要连接业务后台。可体验列设置、分页、筛选与视图；不要录入真实业务数据。

## 快速接入

```vue
<BusinessTable table-key="asset.list" row-key="id" :columns="columns" :data-source="dataSource" :persistence="persistence" :views="views" :actions="actions" />
```

支持本地 data 或远程 dataSource。用户配置使用稳定 column.id 保存，不保存 VXE 内部对象。

## Release gate

发布候选提交必须通过可移植性与 SFC 审计、类型检查、单元测试、组件库和 Demo 构建、包入口检查，以及 Chromium 端到端测试。安装 Chromium 后运行 `npx pnpm@10.17.1 run verify:release`。

Playwright 同时检查开发页面和构建后的 Demo，捕获 console.error、pageerror、原生 window error 和 unhandledrejection。单独运行 E2E 前先执行 `npm run build:demo`。

迁移范围、旧版功能/UI/交互差异及分批计划见 [迁移矩阵](docs/LEGACY-MIGRATION.md)。旧版参考材料不参与正式构建。Provider 生命周期与分页行为见 [使用说明](docs/USAGE.md)。

## 授权

项目自有部分采用 [MIT](LICENSE)。旧版参考材料和第三方依赖不在此授权范围内，详见[许可证范围](LICENSE-SCOPE.md)。
