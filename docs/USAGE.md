# 使用说明

从[最小接入示例](../README.md#快速接入一张本地报价表)开始，或者先试[在线 Demo](https://gw-hhh.github.io/business-table/)。Demo 使用虚构数据，无需后端。

## 选择数据来源

| 场景 | 传给组件 | 谁负责查询 |
| --- | --- | --- |
| 数据已完整加载且数量较小 | `data` | 组件在浏览器内搜索、筛选、排序和分页 |
| 数据量较大，或接口只返回一页 | `dataSource` | 后端处理查询，返回当前页与筛选后的总条数 |

### 远程接口示例

`DataSource.query(query)` 接收从 1 开始的页码、每页条数、关键词、排序、筛选、当前视图 ID 和取消信号。适配器返回 `{ rows, total }`；`total` 是匹配查询的**总条数**，不是当前页长度。下面的 `/api/quotes` 及参数名只是示例，需要换成自己的接口：

```ts
import type { DataSource, QueryResult } from '@company/business-table'

type Quote = { id: string; customer: string; amount: number }

export const quoteSource: DataSource<Quote> = {
  async query({ page, pageSize, keyword, sorts, filters, viewId, signal }) {
    const params = new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
      sorts: JSON.stringify(sorts),
      filters: JSON.stringify(filters),
    })
    if (keyword) params.set('keyword', keyword)
    if (viewId) params.set('viewId', viewId)

    const response = await fetch(`/api/quotes?${params}`, { signal })
    if (!response.ok) throw new Error(`报价查询失败：HTTP ${response.status}`)
    return (await response.json()) as QueryResult<Quote>
  },
}
```

页面上用 `:data-source="quoteSource"` 替换 `:data="rows"`。服务端应按用户权限查询，并校验排序和筛选字段；不要把表格列配置当作访问控制。

## 保存列设置

| 要保存到哪里 | 用法 |
| --- | --- |
| 不保存 | 不传 `persistence`，设置只留在当前组件实例 |
| 当前浏览器 | `createLocalStoragePersistence()`，按 `table-key` 区分表格 |
| 服务端 | 实现 `Persistence` 的 `load(tableKey)` 和 `save(tableKey, config)`，或使用 `createHttpPersistence('/api/table-config')` 对接后端 |

内置 HTTP 适配器用 `GET /api/table-config?tableKey=...` 读取（未保存可以返回 404），用 `PUT /api/table-config` 发送 `{ tableKey, config }`。登录用户之间的配置隔离由宿主系统处理。不要随意修改 `table-key` 或列 `id`；否则已保存的设置可能无法对应到新列。列标题可以改，稳定 ID 不用跟着改。

## 接口速查

- `row-key`：指定行主键字段；值须唯一且稳定。
- `columns`：定义列的 `id`、`field`、`title`，以及可选的宽度、冻结、格式化和值映射。
- `views`：配置具名视图，可附默认列、筛选和排序；切换视图不是后台权限切换。
- `actions`：行操作的文字、位置和回调；修改、删除等实际业务动作由回调实现。
- `queryChange`、`configChange`、`viewChange`：宿主可以监听查询、配置和视图变化。

## Provider 查询

组件每次发起查询都会取消上一次的 `query.signal`。适配器应把它传给请求客户端，例如 `fetch(url, { signal: query.signal })`。即使适配器暂时不支持取消，组件也只接受最新请求的结果、错误和 loading 状态；卸载、替换 Provider 或切回本地 data 后，旧结果不会写回。

`queryChange` 事件和 Provider 各自收到独立的查询快照，筛选值使用可结构化克隆的数据（例如字符串、数字、日期、数组和普通对象）。两者修改参数不会改变组件内部查询或输入 View。当前请求失败时保留上一次显示的数据，并提供错误提示；点击刷新可重试。

## 分页与加载

搜索、排序、切换 View 和修改每页条数都会回到第 1 页，每次操作只发起一次查询。本地数据减少时页码收敛到最后有效页，空数据使用第 1 / 1 页。远程返回的 total 如果使当前页越界，组件会自动补查最后有效页。

组件内置加载提示与 `aria-busy`，不要求宿主额外注册 VXE Loading 组件。表格使用内容自然高度；如需固定高度或虚拟滚动，应另外设计明确的高度配置，不能在无固定高度的自适应父容器中使用 VXE `height="auto"`。

## 从哪里读源码

- [类型契约](https://github.com/gw-hhh/business-table/blob/v1.0.0/src/types.ts)：列、查询、视图、行操作与配置。
- [表格组件](https://github.com/gw-hhh/business-table/blob/v1.0.0/src/BusinessTable.vue)：协调查询、交互和展示。
- [配置适配器](https://github.com/gw-hhh/business-table/blob/v1.0.0/src/persistence.ts)：浏览器和 HTTP 持久化。
- [报价 Demo](https://github.com/gw-hhh/business-table/tree/v1.0.0/demo)：将模拟数据、视图和操作接到组件，不依赖旧版参考包。
