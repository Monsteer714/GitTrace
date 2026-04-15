"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GitTrace = void 0;
/**
 * 主模块
 * 整合所有功能，实现完整的冲突分析和追溯关系调整流程
 */
const gitOperations_1 = require("./modules/gitOperations");
const resolutionAnalyzer_1 = require("./modules/resolutionAnalyzer");
const traceabilityAdjuster_1 = require("./modules/traceabilityAdjuster");
/**
 * Git合并冲突分析和追溯关系调整类
 */
class GitTrace {
    /**
     * 构造函数
     * @param repoPath 仓库路径
     */
    constructor(repoPath = process.cwd()) {
        this.gitOps = new gitOperations_1.GitOperations(repoPath);
        this.resolutionAnalyzer = new resolutionAnalyzer_1.ResolutionAnalyzer(repoPath);
        this.traceabilityAdjuster = new traceabilityAdjuster_1.TraceabilityAdjuster();
    }
    /**
     * 解决追溯关系冲突
     * @param baseCommit 基准提交
     * @param branch1Commit 分支1提交
     * @param branch2Commit 分支2提交
     * @param mergeCommit 合并提交
     * @param traceability 原始追溯关系
     * @returns Promise<Traceability> 调整后的追溯关系
     */
    async resolveTraceabilityConflicts(baseCommit, branch1Commit, branch2Commit, mergeCommit, traceability) {
        try {
            // 1. 模拟合并，检测冲突
            const mergeResult = await this.gitOps.simulateMerge(baseCommit, branch1Commit, branch2Commit);
            if (mergeResult.success) {
                // 无冲突，直接返回原始追溯关系
                return traceability;
            }
            // 2. 分析用户解决方案
            const resolutions = await this.resolutionAnalyzer.analyzeUserResolutions(branch1Commit, branch2Commit, mergeCommit, mergeResult.conflicts);
            // 3. 调整追溯关系
            const updatedTraceability = this.traceabilityAdjuster.adjustTraceability(mergeResult.conflicts, resolutions, traceability);
            return updatedTraceability;
        }
        catch (error) {
            console.error('解决追溯关系冲突失败:', error);
            return traceability;
        }
    }
    /**
     * 初始化Git仓库
     * @returns Promise<boolean> 是否初始化成功
     */
    async init() {
        return this.gitOps.init();
    }
    /**
     * 检查是否为Git仓库
     * @returns Promise<boolean> 是否为Git仓库
     */
    async isGitRepo() {
        return this.gitOps.isGitRepo();
    }
    /**
     * 获取提交信息
     * @param commitHash 提交哈希
     * @returns Promise<{hash: string, author: string, date: Date, message: string} | null> 提交信息
     */
    async getCommitInfo(commitHash) {
        return this.gitOps.getCommitInfo(commitHash);
    }
}
exports.GitTrace = GitTrace;
//# sourceMappingURL=index.js.map