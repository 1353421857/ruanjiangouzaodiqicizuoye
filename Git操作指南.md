# Git代码库操作指南

本文档详细说明了IT岗位求职记录系统代码库的创建、拉取、推送和克隆等操作方法。

## 仓库状态

当前代码库已经完成以下初始化工作：
- 已初始化Git仓库
- 已设置全局用户配置（用户名：李江雪，邮箱：student@example.com）
- 已创建.gitignore文件
- 已添加所有项目文件到仓库
- 已提交初始版本

## 常用Git命令

### 基本操作

#### 查看仓库状态
```bash
git status
```

#### 查看提交历史
```bash
git log
```
```bash
git log --oneline  # 简洁查看
```

#### 查看文件差异
```bash
git diff  # 查看未暂存的修改
```
```bash
git diff --staged  # 查看已暂存但未提交的修改
```

### 添加和提交

#### 添加单个文件
```bash
git add 文件名
```

#### 添加所有文件
```bash
git add .
```

#### 提交修改
```bash
git commit -m "提交信息"
```

#### 提交时自动添加修改的文件
```bash
git commit -am "提交信息"
```

### 分支管理

#### 查看所有分支
```bash
git branch
```

#### 创建新分支
```bash
git branch 分支名
```

#### 切换分支
```bash
git checkout 分支名
```

#### 创建并切换到新分支
```bash
git checkout -b 分支名
```

#### 合并分支
```bash
# 先切换到目标分支
git checkout master
# 然后合并指定分支
git merge 分支名
```

### 远程仓库操作

> **注意**：以下操作需要先在GitHub、Gitee等平台创建远程仓库

#### 添加远程仓库
```bash
git remote add origin 远程仓库URL
```

#### 推送代码到远程仓库
```bash
git push -u origin master
```

#### 从远程仓库拉取代码
```bash
git pull origin master
```

#### 克隆远程仓库
```bash
git clone 远程仓库URL
```

## 克隆和使用此仓库

### 克隆仓库
```bash
git clone 远程仓库URL 文件夹名
cd 文件夹名
```

### 拉取最新代码
```bash
git pull
```

### 推送修改
1. 修改代码
2. 添加到暂存区：`git add .`
3. 提交修改：`git commit -m "描述你的修改"`
4. 推送到远程：`git push`

## 注意事项

1. 每次修改代码后，请及时提交并推送到远程仓库
2. 提交信息应清晰描述所做的修改
3. 不要提交不必要的文件（如node_modules、日志文件等），已在.gitignore中配置
4. 多人协作时，推送前请先拉取最新代码
5. 重要功能开发建议创建新分支

## 常见问题解决

### 合并冲突
当多人修改同一文件时可能产生冲突：
1. 查看冲突文件：`git status`
2. 编辑冲突文件，手动解决冲突（删除冲突标记，保留正确代码）
3. 标记冲突已解决：`git add 冲突文件名`
4. 提交解决结果：`git commit -m "解决合并冲突"`

### 撤销修改
撤销工作区修改：
```bash
git checkout -- 文件名
```

撤销暂存区修改：
```bash
git reset HEAD 文件名
```

## 开发者信息

- **班级**：信2305-1
- **姓名**：李江雪
- **创建日期**：2024年1月
- **联系方式**：student@example.com