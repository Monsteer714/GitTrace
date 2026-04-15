/**
 * 冲突类型枚举，基于Git官方源码
 */
export enum ConflictType {
  // 内容冲突
  CONFLICT_CONTENTS = 'CONFLICT_CONTENTS',
  // 二进制内容冲突
  CONFLICT_BINARY = 'CONFLICT_BINARY',
  // 文件与目录冲突
  CONFLICT_FILE_DIRECTORY = 'CONFLICT_FILE_DIRECTORY',
  // 文件权限冲突
  CONFLICT_DISTINCT_MODES = 'CONFLICT_DISTINCT_MODES',
  // 修改/删除冲突
  CONFLICT_MODIFY_DELETE = 'CONFLICT_MODIFY_DELETE',
  // 重命名/重命名冲突
  CONFLICT_RENAME_RENAME = 'CONFLICT_RENAME_RENAME',
  // 重命名碰撞冲突
  CONFLICT_RENAME_COLLIDES = 'CONFLICT_RENAME_COLLIDES',
  // 重命名/删除冲突
  CONFLICT_RENAME_DELETE = 'CONFLICT_RENAME_DELETE',
  // 目录重命名文件冲突
  CONFLICT_DIR_RENAME_FILE_IN_WAY = 'CONFLICT_DIR_RENAME_FILE_IN_WAY',
  // 目录重命名碰撞冲突
  CONFLICT_DIR_RENAME_COLLISION = 'CONFLICT_DIR_RENAME_COLLISION',
  // 目录重命名分散冲突
  CONFLICT_DIR_RENAME_SPLIT = 'CONFLICT_DIR_RENAME_SPLIT'
}

/**
 * 冲突信息接口
 */
export interface Conflict {
  file_path: string;
  type: ConflictType;
  base_commit?: string;
  branch1_commit?: string;
  branch2_commit?: string;
}

/**
 * 解决方案类型
 */
export enum ResolutionType {
  // 合并内容
  MERGE = 'MERGE',
  // 重命名一个
  RENAME_ONE = 'RENAME_ONE',
  // 重命名两个
  RENAME_BOTH = 'RENAME_BOTH',
  // 删除两个
  DELETE_BOTH = 'DELETE_BOTH',
  // 删除一个
  DELETE_ONE = 'DELETE_ONE',
  // 保留文件
  KEEP = 'KEEP',
  // 删除文件
  DELETE = 'DELETE'
}

/**
 * 解决方案接口
 */
export interface Resolution {
  type: ResolutionType;
  target?: string;
  kept?: string;
  renamed?: string;
  renamed_list?: string[];
  files?: string[];
}

/**
 * 追溯关系接口
 */
export interface Traceability {
  [filePath: string]: Trace[];
}

/**
 * 追溯信息接口
 */
export interface Trace {
  source: string;
  target: string;
  type: string;
  timestamp: number;
}

/**
 * 提交信息接口
 */
export interface CommitInfo {
  hash: string;
  author: string;
  date: Date;
  message: string;
}

/**
 * 合并结果接口
 */
export interface MergeResult {
  success: boolean;
  conflicts: Conflict[];
  merge_commit?: string;
}

/**
 * 文件信息接口
 */
export interface FileInfo {
  path: string;
  exists: boolean;
  content?: string;
  mode?: string;
}