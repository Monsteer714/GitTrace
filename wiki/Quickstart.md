# 快速开始

本指南将帮助您快速上手GitTrace，了解其基本用法和功能。

## 基本用法

### 1. 导入GitTrace

首先，在您的项目中导入GitTrace：

```typescript
import { GitTrace } from 'gittrace';
import { Traceability } from 'gittrace/dist/types';
```

如果您是在本地开发环境中使用：

```typescript
import { GitTrace } from './dist/index';
import { Traceability } from './dist/types';
```

### 2. 创建GitTrace实例

创建一个GitTrace实例，指定Git仓库路径：

```typescript
// 创建GitTrace实例，指向Git仓库
const gitlet = new GitTrace('/path/to/git/repo');

// 检查是否为Git仓库
const isGitRepo = await gitlet.isGitRepo();
console.log('Is Git repo:', isGitRepo);

if (!isGitRepo) {
  console.error('Not a Git repository');
  return;
}
```

### 3. 定义提交哈希

指定要分析的提交哈希：

```typescript
// 定义提交哈希
const baseCommit = 'base-commit-hash';
const branch1Commit = 'branch1-commit-hash';
const branch2Commit = 'branch2-commit-hash';
const mergeCommit = 'merge-commit-hash';
```

### 4. 定义追溯关系

创建原始追溯关系对象：

```typescript
// 模拟追溯关系
const originalTraceability: Traceability = {
  'file1.txt': [
    {
      source: 'REQ-001',
      target: 'file1.txt',
      type: 'implements',
      timestamp: Date.now()
    }
  ]
};
```

### 5. 解决追溯关系冲突

使用GitTrace解决追溯关系冲突：

```typescript
// 解决追溯关系冲突
const updatedTraceability = await gitlet.resolveTraceabilityConflicts(
  baseCommit,
  branch1Commit,
  branch2Commit,
  mergeCommit,
  originalTraceability
);

console.log('Updated traceability:', JSON.stringify(updatedTraceability, null, 2));
```

## 完整示例

以下是一个完整的使用示例：

```typescript
import { GitTrace } from './dist/index';
import { Traceability } from './dist/types';

async function main() {
  // 创建GitTrace实例，指向Git仓库
  const gitlet = new GitTrace('/path/to/git/repo');

  // 检查是否为Git仓库
  const isGitRepo = await gitlet.isGitRepo();
  console.log('Is Git repo:', isGitRepo);

  if (!isGitRepo) {
    console.error('Not a Git repository');
    return;
  }

  // 定义提交哈希
  const baseCommit = 'base-commit-hash';
  const branch1Commit = 'branch1-commit-hash';
  const branch2Commit = 'branch2-commit-hash';
  const mergeCommit = 'merge-commit-hash';

  // 模拟追溯关系
  const originalTraceability: Traceability = {
    'file1.txt': [
      {
        source: 'REQ-001',
        target: 'file1.txt',
        type: 'implements',
        timestamp: Date.now()
      }
    ]
  };

  // 解决追溯关系冲突
  const updatedTraceability = await gitlet.resolveTraceabilityConflicts(
    baseCommit,
    branch1Commit,
    branch2Commit,
    mergeCommit,
    originalTraceability
  );

  console.log('Updated traceability:', JSON.stringify(updatedTraceability, null, 2));
}

main();
```

## 运行示例

1. 确保您已经构建了项目：
   ```bash
   npm run build
   ```

2. 创建一个包含上述代码的文件，例如`example.ts`

3. 编译并运行示例：
   ```bash
   npx ts-node example.ts
   ```

## 下一步

- 查看[API参考](API.md)了解更多详细信息
- 了解[核心模块](CoreModules.md)的工作原理
- 查看[类型定义](Types.md)了解数据结构