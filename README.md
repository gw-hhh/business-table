# BusinessTable

[English](README.en.md) · [在线 Demo](https://gw-hhh.github.io/business-table/) · [版本下载](https://github.com/gw-hhh/business-table/releases) · [贡献指南](CONTRIBUTING.md) · [路线图](ROADMAP.md) · [更新日志](CHANGELOG.md) · [安全问题](SECURITY.md)

当报价、库存、订单等页面都需要搜索、分页、列设置和状态格式时，可以把共同的表格行为交给 BusinessTable。它基于 Vue 3、TypeScript 和 VXE Table。业务页面只提供列、数据来源和操作，表格负责查询状态、展示和布局。

## 本地运行 Demo

建议使用 Node.js 22.22.2+（22.x）和 pnpm 10.17.1。

```bash
git clone https://github.com/gw-hhh/business-table.git
cd business-table
npx pnpm@10.17.1 install --frozen-lockfile
npx pnpm@10.17.1 run dev --host 127.0.0.1
```

打开 http://127.0.0.1:5173/ 。也可以直接打开在线 Demo：在「视图」里选「评审中」，搜索「示例客户 B」，再打开「列设置」试试冻结列。Demo 使用虚构数据，不需要连接后台。

## 快速接入：一张本地报价表

在已有 Vue 3 项目中使用（Vue `>=3.5.43 <4`、VXE Table `>=4.21.10 <5`）。当前包通过 [GitHub Releases](https://github.com/gw-hhh/business-table/releases) 分发，未发布到 npm registry。

```bash
pnpm add "vxe-table@^4.21.10" "https://github.com/gw-hhh/business-table/releases/download/v1.0.0/company-business-table-1.0.0.tgz"
```

在 `main.ts` 注册表格底层组件并加载样式：

```ts
import { createApp } from 'vue'
import BusinessTablePlugin from '@company/business-table'
import '@company/business-table/style.css'
import App from './App.vue'

createApp(App).use(BusinessTablePlugin).mount('#app')
```

将以下内容放入 `App.vue`：

```vue
<script setup lang="ts">
import { BusinessTable, createLocalStoragePersistence, type ColumnConfig } from '@company/business-table'

type Quote = { id: string; customer: string; amount: number }

const rows: Quote[] = [
  { id: 'DEMO-001', customer: '示例客户 A', amount: 12500 },
  { id: 'DEMO-002', customer: '示例客户 B', amount: 19400 },
]

const columns: ColumnConfig<Quote>[] = [
  { id: 'quote-id', field: 'id', title: '报价编号', fixed: 'left' },
  { id: 'customer', field: 'customer', title: '客户', sortable: true },
  { id: 'amount', field: 'amount', title: '金额', type: 'currency', numberFormat: { style: 'currency', currency: 'CNY' } },
]

const persistence = createLocalStoragePersistence()
</script>

<template>
  <BusinessTable table-key="quotes.list" row-key="id" :data="rows" :columns="columns" :persistence="persistence" />
</template>
```

传入 `data` 时，搜索、排序和分页在浏览器内完成；如果服务端掌握完整数据，改传 `dataSource`，由业务接口处理查询。表格设置会通过示例中的适配器保存在当前浏览器。请为每张表使用独立的 `table-key`，并保持行键和列 ID 稳定。参见[本地数据、远程接口和配置保存](docs/USAGE.md)。

## 适用范围

组件管理表格，不提供业务后台。行操作由宿主应用编写；鉴权、数据写入、审批和审计由业务系统负责。Demo 中的操作只展示反馈，不修改后端数据。需要固定高度、虚拟滚动或完整替换旧系统时，请先查看[使用说明](docs/USAGE.md)和[迁移矩阵](docs/LEGACY-MIGRATION.md)。

## Release gate

发布候选提交必须通过可移植性与 SFC 审计、类型检查、单元测试、组件库和 Demo 构建、包入口检查，以及 Chromium 端到端测试。安装 Chromium 后运行 `npx pnpm@10.17.1 run verify:release`。

Playwright 同时检查开发页面和构建后的 Demo，捕获 console.error、pageerror、原生 window error 和 unhandledrejection。单独运行 E2E 前先执行 `npm run build:demo`。

迁移范围、旧版功能/UI/交互差异及分批计划见 [迁移矩阵](docs/LEGACY-MIGRATION.md)。旧版参考材料不参与正式构建。Provider 生命周期与分页行为见 [使用说明](docs/USAGE.md)。

## 授权

项目自有部分采用 [MIT](LICENSE)。旧版参考材料和第三方依赖不在此授权范围内，详见[许可证范围](LICENSE-SCOPE.md)。
