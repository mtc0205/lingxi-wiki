# 团队代码协作规范 (Git Flow)

为了避免代码冲突，请所有成员严格遵守以下分支管理策略。

## 分支定义
* `main`: **生产分支**，随时可部署，严禁直接 Push。
* `dev`: **开发主分支**，所有 Feature 分支合并向此处。
* `feat/xxx`: **功能分支**，开发新功能时从 dev 切出。

## 提交规范 (Commit Message)
请使用 Angular 规范：
* `feat`: 新增功能
* `fix`: 修复 bug
* `docs`: 文档变更
* `style`: 代码格式调整（不影响功能）

**示例：**
```bash
git commit -m "feat: 增加医学影像数据增强模块"
git commit -m "fix: 修复植物识别中的内存泄漏问题"