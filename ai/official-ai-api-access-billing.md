# 官方 AI API：支持地区、用量计费与账单凭证

> 最后验证时间：2026-12-14 ｜ 状态：有变化 ｜ 标签：API, OpenAI, Anthropic, Gemini, 用量计费, 发票

## 一句话结论

OpenAI、Anthropic 与 Google 的官方 API 都应按各自开发者地区政策使用，费用以实际 API 用量和账单规则计算；截至本次核验，三者相关的官方开发者地区名单均未列中国大陆或香港。[\[1\]][1] [\[2\]][2] [\[3\]][3]

## 适用人群

在相应服务支持地区、希望为自己的软件直接使用官方 API 的个人或机构。机构还须核对服务商对主体资格的限制。[\[1\]][1] [\[2\]][2] [\[3\]][3] [\[4\]][4]

## 所需条件

- OpenAI API 和 Gemini API/AI Studio 分别使用各自的官方地区名单；Claude 官方可用地区和支持地区政策也应单独核验。[\[1\]][1] [\[2\]][2] [\[3\]][3] [\[4\]][4]
- 准备相应开发者账户或组织、按需开通计费，以及保管 API 密钥的安全环境。[\[5\]][5] [\[6\]][6] [\[7\]][7]
- API 与聊天产品是不同的计费对象；部分符合条件的 ChatGPT Pro、Claude Max 或 Ultra 订阅可按官方规则主动领取对应 API 额度，范围、组织绑定和到期日各不相同。[\[8\]][8] [\[9\]][9]

## 材料清单

- 本人或有权代表的组织账户、真实账单资料和官方接受的支付方式。[\[5\]][5] [\[6\]][6] [\[7\]][7]
- 需要凭证时，准备账单主体名称和合法税务资料；发票、收据类型取决于产品及计费安排。[\[10\]][10] [\[11\]][11] [\[12\]][12]
- 按产品可能要求身份或企业验证；具体要求（待验证）。[\[4\]][4]

## 详细步骤

### OpenAI API

1. 核对 API 支持地区，并登录开发者平台，选择实际使用的组织。[\[1\]][1] [\[5\]][5]
2. 在组织账单页面查看可用额度；符合条件的订阅者可按官方步骤绑定组织并领取相应 API 额度，无可用额度时再按账户页面开通付费额度。[\[5\]][5] [\[8\]][8]
3. 在官方控制台创建 API 密钥并安全保存；按官方快速开始选择 SDK 或接口发起首次请求，再查看组织用量。[\[5\]][5]
4. 在 API 组织的 Billing history 查看可用付款记录、收据或发票；API 和 ChatGPT 的账单分开查看。[\[10\]][10]

### Claude API

1. 查阅支持地区和机构政策后，登录 Claude Console，进入 Billing，查看费用与用量。[\[2\]][2] [\[4\]][4] [\[6\]][6]
2. 按账户适用的预付或发票安排设置计费；如订阅符合资格，可按官方说明将 Console 组织关联至计划，领取当期 API 额度。[\[6\]][6] [\[9\]][9]
3. 按控制台指引创建密钥并使用官方 API；在 Billing 查看预付款收据或相应的月度发票。[\[11\]][11] [\[16\]][16]

### Gemini API

1. 先核对 AI Studio/Gemini API 独立地区名单；登录 AI Studio 并选择或创建项目。[\[3\]][3] [\[7\]][7]
2. 按官方页面选择免费额度或设置付费计费；付费设置通常要关联 Cloud Billing，并按页面要求预付或确认适用账单安排。[\[7\]][7]
3. 按官方快速开始创建或查看 API 密钥并安全保存，然后调用；在 Cloud Billing 中查看适用的发票、对账单或收据及权限要求。[\[12\]][12] [\[17\]][17]

## 费用

- OpenAI：以官方价格表为准。例如 `chat-latest` 的标准文本价格为每 100 万输入 token 5 美元、输出 token 30 美元；缓存及工具费用另计。[\[13\]][13]
- Claude：例如 Sonnet 4.6 标准输入为每 100 万 token 3 美元、输出 15 美元；其他模型和缓存价格不同。官方网页显示购买预付额度最低 5 美元。[\[6\]][6]
- Gemini：API 按模型及输入、输出等项目计价；预付付费层的官方标准起始额度为 5 美元或等值币种，具体最低金额和税费以账户页面为准。[\[7\]][7] [\[14\]][14]
- 符合条件的 ChatGPT Pro 与 Claude Max/Ultra 可有单独领取的 API 月额度，首次额度可能按剩余账期比例计算，不能等同于所有订阅自带无限 API。[\[8\]][8] [\[9\]][9]

## 常见坑

- 不要将聊天应用、网页版和 API 的支持地区合并；例如香港列在 Google AI Pro 个人计划范围，但不在本次核验的 Gemini API 名单中。[\[3\]][3] [\[15\]][15]
- 区分输入、输出、缓存和工具费用；使用提醒、预算和余额管理，最终计费以控制台为准。[\[7\]][7] [\[13\]][13] [\[14\]][14]
- 预付收据和月结发票不是同一种凭证；不同付款安排与账户权限会影响可见文件。[\[10\]][10] [\[11\]][11] [\[12\]][12]
- 妥善保存密钥，避免将其写入公开代码或提供给无关人员。[\[5\]][5]

## 2025-2026 变化

符合条件的 ChatGPT Pro 可绑定组织领取 API 月额度；Claude Max 和 Ultra 也分别列有可领取的 API 月额度。这些权益须按各自条款激活，并非所有聊天订阅自动共用同一个账单。[\[8\]][8] [\[9\]][9] Google 的 AI Studio 计费文档现说明付费层的预付要求。[\[7\]][7]

## 最后验证时间

2026-12-14；模型价格与额度容易变化，请在调用前重新查看官方价格页。

## 状态

有变化：地区、用量价格和订阅附带额度都需要持续复核。

## 来源

1. [OpenAI：API 支持地区](https://developers.openai.com/api/docs/supported-countries)
2. [Anthropic：Claude API 支持地区](https://platform.claude.com/docs/en/api/supported-regions)
3. [Google：AI Studio 和 Gemini API 支持地区](https://ai.google.dev/gemini-api/docs/available-regions)
4. [Anthropic：2026 年使用和地区政策说明](https://www.anthropic.com/news/2026-usage-policy-update)
5. [OpenAI：开发者快速开始](https://developers.openai.com/api/docs/quickstart)
6. [Anthropic：API 定价与计费](https://platform.claude.com/docs/en/about-claude/pricing?m=1)
7. [Google：Gemini API 计费](https://ai.google.dev/gemini-api/docs/billing)
8. [OpenAI：ChatGPT 订阅者 API 额度](https://developers.openai.com/api/docs/guides/chatgpt-api-credits)
9. [Anthropic：Max、Ultra 和 Team 的 API 额度](https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers)
10. [OpenAI：ChatGPT 和 API 发票日期与账单](https://help.openai.com/en/articles/8156167-invoice-dates-for-chatgpt-and-api-billing)
11. [Anthropic：Claude API 发票和收据](https://support.claude.com/en/articles/16608069-understanding-your-claude-api-invoices)
12. [Google Cloud：取得发票、对账单或收据](https://docs.cloud.google.com/billing/docs/how-to/get-invoice)
13. [OpenAI：API 价格](https://developers.openai.com/api/docs/pricing)
14. [Google：Gemini API 价格](https://ai.google.dev/gemini-api/docs/pricing)
15. [Google：个人 Google AI 计划地区](https://support.google.com/gemini/answer/16275805?hl=en)
16. [Anthropic：获取 Claude API 密钥](https://platform.claude.com/docs/en/get-api-key)
17. [Google：Gemini API 快速开始](https://aistudio.google.com/docs/get-started)

**经验参考：**[X 帖子：@dotey，2025-06-15](https://x.com/dotey/status/1934397226882601005)。该帖仅用于了解用户问题和个人体验，政策与数字以本页官方来源为准。

[1]: https://developers.openai.com/api/docs/supported-countries
[2]: https://platform.claude.com/docs/en/api/supported-regions
[3]: https://ai.google.dev/gemini-api/docs/available-regions
[4]: https://www.anthropic.com/news/2026-usage-policy-update
[5]: https://developers.openai.com/api/docs/quickstart
[6]: https://platform.claude.com/docs/en/about-claude/pricing?m=1
[7]: https://ai.google.dev/gemini-api/docs/billing
[8]: https://developers.openai.com/api/docs/guides/chatgpt-api-credits
[9]: https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers
[10]: https://help.openai.com/en/articles/8156167-invoice-dates-for-chatgpt-and-api-billing
[11]: https://support.claude.com/en/articles/16608069-understanding-your-claude-api-invoices
[12]: https://docs.cloud.google.com/billing/docs/how-to/get-invoice
[13]: https://developers.openai.com/api/docs/pricing
[14]: https://ai.google.dev/gemini-api/docs/pricing
[15]: https://support.google.com/gemini/answer/16275805?hl=en
[16]: https://platform.claude.com/docs/en/get-api-key
[17]: https://aistudio.google.com/docs/get-started
