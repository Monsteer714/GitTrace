import { CommitInfo, FileInfo, MergeResult } from '../types';
/**
 * Git操作类
 */
export declare class GitOperations {
    private git;
    /**
     * 构造函数
     * @param repoPath 仓库路径
     */
    constructor(repoPath?: string);
    /**
     * 初始化Git仓库
     * @returns Promise<boolean> 是否初始化成功
     */
    init(): Promise<boolean>;
    /**
     * 检查是否为Git仓库
     * @returns Promise<boolean> 是否为Git仓库
     */
    isGitRepo(): Promise<boolean>;
    /**
     * 获取提交信息
     * @param commitHash 提交哈希
     * @returns Promise<CommitInfo | null> 提交信息
     */
    getCommitInfo(commitHash: string): Promise<CommitInfo | null>;
    /**
     * 获取文件信息
     * @param filePath 文件路径
     * @param commitHash 提交哈希
     * @returns Promise<FileInfo> 文件信息
     */
    getFileInfo(filePath: string, commitHash: string): Promise<FileInfo>;
    /**
     * 模拟合并操作，检测冲突
     * @param baseCommit 基准提交
     * @param branch1Commit 分支1提交
     * @param branch2Commit 分支2提交
     * @returns Promise<MergeResult> 合并结果
     */
    simulateMerge(baseCommit: string, branch1Commit: string, branch2Commit: string): Promise<MergeResult>;
    /**
     * 获取所有文件路径
     * @param baseCommit 基准提交
     * @param branch1Commit 分支1提交
     * @param branch2Commit 分支2提交
     * @returns Promise<string[]> 文件路径列表
     */
    private getAllFilePaths;
    /**
     * 获取提交中的文件列表
     * @param commitHash 提交哈希
     * @returns Promise<string[]> 文件路径列表
     */
    private getCommitFiles;
    /**
     * 检测文件冲突
     * @param filePath 文件路径
     * @param baseCommit 基准提交
     * @param branch1Commit 分支1提交
     * @param branch2Commit 分支2提交
     * @returns Promise<Conflict | null> 冲突信息
     */
    private detectConflict;
}
