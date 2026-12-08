/* English text for the stock report page. Keys are the Chinese text; see docs/i18n.md. */
(function (root, factory) {
  const entries = factory();
  if (typeof module === 'object' && module.exports) module.exports = entries;
  else root.ChanghengI18n.add('en', entries);
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  return {
    // Stock report: structure, table headers and method notes (company prose stays Chinese)
    '{0} 亿元': 'CNY {0:yi}',
    '已实施': 'Implemented',
    '公司披露': 'Company disclosure',
    '研究判断': 'Research judgment',
    '长期经营能力': 'Long-term operating capability',
    '盈利质量与现金回收': 'Earnings quality and cash collection',
    '满足条件': 'Criteria met',
    '数值': 'Value',
    '营收': 'Revenue',
    '归母利润': 'Attributable net profit',
    '{0}年PE分位': '{0}-year P/E percentile',
    '长期优质': 'Long-term quality',
    '高质成长': 'High-quality growth',
    '业绩爆发股': 'Earnings-surge stocks',
    '业绩爆发': 'Earnings surge',
    '红利价值': 'Dividend value',
    '其他已收录': 'Other recorded stocks',
    '未入选': 'Not selected',
    '研究方向': 'Research direction',
    '具体依据': 'Specific basis',
    '长期优质企业': 'Long-term quality company',
    '分类': 'Category',
    '当前结论': 'Current conclusion',
    '依据': 'Basis',
    '经营证据': 'Operating evidence',
    '口径': 'Basis of measurement',
    '来源位置': 'Source location',
    '毛利增量': 'Gross profit increment',
    '贡献 / 亿元': 'Contribution / CNY 100M',
    '报告期': 'Report period',
    '扣非利润': 'Profit excluding non-recurring items',
    '购建长期资产': 'Long-term asset purchases',
    '公告日': 'Announcement date',
    '营收同比': 'Revenue YoY',
    '交易日': 'Trading day',
    '价格 / 元': 'Price / CNY',
    '市值 / 亿元': 'Market cap / CNY 100M',
    '静态PE': 'Static P/E',
    '动态PE': 'Dynamic P/E',
    'PE下降{0}%': 'P/E down {0}%',
    'PE不变': 'P/E unchanged',
    'PE上升{0}%': 'P/E up {0}%',
    '每股现金 / 元': 'Cash per share / CNY',
    '除权日': 'Ex-dividend date',
    '状态': 'Status',
    '估值': 'Valuation',
    '估值与股东回报': 'Valuation and shareholder returns',
  };
});
