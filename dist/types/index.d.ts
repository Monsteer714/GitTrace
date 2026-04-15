/**
 * 冲突类型枚举，基于Git官方源码
 */
export declare enum ConflictType {
    CONFLICT_CONTENTS = "CONFLICT_CONTENTS",
    CONFLICT_BINARY = "CONFLICT_BINARY",
    CONFLICT_FILE_DIRECTORY = "CONFLICT_FILE_DIRECTORY",
    CONFLICT_DISTINCT_MODES = "CONFLICT_DISTINCT_MODES",
    CONFLICT_MODIFY_DELETE = "CONFLICT_MODIFY_DELETE",
    CONFLICT_RENAME_RENAME = "CONFLICT_RENAME_RENAME",
    CONFLICT_RENAME_COLLIDES = "CONFLICT_RENAME_COLLIDES",
    CONFLICT_RENAME_DELETE = "CONFLICT_RENAME_DELETE",
    CONFLICT_DIR_RENAME_FILE_IN_WAY = "CONFLICT_DIR_RENAME_FILE_IN_WAY",
    CONFLICT_DIR_RENAME_COLLISION = "CONFLICT_DIR_RENAME_COLLISION",
    CONFLICT_DIR_RENAME_SPLIT = "CONFLICT_DIR_RENAME_SPLIT"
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
export declare enum ResolutionType {
    MERGE = "MERGE",
    RENAME_ONE = "RENAME_ONE",
    RENAME_BOTH = "RENAME_BOTH",
    DELETE_BOTH = "DELETE_BOTH",
    DELETE_ONE = "DELETE_ONE",
    KEEP = "KEEP",
    DELETE = "DELETE"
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
