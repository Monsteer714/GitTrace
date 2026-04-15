"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GitOperations = void 0;
/**
 * Git操作模块
 * 负责与Git仓库交互，获取提交信息、文件变更等
 */
const simple_git_1 = __importDefault(require("simple-git"));
const types_1 = require("../types");
/**
 * Git操作类
 */
class GitOperations {
    /**
     * 构造函数
     * @param repoPath 仓库路径
     */
    constructor(repoPath = process.cwd()) {
        this.git = (0, simple_git_1.default)(repoPath);
    }
    /**
     * 初始化Git仓库
     * @returns Promise<boolean> 是否初始化成功
     */
    async init() {
        try {
            await this.git.init();
            return true;
        }
        catch (error) {
            console.error('初始化Git仓库失败:', error);
            return false;
        }
    }
    /**
     * 检查是否为Git仓库
     * @returns Promise<boolean> 是否为Git仓库
     */
    async isGitRepo() {
        try {
            await this.git.status();
            return true;
        }
        catch (error) {
            return false;
        }
    }
    /**
     * 获取提交信息
     * @param commitHash 提交哈希
     * @returns Promise<CommitInfo | null> 提交信息
     */
    async getCommitInfo(commitHash) {
        try {
            const log = await this.git.log({ maxCount: 1, from: commitHash });
            if (log.all.length === 0) {
                return null;
            }
            const commit = log.all[0];
            return {
                hash: commit.hash,
                author: commit.author_name,
                date: new Date(commit.date),
                message: commit.message
            };
        }
        catch (error) {
            console.error('获取提交信息失败:', error);
            return null;
        }
    }
    /**
     * 获取文件信息
     * @param filePath 文件路径
     * @param commitHash 提交哈希
     * @returns Promise<FileInfo> 文件信息
     */
    async getFileInfo(filePath, commitHash) {
        try {
            // 尝试获取文件内容
            const content = await this.git.show(`${commitHash}:${filePath}`);
            return {
                path: filePath,
                exists: true,
                content
            };
        }
        catch (error) {
            // 文件不存在
            return {
                path: filePath,
                exists: false
            };
        }
    }
    /**
     * 模拟合并操作，检测冲突
     * @param baseCommit 基准提交
     * @param branch1Commit 分支1提交
     * @param branch2Commit 分支2提交
     * @returns Promise<MergeResult> 合并结果
     */
    async simulateMerge(baseCommit, branch1Commit, branch2Commit) {
        try {
            // 获取所有文件路径
            const allFiles = await this.getAllFilePaths(baseCommit, branch1Commit, branch2Commit);
            const conflicts = [];
            // 检测每个文件的冲突
            for (const filePath of allFiles) {
                const conflict = await this.detectConflict(filePath, baseCommit, branch1Commit, branch2Commit);
                if (conflict) {
                    conflicts.push(conflict);
                }
            }
            return {
                success: conflicts.length === 0,
                conflicts
            };
        }
        catch (error) {
            console.error('模拟合并失败:', error);
            return {
                success: false,
                conflicts: []
            };
        }
    }
    /**
     * 获取所有文件路径
     * @param baseCommit 基准提交
     * @param branch1Commit 分支1提交
     * @param branch2Commit 分支2提交
     * @returns Promise<string[]> 文件路径列表
     */
    async getAllFilePaths(baseCommit, branch1Commit, branch2Commit) {
        try {
            // 获取三个提交的文件列表
            const baseFiles = await this.getCommitFiles(baseCommit);
            const branch1Files = await this.getCommitFiles(branch1Commit);
            const branch2Files = await this.getCommitFiles(branch2Commit);
            // 合并去重
            const allFiles = new Set([...baseFiles, ...branch1Files, ...branch2Files]);
            return Array.from(allFiles);
        }
        catch (error) {
            console.error('获取文件路径失败:', error);
            return [];
        }
    }
    /**
     * 获取提交中的文件列表
     * @param commitHash 提交哈希
     * @returns Promise<string[]> 文件路径列表
     */
    async getCommitFiles(commitHash) {
        try {
            const result = await this.git.raw(['ls-tree', '-r', '--name-only', commitHash]);
            return result.trim().split('\n').filter((file) => file !== '');
        }
        catch (error) {
            console.error('获取提交文件失败:', error);
            return [];
        }
    }
    /**
     * 检测文件冲突
     * @param filePath 文件路径
     * @param baseCommit 基准提交
     * @param branch1Commit 分支1提交
     * @param branch2Commit 分支2提交
     * @returns Promise<Conflict | null> 冲突信息
     */
    async detectConflict(filePath, baseCommit, branch1Commit, branch2Commit) {
        try {
            // 获取三个版本的文件信息
            const baseFile = await this.getFileInfo(filePath, baseCommit);
            const branch1File = await this.getFileInfo(filePath, branch1Commit);
            const branch2File = await this.getFileInfo(filePath, branch2Commit);
            // 检测冲突类型
            // 1. 检查是否为删除-修改冲突
            if ((!branch1File.exists && branch2File.exists) || (branch1File.exists && !branch2File.exists)) {
                return {
                    file_path: filePath,
                    type: types_1.ConflictType.CONFLICT_MODIFY_DELETE,
                    base_commit: baseCommit,
                    branch1_commit: branch1Commit,
                    branch2_commit: branch2Commit
                };
            }
            // 2. 检查是否为内容冲突（两个分支都修改了文件）
            if (branch1File.exists && branch2File.exists &&
                branch1File.content !== baseFile.content &&
                branch2File.content !== baseFile.content &&
                branch1File.content !== branch2File.content) {
                return {
                    file_path: filePath,
                    type: types_1.ConflictType.CONFLICT_CONTENTS,
                    base_commit: baseCommit,
                    branch1_commit: branch1Commit,
                    branch2_commit: branch2Commit
                };
            }
            // 其他冲突类型暂不实现，可根据需要扩展
            return null;
        }
        catch (error) {
            console.error('检测冲突失败:', error);
            return null;
        }
    }
}
exports.GitOperations = GitOperations;
//# sourceMappingURL=gitOperations.js.map