# 网络与节点 · 表格速查

按网站托管、出行联网和日常安全需求比较工具与官方资料。价格、地区覆盖和设备支持以服务商当时页面为准。

最后验证时间：2026-12-14

状态图例：有效＝所列信息经核验仍适用；有变化＝相关信息已有变化；待验证＝关键条件尚无充分证据；已失效＝内容已不再适用。

免责声明：只整理公开官方信息，不代办、不保证成功，以官方为准。

## VPS 选购

以下为云机房实例示例；比较资源、部署区域、计费和退款条件，实际价格及库存以控制台为准。

| 服务商 | 部分部署区域 | 示例价格与计费 | 退款条件 | 状态 | 官方链接 | 详情 |
| --- | --- | --- | --- | --- | --- | --- |
| DigitalOcean Basic Bundled | 纽约、新加坡、法兰克福等 | 512 MiB 示例 USD 4/月；按秒计费并有最低收费 | 原则上不退款；特殊情况联系支持 | 有变化 | [价格](https://www.digitalocean.com/pricing/droplets) | [文章](vps-selection.md) |
| Akamai Cloud / Linode Nanode | 新加坡、东京、法兰克福等 | 1 GB 示例 USD 5/月；按小时计费 | 首次7天内取消账户的合资格已付费用可能全退，须申请 | 有变化 | [价格](https://www.akamai.com/cloud/pricing/cpu) | [文章](vps-selection.md) |
| Hetzner Cloud CX23 | 德国示例；另有芬兰、美国、新加坡等区域 | 2026年6月德国新订单 EUR 5.49/月；不含 IPv4 及增值税 | 符合条件者可依合同撤销；服务已开始可能按比例收费 | 有变化 | [调价公告](https://docs.hetzner.com/general/infrastructure-and-availability/price-adjustment/) | [文章](vps-selection.md) |
| Vultr Cloud Compute | 新加坡、新泽西等 | 0.5 GB 示例 USD 0.005/小时；月付价格待验证 | 服务付款及余额不退款 | 有变化 | [产品](https://docs.vultr.com/product-overviews/cloud-compute) | [文章](vps-selection.md) |

注：Hetzner 实时最低价和库存、Vultr 月付价格及各实例实际 ASN 待验证；机房部署不保证第三方数据库的地址分类。

## 出行联网与 eSIM

先核对目的地覆盖、设备兼容性、流量有效期及通话短信需求。

| 项目 | 适用对象 | 方式或条件 | 费用与时长 | 状态 | 官方链接 | 详情 |
| --- | --- | --- | --- | --- | --- | --- |
| 原运营商漫游 | 现有套餐覆盖目的地的旅客 | 向现有运营商查询漫游及旅行包 | 价格与时长依套餐而定，待验证 | 有变化 | [Apple 指南](https://support.apple.com/en-us/118227) | [文章](travel-esim-roaming.md) |
| 当地运营商套餐 | 设备兼容、满足当地运营商要求的旅客 | 核对设备锁、当地频段和证件要求 | 价格与时长依目的地和套餐而定，待验证 | 有变化 | [Apple 指南](https://support.apple.com/en-us/118227) | [文章](travel-esim-roaming.md) |
| Airalo 美国数据 eSIM 示例 | 支持该套餐的兼容设备用户 | 核对覆盖、激活及退款条件 | USD 4 / 1 GB / 3天；USD 9 / 3 GB / 7天 | 有变化 | [套餐](https://www.airalo.com/united-states-esim/change-in-30days-10gb?currency=USD) | [文章](travel-esim-roaming.md) |

注：仅数据 eSIM 本身不提供蜂窝语音、短信或电话号码；双线路时原号码仍可能产生漫游费用。

## 账号安全与 IP 信誉

只在自己控制的设备上设置验证；遇到误判时使用网站提供的正常验证或申诉流程。

| 项目 | 适用对象 | 关键做法 | 费用或限制 | 状态 | 官方链接 | 详情 |
| --- | --- | --- | --- | --- | --- | --- |
| Google Passkey | 设备及账户支持 Passkey 的用户 | 在自己控制且可安全解锁的设备上创建 | 单独收费情况待验证 | 有效 | [Google](https://support.google.com/accounts/answer/13548313?hl=en) | [文章](account-security.md) |
| Google 两步验证及恢复码 | 需要保护账户的用户 | 启用两步验证，安全保存备用码及恢复方式 | 每组10个一次性备用码；生成新组使旧组失效 | 有效 | [Google](https://support.google.com/accounts/answer/1187538?hl=en) | [文章](account-security.md) |
| IP 地理位置纠错 | 正常使用服务时遇到位置误判的用户 | 按官方流程提交可核实的地址段及位置信息 | 定位是估计；不同数据商可能不一致 | 有效 | [Cloudflare](https://developers.cloudflare.com/network/ip-geolocation/) | [文章](ip-reputation.md) |
| 网站验证问题排查 | 遇到验证或访问错误的用户 | 保存错误码和 Ray ID，联系网站管理员 | 单一 IP 评分不能保证访问结果 | 有效 | [Cloudflare](https://developers.cloudflare.com/cloudflare-challenges/troubleshooting/challenge-solve-issues/) | [文章](ip-reputation.md) |

## 家庭网络与自托管安全

路由器、服务器和备份各有管理入口，按设备厂商及服务商文档操作。

| 项目 | 适用对象 | 关键做法 | 费用或限制 | 状态 | 官方链接 | 详情 |
| --- | --- | --- | --- | --- | --- | --- |
| 家庭 Wi-Fi | 能管理路由器的用户 | 更新固件；分别设置管理和 Wi-Fi 密码；选 WPA3 或 WPA2 | 路由器更新及内置功能单独收费情况待验证 | 有效 | [FTC](https://consumer.ftc.gov/articles/how-secure-your-home-wi-fi-network) | [文章](home-self-host-security.md) |
| 自托管主机防护 | 管理本人网站或服务器的用户 | 使用 SSH 密钥，更新系统，仅开放必要端口 | 云服务及安全功能费用待验证 | 有效 | [DigitalOcean](https://docs.digitalocean.com/products/networking/firewalls/how-to/create/) | [文章](home-self-host-security.md) |
| 备份与恢复 | 需要保护个人数据的用户 | 3份数据、至少2类介质、至少1份异地；定期测试恢复 | 存储介质及服务费用待验证 | 有效 | [CISA](https://www.cisa.gov/sites/default/files/publications/data_backup_options.pdf) | [文章](home-self-host-security.md) |

## X 创作者收益

原创内容奖励和创作者订阅分别审核资格、展示量和收款条件。

| 项目 | 适用对象 | 关键门槛 | 收款或费用 | 状态 | 官方链接 | 详情 |
| --- | --- | --- | --- | --- | --- | --- |
| 原创内容奖励 | 支持地区、年满18岁的合资格创作者 | 近90天50万次已认证用户首页展示；500名已认证关注者；须符合付费计划等条件 | 目前每两周付款；最低 USD 30 | 有变化 | [X 规则](https://help.x.com/en/using-x/original-content-rewards) | [文章](x-creator-monetization.md) |
| 创作者订阅 | 年满18岁且符合变现标准的创作者 | 2,000名已认证关注者；近3个月500万次自然展示；近30天活跃 | 最低付款 USD 50；其他费用可能适用 | 有变化 | [X 规则](https://help.x.com/en/using-x/subscriptions-creator) | [文章](x-creator-monetization.md) |

注：旧 Creator Revenue Sharing 已于2026年9月结束；澳门能否完成相关 Stripe 收款待验证。

[返回首页](../README.md)
