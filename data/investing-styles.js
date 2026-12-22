/* Reviewed editorial content for 投资流派. Every figure and quotation names its source; docs/investing-styles-method.md keeps the review notes. */
(function (root, factory) {
  const data = factory();
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.INVESTING_STYLES = data;
})(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  const sources = {
    brk2025:['伯克希尔 2025 年年报', 'https://www.sec.gov/Archives/edgar/data/1067983/000119312526106284/d948018dars.pdf'],
    brk1977:['致股东信 1977', 'https://www.berkshirehathaway.com/letters/1977.html'],
    brk1987:['致股东信 1987', 'https://www.berkshirehathaway.com/letters/1987.html'],
    brk1988:['致股东信 1988', 'https://www.berkshirehathaway.com/letters/1988.html'],
    brk1989:['致股东信 1989', 'https://www.berkshirehathaway.com/letters/1989.html'],
    brk1993:['致股东信 1993', 'https://www.berkshirehathaway.com/letters/1993.html'],
    brk1996:['致股东信 1996', 'https://www.berkshirehathaway.com/letters/1996.html'],
    brk1997:['致股东信 1997', 'https://www.berkshirehathaway.com/letters/1997.html'],
    brk2007:['致股东信 2007', 'https://www.berkshirehathaway.com/letters/2007ltr.pdf'],
    brk2017:['致股东信 2017', 'https://www.berkshirehathaway.com/letters/2017ltr.pdf'],
    brk2022:['致股东信 2022', 'https://www.berkshirehathaway.com/letters/2022ltr.pdf'],
    buffettDeath:['《时代》讣告', 'https://time.com/article/2026/12/02/warren-buffett-dies/'],
    buffettPanic:['《财富》2008 年 10 月', 'https://fortune.com/2008/10/17/power-point-be-greedy-when-others-are-fearful/'],
    buffettAlpha:['AQR《巴菲特的阿尔法》', 'https://www.aqr.com/insights/research/journal-article/buffetts-alpha'],
    graham1976:['格雷厄姆 1976 年采访', 'https://alphaarchitect.com/wp-content/uploads/2011/04/Simple-and-Easy-Approach-Medical-Economics-Graham-1976.pdf'],
    grahamIvey:['毅伟商学院：格雷厄姆生平', 'https://www.ivey.uwo.ca/media/3065497/ben-graham-father-financial-analysis.pdf'],
    grahamGeico:['GEICO 投资回顾', 'https://www.ifa.com/articles/impact_geico_benjamin_graham_warren_buffett_luck_gecko/'],
    grahamMargin:['《聪明的投资者》第 20 章摘录', 'https://livewiremarkets.com/wires/the-secret-of-sound-investment-in-three-words'],
    grahamWiki:['维基百科：格雷厄姆', 'https://en.wikipedia.org/wiki/Benjamin_Graham'],
    fisherWiki:['维基百科：费雪', 'https://en.wikipedia.org/wiki/Philip_Arthur_Fisher'],
    fisher1987:['《福布斯》1987 年采访摘录', 'https://novelinvestor.com/philip-fisher-explains-growth-philosophy/'],
    fisherHold:['费雪谈持有三年', 'https://novelinvestor.com/phil-fisher-the-art-of-holding-on/'],
    fisherSell:['费雪谈三种卖出理由', 'https://insights.latticework.com/investing-titans-on-when-to-sell/'],
    fisherBook:['《怎样选择成长股》要点', 'https://www.theinvestorspodcast.com/billionaire-book-club-executive-summary/common-stocks-and-uncommon-profits/'],
    fisherQuote:['《怎样选择成长股》第 6 章摘录', 'https://www.advisorperspectives.com/commentaries/2019/08/05/answering-the-question-when-to-sell-a-stock-part-1a'],
    fisherSon:['肯·费雪的序言', 'https://content.e-bookshelf.de/media/reading/L-629698-9f7ade61b1.pdf'],
    lynchPbs:['PBS 采访林奇', 'https://www.pbs.org/wgbh/pages/frontline/shows/betting/pros/lynch.html'],
    lynchWiki:['维基百科：林奇', 'https://en.wikipedia.org/wiki/Peter_Lynch'],
    lynchPe:['《彼得·林奇的成功投资》摘录', 'https://www.gurufocus.com/news/715150/one-up-on-wall-street-ratios-and-data-that-matter'],
    lynchChart:['林奇的利润线画法', 'https://www.gurufocus.com/tutorial/article/125/peter-lynch-chart'],
    templetonRules:['邓普顿的 16 条规则（1993）', 'https://www.franklintempleton.com/forms-literature/download/TL-R16'],
    templetonFoundation:['邓普顿基金会', 'https://www.templeton.org/?p=87638'],
    templetonHall:['慈善圆桌：邓普顿', 'https://www.philanthropyroundtable.org/hall-of-fame/john-templeton/'],
    templetonBat:['投资大师的命中率', 'https://mastersinvest.com/battingaverage'],
    icahnLetter:['致库克的公开信（2013）', 'https://www.cnbc.com/2013/10/24/carl-icahns-letter-to-tim-cook.html'],
    icahnMore:['2014 年 1 月加仓苹果', 'https://www.macrumors.com/2014/01/28/icahn-buys-more-shares'],
    icahnExit:['2016 年清仓苹果', 'https://fortune.com/2016/04/28/carl-icahn-says-he-sold-all-his-apple-stock/'],
    icahnShort:['做空亏损报道（2023）', 'https://fortune.com/2023/05/19/carl-icahn-bet-us-economic-crash-lost-9-billion/'],
    icahnWiki:['维基百科：伊坎', 'https://en.wikipedia.org/wiki/Carl_Icahn'],
    livermore1940:['利弗莫尔《股票大作手操盘术》（1940）', 'https://www.trendfollowing.com/pdfs/Jesse_Livermore-How_To_Trade_In_Stocks_(1940_original)-EN.pdf'],
    livermoreMemoir:['《股票作手回忆录》（1923）', 'https://gutenberg.org/ebooks/60979'],
    livermoreWiki:['维基百科：利弗莫尔', 'https://en.wikipedia.org/wiki/Jesse_Lauriston_Livermore'],
    oneilSell:['欧奈尔谈卖出（2004）', 'https://www.aaii.com/journal/article/when-to-sell-and-nail-down-your-profits-while-you-still-have-them'],
    oneilEight:['八周持有规则', 'https://inkl.com/news/how-to-invest-8-week-hold-rule-helps-latch-on-to-big-winners'],
    oneilScreen:['AAII 纸上组合记录', 'https://www.aaii.com/journal/article/68036-a-tribute-to-william-o-neil-revisiting-the-can-slim-strategy'],
    oneilFund:['FFTY 与 VOO 比较', 'https://portfolioslab.com/tools/stock-comparison/FFTY/VOO'],
    oneilQuote:['欧奈尔谈买在高位', 'https://en.globes.co.il/en/article-1000291569'],
    oneilWiki:['维基百科：欧奈尔', "https://en.wikipedia.org/wiki/William_O'Neil"],
    dennisWiki:['维基百科：丹尼斯', 'https://en.wikipedia.org/wiki/Richard_Dennis'],
    turtleRules:['海龟规则整理', 'https://ryanoconnellfinance.com/turtle-trading-rules-and-backtests/'],
    dennisQuote:['丹尼斯语录', 'https://traderlion.com/quotes/richard-dennis-quotes/'],
    sorosWiki:['维基百科：索罗斯', 'https://en.wikipedia.org/wiki/George_Soros'],
    sorosLetter:['2000 年 4 月致股东信', 'https://money.cnn.com/2000/04/28/mutualfunds/soros/letter.htm'],
    soros2000:['CNN：2000 年亏损', 'https://money.cnn.com/2000/04/28/mutualfunds/soros/index.htm'],
    soros1998:['CNN：1998 年俄罗斯亏损', 'https://money.cnn.com/1998/10/27/companies/soros/'],
    sorosTheory:['索罗斯谈反身性', 'https://ritholtz.com/2004/04/the-theory-of-reflexivity-by-george-soros/'],
    sorosBook:['《索罗斯谈索罗斯》摘录', 'https://www.wikiwand.com/en/quotes/George_Soros'],
    marks2001:['马克斯备忘录（2001）', 'https://www.oaktreecapital.com/docs/default-source/memos/2001-11-20-you-cant-predict-you-can-prepare.pdf'],
    marksTemperature:['马克斯备忘录《测量温度》', 'https://www.oaktreecapital.com/docs/default-source/memos/taking-the-temperature.pdf'],
    simonsWiki:['维基百科：西蒙斯', 'https://en.wikipedia.org/wiki/Jim_Simons'],
    simonsNoLoss:['大奖章基金逐年回报', 'https://www.institutionalinvestor.com/article/2bswymr8cih3jeaslxc00/portfolio/famed-medallion-fund-stretches-explanation-to-the-limit-professor-claims'],
    simons2020:['2020 年三只基金的回报', 'https://www.institutionalinvestor.com/article/2bswms7wco7as686o8ikg/portfolio/renaissances-medallion-fund-surged-76-in-2020-but-funds-open-to-outsiders-tanked'],
    simonsTalk:['西蒙斯演讲摘录', 'https://alphaarchitect.com/secret-sauce-jim-simons-on-life-and-building-a-business/'],
    simonsBook:['《征服市场的人》笔记', 'https://ferryzhou.github.io/2021/08/10/the-man-who-solved-the-market-by-gregory-zuckerman-novel-investor.html'],
    simonsHold:['《征服市场的人》摘录：持仓时间', 'https://www.goodreads.com/notes/46025922-the-man-who-solved-the-market/13424516-zubair-habib/ac09e147-2acb-477a-8b37-c6dc212f714b'],
    vanguard50:['先锋：指数基金 50 周年', 'https://corporate.vanguard.com/content/corporatesite/us/en/corp/who-we-are/pressroom/press-release-50th-anniversary-vanguard-500-index-fund-083126.html'],
    spiva2026:['标普 SPIVA 2026 年中报告', 'https://www.spglobal.com/spdji/en/documents/spiva/spiva-us-mid-year-2026.pdf'],
    bogleQuote:['《常识投资小书》摘录', 'https://www.goodreads.com/author/quotes/88909.John_C_Bogle'],
    bogleStand:['博格 2011 年谈大跌', 'https://johncbogle.com/wordpress/?p=530'],
    spxCloses:['标普 500 日收盘价', 'https://finance.yahoo.com/quote/%5EGSPC/history/'],
    yale2021:['耶鲁捐赠基金 2021 年报', 'https://investments.yale.edu/wp-content/uploads/2024/10/2021YaleEndowment.pdf'],
    yale2020:['耶鲁捐赠基金 2020 年报', 'https://investments.yale.edu/wp-content/uploads/2024/10/2020YaleEndowment.pdf'],
    yale2009:['耶鲁 2009 财年回报', 'https://news.yale.edu/2009/09/22/yale-university-releases-endowment-figures'],
    swensenMix:['斯文森的个人版比例', 'https://www.mymoneyblog.com/model-portfolio-7-unconventional-success-by-david-swensen.html'],
    swensenNpr:['NPR 采访斯文森', 'https://www.npr.org/2006/10/05/6204218/david-swensens-advice-for-the-individual-investor'],
    swensenLecture:['耶鲁公开课：斯文森', 'https://oyc.yale.edu/node/971'],
    allWeather:['桥水：全天候的由来', 'https://www.bridgewater.com/resources/all-weather-story.pdf'],
    allWeather2022:['《财富》谈风险平价（2024）', 'https://fortune.com/2024/04/23/lackluster-returns-ray-dalio-investing-strategy-investors-pull-billions/'],
    allw:['ALLW 基金页面', 'https://www.ssga.com/us/en/intermediary/etfs/spdr-bridgewater-all-weather-etf-allw'],
    dalioWiki:['维基百科：达利欧', 'https://en.wikipedia.org/wiki/Ray_Dalio'],
    famaNobel:['诺贝尔奖官网：法玛', 'https://www.nobelprize.org/prizes/economic-sciences/2013/fama/facts/'],
    famaWiki:['维基百科：法玛', 'https://en.wikipedia.org/wiki/Eugene_Fama'],
    famaPremium:['芝加哥布斯：价值溢价变小了吗', 'https://www.chicagobooth.edu/review/value-stock-premium-shrinking'],
    famaFed:['明尼阿波利斯联储采访法玛', 'https://minneapolisfed.org/article/2007/interview-with-eugene-fama'],
    thorpRecord:['MoneyWeek：索普', 'https://moneyweek.com/461698/edward-thorp-the-worlds-greatest-investors'],
    thorpKelly:['索普谈凯利公式', 'https://www.valueinvestingworld.com/2013/05/ed-thorp-jack-schwager-and-kelly.html'],
    thorpWiki:['维基百科：索普', 'https://en.wikipedia.org/wiki/Edward_O._Thorp'],
    thorpFirm:['维基百科：普林斯顿-纽波特', 'https://en.wikipedia.org/wiki/Princeton_Newport_Partners'],
    talebSwan:['《黑天鹅》摘录', 'https://slatestarcodex.com/2018/09/19/book-review-the-black-swan/'],
    talebUniversa:['《机构投资者》谈 Universa', 'https://www.institutionalinvestor.com/article/2bsx81qp5g2t3adglle68/portfolio/nassim-taleb-and-universa-versus-the-world'],
    talebWiki:['维基百科：塔勒布', 'https://en.wikipedia.org/wiki/Nassim_Nicholas_Taleb']
  };

  const groups = [
    { id:'company', name:'看企业', claim:'相信公司值多少钱算得出来，价格早晚会跟上。' },
    { id:'market', name:'看市场', claim:'相信价格、情绪和资金有规律，跟得上就能赚。' },
    { id:'mix', name:'看组合', claim:'相信单个资产猜不准，靠成本、搭配和概率。' }
  ];
  // Rows and columns of the comparison map, both ordered from the calmest answer to the fastest exit.
  const holds = [['decade','十年以上'],['years','几年'],['two','一到三年'],['months','几周到几个月'],['days','几天到两周']];
  const drops = [['more','越跌越买'],['rebalance','按比例补回'],['plan','照原计划，不理会'],['review','先假定自己错了'],['stop','到线就走']];

  const people = [
    {
      id:'buffett', group:'company', school:'价值投资', name:'沃伦·巴菲特', short:'巴菲特', en:'Warren Buffett', born:1930, died:2026, role:'伯克希尔·哈撒韦',
      line:'用合理的价格买好公司，然后拿很久。',
      why:'好公司每年都在替股东多赚钱。拿得够久，回报主要来自公司的成长，买价差一点也会慢慢摊薄。',
      quote:['用合理的价格买一家了不起的公司，远胜过用了不起的价格买一家平庸的公司。', 'It’s far better to buy a wonderful company at a fair price than a fair company at a wonderful price.', 'brk1989'],
      hold:'decade', drop:'more',
      rules:{ look:'看得懂的生意、长期前景、可靠的管理层', buy:'好公司遇上麻烦或市场恐慌，价格变得合理时', size:'集中，五到十家就够', fall:'生意没变就当打折，可以再买', sell:'生意变坏或当初看错时；只是涨多了不卖', keep:'十年以上' },
      stats:[
        ['19.7%', '每年平均，伯克希尔每股市值', '1965–2025 年；同期标普 500 含股息是 10.5%', 'brk2025'],
        ['6.1 万美元', '1965 年的 1 美元，到 2025 年底', '同样 1 美元放在标普 500（含股息）是 462 美元', 'brk2025']
      ],
      deal:['可口可乐', '1988 年开始买，到 1994 年花 13 亿美元买齐 4 亿股。2022 年底还是这 4 亿股，值 250 亿美元，当年光股息就收了 7.04 亿。', 'brk2022'],
      fail:['德克斯特鞋业', '1993 年拿伯克希尔的股票换来一家鞋厂，后来变得一文不值。按付出的那些股票算，他 2007 年估计代价约 35 亿美元。', 'brk2007'],
      can:['只买自己看得懂的生意', '没时间研究公司，就买低费率的指数基金，这也是他的建议'],
      cannot:['用保险公司的低成本资金加约 1.6 倍杠杆', '账面四次跌掉 37% 到 59%，还拿得住'],
      foil:['livermore', '同样跌 10%，巴菲特看生意变没变，利弗莫尔看止损线到没到。'],
      peers:'查理·芒格、段永平',
      tool:['#holding-period/BRK-B', '看伯克希尔拿 1 到 10 年，历史上赚亏各多少'],
      refs:['brk1977','brk1988','brk1993','brk1996','brk1997','brk2017','buffettAlpha','buffettDeath']
    },
    {
      id:'graham', group:'company', school:'深度价值', name:'本杰明·格雷厄姆', short:'格雷厄姆', en:'Benjamin Graham', born:1894, died:1976, role:'格雷厄姆-纽曼公司',
      line:'花五毛钱买一块钱的东西，而且要买一大篮。',
      why:'价格常被情绪带偏。买得足够便宜，看错几家也有余地；买得够多，单家的运气就不重要了。',
      quote:['要把稳健投资的秘诀浓缩成三个词，我们的格言是：安全边际。', 'Confronted with a challenge to distill the secret of sound investment into three words, we venture the motto, MARGIN OF SAFETY.', 'grahamMargin'],
      hold:'two', drop:'more',
      rules:{ look:'市盈率 7 倍以下，自有资本占总资产一半以上', buy:'价格明显低于报表算出的价值时', size:'分散，三十只左右', fall:'报价离谱时可以占便宜，别被它牵着走', sell:'涨 50% 就卖；第二年年底还没到也卖', keep:'最长两年左右' },
      stats:[
        ['15% 以上', '他预计这套简单规则每年能赚的', '1976 年采访；三十只一篮，长期平均', 'graham1976'],
        ['约 4 亿美元', 'GEICO 一半股份在 1972 年的价值', '1948 年买入时花了约 71–72 万美元', 'grahamGeico']
      ],
      deal:['GEICO 保险', '1948 年他拿出近四分之一的资产，买下这家保险公司的一半。后来它赚的钱超过他二十年里其他投资的总和，却恰好违反了他自己的分散规则。', 'grahamGeico'],
      fail:['大萧条', '1929 到 1932 年，账户累计亏了约七成，其中 1930 年一年就亏掉一半。当时他还借了钱。', 'grahamIvey'],
      can:['先算最坏能剩多少，再想能赚多少', '买之前就写好卖出条件'],
      cannot:['三十家难看的公司一起拿，还不心慌', '牛市里合格的股票会很少，只能等'],
      foil:['oneil', '格雷厄姆在没人要的股票里找便宜货，欧奈尔只看正在创新高的。'],
      peers:'沃尔特·施洛斯',
      tool:['#stocks', '看美股公司现在的市盈率', 'valuation'],
      refs:['graham1976','grahamIvey','brk1987','grahamWiki']
    },
    {
      id:'fisher', group:'company', school:'成长投资', name:'菲利普·费雪', short:'费雪', en:'Philip Fisher', born:1907, died:2004, role:'费雪公司',
      line:'找到能长大很多年的公司，买对了就几乎不卖。',
      why:'真正的好公司十几年能长大很多倍。买贵一点还能补回来，看错公司就补不回来。',
      quote:['如果当初买得对，卖出的时间几乎永远不会到来。', 'If the job has been correctly done when a common stock is purchased, the time to sell it is—almost never.', 'fisherQuote'],
      hold:'decade', drop:'plan',
      rules:{ look:'市场还能长多大、研发、利润率、管理层是否坦诚', buy:'好公司碰上暂时的麻烦，比如新厂投产不顺', size:'很集中，大头放在四只上', fall:'给它三年；公司没变就不卖', sell:'只有三种情况：买错了、公司变差了、有明显更好的', keep:'八年到三十年' },
      stats:[
        ['14 只', '1930 年代以来的大赢家', '最少涨 7 倍，最多涨几千倍；1987 年采访。他没有公布过年化回报', 'fisher1987'],
        ['49 年', '摩托罗拉拿了多久', '1955 年买入，2004 年去世时还在手上', 'fisherWiki']
      ],
      deal:['摩托罗拉', '1955 年买入时，它还是一家做收音机的公司。他一直拿到 2004 年去世。', 'fisherWiki'],
      fail:['晚年卖在反弹前', '儿子肯·费雪回忆，他晚年卖掉过几只跌得很惨的股票，随后它们就涨了回来。手里的股票也从三十只慢慢减到三只。', 'fisherSon'],
      can:['买之前去问客户、供应商和同行', '提前写好三条卖出理由，不在里面就不卖'],
      cannot:['四只股票占大头，错一只就很痛', '分清“暂时的麻烦”和“真的不行了”'],
      foil:['graham', '格雷厄姆看报表够不够便宜，费雪宁可贵一点，也要公司能一直长大。'],
      peers:'T. 罗·普莱斯',
      tool:['#stocks', '看公司的营收、利润和资本回报', 'financials'],
      refs:['fisherHold','fisherSell','fisherBook']
    },
    {
      id:'lynch', group:'company', school:'合理价格成长', name:'彼得·林奇', short:'林奇', en:'Peter Lynch', born:1944, died:null, role:'富达麦哲伦基金',
      line:'从身边的生意里找成长股，但不为成长付太高的价。',
      why:'股价长期跟着利润走。利润在涨、股价还没跟上，中间的差就是机会。',
      quote:['干这一行，水平高的人，十次也就对六次。', 'In this business if you’re good, you’re right six times out of ten.', 'lynchPbs'],
      hold:'years', drop:'more',
      rules:{ look:'利润增长配不配得上市盈率', buy:'说得清它靠什么赚钱，市盈率不高于增长率时', size:'懂几只买几只', fall:'故事没变就加一点', sell:'故事变坏，或股价远远跑到利润前面', keep:'几年起步，想的是十年以后' },
      stats:[
        ['29.2%', '每年平均，麦哲伦基金', '1977–1990 年，他管理的 13 年', 'lynchWiki'],
        ['140 亿美元', '离任时的基金规模', '接手时只有 1,800 万美元', 'lynchWiki']
      ],
      deal:['Hanes 连裤袜', '太太带回家一种超市就能买到的连裤袜，他查到生产商 Hanes，买成基金的第一大持仓，最后赚了十倍。竞争对手推出同类产品时，他买了 48 双让员工试穿。', 'lynchPbs'],
      fail:['1987 年股灾', '两个交易日里，基金少了三分之一。他后来说，股市隔几年就会大跌一次，没准备好就别买股票。', 'lynchPbs'],
      can:['从工作和生活里找线索，再去看财报', '买股票至少像买冰箱一样做功课'],
      cannot:['全职看公司，一年到头不停调研'],
      foil:['fama', '林奇相信下功夫能挑出好股票，法玛的数据说很少有人长期做到。'],
      peers:'吉姆·斯莱特',
      tool:['#potential', '看成长公司的利润靠什么涨'],
      refs:['lynchPe','lynchChart']
    },
    {
      id:'templeton', group:'company', school:'逆向投资', name:'约翰·邓普顿', short:'邓普顿', en:'John Templeton', born:1912, died:2008, role:'邓普顿成长基金',
      line:'在别人最绝望时买，在别人最兴奋时卖。',
      why:'坏消息人人都知道时，价格往往已经跌过头。和大家买一样的东西，结果也只会和大家一样。',
      quote:['和人群反着走极难：别人都在卖时去买，前景看起来最黑时去买。', 'It is extremely difficult to go against the crowd—to buy when everyone else is selling or has sold, to buy when things look darkest…', 'templetonRules'],
      hold:'years', drop:'more',
      rules:{ look:'全世界哪里最便宜', buy:'多数人悲观、都在卖的时候', size:'分散到很多公司和国家', fall:'问自己：现在没有它，还会买吗？会就留着', sell:'大家都乐观时，或找到便宜得多的', keep:'平均四年左右' },
      stats:[
        ['200 万美元', '1954 年的 1 万美元，到 1992 年', '邓普顿成长基金，股息再投资；折合每年约 15%', 'templetonFoundation'],
        ['400%', '1939 年那一篮股票的回报', '平均拿了四年', 'templetonHall']
      ],
      deal:['1939 年的一篮烂股', '欧洲开战后，他借钱买下 104 家股价不超过 1 美元的公司，其中三十多家已经破产。最后只有 4 家一文不值，其余大赚。', 'templetonFoundation'],
      fail:['三次里错一次', '他自己说，最好的分析师三次也只对两次。所以他从不把钱压在一家公司或一个国家上。', 'templetonBat'],
      can:['大跌后先问：现在没有它，我还会买吗', '分散到不同国家，别只盯一个市场'],
      cannot:['前景最黑的时候真的敢买', '最低点只有过后才知道'],
      foil:['dennis', '邓普顿买跌得最惨的，丹尼斯只买正在创新高的。'],
      peers:'大卫·德雷曼',
      tool:['#condition-study?market=spx&dd252=30~', '看标普 500 跌掉 30% 之后的历史表现'],
      refs:['templetonRules']
    },
    {
      id:'icahn', group:'company', school:'激进投资', name:'卡尔·伊坎', short:'伊坎', en:'Carl Icahn', born:1936, died:null, role:'伊坎企业',
      line:'买下足够多的股份，再逼公司改变。',
      why:'有些公司便宜，是因为管得不好。做法改了，或者人换了，价值就出来了。',
      quote:['市场还在严重低估这家公司。', '…the market continues to dramatically undervalue the company.', 'icahnLetter'],
      hold:'two', drop:'more',
      rules:{ look:'资产值钱、现金多，却管得差或不肯分钱的公司', buy:'股价明显低于公司该有的价值时', size:'大笔买入，大到公司必须听', fall:'接着买，同时加大施压', sell:'要求实现了，或者大环境变了', keep:'一到三年' },
      stats:[
        ['约 20 亿美元', '苹果这一笔赚的钱', '2013 年 8 月公布持股，2016 年 4 月宣布清仓', 'icahnExit'],
        ['1,500 亿美元', '他公开要求苹果回购的金额', '2013 年 10 月致库克的公开信', 'icahnLetter']
      ],
      deal:['苹果', '2013 年他公布大笔持股，又公开写信要求苹果拿 1,500 亿美元回购股票。2014 年 1 月财报后股价大跌，他当天又买了 5 亿美元。', 'icahnMore'],
      fail:['押注市场大跌', '2017 到 2023 年初，他做空市场亏了将近 90 亿美元。他后来说，也许错在这些年没听自己的建议。', 'icahnShort'],
      can:['看公司怎么花现金：回购、分红，还是乱投资', '激进股东的公开信，是免费的研究材料'],
      cannot:['有几十亿美元，让董事会坐下来谈'],
      foil:['buffett', '巴菲特挑好管理层就放手，伊坎专挑管得差的，亲自上门。'],
      peers:'比尔·阿克曼、纳尔逊·佩尔茨',
      tool:null,
      refs:['icahnWiki']
    },
    {
      id:'livermore', group:'market', school:'趋势交易', name:'杰西·利弗莫尔', short:'利弗莫尔', en:'Jesse Livermore', born:1877, died:1940, role:'个人交易者',
      line:'价格过了关键点才买，对了加码，错了马上走。',
      why:'大行情一走就是几个月。不用猜最低点，抓住中间那一段就够了。',
      quote:['让我赚到大钱的从来不是想法，是坐得住。', 'It never was my thinking that made the big money for me. It always was my sitting.', 'livermoreMemoir'],
      quoteNote:'书中主角以他为原型',
      hold:'months', drop:'stop',
      rules:{ look:'大盘方向、最强的几只龙头、价格的关键点', buy:'正常回落之后，再创新高时', size:'先买一点，赚了才加，每次都买得更高', fall:'绝不摊低成本，第一笔小亏就认', sell:'走势不对就走；大赚后先锁起一半利润', keep:'趋势没坏就拿着，几周到几个月' },
      stats:[
        ['约 1 亿美元', '1929 年做空股市赚到的', '当时的美元；五年后第三次破产', 'livermoreWiki'],
        ['100 万美元', '1907 年恐慌中一天赚到的', '同样靠做空', 'livermoreWiki']
      ],
      deal:['1929 年大崩盘', '1929 年初他通过一百多家券商悄悄做空，春天时账面还亏着 600 多万美元。秋天股市崩盘，他赚了约 1 亿美元。', 'livermoreWiki'],
      fail:['三次破产', '1908 年听信别人的消息重仓棉花，把前一年赚的大半赔光，1915 年破产。1934 年第三次破产时，欠债 250 万美元，资产只剩 8.4 万。', 'livermoreWiki'],
      can:['亏钱的仓位不加码', '大赚之后，先取出一部分'],
      cannot:['规矩是他自己写的，他也没守住', '天天看盘，还能忍住不动手'],
      foil:['buffett', '巴菲特把下跌当打折，利弗莫尔把下跌当警报。'],
      peers:'理查德·威科夫、尼古拉斯·达瓦斯',
      tool:['#ma-study', '看指数升破均线之后的历史表现'],
      refs:['livermore1940']
    },
    {
      id:'oneil', group:'market', school:'成长动量', name:'威廉·欧奈尔', short:'欧奈尔', en:'William O’Neil', born:1933, died:2023, role:'《投资者商业日报》',
      line:'利润大增、股价创新高，两样都有才买。',
      why:'大牛股起飞前，利润和股价往往已经一起走强。等它证明自己，再跟上去。',
      quote:['大多数人觉得太高、太冒险的，通常还会涨得更高。', 'What seems too high and risky to the majority usually goes higher…', 'oneilQuote'],
      hold:'months', drop:'stop',
      rules:{ look:'利润加速、行业龙头、大资金在买、大盘向上', buy:'横盘几周后，放量突破前高时', size:'只买最强的少数几只', fall:'比买价低 7%–8% 就卖，不商量', sell:'多数赚到 20%–25% 就卖；三周就涨 20% 的，至少拿八周', keep:'几周到几个月' },
      stats:[
        ['19.2%', '每年平均，按他的规则选股的纸上组合', '1998 年到 2023 年 5 月，只算股价，没扣交易成本；同期标普 500 是 5.7%', 'oneilScreen'],
        ['2.42%', '每年平均，同思路的真实基金 FFTY', '截至 2026-12-22 的十年；同期 VOO 是 14.31%', 'oneilFund']
      ],
      deal:['从席位到报纸', '30 岁买下纽约证券交易所的席位，是当时最年轻的。1984 年他创办的报纸，后来叫《投资者商业日报》。', 'oneilWiki'],
      fail:['纸上规则换成真钱', '照这个思路管真钱的 FFTY 基金，近十年远远落后标普 500，最深跌过 59%。', 'oneilFund'],
      can:['买之前先定好止损价', '大盘走弱时少买'],
      cannot:['每周选股、盯盘、反复止损，还不走样'],
      foil:['graham', '欧奈尔觉得便宜多半有原因，格雷厄姆觉得热门多半太贵。'],
      peers:'马克·米勒维尼',
      tool:['#condition-study?market=spx&ddMax=0&deepMaxp=10~', '看标普 500 大跌之后再创新高的历史表现'],
      refs:['oneilSell','oneilEight']
    },
    {
      id:'dennis', group:'market', school:'海龟法则', name:'理查德·丹尼斯', short:'丹尼斯', en:'Richard Dennis', born:1949, died:null, role:'芝加哥期货交易员',
      line:'把趋势交易写成规则，谁来做都一样。',
      why:'大趋势不常来，来一次能赚很多。用很多次小亏，换几次大赚。',
      quote:['我常说，就算把交易规则登在报纸上，也没人会照做。', 'I always say that you could publish trading rules in the newspaper and no one would follow them.', 'dennisQuote'],
      hold:'months', drop:'stop',
      rules:{ look:'只看价格：过去 20 天和 55 天的最高价、最低价', buy:'突破 20 天或 55 天最高价时', size:'波动越大买得越少；涨半个 N 加一份，最多四份', fall:'跌两个 N 就止损（N 是平常一天的波动）', sell:'跌破 10 天或 20 天最低价时', keep:'几周到几个月' },
      stats:[
        ['1.75 亿美元', '学员五年里赚到的', '据报道，没有完整的审计记录', 'dennisWiki'],
        ['23 人', '招来的学员，外号“海龟”', '1983 年底和 1984 年底两批，各培训两周', 'dennisWiki']
      ],
      deal:['海龟实验', '他和搭档争论：交易能不能教会？于是招来一批学员，培训两周，试用一个月，再把 25 万到 200 万美元交给他们操盘。', 'dennisWiki'],
      fail:['规则也会失灵', '1987–1988 年他管的钱据报亏了 5,000 万美元，随后停止替客户管钱。海龟规则的回测，在 1986 年以后也明显变差。', 'dennisWiki'],
      can:['先定这笔最多亏多少，再决定买多少', '规则写下来，照着做'],
      cannot:['连亏十几次，下一次还照样买', '同时做很多种期货'],
      foil:['templeton', '丹尼斯追着涨的买，邓普顿守着跌的买。'],
      peers:'理查德·唐奇安、埃德·塞科塔',
      tool:['#ma-story', '看指数跌破、收复均线之后怎么走'],
      refs:['turtleRules']
    },
    {
      id:'soros', group:'market', school:'宏观对冲', name:'乔治·索罗斯', short:'索罗斯', en:'George Soros', born:1930, died:null, role:'量子基金',
      line:'找出市场信错了什么，在它撑不住时下重注。',
      why:'人的看法会改变现实，现实又会加强看法。偏差越滚越大，撑不住时反转又快又猛。他管这叫反身性。',
      quote:['我假定市场总是错的。', 'I assume that markets are always wrong.', 'sorosBook'],
      hold:'months', drop:'review',
      rules:{ look:'汇率、利率、信贷里撑不下去的局面', buy:'偏差大到难以为继、转折快到时', size:'平时试探，看准了下重注', fall:'先假定自己错了，查清楚，不对就撤', sell:'判断被推翻，或大家都已经信了', keep:'几周到几个月' },
      stats:[
        ['超过 30%', '每年平均，量子基金及前身', '31 年半；2000 年 4 月致股东信', 'sorosLetter'],
        ['10 亿美元以上', '1992 年做空英镑赚到的', '空头仓位超过 100 亿美元', 'sorosWiki']
      ],
      deal:['1992 年英镑', '英国把英镑汇率硬撑在高位，经济却需要降息。他判断撑不住，做空了超过 100 亿美元的英镑。9 月 16 日，英国退出欧洲汇率机制。', 'sorosWiki'],
      fail:['俄罗斯与科技股', '1998 年俄罗斯违约，他亏了约 20 亿美元。2000 年科技股崩盘，量子基金头四个月亏了 22%。', 'soros2000'],
      can:['每个判断都写下：出现什么，就说明我错了', '留意人人都信、却撑不久的局面'],
      cannot:['上百亿美元的外汇仓位，个人借不到也扛不住'],
      foil:['bogle', '索罗斯假定市场总在犯错，博格假定你赢不了市场。'],
      peers:'斯坦利·德鲁肯米勒',
      tool:['#global-finance', '看利率和汇率怎样互相传导'],
      refs:['soros1998','sorosTheory']
    },
    {
      id:'marks', group:'market', school:'周期投资', name:'霍华德·马克斯', short:'马克斯', en:'Howard Marks', born:1946, died:null, role:'橡树资本',
      line:'不猜明天，只看现在站在周期的哪一段。',
      why:'市场像钟摆，在贪婪和恐惧之间来回，很少停在中间。站的位置不同，胜算就不同。',
      quote:['我们也许永远不知道要去哪里、潮水何时转向，但最好清楚自己现在在哪里。', 'We may never know where we’re going, or when the tide will turn, but we had better have a good idea where we are.', 'marks2001'],
      hold:'years', drop:'more',
      rules:{ look:'市场温度：估值、借钱难易、大家贪还是怕', buy:'没人敢买、借不到钱、价格够低时', size:'不全进全出，在进攻和防守之间调', fall:'越便宜，越往进攻调', sell:'太热时往防守调', keep:'跟着周期，通常几年' },
      stats:[
        ['5 次', '五十年里的大方向判断', '2000、2004–2007、2008、2012、2020 年', 'marksTemperature'],
        ['75 亿美元', '2008 年最后一个多季度买入的', '9 月 18 日起到年底，橡树全公司合计', 'marksTemperature']
      ],
      deal:['2008 年秋天', '雷曼倒闭后几乎没人敢买，他的搭档卡什带队平均每周买入 4 亿美元，一个季度左右买了约 60 亿。', 'marksTemperature'],
      fail:['早了两三年', '2004 年底他就开始提醒风险，危机到 2007 年才来。他承认自己抱怨得太早。', 'marksTemperature'],
      can:['写一张市场温度表，隔几个月填一次', '冷热只调仓位，不清仓也不满仓'],
      cannot:['人人都怕的时候，手里还有钱'],
      foil:['simons', '马克斯五十年只做五次大判断，西蒙斯的模型每天都在做。'],
      peers:'杰里米·格兰瑟姆',
      tool:['#financial-events', '看历次危机里市场怎么跌、怎么回来'],
      refs:[]
    },
    {
      id:'simons', group:'market', school:'量化交易', name:'詹姆斯·西蒙斯', short:'西蒙斯', en:'Jim Simons', born:1938, died:2024, role:'文艺复兴科技',
      line:'让模型找很小的规律，每次赚一点，做很多很多次。',
      why:'单看一次，跟抛硬币差不多。次数够多，很小的优势也会变得很稳。',
      quote:['既然用模型交易，就老老实实照模型做。', 'If you’re going to trade using models, you just slavishly use the models.', 'simonsTalk'],
      hold:'days', drop:'plan',
      rules:{ look:'海量数据里反复出现的小规律', buy:'模型说买就买', size:'几千个多空仓位同时拿着', fall:'不凭感觉改，只听模型的', sell:'规律兑现就平仓', keep:'一两天到一两周' },
      stats:[
        ['39.1%', '每年平均，大奖章基金，扣费后', '1988–2018 年；扣费前是 66.1%', 'simonsWiki'],
        ['50.75%', '每次交易大约的胜率', '文艺复兴前联席 CEO 默瑟的说法', 'simonsBook']
      ],
      deal:['大奖章基金', '1988 到 2018 年，扣费前没有一年亏钱，累计赚了一千多亿美元。', 'simonsNoLoss'],
      fail:['同一家公司，两种结果', '2020 年，卖给外部客户的两只基金分别亏了约 23% 和 34%，只给内部员工的大奖章却赚了 76%。', 'simons2020'],
      can:['规则要能回测，还要算上成本', '执行时别临时改主意'],
      cannot:['大奖章不对外开放', '一整队科学家和几十年的数据'],
      foil:['bogle', '西蒙斯证明有人能赢市场，博格提醒你，那个人多半不是你。'],
      peers:'大卫·肖',
      tool:null,
      refs:['simonsHold']
    },
    {
      id:'bogle', group:'mix', school:'指数投资', name:'约翰·博格', short:'博格', en:'John Bogle', born:1929, died:2019, role:'先锋集团',
      line:'买下整个市场，把成本压到最低，然后别动。',
      why:'所有投资者加起来就是市场。扣掉费用，平均一定落后；费用越低，留下的越多。',
      quote:['别在草堆里找针，把整个草堆买下来。', 'Don’t look for the needle in the haystack. Just buy the haystack!', 'bogleQuote'],
      hold:'decade', drop:'plan',
      rules:{ look:'覆盖够不够广，费率够不够低', buy:'有钱就买，定期买', size:'一只基金就是整个市场', fall:'什么都别做', sell:'要用钱的时候', keep:'几十年' },
      stats:[
        ['240 万美元以上', '1976 年的 1 万美元，到 2026 年 7 月', '第一只指数基金；折合每年约 11.6%', 'vanguard50'],
        ['92.6%', '二十年里跑输标普 500 的美国大盘主动基金', '截至 2026-06-30', 'spiva2026']
      ],
      deal:['冷清的开头', '1976 年第一只指数基金发行，原本打算募 1.5 亿美元，只募到 1,130 万。', 'vanguard50'],
      fail:['跌的时候也全收', '指数基金不会躲。2007 年 10 月到 2009 年 3 月，标普 500 跌了 56.8%（不含股息），拿着的人只能一起扛。', 'spxCloses'],
      can:['先比费率，再看别的', '定期买，不看新闻'],
      cannot:['几乎都学得来，难的是大跌时真的不动'],
      foil:['simons', '博格不找针，西蒙斯专门造了一台找针的机器。'],
      peers:'伯顿·马尔基尔、查尔斯·埃利斯',
      tool:['#indices', '看标普 500 指数基金的长期回报', 'us'],
      refs:['bogleStand']
    },
    {
      id:'swensen', group:'mix', school:'多元配置', name:'大卫·斯文森', short:'斯文森', en:'David Swensen', born:1954, died:2021, role:'耶鲁捐赠基金',
      line:'几类资产定好比例，涨多了卖，跌多了补。',
      why:'长期回报主要看各类资产各放多少。几类资产不同涨跌，放在一起就没那么颠。',
      quote:['资产配置是投资者手里最重要的工具，远远超过其他。', 'Asset allocation is far and away the most important tool that we have available to us as investors.', 'swensenLecture'],
      hold:'decade', drop:'rebalance',
      rules:{ look:'看资产类别，不看个股', buy:'低于目标比例时补', size:'六类资产，每类 5% 到 30%', fall:'卖掉涨的，补回跌的', sell:'高于目标比例时', keep:'几十年' },
      stats:[
        ['13.7%', '每年平均，耶鲁捐赠基金', '他任职的 35 年，到 2021 年', 'yale2021'],
        ['423 亿美元', '2021 年 6 月的规模', '1985 年他接手时是 13 亿美元', 'yale2021']
      ],
      deal:['离开股债六四开', '当时大学捐赠基金通常六成美国股票、近四成债券。他把大头搬到海外股票、私募、风投和房地产，到 2020 年，美国股票的目标只剩 2.25%。', 'yale2020'],
      fail:['2009 财年', '金融危机里一年亏了 24.6%。资产再分散，危机时也会一起跌。', 'yale2009'],
      can:['用六只低费率的指数基金就能搭', '一年看一两次，比例偏了就拉回来'],
      cannot:['耶鲁投得进最好的风投和私募，个人进不去'],
      foil:['livermore', '斯文森把涨多的卖掉去补跌的，利弗莫尔只给涨的加码。'],
      peers:'迪恩·高桥',
      tool:['#portfolio', '配一个组合，试试定期再平衡'],
      refs:['swensenMix','swensenNpr']
    },
    {
      id:'dalio', group:'mix', school:'风险平价', name:'瑞·达利欧', short:'达利欧', en:'Ray Dalio', born:1949, died:null, role:'桥水',
      line:'经济有四种天气，每种都放同样多的风险。',
      why:'没人说得准下一场雨什么时候来。四种天气都有东西涨，组合就不用靠预测。',
      quote:['我养成了一套做事方法：预期会有意外。', 'I developed a modus operandi to expect surprises.', 'allWeather'],
      hold:'decade', drop:'rebalance',
      rules:{ look:'经济增长和通胀，比大家预期的高还是低', buy:'一直拿着，不择时', size:'四种天气各占 25% 的风险；债券波动小，要多放', fall:'按风险重新配平', sell:'某一类的风险超标时', keep:'长期' },
      stats:[
        ['25%', '每种天气分到的风险', '1996 年为他自己的家族信托设计', 'allWeather'],
        ['1.05%', '近一年，公开 ETF（ALLW）的净值回报', '截至 2026-11-30；2025 年 3 月成立，年费 0.85%', 'allw']
      ],
      deal:['1971 年的意外', '尼克松宣布美元不再兑换黄金，他以为股市会大跌，结果第二天道指涨了将近 4%。', 'allWeather'],
      fail:['2022 年股债一起跌', '通胀和加息同时来，全天候亏了约 22%。2019 年起连续五年，这类策略都落后于六成股票、四成债券的简单组合。', 'allWeather2022'],
      can:['看看自己的组合，是不是只在一种天气里赚钱', '按波动算账：六成股票的组合，风险几乎都在股票上'],
      cannot:['用低成本的杠杆把债券放大'],
      foil:['buffett', '达利欧假定自己会看错，所以都放一点；巴菲特只押看得准的几家。'],
      peers:'钱恩平',
      tool:['#portfolio', '用股票和长短债搭一个组合试试'],
      refs:['dalioWiki']
    },
    {
      id:'fama', group:'mix', school:'因子投资', name:'尤金·法玛', short:'法玛', en:'Eugene Fama', born:1939, died:null, role:'芝加哥大学、DFA',
      line:'别挑股票，按“便宜”“小”这类特征买一大篮。',
      why:'便宜的、小的公司，历史上整体回报更高，可能是多担风险的补偿。单只猜不准，一大篮比较稳。',
      quote:['它看上去、闻起来都像是承担风险的补偿。', 'So it looks and smells like a risk premium.', 'famaFed'],
      quoteNote:'谈便宜股票多赚的那部分',
      hold:'decade', drop:'rebalance',
      rules:{ look:'便宜程度、公司大小、盈利能力、投资快慢', buy:'按规则排序，定期换一次', size:'几百到几千只，每只一点点', fall:'不管单只涨跌，到期重新排序', sell:'不再符合特征的，换仓时卖', keep:'十年以上' },
      stats:[
        ['4.3 个百分点', '大公司里，便宜的每年比贵的多赚', '1963–1991 年；到 1991–2019 年只剩 0.6', 'famaPremium'],
        ['7 个百分点', '小公司里的同一差距', '1963–1991 年；到 1991–2019 年是 4', 'famaPremium']
      ],
      deal:['三因子模型', '1993 年他和弗伦奇提出，股票回报的差别可以用市场、公司大小和便宜程度来解释。2013 年他拿到诺贝尔经济学奖。', 'famaWiki'],
      fail:['发表之后优势变小', '便宜股票多赚的那部分明显缩水。研究者说，数据还分不清这是真的变小，还是运气不好。', 'famaPremium'],
      can:['想偏向便宜或小公司，用低费率的基金', '先想好：连着很多年落后，还拿不拿得住'],
      cannot:['落后十年还照样拿着'],
      foil:['lynch', '法玛说没几个人能靠挑股票长期赢，林奇恰好是那几个之一。'],
      peers:'肯尼斯·弗伦奇、克利夫·阿斯内斯',
      tool:['#indices', '看质量、动量类 ETF 的长期回报', 'other'],
      refs:['famaNobel','famaFed']
    },
    {
      id:'thorp', group:'mix', school:'凯利公式', name:'爱德华·索普', short:'索普', en:'Edward Thorp', born:1932, died:null, role:'普林斯顿-纽波特合伙基金',
      line:'先算赢面，再算该下多少；没有赢面就不下。',
      why:'赢面再好，下得太重也会输光。最合适的注码，可以算出来。',
      quote:['下注过重，惩罚非常狠。', '…overbetting is really punishing.', 'thorpKelly'],
      hold:'months', drop:'plan',
      rules:{ look:'价格算错了多少，赢的概率有多大', buy:'算得出优势才下，同时反向对冲', size:'凯利公式算出来的一半', fall:'先查是不是算错；有对冲就不慌', sell:'错价消失时', keep:'错价消失为止，多在几个月内' },
      stats:[
        ['15.1%', '每年平均，他的第一只基金', '1969–1988 年，没有一年亏损；同期标普 500 是 10.2%', 'thorpRecord'],
        ['四分之三', '注码减半后，还剩多少增长', '波动却少了一半', 'thorpKelly']
      ],
      deal:['从赌桌到华尔街', '1962 年他出版《击败庄家》，教人用数牌赢二十一点。1969 年起，他把同样的算法用在衍生品定价和对冲上。', 'thorpWiki'],
      fail:['输在牌桌外', '合伙人被联邦检察官以反黑法调查，基金在 1980 年代末关门。罪名后来洗清了，基金没有回来。', 'thorpFirm'],
      can:['说不出优势在哪，就不下注', '算出来的注码，再打个对折'],
      cannot:['比别人更早算出错价'],
      foil:['taleb', '索普只做算得清概率的事，塔勒布专防算不出的事。'],
      peers:'约翰·凯利',
      tool:null,
      refs:[]
    },
    {
      id:'taleb', group:'mix', school:'杠铃策略', name:'纳西姆·塔勒布', short:'塔勒布', en:'Nassim Taleb', born:1960, died:null, role:'Universa 顾问',
      line:'九成放最安全的，一成去搏极端，中间的都不碰。',
      why:'大涨大跌比多数人以为的多。最坏只亏一小块，赶上极端行情却能赚很多倍。',
      quote:['把 85% 到 90% 的钱，放在极其安全的工具里。', '…you need to put a portion, say 85 to 90 percent, in extremely safe instruments…', 'talebSwan'],
      hold:'decade', drop:'plan',
      rules:{ look:'最坏亏多少、最好赚多少，不看“平均”', buy:'平静的时候就备好', size:'85%–90% 短期国债，10%–15% 高风险', fall:'小的那头可以亏光，大的那头不动', sell:'极端行情来了再兑现', keep:'一直' },
      stats:[
        ['4,144%', '2020 年一季度，Universa 的对冲部分', '只算拿去对冲的那一小笔钱；他担任顾问', 'talebUniversa'],
        ['+0.4%', '2020 年 3 月，3.33% 对冲加 96.67% 标普 500', '同一个月，标普 500 跌了 12.4%', 'talebUniversa']
      ],
      deal:['1987 年股灾', '他当时在第一波士顿做交易，手里一笔带对冲的欧洲美元仓位在股灾后大赚，从此不再为钱发愁。', 'talebWiki'],
      fail:['平时一直在小亏', '加州公务员养老基金嫌这种对冲贵，2019 年 10 月停掉，几个月后疫情来了，少赚约 10 亿美元。难就难在它天天亏钱时不放弃。', 'talebUniversa'],
      can:['先问最坏会怎样，再问能赚多少', '高风险的钱，只放亏光也不心疼的那一块'],
      cannot:['专业的期权对冲，个人自己买往往太贵'],
      foil:['thorp', '塔勒布不信概率能算准，索普只在算得准时出手。'],
      peers:'马克·斯皮茨纳格尔',
      tool:['#indices', '看短期国债 ETF 的回报和波动', 'treasury'],
      refs:[]
    }
  ];

  // Each answer: [person, what they would do, source, true when inferred from their rules rather than said about this case].
  const situations = [
    { id:'drop', name:'买入后跌了 20%', point:'看公司的人问“生意变了吗”，看价格的人问“线破了吗”。', columns:[
      ['可能再买', [
        ['buffett','先看生意变没变。没变就是打折，可以再买。','brk1997'],
        ['templeton','问自己：现在没有它，我还会买吗？会，就留着。','templetonRules'],
        ['lynch','故事没变，就加一点。','lynchPbs']]],
      ['按兵不动', [
        ['fisher','给它三年。公司没变，就不因为跌了卖。','fisherHold'],
        ['bogle','什么都别做，站着别动。','bogleStand'],
        ['swensen','看比例。低于目标就补，没低就不管。','swensenNpr']]],
      ['早就卖了', [
        ['livermore','第一笔小亏就该走了，更不会摊低成本。','livermore1940'],
        ['oneil','跌到 7%–8% 时就卖了，等不到 20%。','oneilSell'],
        ['dennis','跌两个 N 就止损了，照规则来。','turtleRules']]]
    ]},
    { id:'high', name:'股价创历史新高', point:'同一个新高，有人当成买点，有人当成警报。', columns:[
      ['正是买点', [
        ['livermore','正常回落之后再创新高，我就买。','livermore1940'],
        ['oneil','别人嫌高，它往往还会更高。','oneilQuote'],
        ['dennis','突破 55 天最高价，买第一份。','turtleRules']]],
      ['接着拿', [
        ['buffett','涨多了不是卖的理由，生意变坏才是。','brk1988'],
        ['fisher','买对了，几乎永远不用卖。','fisherQuote'],
        ['bogle','新高旧高都一样，照常定投。','bogleStand',true]]],
      ['开始小心', [
        ['graham','涨够 50% 就该卖了。','graham1976'],
        ['templeton','大家都乐观的时候，该往外卖。','templetonRules'],
        ['marks','先量温度。太热，就往防守调。','marks2001',true]]]
    ]},
    { id:'panic', name:'市场恐慌，指数跌了 30%', point:'敢在这时候买，前提是手里还有钱，规矩也早就定好了。', columns:[
      ['往里买', [
        ['buffett','别人恐惧的时候，我贪婪。','buffettPanic'],
        ['templeton','前景看起来最黑的时候去买。','templetonRules'],
        ['marks','2008 年秋天，平均每周买 4 亿美元。','marksTemperature']]],
      ['照规矩来', [
        ['bogle','别急着做点什么，站着别动。','bogleStand'],
        ['swensen','股票低于目标了，卖债券补回来。','swensenNpr'],
        ['taleb','平时备好的对冲，这时候兑现。','talebUniversa']]],
      ['已经站在另一边', [
        ['livermore','1929 年崩盘时，他早就做空了。','livermoreWiki'],
        ['dennis','跌破 20 天最低价，规则会让你做空。','turtleRules'],
        ['soros','找出还在硬撑的那一环，押它撑不住。','sorosTheory',true]]]
    ]},
    { id:'double', name:'持仓翻了一倍', point:'买的时候没写好什么时候卖，翻倍之后最难受。', columns:[
      ['早就落袋', [
        ['graham','涨到 50% 那天就卖光了。','graham1976'],
        ['oneil','多数在赚 20%–25% 时已经卖了。','oneilSell'],
        ['livermore','本金翻倍，马上取出一半利润存好。','livermore1940']]],
      ['一直拿着', [
        ['buffett','只要还是好生意，最喜欢的持有期是永远。','brk1988'],
        ['fisher','涨得多，不是卖的理由。','fisherBook'],
        ['dennis','没跌破最低价，就一直拿。','turtleRules']]],
      ['看占比再说', [
        ['swensen','超过目标的部分卖掉，去补别的。','swensenNpr'],
        ['dalio','看它占了多少风险，超了就减。','allWeather',true],
        ['thorp','按新价格重算赢面，再定留多少。','thorpKelly',true]]]
    ]},
    { id:'tip', name:'朋友推荐热门股', point:'这九位里，没有一位会听完就买。', columns:[
      ['先做功课', [
        ['lynch','买冰箱都会做功课，公交车上听来的股票却敢直接买？','lynchPbs'],
        ['buffett','在我看得懂的圈子里吗？不在就算了。','brk1996'],
        ['fisher','去问它的客户、供应商和对手。','fisherBook']]],
      ['不听消息', [
        ['livermore','当心内幕消息。','livermore1940'],
        ['templeton','绝不只凭一个消息投资。','templetonRules'],
        ['dennis','只看价格有没有突破，别的不听。','turtleRules',true]]],
      ['根本不挑', [
        ['bogle','不找针，直接买整个草堆。','bogleQuote'],
        ['fama','没什么证据说有人能一直挑对。','famaFed'],
        ['simons','一只股票的故事，模型不在乎。','simonsTalk',true]]]
    ]}
  ];

  return { schemaVersion:1, checkedAt:'2026-12-22', sources, groups, holds, drops, people, situations };
});
