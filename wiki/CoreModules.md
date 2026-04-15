# 核心模块

GitTrace由三个核心模块组成，它们协同工作以实现冲突分析和追溯关系调整。

## GitOperations模块

### 功能

GitOperations模块负责与Git仓库交互，执行以下任务：

- 初始化Git仓库
- 检查是否为Git仓库
- 获取提交信息
- 获取文件信息
- 模拟合并操作，检测冲突

### 实现细节

该模块使用`simple-git`库与Git仓库交互，主要功能包括：

1. **冲突检测**：通过比较三个版本的文件（基准版本、分支1版本、分支2版本）来检测冲突
2. **文件状态分析**：分析文件在不同提交中的状态变化
3. **Git操作封装**：封装常用的Git操作，提供简洁的API

### 核心方法

- `simulateMerge()`：模拟Git合并过程，检测冲突
- `detectConflict()`：检测单个文件的冲突
- `getCommitInfo()`：获取提交信息
- `getFileInfo()`：获取文件信息

## ResolutionAnalyzer模块

### 功能

ResolutionAnalyzer模块负责分析用户如何解决冲突，执行以下任务：

- 分析合并提交中的文件状态
- 确定用户对冲突的解决方案
- 生成解决方案映射

### 实现细节

该模块通过分析合并提交的文件树，确定冲突的解决方案类型，主要包括：

1. **修改类冲突分析**：分析内容冲突、重命名冲突等
2. **删除类冲突分析**：分析删除-修改冲突
3. **解决方案分类**：将解决方案分为合并、重命名、删除、保留等类型

### 核心方法

- `analyzeUserResolutions()`：分析用户解决方案
- `analyzeModifyConflict()`：分析修改类冲突的解决方案
- `analyzeDeleteConflict()`：分析删除类冲突的解决方案

## TraceabilityAdjuster模块

### 功能

TraceabilityAdjuster模块负责根据冲突解决方案调整追溯关系，执行以下任务：

- 根据解决方案类型调整追溯关系
- 处理文件重命名、删除等情况
- 保持追溯关系的一致性

### 实现细节

该模块根据冲突解决方案的类型，对追溯关系进行相应的调整：

1. **合并解决方案**：合并两个分支的追溯关系
2. **重命名解决方案**：更新追溯关系中的文件路径引用
3. **删除解决方案**：删除相关的追溯关系
4. **保留解决方案**：保持或更新追溯关系

### 核心方法

- `adjustTraceability()`：调整追溯关系
- `handleMergeResolution()`：处理合并解决方案
- `handleRenameResolution()`：处理重命名解决方案
- `handleDeleteResolution()`：处理删除解决方案
- `handleKeepResolution()`：处理保留解决方案
- `updatePathReferences()`：更新路径引用
- `mergeTraces()`：合并追溯关系

## 模块间协作

三个模块之间的协作流程如下：

1. **GitOperations** 模拟合并，检测冲突
2. **ResolutionAnalyzer** 分析用户解决方案
3. **TraceabilityAdjuster** 根据解决方案调整追溯关系
4. **GitTrace** 类整合上述流程，提供统一的API

## 数据流

1. 输入：基准提交、分支1提交、分支2提交、合并提交、原始追溯关系
2. 处理：检测冲突 → 分析解决方案 → 调整追溯关系
3. 输出：调整后的追溯关系