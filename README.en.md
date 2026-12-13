# BusinessTable

A configuration-driven Vue 3 and TypeScript table component for business applications, built on VXE Table. It separates business data and actions from reusable table behavior.

[中文文档](README.md) · [Usage](docs/USAGE.md) · [Contributing](CONTRIBUTING.md) · [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Security](SECURITY.md)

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

Open http://127.0.0.1:5173/. The demo runs with sample data and does not need a business backend. Try filters, pagination, column settings, and named views. Do not enter real business data.

```vue
<BusinessTable table-key="asset.list" row-key="id" :columns="columns" :data-source="dataSource" :persistence="persistence" :views="views" :actions="actions" />
```

## Release checks

```bash
npx pnpm@10.17.1 exec playwright install chromium
npx pnpm@10.17.1 run verify:release
```

This gate checks portability, Vue SFC syntax, types, unit tests, both builds, package entry points, and Chromium end-to-end behavior. See the [migration matrix](docs/LEGACY-MIGRATION.md) for differences from the legacy interface.

## Licensing

The package is currently marked `UNLICENSED`. Public visibility does not grant reuse rights. The legacy material under `reference/` is reviewed separately and is not part of the build or published demo. Third-party dependencies retain their own licenses.
