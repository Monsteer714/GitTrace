"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/**
 * Gitlet示例脚本
 * 演示如何使用Gitlet库分析合并冲突并调整追溯关系
 */
const index_1 = require("./dist/index");
/**
 * 主函数
 */
async function main() {
    try {
        // 创建Gitlet实例，指向测试仓库
        const gitlet = new index_1.Gitlet('./test-repo');
        // 检查是否为Git仓库
        const isGitRepo = await gitlet.isGitRepo();
        console.log('Is Git repo:', isGitRepo);
        if (!isGitRepo) {
            console.error('Not a Git repository');
            return;
        }
        // 定义提交哈希（实际使用时需要根据仓库情况修改）
        // 初始提交
        const baseCommit = '662c382';
        // branch1的提交
        const branch1Commit = '4475ccc';
        // branch2的提交
        const branch2Commit = '00c0178';
        // 合并提交
        const mergeCommit = 'd7bf4f0';
        // 模拟追溯关系
        const originalTraceability = {
            'file1.txt': [
                {
                    source: 'REQ-001',
                    target: 'file1.txt',
                    type: 'implements',
                    timestamp: Date.now()
                }
            ]
        };
        console.log('Original traceability:', JSON.stringify(originalTraceability, null, 2));
        // 解决追溯关系冲突
        const updatedTraceability = await gitlet.resolveTraceabilityConflicts(baseCommit, branch1Commit, branch2Commit, mergeCommit, originalTraceability);
        console.log('Updated traceability:', JSON.stringify(updatedTraceability, null, 2));
    }
    catch (error) {
        console.error('Error:', error);
    }
}
// 运行主函数
main();
