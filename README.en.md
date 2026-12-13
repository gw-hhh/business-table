# BusinessTable

BusinessTable is a Vue 3 and TypeScript component for pages like quotes, inventory and orders that share the same table behavior. You provide the columns, data and actions. The table handles search, pagination, named views and layout, using VXE Table underneath.

[中文文档](README.md) · [Live demo](https://gw-hhh.github.io/business-table/) · [Release downloads](https://github.com/gw-hhh/business-table/releases) · [Usage](docs/USAGE.md) · [Contributing](CONTRIBUTING.md) · [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md)

## Features

- Local data or remote data providers with pagination and cancellation.
- Column visibility, width, ordering and left/right pinning.
- Named views, value mapping, numeric and currency formatting, and row actions.
- Stable column IDs and pluggable persistence (local storage or backend API).
- Type checking, unit tests, library and demo builds, and Chromium end-to-end tests.

## Getting started

Use Node.js 22.22.2+ (22.x) and pnpm 10.17.1.

```bash
git clone https://github.com/gw-hhh/business-table.git
cd business-table
npx pnpm@10.17.1 install --frozen-lockfile
npx pnpm@10.17.1 run dev --host 127.0.0.1
```

Open http://127.0.0.1:5173/. The demo runs with sample data and does not need a business backend. Try the named view, keyword search, and column settings. The demo UI labels are in Chinese. Do not enter real business data.

## Add the table to a Vue app

Use an existing Vue 3 app (Vue `>=3.5.43 <4`, VXE Table `>=4.21.10 <5`). Install the package from [GitHub Releases](https://github.com/gw-hhh/business-table/releases); it is not on the npm registry.

```bash
pnpm add "vxe-table@^4.21.10" "https://github.com/gw-hhh/business-table/releases/download/v1.0.0/company-business-table-1.0.0.tgz"
```

Register the plugin and load the stylesheet in `main.ts`:

```ts
import { createApp } from 'vue'
import BusinessTablePlugin from '@company/business-table'
import '@company/business-table/style.css'
import App from './App.vue'

createApp(App).use(BusinessTablePlugin).mount('#app')
```

Put this in `App.vue`:

```vue
<script setup lang="ts">
import { BusinessTable, createLocalStoragePersistence, type ColumnConfig } from '@company/business-table'

type Quote = { id: string; customer: string; amount: number }

const rows: Quote[] = [
  { id: 'DEMO-001', customer: 'Example A', amount: 12500 },
  { id: 'DEMO-002', customer: 'Example B', amount: 19400 },
]

const columns: ColumnConfig<Quote>[] = [
  { id: 'quote-id', field: 'id', title: 'Quote ID', fixed: 'left' },
  { id: 'customer', field: 'customer', title: 'Customer', sortable: true },
  { id: 'amount', field: 'amount', title: 'Amount', type: 'currency', numberFormat: { style: 'currency', currency: 'CNY' } },
]

const persistence = createLocalStoragePersistence()
</script>

<template>
  <BusinessTable table-key="quotes.list" row-key="id" :data="rows" :columns="columns" :persistence="persistence" />
</template>
```

Pass `data` to search, sort and paginate rows in the browser, or supply `dataSource` to delegate queries to your API. This example stores table preferences in the current browser. Use a different `table-key` for each table and keep row keys and column IDs stable. See the [integration guide (Chinese)](docs/USAGE.md) for provider and persistence examples.

## Scope

BusinessTable manages table behavior. Your app owns action handlers; your backend owns authorization, writes, approvals and audit logging. Demo actions show feedback without writing to a server. If you need fixed-height virtual scrolling or a drop-in replacement for the legacy system, check the [known limitations](docs/USAGE.md) and [migration matrix](docs/LEGACY-MIGRATION.md) before adopting it.

## Release checks

```bash
npx pnpm@10.17.1 exec playwright install chromium
npx pnpm@10.17.1 run verify:release
```

This gate checks portability, Vue SFC syntax, types, unit tests, both builds, package entry points, and Chromium end-to-end behavior. See the [migration matrix](docs/LEGACY-MIGRATION.md) for differences from the legacy interface.

## Licensing

The original project is available under [MIT](LICENSE). The [license scope](LICENSE-SCOPE.md) explains the exclusions for legacy reference material and third-party dependencies.
