# VPS 服务商比较

同一内容已并入[网络与节点板块首页的表格速查](../network/README.md#vps-选购)，详细版本见本页。

> 最后验证时间：2026-12-14 ｜ 状态：有变化

本表基于所列机构的公开资料整理；资格、收费及具体条件以原始条款和申请时页面为准。“待验证”表示尚无足够证据；示例价格不是最终报价。

[下载本表 CSV](data/vps-providers.csv)。

## 比较表

| 服务商 | 区域 | 地址类型 | 自治系统号 | 示例价格 | 计费方式 | 退款条件 | 官方来源 | 最后验证 | 备注与补充来源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| DigitalOcean | 纽约、旧金山、阿姆斯特丹、新加坡、法兰克福等；视实例和库存 | 数据中心 | AS393406（官方自带地址前缀示例；实例实际 ASN 待核验） | 4 美元/月；Basic Bundled 512 MiB 示例 | Bundled 按秒，最低 60 秒或 0.01 美元，以较高者为准；月费有上限；v5 不同 | 原则上不退款；特殊情况联系支持 | [来源1](https://www.digitalocean.com/pricing/droplets) | 2026-12-14 | 机房部署类型据官方区域与实例说明，具体地址的第三方分类可能不同；区域 [来源2](https://docs.digitalocean.com/platform/regional-availability/) ；计费 [来源3](https://docs.digitalocean.com/products/droplets/details/pricing/) ；ASN 示例 [来源4](https://docs.digitalocean.com/products/networking/reserved-ips/how-to/provision-byoip/) ；v5 IPv4 单列，当前引入价为 0 美元且可变 ；地址池说明 [来源5](https://docs.digitalocean.com/support/are-my-droplets-ip-addresses-static/) ；数据中心指该云实例的机房部署用途，非个别地址在所有数据库的分类承诺 |
| Akamai Cloud / Linode | 新加坡、东京、法兰克福、伦敦等；具体规格视地区 | 数据中心 | AS63949（运营商对等互联登记；实例实际 ASN 待核验） | 5 美元/月；Nanode 1 GB 示例 | 按小时计费；按所选套餐列示月价，地区及产品费用可能不同 | 首次 7 天内取消账户的合格已付费用可能全额退还，须申请；不含促销余额 | [来源6](https://www.akamai.com/cloud/pricing/cpu) | 2026-12-14 | 区域 [来源7](https://techdocs.akamai.com/cloud-computing/docs/how-to-choose-a-data-center) ；退款 [来源8](https://techdocs.akamai.com/cloud-computing/docs/cancel-an-account) ；计费 [来源9](https://techdocs.akamai.com/cloud-computing/docs/understanding-how-billing-works) ；运营商网络登记 [来源10](https://www.peeringdb.com/asn/63949) ；地址说明 [来源11](https://techdocs.akamai.com/cloud-computing/docs/managing-ip-addresses-on-a-compute-instance) ；数据中心指该云实例的机房部署用途，非个别地址在所有数据库的分类承诺 |
| Hetzner Cloud | 德国法尔肯施泰因、纽伦堡；芬兰赫尔辛基；美国阿什本、希尔斯伯勒；新加坡；各产品有限制 | 数据中心 | AS24940（官方对等互联网络；实例实际 ASN 待核验） | 最低价待验证；德国 CX23 在 2026-06 公布为 5.49 欧元/月，不含 IPv4 与增值税 | 按小时计费并有月费上限；未删除的服务器即使不使用仍计费 | 条款规定符合条件者可撤销；服务已开始可能按比例收费，适用范围依合同 | [来源12](https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/) | 2026-12-14 | 所列为官方调价公告示例而非实时库存/最低价；区域 [来源13](https://docs.hetzner.com/cloud/general/locations/) ；计费 [来源14](https://docs.hetzner.com/cloud/billing/faq/) ；条款 [来源15](https://www.hetzner.com/legal/terms-and-conditions/) ；ASN [来源16](https://docs.hetzner.com/general/infrastructure-and-availability/peering-policy/) ；机房与地址说明 [来源17](https://docs.hetzner.com/cloud/servers/getting-started/creating-a-server/) ；数据中心指该云实例的机房部署用途，非个别地址在所有数据库的分类承诺 |
| Vultr | 新加坡、新泽西等；具体产品及地区可用性以控制台为准 | 数据中心 | AS20473（官方公开对等互联 ASN；实例实际 ASN 待核验） | 0.005 美元/小时；1 vCPU、0.5 GB 内存、10 GB 存储；月付金额待验证 | 常规 Cloud Compute 按小时，最低一小时，通常每月最多计 672 小时；VX1/GPU 规则另计；关机仍计费 | 官方称服务付款及余额不退款；账单疑问可联系支持 | [来源18](https://docs.vultr.com/product-overviews/cloud-compute) | 2026-12-14 | 地区实例 [来源19](https://docs.vultr.com/how-to-provision-cloud-infrastructure-on-vultr-using-terragrunt) ；计费 [来源20](https://docs.vultr.com/support/platform/billing/how-am-i-billed-for-my-servers) ；退款 [来源21](https://docs.vultr.com/support/platform/billing/what-is-vultrs-refund-policy) ；ASN [来源22](https://docs.vultr.com/support/products/network/bgp/what-is-vultrs-asn) ；实际地址配置和价格以控制台为准 ；实例部署于云机房；单个地址的外部分类待验证 ；数据中心指该云实例的机房部署用途，非个别地址在所有数据库的分类承诺 |

## 来源

表中每一项“来源”链接指向对应官方机构或服务商的原始页面；具体事实还需结合该行备注中的补充来源阅读。
