# 常用 AI 工具与 Prompt 指南

::: tip 提示
本文档仅供灵析团队内部使用，API Key 请勿上传至 GitHub。
:::

## 1. 大模型调用封装
我们在服务器 `10.xx.xx.xx` 上部署了统一的 LLM 接口，支持流式输出。

**Python 调用示例：**

```python
import openai

# 团队内部中转接口
openai.api_base = "[https://api.lingxi-internal.zju.edu.cn/v1](https://api.lingxi-internal.zju.edu.cn/v1)"
openai.api_key = "sk-LINGXI-MEMBER-KEY"

response = openai.ChatCompletion.create(
    model="gpt-4-turbo",
    messages=[
        {"role": "system", "content": "你是一个医学数据标注助手。"},
        {"role": "user", "content": "请分析这段病例描述中的关键实体..."}
    ]
)
print(response)