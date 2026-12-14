# VPS 选购入门：机房、线路、价格与退款

> 最后验证时间：2026-12-14 ｜ 状态：有变化 ｜ 标签：自建网站, 自托管, 开发测试, 按量计费

## 一句话结论

VPS 是运行在云服务商基础设施上的虚拟服务器；先确定网站或开发测试需求、用户所在地与预算，再比较机房可用性、真实费用和退订条件。下表的起价不是最终账单。[\[1\]][1] [\[2\]][2] [\[3\]][3]

## 适用人群

- 身处所用服务支持地区，需要部署网站、自托管工具或开发测试环境的人。
- 能自行维护系统，愿意检查账单和备份；对系统维护不熟悉的人可先考虑服务商的托管产品。[\[1\]][1]

## 所需条件

准备可使用的官方服务商账户、符合其要求的付款方式、设备和网络；实际开户条件、库存和可部署区域以控制台显示为准。[\[1\]][1] [\[2\]][2] [\[3\]][3] 先估算 CPU、内存、磁盘、月出站流量和可接受延迟，不要只看最低月价。

## 材料清单

- 目标用户主要分布、网站或应用所需系统与资源清单。
- 服务商要求的真实账户资料和有效支付方式。
- 自己设备生成的 SSH 公钥；妥善保存私钥。部署前确认备份及防火墙方案。[\[4\]][4] [\[5\]][5]

## 详细步骤

以下以 DigitalOcean Droplet 为官方操作示例，其他厂商菜单不同。

1. **比较地区与套餐。** 在官方区域可用性页面确认目标地区及产品；在创建页面选择数据中心区域、系统镜像、Droplet 类型及规格。按实际访问人群选择地区，地区与实际路由、延迟不是一回事。[\[1\]][1] [\[2\]][2]
2. **核算完整费用。** 对照套餐标价、出站流量、备份、快照和税费，检查控制台汇总。DigitalOcean 的 Bundled 套餐和 v5 计费规则不同；v5 公网 IPv4 单列账单，官方当前显示引入价为 0 美元且可能调整；不能将一种套餐的上限套到另一种。[\[1\]][1] [\[6\]][6]
3. **添加 SSH 公钥并创建。** 按创建页面选择 SSH 密钥，核对数量、名称与费用后创建。首次连接按官方文档使用 SSH；密钥留在自己设备。[\[2\]][2] [\[4\]][4]
4. **做好初始防护。** 创建云防火墙，只开放业务需要的入站端口；管理端口限制到可信的管理来源。保持系统更新，并按需配置备份；例如 Ubuntu Server 官方建议定期更新系统。[\[5\]][5] [\[7\]][7] [\[19\]][19]
5. **上线后检查。** 从主要用户所在网络对自己的网站测延迟和可用性，观察账单与流量；也可按官方 MTR 文档检查到自有服务器的路径、延迟和丢包。中间单一跳点显示丢包而后续恢复时，可能只是该跳点对 ICMP 限速，不能直接判定业务丢包。[\[20\]][20] 如需退出，先保存所需数据，再按官方说明删除实例，并检查快照、卷等独立资源是否仍在收费。[\[1\]][1] [\[8\]][8]

## 费用

| 服务商与示例 | 起价或示例价 | 需留意 |
|---|---|---|
| DigitalOcean Basic Bundled | **4 美元/月**；512 MiB、1 vCPU、10 GiB SSD、500 GiB 出站流量。[\[1\]][1] | 按秒计费并有最低收费，套餐月费封顶；备份和快照另计。v5 为不同计费方式。[\[1\]][1] [\[6\]][6] |
| Akamai Cloud / Linode Nanode | **5 美元/月**；1 GB 内存、1 vCPU、25 GB 存储、1 TB 流量。[\[9\]][9] | 官网亦列出 0.0075 美元/小时；地区和产品可用性可能不同。[\[9\]][9] [\[10\]][10] |
| Hetzner CX23，德国 | **5.49 欧元/月**；2026 年 6 月公布的新订单价，不含 IPv4 和增值税；实时库存与最低价待验证。[\[11\]][11] | 按小时计费并有月上限；其他地区和型号价格不同。[\[11\]][11] [\[12\]][12] |
| Vultr Cloud Compute | **0.005 美元/小时起**；1 vCPU、0.5 GB 内存、10 GB 存储。[\[13\]][13] | 具体地区、IPv4 与月费用以官方控制台为准；月付价格待验证。[\[13\]][13] |

退款并不相同：DigitalOcean 原则上不退款，特殊情况可联系支持；Akamai 账户在前 7 天取消时，符合条件的已支付服务费可能全额退还，需申请；Hetzner 消费者撤销及适用范围依具体合同条款；Vultr 官方说明服务及余额不退款。[\[1\]][1] [\[14\]][14] [\[15\]][15] [\[16\]][16] 逐项地点、ASN、计费和来源见 [VPS 服务商对比表](../comparisons/vps-providers.md)。

## 常见坑

- **只看最低价。** 流量超额、备份、快照、额外地址和税费可能使账单增加；各服务商和规格不同。[\[1\]][1] [\[6\]][6] [\[11\]][11]
- **关机当作退订。** Hetzner 明确说明不用或关机仍计费，直到删除实例；DigitalOcean 也说明 Bundled 实例关机仍计费。快照和卷可能保留并继续收费。[\[6\]][6] [\[8\]][8] [\[12\]][12]
- **机房、线路和 AS 混为一谈。** 机房表示部署地点；ASN 标识自治网络，并不能单独证明延迟或服务质量。应以真实业务访问测量为准。[\[2\]][2] [\[17\]][17]
- **没有备份就删除。** 删除可能导致数据不可恢复，先确认数据和独立资源。[\[8\]][8]

## 2025-2026 变化

DigitalOcean 官方页面写明，自 **2026-01-01** 起 Droplet 改为按秒计费，并设最低收费；现行页面将 Bundled 和 v5 的月上限分别说明。[\[1\]][1] Hetzner 自 **2026-06-15** 调整新订单与实例升配价格，并在 **2026-11-10** 对赫尔辛基部分 CPX 产品的新订单和升配降价；具体型号、地点应分别核查。[\[11\]][11] [\[18\]][18]

## 最后验证时间

2026-12-14（北京时间；美国太平洋时间仍为 2026-12-13）。价格和库存可能变化。

## 状态

有变化：已核对列出的官网标价和政策；Vultr 月付价格以及 Hetzner 的实时库存和最低价待验证。

## 相关阅读

[家庭网络与自托管安全](home-self-host-security.md) · [VPS 服务商比较](../comparisons/vps-providers.md)

## 来源

1. [DigitalOcean Droplet 官方价格及退款](https://www.digitalocean.com/pricing/droplets)
2. [DigitalOcean 创建 Droplet](https://docs.digitalocean.com/products/droplets/how-to/create/)
3. [Hetzner Cloud 区域与位置](https://docs.hetzner.com/cloud/general/locations/)
4. [DigitalOcean 创建 SSH 密钥](https://docs.digitalocean.com/products/droplets/how-to/add-ssh-keys/create-with-openssh/)
5. [DigitalOcean 创建云防火墙](https://docs.digitalocean.com/products/networking/firewalls/how-to/create/)
6. [DigitalOcean Droplet 计费细则](https://docs.digitalocean.com/products/droplets/details/pricing/)
7. [FTC 家庭 Wi-Fi 安全与软件更新](https://consumer.ftc.gov/articles/how-secure-your-home-wi-fi-network)
8. [DigitalOcean 删除 Droplet](https://docs.digitalocean.com/products/droplets/how-to/destroy/)
9. [Akamai CPU 实例价格](https://www.akamai.com/cloud/pricing/cpu)
10. [Akamai 选择数据中心](https://techdocs.akamai.com/cloud-computing/docs/how-to-choose-a-data-center)
11. [Hetzner 2026 年价格调整](https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/)
12. [Hetzner 云服务器账单常见问题](https://docs.hetzner.com/cloud/billing/faq/)
13. [Vultr Cloud Compute 产品说明](https://docs.vultr.com/product-overviews/cloud-compute)
14. [Akamai 取消账户与退款](https://techdocs.akamai.com/cloud-computing/docs/cancel-an-account)
15. [Hetzner 官方条款与撤销政策](https://www.hetzner.com/legal/terms-and-conditions/)
16. [Vultr 退款政策](https://docs.vultr.com/support/platform/billing/what-is-vultrs-refund-policy)
17. [RIPE NCC：自治系统与 ASN](https://www.ripe.net/media/documents/ripe-245.pdf)
18. [Hetzner 赫尔辛基部分机型降价公告](https://www.hetzner.com/pressroom/price-reduction-cloud-servers-in-helsinki-now-15-percent-cheaper/)
19. [Ubuntu Server：系统更新与安全建议](https://ubuntu.com/server/docs/explanation/security/security_suggestions/)
20. [Akamai：使用 MTR 测试网络连通性](https://techdocs.akamai.com/edge-diagnostics/docs/network-connectivity-mtr)

**经验参考：**[X 帖子：@HiFrey，2026-11-19](https://x.com/HiFrey/status/2123330836158406738)。该帖仅用于了解用户问题和个人体验，政策与数字以本页官方来源为准。

[1]: https://www.digitalocean.com/pricing/droplets
[2]: https://docs.digitalocean.com/products/droplets/how-to/create/
[3]: https://docs.hetzner.com/cloud/general/locations/
[4]: https://docs.digitalocean.com/products/droplets/how-to/add-ssh-keys/create-with-openssh/
[5]: https://docs.digitalocean.com/products/networking/firewalls/how-to/create/
[6]: https://docs.digitalocean.com/products/droplets/details/pricing/
[7]: https://consumer.ftc.gov/articles/how-secure-your-home-wi-fi-network
[8]: https://docs.digitalocean.com/products/droplets/how-to/destroy/
[9]: https://www.akamai.com/cloud/pricing/cpu
[10]: https://techdocs.akamai.com/cloud-computing/docs/how-to-choose-a-data-center
[11]: https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/
[12]: https://docs.hetzner.com/cloud/billing/faq/
[13]: https://docs.vultr.com/product-overviews/cloud-compute
[14]: https://techdocs.akamai.com/cloud-computing/docs/cancel-an-account
[15]: https://www.hetzner.com/legal/terms-and-conditions/
[16]: https://docs.vultr.com/support/platform/billing/what-is-vultrs-refund-policy
[17]: https://www.ripe.net/media/documents/ripe-245.pdf
[18]: https://www.hetzner.com/pressroom/price-reduction-cloud-servers-in-helsinki-now-15-percent-cheaper/
[19]: https://ubuntu.com/server/docs/explanation/security/security_suggestions/
[20]: https://techdocs.akamai.com/edge-diagnostics/docs/network-connectivity-mtr
