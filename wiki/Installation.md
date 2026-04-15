# 安装指南

## 前提条件

在安装GitTrace之前，确保您的系统满足以下要求：

- Node.js 14.0或更高版本
- npm 6.0或更高版本
- Git 2.0或更高版本（用于Git操作）

## 安装步骤

### 1. 克隆仓库

首先，克隆GitTrace仓库到您的本地机器：

```bash
git clone <repository-url> cd GitTrace
```

### 2. 安装依赖

使用npm安装项目依赖：

```bash
npm install
```

### 3. 构建项目

构建TypeScript代码：

```bash
npm run build
```

这将在`dist`目录中生成编译后的JavaScript文件。

### 4. 验证安装

运行测试以验证安装是否成功：

```bash
npm test
```

如果所有测试通过，则安装成功。

## 作为依赖安装

您也可以将GitTrace作为依赖安装到您的项目中：

```bash
npm install <git-repository-url> --save
```

## 环境变量

GitTrace不需要特殊的环境变量配置，但确保您的系统PATH中包含Git命令。

## 常见问题

### 权限错误

如果在执行Git操作时遇到权限错误，请确保您对目标Git仓库有适当的访问权限。

### 依赖安装失败

如果依赖安装失败，请尝试清除npm缓存并重新安装：

```bash
npm cache clean --force npm install
```

### 构建错误

如果构建失败，请检查TypeScript版本是否兼容。GitTrace使用TypeScript 4.0+。