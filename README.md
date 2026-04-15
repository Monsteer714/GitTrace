# GitTrace

Git merge conflict analysis and traceability adjustment tool

## 项目介绍

GitTrace是一个TypeScript库，用于分析Git合并冲突并自动调整追溯关系。它可以帮助开发团队在处理合并冲突时，保持追溯关系的一致性和完整性。

## 功能特性

- **冲突检测**：模拟Git合并过程，检测不同类型的冲突
- **解决方案分析**：分析用户如何解决冲突
- **追溯关系调整**：根据冲突解决方案自动调整追溯关系
- **TypeScript支持**：强类型保证代码质量
- **完整测试**：每个功能都有对应的测试用例
- **模块化设计**：清晰的模块划分，便于维护和扩展

## 安装

### 前提条件

- Node.js 14.0或更高版本
- npm 6.0或更高版本

### 安装步骤

1. 安装依赖：
   ```bash
   npm install
   ```

2. 构建项目：
   ```bash
   npm run build
   ```

## 基本使用

### 示例代码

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

## API文档

### GitTrace类

#### 构造函数

```typescript
constructor(repoPath: string = process.cwd())
```
- `repoPath`：Git仓库路径，默认为当前工作目录

#### 方法

##### init()

```typescript
async init(): Promise<boolean>
```
- 初始化Git仓库
- 返回：是否初始化成功

##### isGitRepo()

```typescript
async isGitRepo(): Promise<boolean>
```
- 检查是否为Git仓库
- 返回：是否为Git仓库

##### getCommitInfo(commitHash: string)

```typescript
async getCommitInfo(commitHash: string): Promise<{hash: string, author: string, date: Date, message: string} | null>
```
- 获取提交信息
- `commitHash`：提交哈希
- 返回：提交信息对象

##### resolveTraceabilityConflicts(baseCommit: string, branch1Commit: string, branch2Commit: string, mergeCommit: string, traceability: Traceability)

```typescript
async resolveTraceabilityConflicts(
  baseCommit: string,
  branch1Commit: string,
  branch2Commit: string,
  mergeCommit: string,
  traceability: Traceability
): Promise<Traceability>
```
- 解决追溯关系冲突
- `baseCommit`：基准提交哈希
- `branch1Commit`：分支1提交哈希
- `branch2Commit`：分支2提交哈希
- `mergeCommit`：合并提交哈希
- `traceability`：原始追溯关系
- 返回：调整后的追溯关系

### 类型定义

#### ConflictType

冲突类型枚举，基于Git官方源码：
- `CONFLICT_CONTENTS`：文本内容冲突
- `CONFLICT_BINARY`：二进制内容冲突
- `CONFLICT_FILE_DIRECTORY`：分别创建同名的文件和目录
- `CONFLICT_DISTINCT_MODES`：分别修改文件的权限且不同
- `CONFLICT_MODIFY_DELETE`：修改/删除冲突
- `CONFLICT_RENAME_RENAME`：重命名/重命名冲突
- `CONFLICT_RENAME_COLLIDES`：重命名碰撞冲突
- `CONFLICT_RENAME_DELETE`：重命名/删除文件
- `CONFLICT_DIR_RENAME_FILE_IN_WAY`：目录重命名文件冲突
- `CONFLICT_DIR_RENAME_COLLISION`：目录重命名碰撞冲突
- `CONFLICT_DIR_RENAME_SPLIT`：目录重命名分散冲突

#### Traceability

```typescript
interface Traceability {
  [filePath: string]: Trace[];
}
```
- 追溯关系映射，键为文件路径，值为该文件的追溯关系数组

#### Trace

```typescript
interface Trace {
  source: string;
  target: string;
  type: string;
  timestamp: number;
}
```
- 追溯信息接口
- `source`：源节点
- `target`：目标节点
- `type`：追溯类型
- `timestamp`：时间戳

## 项目结构

```
GitTrace/
├── src/
│   ├── types/            # 类型定义
│   │   └── index.ts
│   ├── modules/          # 核心模块
│   │   ├── gitOperations.ts        # Git操作模块
│   │   ├── resolutionAnalyzer.ts   # 解决方案分析模块
│   │   └── traceabilityAdjuster.ts # 追溯关系调整模块
│   ├── __tests__/        # 测试文件
│   │   ├── gitOperations.test.ts
│   │   ├── resolutionAnalyzer.test.ts
│   │   ├── traceabilityAdjuster.test.ts
│   │   └── index.test.ts
│   └── index.ts          # 主模块
├── dist/                 # 编译输出
├── tsconfig.json         # TypeScript配置
├── jest.config.js        # Jest配置
├── package.json          # 项目配置
└── README.md             # 项目说明
```

## 运行测试

```bash
npm test
```

## 构建项目

```bash
npm run build
```