# 宽基与风格因子 ETF 收录记录

核对日期：2026-12-06。入口为“指数观察 → 海外其他ETF”，新增两组：

- **全市场宽基**：VTI（美国全市场）、VXUS（美国以外全球股票）。两者覆盖范围互补。
- **风格与因子**：SCHG（美国大盘成长）、QUAL（美国质量因子）、SCHD（美国股息100）。

五只均为美国上市、美元交易、无杠杆的被动指数 ETF。它们进入 `data/overseas-etf-catalog.json` 后，由 `update.py` 自动加入每日基准刷新，可在组合模拟和持有期研究中搜索使用。

## 官方身份与费用

| 产品 | 成立日 | 当前跟踪指数 | 现行年费 | 现金分配 | 官方依据 |
|---|---|---|---:|---|---|
| VTI | 2001-05-24 | Morningstar US Total Market Index | 0.03% | 季度 | [Vanguard 产品页](https://investor.vanguard.com/investment-products/etfs/profile/vti) |
| VXUS | 2011-01-26 | FTSE Global All Cap ex US Index | 0.05% | 季度 | [Vanguard 2026-09-30 概览 F3369](https://fund-docs.vanguard.com/F3369.pdf) |
| SCHG | 2009-12-11 | Dow Jones U.S. Large-Cap Growth Total Stock Market Index | 0.04% | 季度 | [Schwab 产品页](https://www.schwabassetmanagement.com/products/schg) |
| QUAL | 2013-07-16 | MSCI USA Sector Neutral Quality Index | 0.15% | 季度 | [iShares 产品页](https://www.ishares.com/us/products/256101/ishares-msci-usa-quality-factor-etf) |
| SCHD | 2011-10-20 | Dow Jones U.S. Dividend 100 Index | 0.06% | 季度 | [Schwab 产品页](https://www.schwabassetmanagement.com/products/schd) |

VTI 现名 Vanguard Morningstar Total Stock Market ETF。Morningstar 收购 CRSP 后，于 2026-07-28 完成指数更名：CRSP US Total Market Index 改为 Morningstar US Total Market Index，编制方法不变（[Morningstar 公告](https://newsroom.morningstar.com/news/news-details/2026/Morningstar-Reaches-New-Milestone-in-the-CRSP-Acquisition-Rebranding-CRSP-Market-Indexes-to-Morningstar-Indexes/default.aspx)、[完成更名新闻稿](https://www.tmcnet.com/usubmit/2026/07/28/10421088.htm)）。Vanguard 的拼接基准写明：道琼斯美国全市场指数至 2005-04-22，MSCI US Broad Market Index 至 2013-06-02，此后为现指数。

VXUS 的拼接基准为 MSCI ACWI ex USA IMI Index 至 2013-06-02，此后为 FTSE Global All Cap ex US Index。

两只 `currentIndexSince` 均记为 2013-06-03，早于当前所有 1–10 年窗口的起日，所以表格不显示“含旧基准期”。详情和持有期研究会显示 `historyNote`，因为持有期研究使用成立以来的全部历史。SCHG、QUAL、SCHD 的官方页面未列出基准变更。

## 行情与收益

历史来自 Yahoo Finance chart 的显式 `indicators.adjclose`，校验代码、美元币种、交易所当地日期和已收盘交易时段，不借用其他 ETF 或指数补足上市前数据。实际行情起点为 VTI 2001-06-15、VXUS 2011-01-28、SCHG 2010-01-04、QUAL 2013-07-18、SCHD 2011-10-20，与成立日分开保存。

共同截止日 2026-12-04，美元含现金分配再投资的市场价格回报，年化按实际自然日 / 365.2425：

| 产品 | 近3年年化 | 近5年年化 | 近10年年化 | 近5年最大回撤 | 近12月现金分配率 |
|---|---:|---:|---:|---:|---:|
| VTI | 18.04% | 10.78% | 14.05% | -25.4% | 1.10% |
| VXUS | 16.25% | 8.51% | 9.03% | -28.4% | 2.46% |
| SCHG | 18.63% | 11.19% | 17.59% | -34.6% | 0.43% |
| QUAL | 16.50% | 10.44% | 13.95% | -28.2% | 0.87% |
| SCHD | 17.62% | 10.75% | 13.34% | -16.8% | 2.95% |

人民币区间回报使用同一窗口的美元回报和 `CNY=X` 首尾汇率。FX 日线缺 2025-04-21，故五只的人民币 5 年日回撤和波动率留空，并注明缺失日期，与其他 ETF 相同。

## 发行人收益交叉核验

按发行人同一截止日复算市场价格平均年化总回报（发行人按名义年数年化）：

| 产品 / 截止日 | 1年 | 3年 | 5年 | 10年 |
|---|---|---|---|---|
| VTI / 2026-11-30 | 8.59 / 8.60 | 18.36 / 18.35 | 10.64 / 10.63 | 14.04 / 14.04 |
| VXUS / 2026-09-30 | 18.65 / 18.63 | 20.15 / 20.16 | 9.37 / 9.37 | 9.19 / 9.19 |
| SCHG / 2026-09-30 | 13.08 / 13.08 | 26.04 / 26.04 | 14.72 / 14.72 | 18.69 / 18.69 |
| QUAL / 2026-09-30 | 15.31 / 15.31 | 20.23 / 20.23 | 12.32 / 12.33 | 14.31 / 14.31 |
| SCHD / 2026-09-30 | 23.34 / 23.32 | 15.45 / 15.45 | 9.46 / 9.47 | 12.44 / 12.44 |

每格为“行情复算 / 发行人披露”，单位为百分比，差异均不超过 0.02 个百分点。这些数字是核对记录，不作为未来刷新的业绩门槛。

## 数据发布与验证

每只基金的日线以 SHA-256 内容哈希文件发布到 `data/portfolio/us/`，指数表区间收益与组合历史对账；现金分配由 `scripts/build_etf_distributions.py` 生成。新增时只追加五只的数据，原有 36 条基准、1,873 个组合对象和 33 只 ETF 的现金记录保持不变，组合库扩至 1,878 个对象。

`tests/test_broad_style_etfs.py` 覆盖产品身份、费用、分类、定时更新唯一性、基准变更日期早于展示窗口、逐窗口收益与汇率日期复算、季度现金记录，以及上表发行人交叉核验。`tests/model.test.cjs` 覆盖两组的筛选与搜索。本地桌面浏览器确认两张新表、筛选、VTI 详情和英文模式正常，控制台无错误。
