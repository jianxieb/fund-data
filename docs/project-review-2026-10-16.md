# 第二轮全站评审与实施 · 2026-10-16

本轮对应用户“再做一次”：三位子 agent 重新审查研究数据、投资流程、产品结构，主 agent 复现问题、审查修改，并使用 `product-design:audit` 在本地浏览器取新截图。基线为上一轮交付 `9ae6a92`，本报告不把上一轮截图或结论当成本轮新增发现。

## 总体判断

现有页面已覆盖市场、公司、基金、知识、投入、渠道、跨境资金及组合。第二轮最有价值的工作是修复会改变结论的计算错误，并让研究状态可重现。本轮没有增加一级导航：已经完成五组改进，其中包含两处足以影响投资研究判断的 P1 问题。

应保留的基础：指数点位、ETF 与公司股票身份分明；现金流与组合收益已经分别呈现；知识传导有条件、例子和反例；税务内容已经分页；原始日期、缺失项与历史不足大多可以追溯。本轮修改延续这些结构。

## 发现、影响与实施

| 优先级 | 具体问题与证据 | 已完成的改动 |
| --- | --- | --- |
| **P1** | A 股近12月股息率直接累加旧股数口径的现金，再除以当前股价。送转后会高估：德业股份原为6.17%，正确为5.03% | 全量核查71只，修正7只；按每笔现金之后已实施的送转折成当前每股。保留原现金、折算因子和公司公告；未知比例拒算，列表显示具体缺证原因 |
| **P1** | 投入策略截取研究期间后才从零积累200日均线，即使有此前行情，也前200次固定空仓；与组合里的同名规则不同 | 用每只ETF自身的真实窗口前历史形成信号，信号只用前收盘；历史不足时正常持有/普通定投。保持原截止日重建全部五个起点，未借用其它证券或拼造早期历史 |
| P2 | 恰好从100跌至90、80时，浮点误差可能漏触发10%、20%回撤档位 | 阶梯投入、倍数定投统一使用包含边界的比较及1e−12浮点容差；对边界上方仍不触发 |
| P2 | 持有期详情只给期末收益和曲线。伯克希尔2008-07-31至2010-07-30最终盈利2.01%，途中最大回撤却达50.54% | 新增最大收盘回撤、相对初始金额最深亏损、最长连续低于本金的日历天数，列明日期与是否恢复；中途汇率缺失时暂停路径风险，保留可核验的端点收益 |
| P2 | 持有期只有年化；历史分位的指数/指标/窗口、知识主题与计算假设、持有期币种/期限在刷新后丢失 | 持有期接入全站累计/年化偏好，逐样本分别统计；三个研究页加入经过校验的状态链接，保留旧证券路径链接；用替换当前历史项避免每次筛选都增加后退记录 |
| P2 | 知识解释和已有真实图表之间断开，需要用户重新定位指标 | PE、实际利率、债券收益率、期限利差、金融条件和波动率等知识条目接入准确命名的历史叠图；图表可返回对应概念。没有给尚未收录数据的主题伪造研究入口 |
| P2 | 国内场内ETF卖出费可超过剩余资产，6元投入示例算出−3.90元期末、−164.98%；金额控件还存在 `min=1` 与 `step=100` 的有效性冲突 | 卖出金额不足最低佣金时返回具体原因、不显示负资产收益。金额控件允许范围内的有效数值，维持原金额上限；已在本地操作6元案例 |

### 股息率修正

| 股票 | 原值 | 更正后 |
| --- | ---: | ---: |
| 天孚通信 | 0.52% | 0.44% |
| 柏楚电子 | 2.87% | 2.05% |
| 兴齐眼药 | 3.90% | 2.97% |
| 安集科技 | 0.26% | 0.20% |
| 新易盛 | 0.30% | 0.22% |
| 德业股份 | 6.17% | 5.03% |
| 协创数据 | 0.15% | 0.11% |

兴齐眼药移除依赖3.2%门槛的“高股息”标签，其它研究分组保留。另64只股息率不变；股价、财务、复权收益和日期未被整体刷新。上述股息统计仍截至2026-10-14。德业股份算式为 `((1.108 + 1.8) / 1.4 + 1.6) / 73.08`；详细实施公告和每只原始字段见[股息率方法与来源](https://github.com/jianxieb/fund-data/blob/c49c9672ee6e436390ed011122b6581efadb97ce/docs/stock-dividend-method.md)。

### 策略重算的含义

九只ETF采用同一套已发布、可校验哈希的完整美元复权历史，全部截止2026-10-13。432组结果中86组均线相关结果变化，其余346组不变。例如2020起的200日均线择时，SPY资金年化从10.3693%变为11.6034%，QQQ从14.4547%变为18.0615%，SOXL从35.4311%变为26.0188%。修复规则有升有降，没有按收益挑选规则。

独立现金/份额账本核对432/432通过，最大终值差0.004980美元、XIRR差0.000050个百分点，交易次数与最长天数完全一致。[输入哈希与逐行变化](evidence/audit-20261016/strategy-rebuild.json)和[策略方法](strategy-curves.md)可复算。

## 建议新增什么

| 建议 | 用户能回答的新问题 | 优先级与决定 |
| --- | --- | --- |
| **组合方案对照页签** | 同一期间，改变标的权重、投入或再平衡后，收益、回撤、税费差在哪里 | 最近可做的功能，P2。现有模型与历史足够，宜在组合页保存A/B方案并同口径并列；避免另开重复回测页。本轮先修正基础计算 |
| **现金流与提款研究** | 进入支取期后，早期下跌、通胀、分红领取/再投如何影响剩余资产 | 有独立页面价值，P2。须明确真实现金分配、价格、汇率及提款假设；历史回放不等于未来成功概率。目前未做缺数据的精确提款结论 |
| **持仓穿透与重叠** | 买了几只ETF后，实际是否重复集中于相同公司、行业或国家 | 有价值但先补数据。需要有日期的完整发行人持仓及稳定证券映射；不能用前十大持仓推算全部敞口。先做组合内详情，再决定是否独立成页 |

不建议继续新增收益排行榜、另一套估值页、宏观百科或税务中心。现有页面已覆盖这些任务，当前增量来自准确计算和相互连接。

## 逐页健康度与审查范围

| 本轮路径 | 当前判断 | 应加强之处 / 范围限制 |
| --- | --- | --- |
| 1. 研究总览 | 入口完整，结构可保留 | 本轮查看了现版首页；没有为新增数量而改导航 |
| 2. 指数观察 | 身份与口径清楚 | 股票参照、价格指数、ETF已有区分；未来穿透需要底层数据 |
| 3. 历史分位 | 图表可用，状态连续性已改善 | 纳指100＋实际利率＋10年刷新后可恢复；仍须补明确预测期间的Forward PE证据 |
| 4. 基金研究 | 筛选可用，证据缺口仍在 | 默认91只主动权益候选仍有65只规模观察日期未核。应补正式报告日期，不能因为显示数值就称作当前规模 |
| 5. 个股深入与报告 | 股息错误已修，报告既有正确逻辑保留 | 新截图核对列表及详情；报告计算做代码和测试抽查，未把所有经营结论重新审过。海外预测PE目标期仍未提供 |
| 6. 全球金融 | 机制、示例与数据入口形成联系 | 只把确有数据的概念连到对应叠图。未重新核对全部最新政策来源 |
| 7. 持有期研究 | 从期末结果补到持有压力 | 累计/年化、币种、期限、端点、路径及CSV一致；历史重叠窗口与存续证券偏差仍存在 |
| 8. 投入策略 | 规则一致性已修 | 固定五个起点仍有局限；不要把单ETF美元策略与含税人民币组合的不同结果当作错误 |
| 9. 投资渠道 | 分页结构清楚，金额边界已修 | 税种、四只实例、银行券商分栏保留；本轮未重新联网确认全部税法、券商与银行现行条款 |
| 10. 跨境资金 | 余额路径和未知费用分开 | 本轮只评审，未改变流程。直接USD/CNH客户价、实际扣账汇率及当笔联动费用等缺证继续按唯一[需求清单](money-flow-requirements.md)维护 |
| 11. 组合模拟 | 现金、资金收益与持仓贡献基础可保留 | 尚无A/B方案对照；产品详情到组合还需重新搜索，后续可增加携带标的的入口并保留原组合 |
| 12. 数据与方法 | 具体缺证标签可读 | 严格质量结果仍为0错误、3警告、4缺证类别；“计算检查通过”不代表来源已被完全独立核验 |

以上是选定桌面路径的视觉和交互审查，加上限定的模型核对。并非全部状态、所有尺寸、读屏与完整WCAG认证；也不是全站所有金融陈述的重新事实核查。没有打开生产页面验收。

## 验证记录

- 代码、测试、数据和对应方法按独立改动提交并推送：`a7cd8f5` 研究链接，`aae19a4` 策略规则，`7d2a432` 股息口径，`8a2a407` 渠道金额边界，`9417101` 持有期风险及状态。
- 前端最终全套514项、Python全套341项全部通过；其中持有期专项27项。38个静态资源内容版本和JavaScript语法检查通过；1778/1778组合历史文件校验通过。
- 股息专项19项覆盖同日现金/送转、多次送转、未来动作、重复冲突、无送转现金、缺失比例、Yahoo口径保护及71只真实复算；修复脚本重复执行没有新增变化。
- 本地验证了历史叠图的具体链接、刷新、后退、概念回链；汇率实验11%资产回报、−9%汇率假设刷新后仍得1.01%；持有期QQQ＋人民币＋5年＋累计刷新后保留，收益偏好同时应用到指数页。
- 实际下载QQQ人民币5年累计CSV，237个窗口端点收益全部可复算。独立Python从原日线与此前7天内汇率重新走路径：214个窗口风险完整，23个窗口中途缺汇率，风险字段正确留空并列明日期；最大风险数值误差为2.49×10⁻¹⁴个百分点。[导出核对记录](evidence/audit-20261016/holding-export-check.json)
- 伯克希尔2008-07-31至2010-07-30详情本地显示：累计+2.01%，最大收盘回撤−50.54%，相对本金最深亏损−39.93%，最长连续低于本金462个日历天。后者不是从买入日起的总回本时间。
- 已直接操作6元一次投入、近1年、场内净值情景，显示“卖出金额不足以支付最低手续费”；没有再给负资产与低于−100%的无杠杆结果。
- 本地控制台未发现本轮路径相关错误。发布以GitHub Pages工作流结果为准，不访问生产页面核对。

## 本轮新截图

### 持有压力：改前与改后

- [原窗口详情](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/03-holding-window-before.jpg)
- [窗口详情新增风险](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/18-holding-risk-after.jpg)
- [累计与币种期限状态](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/22-holding-state-after.jpg)

<details><summary>研究入口与历史图</summary>

- [知识条目原状态](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/05-knowledge-before.jpg)
- [知识连接历史](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/16-knowledge-link-after.jpg)
- [历史图保留指数、指标和窗口](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/17-history-link-after.jpg)

</details>

<details><summary>数值修复的本地页面</summary>

- [股息率修复前](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/13-dividend-before.jpg)
- [股息率修复后](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/20-dividend-after.jpg)
- [修正后的策略结果](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/19-strategy-after.jpg)
- [最低佣金不足](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/21-channel-minimum-after.jpg)

</details>

<details><summary>其余全站基线</summary>

- [总览](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/01-overview.jpg)
- [持有期原首屏](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/02-holding-period.jpg)
- [全球金融](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/04-global-finance.jpg)
- [历史分位基线](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/06-history-before.jpg)
- [投入策略基线](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/07-strategy-before.jpg)
- [投资渠道](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/08-buy-location.jpg)
- [税务实例](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/09-tax-examples.jpg)
- [跨境资金](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/10-money-flow.jpg)
- [基金研究](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/11-funds.jpg)
- [指数观察](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/12-indices.jpg)
- [组合模拟](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/14-portfolio.jpg)
- [数据状态](https://github.com/jianxieb/fund-data/blob/8c3f783ffc35d185ef7fdccedb04c644642be7c3/docs/evidence/audit-20261016/15-quality.jpg)

</details>

下一项产品增强优先考虑组合内的同窗口A/B方案对照；数据建设则优先补基金规模的真实观察日期和完整发行人持仓。两类工作应分别验收，不能用新增页面数量替代证据完整性。
