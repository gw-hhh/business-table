# Contributing

Thank you for your interest in BusinessTable. Please open an issue before substantial changes, describing the use case and expected behavior. For bugs, include a minimal reproduction, browser and dependency versions, and expected versus actual behavior. Do not include confidential business data.

## Development

Use Node.js 22.22.2+ (22.x) and pnpm 10.17.1. Branch from `development`, keep changes focused, and add regression tests. Preserve stable column IDs and avoid importing the legacy reference directory into production code.

```bash
npx pnpm@10.17.1 install --frozen-lockfile
npx pnpm@10.17.1 exec playwright install chromium
npx pnpm@10.17.1 run verify:release
```

Open a pull request against `development` with a summary, test results and screenshots for UI changes. The full release gate must pass before merging to `main`. Only submit material you have the right to contribute under the [project license](LICENSE-SCOPE.md). Keep legacy reference files separate, and use synthetic fixtures for tests, screenshots and examples. See the [security policy](SECURITY.md) for private reporting.

## 中文贡献说明

从 `development` 开始，PR 提交到 `development`。请写明预期与实际行为、复现步骤及测试结果；涉及界面时附上不含真实业务数据的截图。改动保持独立，保留稳定的列 ID，不要将 `reference/` 下的旧版代码引入正式实现。
