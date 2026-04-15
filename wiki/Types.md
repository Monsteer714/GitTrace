# 类型定义

本文档详细介绍了GitTrace库中使用的类型定义。

## ConflictType 枚举

冲突类型枚举，基于Git官方源码：

| 枚举值 | 描述 |
|-------|------|
| `CONFLICT_CONTENTS` | 文本内容冲突 |
| `CONFLICT_BINARY` | 二进制内容冲突 |
| `CONFLICT_FILE_DIRECTORY` | 分别创建同名的文件和目录 |
| `CONFLICT_DISTINCT_MODES` | 分别修改文件的权限且不同 |
| `CONFLICT_MODIFY_DELETE` | 修改/删除冲突 |
| `CONFLICT_RENAME_RENAME` | 重命名/重命名冲突 |
| `CONFLICT_RENAME_COLLIDES` | 重命名碰撞冲突 |
| `CONFLICT_RENAME_DELETE` | 重命名/删除文件 |
| `CONFLICT_DIR_RENAME_FILE_IN_WAY` | 目录重命名文件冲突 |
| `CONFLICT_DIR_RENAME_COLLISION` | 目录重命名碰撞冲突 |
| `CONFLICT_DIR_RENAME_SPLIT` | 目录重命名分散冲突 |

## Conflict 接口

冲突信息接口：

```typescript
interface Conflict {
  file_path: string;
  type: ConflictType;
  base_commit?: string;
  branch1_commit?: string;
  branch2_commit?: string;
}
```

- `file_path`：冲突文件路径
- `type`：冲突类型
- `base_commit`：基准提交哈希（可选）
- `branch1_commit`：分支1提交哈希（可选）
- `branch2_commit`：分支2提交哈希（可选）

## ResolutionType 枚举

解决方案类型：

| 枚举值 | 描述 |
|-------|------|
| `MERGE` | 合并内容 |
| `RENAME_ONE` | 重命名一个文件 |
| `RENAME_BOTH` | 重命名两个文件 |
| `DELETE_BOTH` | 删除两个文件 |
| `DELETE_ONE` | 删除一个文件 |
| `KEEP` | 保留文件 |
| `DELETE` | 删除文件 |

## Resolution 接口

解决方案接口：

```typescript
interface Resolution {
  type: ResolutionType;
  target?: string;
  kept?: string;
  renamed?: string;
  renamed_list?: string[];
  files?: string[];
}
```

- `type`：解决方案类型
- `target`：目标文件路径（可选）
- `kept`：保留的文件路径（可选）
- `renamed`：重命名后的文件路径（可选）
- `renamed_list`：重命名后的文件路径列表（可选）
- `files`：文件路径列表（可选）

## Traceability 接口

追溯关系接口：

```typescript
interface Traceability {
  [filePath: string]: Trace[];
}
```

- 键为文件路径，值为该文件的追溯关系数组

## Trace 接口

追溯信息接口：

```typescript
interface Trace {
  source: string;
  target: string;
  type: string;
  timestamp: number;
}
```

- `source`：源节点
- `target`：目标节点
- `type`：追溯类型
- `timestamp`：时间戳

## CommitInfo 接口

提交信息接口：

```typescript
interface CommitInfo {
  hash: string;
  author: string;
  date: Date;
  message: string;
}
```

- `hash`：提交哈希
- `author`：作者
- `date`：提交日期
- `message`：提交信息

## MergeResult 接口

合并结果接口：

```typescript
interface MergeResult {
  success: boolean;
  conflicts: Conflict[];
  merge_commit?: string;
}
```

- `success`：合并是否成功
- `conflicts`：冲突列表
- `merge_commit`：合并提交哈希（可选）

## FileInfo 接口

文件信息接口：

```typescript
interface FileInfo {
  path: string;
  exists: boolean;
  content?: string;
  mode?: string;
}
```

- `path`：文件路径
- `exists`：文件是否存在
- `content`：文件内容（可选）
- `mode`：文件权限模式（可选）