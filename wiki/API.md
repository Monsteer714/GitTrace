# API参考

本文档提供了GitTrace库的详细API参考。

## GitTrace类

### 构造函数

```typescript
constructor(repoPath: string = process.cwd())
```

- **参数**：
  - `repoPath`：Git仓库路径，默认为当前工作目录

- **返回值**：GitTrace实例

### 方法

#### init()

```typescript
async init(): Promise<boolean>
```

- **描述**：初始化Git仓库
- **返回值**：是否初始化成功

#### isGitRepo()

```typescript
async isGitRepo(): Promise<boolean>
```

- **描述**：检查是否为Git仓库
- **返回值**：是否为Git仓库

#### getCommitInfo(commitHash: string)

```typescript
async getCommitInfo(commitHash: string): Promise<{hash: string, author: string, date: Date, message: string} | null>
```

- **描述**：获取提交信息
- **参数**：
  - `commitHash`：提交哈希
- **返回值**：提交信息对象或null

#### resolveTraceabilityConflicts(baseCommit: string, branch1Commit: string, branch2Commit: string, mergeCommit: string, traceability: Traceability)

```typescript
async resolveTraceabilityConflicts(
  baseCommit: string,
  branch1Commit: string,
  branch2Commit: string,
  mergeCommit: string,
  traceability: Traceability
): Promise<Traceability>
```

- **描述**：解决追溯关系冲突
- **参数**：
  - `baseCommit`：基准提交哈希
  - `branch1Commit`：分支1提交哈希
  - `branch2Commit`：分支2提交哈希
  - `mergeCommit`：合并提交哈希
  - `traceability`：原始追溯关系
- **返回值**：调整后的追溯关系

## 核心模块API

### GitOperations类

#### 构造函数

```typescript
constructor(repoPath: string = process.cwd())
```

- **参数**：
  - `repoPath`：仓库路径

#### 方法

##### init()

```typescript
async init(): Promise<boolean>
```

- **描述**：初始化Git仓库
- **返回值**：是否初始化成功

##### isGitRepo()

```typescript
async isGitRepo(): Promise<boolean>
```

- **描述**：检查是否为Git仓库
- **返回值**：是否为Git仓库

##### getCommitInfo(commitHash: string)

```typescript
async getCommitInfo(commitHash: string): Promise<CommitInfo | null>
```

- **描述**：获取提交信息
- **参数**：
  - `commitHash`：提交哈希
- **返回值**：提交信息对象或null

##### getFileInfo(filePath: string, commitHash: string)

```typescript
async getFileInfo(filePath: string, commitHash: string): Promise<FileInfo>
```

- **描述**：获取文件信息
- **参数**：
  - `filePath`：文件路径
  - `commitHash`：提交哈希
- **返回值**：文件信息对象

##### simulateMerge(baseCommit: string, branch1Commit: string, branch2Commit: string)

```typescript
async simulateMerge(baseCommit: string, branch1Commit: string, branch2Commit: string): Promise<MergeResult>
```

- **描述**：模拟合并操作，检测冲突
- **参数**：
  - `baseCommit`：基准提交
  - `branch1Commit`：分支1提交
  - `branch2Commit`：分支2提交
- **返回值**：合并结果对象

### ResolutionAnalyzer类

#### 构造函数

```typescript
constructor(repoPath: string = process.cwd())
```

- **参数**：
  - `repoPath`：仓库路径

#### 方法

##### analyzeUserResolutions(branch1Commit: string, branch2Commit: string, mergeCommit: string, conflicts: Conflict[])

```typescript
async analyzeUserResolutions(
  branch1Commit: string, 
  branch2Commit: string, 
  mergeCommit: string, 
  conflicts: Conflict[]
): Promise<{[filePath: string]: Resolution}>
```

- **描述**：分析用户解决方案
- **参数**：
  - `branch1Commit`：分支1提交
  - `branch2Commit`：分支2提交
  - `mergeCommit`：合并提交
  - `conflicts`：冲突列表
- **返回值**：解决方案映射

### TraceabilityAdjuster类

#### 构造函数

```typescript
constructor()
```

#### 方法

##### adjustTraceability(conflicts: Conflict[], resolutions: {[filePath: string]: Resolution}, traceability: Traceability)

```typescript
adjustTraceability(
  conflicts: Conflict[],
  resolutions: {[filePath: string]: Resolution},
  traceability: Traceability
): Traceability
```

- **描述**：调整追溯关系
- **参数**：
  - `conflicts`：冲突列表
  - `resolutions`：解决方案映射
  - `traceability`：原始追溯关系
- **返回值**：调整后的追溯关系