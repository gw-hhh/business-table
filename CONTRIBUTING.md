# Contributing

Thank you for your interest in BusinessTable. Please open an issue before substantial changes, describing the use case and expected behavior. For bugs, include a minimal reproduction, browser and dependency versions, and expected versus actual behavior. Do not include confidential business data.

## Development

Use Node.js 22.12+ and pnpm 10.17.1. Branch from `development`, keep changes focused, and add regression tests. Preserve stable column IDs and avoid importing the legacy reference directory into production code.

```bash
npx pnpm@10.17.1 install --frozen-lockfile
npx pnpm@10.17.1 exec playwright install chromium
npx pnpm@10.17.1 run verify:release
```

Open a pull request against `development` with a summary, test results and screenshots for UI changes. The full release gate must pass before merging to `main`. Only submit material you have the right to contribute; licensing is currently under review.
