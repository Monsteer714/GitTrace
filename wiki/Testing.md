# 测试指南

GitTrace项目使用Jest进行测试。本指南将帮助您了解如何运行和编写测试。

## 运行测试

### 运行所有测试

```bash
npm test
```

这将运行所有测试用例，并显示测试结果。

### 运行特定测试文件

```bash
npm test -- <test-file-path>
```

例如：

```bash
npm test -- src/__tests__/gitOperations.test.ts
```

### 运行测试并生成覆盖率报告

```bash
npm run test:coverage
```

这将生成测试覆盖率报告，并在`coverage`目录中保存HTML格式的报告。

## 测试文件结构

测试文件位于`src/__tests__`目录中，与被测试的模块对应：

- `gitOperations.test.ts`：测试GitOperations模块
- `resolutionAnalyzer.test.ts`：测试ResolutionAnalyzer模块
- `traceabilityAdjuster.test.ts`：测试TraceabilityAdjuster模块
- `index.test.ts`：测试GitTrace主类

## 编写测试

### 测试结构

测试文件遵循以下结构：

```typescript
describe('ModuleName', () => {
  beforeEach(() => {
    // 测试前的设置
  });

  afterEach(() => {
    // 测试后的清理
  });

  test('should do something', async () => {
    // 测试代码
  });
});
```

### 测试示例

以下是一个测试示例：

```typescript
describe('GitOperations', () => {
  let gitOps: GitOperations;

  beforeEach(() => {
    gitOps = new GitOperations('/path/to/test/repo');
  });

  test('should detect if it is a Git repo', async () => {
    const result = await gitOps.isGitRepo();
    expect(result).toBe(true);
  });
});
```

## 测试覆盖率

GitTrace项目的测试覆盖率目标是：

- 代码覆盖率：≥80%
- 分支覆盖率：≥70%
- 函数覆盖率：≥85%

## 测试最佳实践

1. **隔离测试**：每个测试应该独立运行，不依赖于其他测试的状态
2. **模拟依赖**：使用mock模拟外部依赖，如Git操作
3. **测试边界情况**：测试各种边界情况，如空输入、错误输入等
4. **测试命名清晰**：测试名称应该清晰地描述测试的目的
5. **保持测试简洁**：每个测试应该只测试一个功能点

## 测试工具

- **Jest**：测试框架
- **ts-jest**：TypeScript支持
- **simple-git**：Git操作库（用于测试）

## 常见测试问题

### 测试失败

如果测试失败，检查以下几点：

1. 确保测试环境正确设置
2. 检查Git仓库是否存在且可访问
3. 检查测试数据是否正确
4. 检查测试逻辑是否正确

### 测试超时

如果测试超时，可能是因为：

1. Git操作耗时过长
2. 测试逻辑中存在死循环
3. 网络或磁盘I/O问题

### 测试环境设置

为了确保测试正常运行，需要：

1. 确保Git已安装并在PATH中
2. 确保测试仓库存在且可访问
3. 确保测试仓库中有足够的提交历史