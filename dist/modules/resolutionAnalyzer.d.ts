/**
 * 用户解决方案分析模块
 * 负责分析用户如何解决冲突
 */
import { Conflict, Resolution } from '../types';
/**
 * 解决方案分析器类
 */
export declare class ResolutionAnalyzer {
    private gitOps;
    /**
     * 构造函数
     * @param repoPath 仓库路径
     */
    constructor(repoPath?: string);
    /**
     * 分析用户解决方案
     * @param branch1Commit 分支1提交
     * @param branch2Commit 分支2提交
     * @param mergeCommit 合并提交
     * @param conflicts 冲突列表
     * @returns Promise<{[filePath: string]: Resolution}> 解决方案映射
     */
    analyzeUserResolutions(branch1Commit: string, branch2Commit: string, mergeCommit: string, conflicts: Conflict[]): Promise<{
        [filePath: string]: Resolution;
    }>;
    /**
     * 获取合并提交的文件树
     * @param mergeCommit 合并提交
     * @returns Promise<Set<string>> 文件路径集合
     */
    private getFileTree;
    /**
     * 分析修改类冲突的解决方案
     * @param conflict 冲突信息
     * @param mergeFiles 合并后的文件集合
     * @returns Promise<Resolution> 解决方案
     */
    private analyzeModifyConflict;
    /**
     * 分析删除类冲突的解决方案
     * @param conflict 冲突信息
     * @param mergeFiles 合并后的文件集合
     * @returns Promise<Resolution> 解决方案
     */
    private analyzeDeleteConflict;
}
