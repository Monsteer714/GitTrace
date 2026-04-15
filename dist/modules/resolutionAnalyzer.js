"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResolutionAnalyzer = void 0;
/**
 * 用户解决方案分析模块
 * 负责分析用户如何解决冲突
 */
const types_1 = require("../types");
const gitOperations_1 = require("./gitOperations");
/**
 * 解决方案分析器类
 */
class ResolutionAnalyzer {
    /**
     * 构造函数
     * @param repoPath 仓库路径
     */
    constructor(repoPath = process.cwd()) {
        this.gitOps = new gitOperations_1.GitOperations(repoPath);
    }
    /**
     * 分析用户解决方案
     * @param branch1Commit 分支1提交
     * @param branch2Commit 分支2提交
     * @param mergeCommit 合并提交
     * @param conflicts 冲突列表
     * @returns Promise<{[filePath: string]: Resolution}> 解决方案映射
     */
    async analyzeUserResolutions(branch1Commit, branch2Commit, mergeCommit, conflicts) {
        const resolutions = {};
        try {
            // 获取合并后的文件树
            const mergeFiles = await this.getFileTree(mergeCommit);
            for (const conflict of conflicts) {
                let resolution;
                // 根据冲突类型分析解决方案
                if ([
                    types_1.ConflictType.CONFLICT_CONTENTS,
                    types_1.ConflictType.CONFLICT_RENAME_RENAME,
                    types_1.ConflictType.CONFLICT_RENAME_COLLIDES
                ].includes(conflict.type)) {
                    // 修改-修改类冲突或增加-增加类冲突
                    resolution = await this.analyzeModifyConflict(conflict, mergeFiles);
                }
                else if ([
                    types_1.ConflictType.CONFLICT_MODIFY_DELETE,
                    types_1.ConflictType.CONFLICT_RENAME_DELETE
                ].includes(conflict.type)) {
                    // 删除-修改类冲突
                    resolution = await this.analyzeDeleteConflict(conflict, mergeFiles);
                }
                else {
                    // 其他类型冲突，默认保留
                    resolution = {
                        type: types_1.ResolutionType.KEEP,
                        files: [conflict.file_path]
                    };
                }
                resolutions[conflict.file_path] = resolution;
            }
            return resolutions;
        }
        catch (error) {
            console.error('分析解决方案失败:', error);
            return {};
        }
    }
    /**
     * 获取合并提交的文件树
     * @param mergeCommit 合并提交
     * @returns Promise<Set<string>> 文件路径集合
     */
    async getFileTree(mergeCommit) {
        try {
            const files = await this.gitOps['getCommitFiles'](mergeCommit);
            return new Set(files);
        }
        catch (error) {
            console.error('获取文件树失败:', error);
            return new Set();
        }
    }
    /**
     * 分析修改类冲突的解决方案
     * @param conflict 冲突信息
     * @param mergeFiles 合并后的文件集合
     * @returns Promise<Resolution> 解决方案
     */
    async analyzeModifyConflict(conflict, mergeFiles) {
        const originalFile = conflict.file_path;
        // 检查原文件是否存在于合并结果中
        if (mergeFiles.has(originalFile)) {
            // 文件保留原名，内容合并
            return {
                type: types_1.ResolutionType.MERGE,
                target: originalFile
            };
        }
        else {
            // 查找重命名的文件
            // 这里简化处理，实际应该通过内容相似度查找
            const renamedFiles = Array.from(mergeFiles).filter(file => file.includes(originalFile.split('/').pop() || ''));
            if (renamedFiles.length === 1) {
                // 一个重命名
                return {
                    type: types_1.ResolutionType.RENAME_ONE,
                    kept: originalFile,
                    renamed: renamedFiles[0]
                };
            }
            else if (renamedFiles.length >= 2) {
                // 两个都重命名
                return {
                    type: types_1.ResolutionType.RENAME_BOTH,
                    renamed_list: renamedFiles
                };
            }
            else {
                // 全部删除
                return {
                    type: types_1.ResolutionType.DELETE_BOTH
                };
            }
        }
    }
    /**
     * 分析删除类冲突的解决方案
     * @param conflict 冲突信息
     * @param mergeFiles 合并后的文件集合
     * @returns Promise<Resolution> 解决方案
     */
    async analyzeDeleteConflict(conflict, mergeFiles) {
        const filePath = conflict.file_path;
        // 检查文件是否存在于合并结果中
        if (mergeFiles.has(filePath)) {
            // 文件被保留
            return {
                type: types_1.ResolutionType.KEEP,
                files: [filePath]
            };
        }
        else {
            // 查找可能的重命名文件
            const renamedFiles = Array.from(mergeFiles).filter(file => file.includes(filePath.split('/').pop() || ''));
            if (renamedFiles.length > 0) {
                // 文件被重命名
                return {
                    type: types_1.ResolutionType.KEEP,
                    files: renamedFiles
                };
            }
            else {
                // 文件被删除
                return {
                    type: types_1.ResolutionType.DELETE
                };
            }
        }
    }
}
exports.ResolutionAnalyzer = ResolutionAnalyzer;
//# sourceMappingURL=resolutionAnalyzer.js.map