import { Traceability } from './types';
/**
 * Git合并冲突分析和追溯关系调整类
 */
export declare class GitTrace {
    private gitOps;
    private resolutionAnalyzer;
    private traceabilityAdjuster;
    /**
     * 构造函数
     * @param repoPath 仓库路径
     */
    constructor(repoPath?: string);
    /**
     * 解决追溯关系冲突
     * @param baseCommit 基准提交
     * @param branch1Commit 分支1提交
     * @param branch2Commit 分支2提交
     * @param mergeCommit 合并提交
     * @param traceability 原始追溯关系
     * @returns Promise<Traceability> 调整后的追溯关系
     */
    resolveTraceabilityConflicts(baseCommit: string, branch1Commit: string, branch2Commit: string, mergeCommit: string, traceability: Traceability): Promise<Traceability>;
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
     * @returns Promise<{hash: string, author: string, date: Date, message: string} | null> 提交信息
     */
    getCommitInfo(commitHash: string): Promise<import("./types").CommitInfo | null>;
}
