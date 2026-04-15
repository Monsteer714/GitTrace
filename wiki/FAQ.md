# 常见问题

本文档解答了使用GitTrace时可能遇到的常见问题。

## 安装问题

### Q: 安装依赖时出现错误

**A:** 尝试清除npm缓存并重新安装：

```bash
npm cache clean --force npm install
```

确保您的Node.js版本为14.0或更高。

### Q: 构建失败

**A:** 检查TypeScript版本是否兼容。GitTrace使用TypeScript 4.0+。

```bash
npm install typescript@latest --save-dev
```

## 使用问题

### Q: 如何确定提交哈希

**A:** 您可以使用以下Git命令获取提交哈希：

```bash
git log --oneline
```

这将显示提交历史，每行包含提交哈希和提交信息。

### Q: 如何处理大型仓库的性能问题

**A:** 对于大型仓库，GitTrace可能会遇到性能问题。您可以：

1. 限制分析的文件范围
2. 只分析关键文件
3. 在性能更好的机器上运行

### Q: 追溯关系调整失败

**A:** 检查以下几点：

1. 确保Git仓库路径正确
2. 确保提交哈希有效
3. 检查追溯关系格式是否正确
4. 查看控制台输出的错误信息

## 技术问题

### Q: GitTrace支持哪些Git冲突类型

**A:** GitTrace支持以下冲突类型：

- 文本内容冲突
- 二进制内容冲突
- 文件与目录冲突
- 文件权限冲突
- 修改/删除冲突
- 重命名/重命名冲突
- 重命名碰撞冲突
- 重命名/删除冲突
- 目录重命名相关冲突

### Q: 如何扩展GitTrace的功能

**A:** 您可以通过以下方式扩展GitTrace：

1. 添加新的冲突类型检测
2. 增强解决方案分析逻辑
3. 扩展追溯关系调整策略
4. 添加新的API方法

### Q: GitTrace的工作原理是什么

**A:** GitTrace的工作原理如下：

1. 模拟Git合并过程，检测冲突
2. 分析用户如何解决冲突
3. 根据冲突解决方案自动调整追溯关系
4. 返回调整后的追溯关系

## 集成问题

### Q: 如何将GitTrace集成到CI/CD流程中

**A:** 您可以在CI/CD脚本中使用GitTrace：

```bash
# 安装依赖
npm install

# 构建项目
npm run build

# 运行GitTrace分析
node analyze-conflicts.js
```

其中`analyze-conflicts.js`是包含GitTrace逻辑的脚本。

### Q: 如何与其他工具集成

**A:** GitTrace可以与以下工具集成：

- **JIRA**：通过API更新需求与代码的追溯关系
- **Jenkins**：在构建过程中分析冲突
- **GitHub Actions**：在PR流程中分析冲突
- **GitLab CI**：在CI/CD流程中分析冲突

## 其他问题

### Q: GitTrace的许可证是什么

**A:** GitTrace使用MIT许可证。

### Q: 如何贡献代码

**A:** 您可以通过以下方式贡献代码：

1. Fork仓库
2. 创建功能分支
3. 提交更改
4. 创建Pull Request

### Q: 如何报告bug

**A:** 请在GitHub仓库中创建Issue，描述：

- 问题的详细描述
- 重现步骤
- 预期行为
- 实际行为
- 环境信息

### Q: 如何获取支持

**A:** 您可以通过以下方式获取支持：

- 查看文档
- 在GitHub仓库中创建Issue
- 联系项目维护者