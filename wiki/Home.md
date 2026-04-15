# GitTrace Wiki

## 项目概述

GitTrace是一个TypeScript库，用于分析Git合并冲突并自动调整追溯关系。它可以帮助开发团队在处理合并冲突时，保持追溯关系的一致性和完整性。

## 主要功能

- **冲突检测**：模拟Git合并过程，检测不同类型的冲突
- **解决方案分析**：分析用户如何解决冲突
- **追溯关系调整**：根据冲突解决方案自动调整追溯关系
- **TypeScript支持**：强类型保证代码质量
- **完整测试**：每个功能都有对应的测试用例
- **模块化设计**：清晰的模块划分，便于维护和扩展

## 应用场景

- **持续集成/持续部署**：在CI/CD流程中自动处理合并冲突
- **代码审查**：帮助审查人员了解冲突解决过程
- **项目管理**：保持需求、代码和测试之间的追溯关系
- **大型项目**：处理复杂的分支合并和冲突解决

## 项目结构

```
GitTrace/
├── src/                # 源代码
│   ├── types/          # 类型定义
│   ├── modules/        # 核心模块
│   ├── __tests__/      # 测试文件
│   └── index.ts        # 主模块
├── dist/               # 编译输出
├── wiki/               # 文档
├── tsconfig.json       # TypeScript配置
├── jest.config.js      # Jest配置
├── package.json        # 项目配置
└── README.md           # 项目说明
```

## 核心模块

- **GitOperations**：负责与Git仓库交互，获取提交信息、文件变更等
- **ResolutionAnalyzer**：分析用户如何解决冲突
- **TraceabilityAdjuster**：根据冲突解决方案调整追溯关系

## 快速链接

- [安装指南](Installation.md)
- [快速开始](Quickstart.md)
- [API参考](API.md)
- [核心模块](CoreModules.md)
- [类型定义](Types.md)
- [测试指南](Testing.md)
- [常见问题](FAQ.md)