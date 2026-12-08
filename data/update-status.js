var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:52:09+00:00",
      "asOf": "2026-12-04",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 34.32
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:52:09+00:00",
        "asOf": "2026-12-04",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 34.32
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:51:55+00:00",
      "exitCode": 0,
      "seconds": 20.05,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:51:55+00:00",
        "exitCode": 0,
        "seconds": 20.05,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "stocks": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:52:46+00:00",
      "records": 71,
      "failures": [],
      "metadataWarnings": [],
      "asOf": "2026-12-08",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 70.94
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:52:46+00:00",
        "records": 71,
        "failures": [],
        "metadataWarnings": [],
        "asOf": "2026-12-08",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 70.94
        }
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-08T03:55:20+00:00",
      "exitCode": 0,
      "seconds": 2.43,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-08T03:55:20+00:00",
        "exitCode": 0,
        "seconds": 2.43,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-08T03:55:35+00:00",
      "exitCode": 0,
      "seconds": 0.97,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-08T03:55:35+00:00",
        "exitCode": 0,
        "seconds": 0.97,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "partial",
      "attemptedAt": "2026-12-08T03:55:20+00:00",
      "records": 395,
      "asOf": "2026-12-07",
      "failures": {
        "510180": "已取得2026-12-07净值，收益历史仍截至2026-12-04",
        "005576": "已取得2026-12-07净值，收益历史仍截至2026-12-04",
        "005844": "已取得2026-12-07净值，收益历史仍截至2026-12-04"
      },
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 2.37
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-08T03:55:20+00:00",
        "records": 395,
        "asOf": "2026-12-07",
        "failures": {
          "510180": "已取得2026-12-07净值，收益历史仍截至2026-12-04",
          "005576": "已取得2026-12-07净值，收益历史仍截至2026-12-04",
          "005844": "已取得2026-12-07净值，收益历史仍截至2026-12-04"
        },
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 2.37
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-08T03:55:15+00:00",
      "mode": "online",
      "records": 1878,
      "total": 1878,
      "available": 1878,
      "missing": 0,
      "historyFailures": {
        "fund:000242": {
          "error": "The read operation timed out",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000242.html"
        },
        "fund:005844": {
          "error": "The read operation timed out",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005844.html"
        },
        "fund:090007": {
          "error": "The read operation timed out",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090007.html"
        },
        "fund:005598": {
          "error": "Remote end closed connection without response",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005598.html"
        },
        "fund:003293": {
          "error": "The read operation timed out",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003293.html"
        },
        "fund:004390": {
          "error": "The read operation timed out",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004390.html"
        },
        "fund:163822": {
          "error": "The read operation timed out",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163822.html"
        },
        "fund:005576": {
          "error": "The read operation timed out",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005576.html"
        },
        "fund:002407": {
          "error": "The read operation timed out",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002407.html"
        },
        "fund:004674": {
          "error": "<urlopen error [Errno 104] Connection reset by peer>",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004674.html"
        },
        "fund:080002": {
          "error": "The read operation timed out",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080002.html"
        },
        "fund:005805": {
          "error": "Remote end closed connection without response",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005805.html"
        },
        "fund:000001": {
          "error": "<urlopen error [Errno 104] Connection reset by peer>",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000001.html"
        },
        "fund:510180": {
          "error": "The read operation timed out",
          "asOf": "2026-12-04",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510180.html"
        }
      },
      "navUpdated": 1623,
      "navWarnings": {},
      "returnsUpdated": 1669,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-08T03:55:15+00:00",
        "mode": "online",
        "records": 1878,
        "total": 1878,
        "available": 1878,
        "missing": 0,
        "historyFailures": {
          "fund:000242": {
            "error": "The read operation timed out",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000242.html"
          },
          "fund:005844": {
            "error": "The read operation timed out",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005844.html"
          },
          "fund:090007": {
            "error": "The read operation timed out",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_090007.html"
          },
          "fund:005598": {
            "error": "Remote end closed connection without response",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005598.html"
          },
          "fund:003293": {
            "error": "The read operation timed out",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003293.html"
          },
          "fund:004390": {
            "error": "The read operation timed out",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004390.html"
          },
          "fund:163822": {
            "error": "The read operation timed out",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163822.html"
          },
          "fund:005576": {
            "error": "The read operation timed out",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005576.html"
          },
          "fund:002407": {
            "error": "The read operation timed out",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002407.html"
          },
          "fund:004674": {
            "error": "<urlopen error [Errno 104] Connection reset by peer>",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004674.html"
          },
          "fund:080002": {
            "error": "The read operation timed out",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_080002.html"
          },
          "fund:005805": {
            "error": "Remote end closed connection without response",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005805.html"
          },
          "fund:000001": {
            "error": "<urlopen error [Errno 104] Connection reset by peer>",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000001.html"
          },
          "fund:510180": {
            "error": "The read operation timed out",
            "asOf": "2026-12-04",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510180.html"
          }
        },
        "navUpdated": 1623,
        "navWarnings": {},
        "returnsUpdated": 1669,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2026-12-08T03:52:03+00:00",
      "asOf": "2026-12-07",
      "records": 79,
      "metadataWarnings": [
        {
          "symbol": "NEE",
          "period": "2026-09",
          "missingFields": [
            "TotalRevenue"
          ],
          "message": "2026-09财季来源缺营业收入"
        },
        {
          "symbol": "DUK",
          "period": "2026-09",
          "missingFields": [
            "TotalRevenue"
          ],
          "message": "2026-09财季来源缺营业收入"
        },
        {
          "symbol": "AMAT",
          "period": "2026-10",
          "missingFields": [
            "TotalRevenue",
            "NetIncome"
          ],
          "message": "2026-10财季来源缺营业收入、净利润"
        },
        {
          "symbol": "NVDA",
          "period": "2026-10",
          "missingFields": [
            "TotalRevenue",
            "NetIncome"
          ],
          "message": "2026-10财季来源缺营业收入、净利润"
        },
        {
          "symbol": "TSM",
          "period": "2026-09",
          "missingFields": [
            "TotalRevenue"
          ],
          "message": "2026-09财季来源缺营业收入"
        }
      ],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：NEE 2026-09财季来源缺营业收入；DUK 2026-09财季来源缺营业收入；AMAT 2026-10财季来源缺营业收入、净利润；NVDA 2026-10财季来源缺营业收入、净利润；TSM 2026-09财季来源缺营业收入",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 28.38
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-08T03:52:03+00:00",
        "asOf": "2026-12-07",
        "records": 79,
        "metadataWarnings": [
          {
            "symbol": "NEE",
            "period": "2026-09",
            "missingFields": [
              "TotalRevenue"
            ],
            "message": "2026-09财季来源缺营业收入"
          },
          {
            "symbol": "DUK",
            "period": "2026-09",
            "missingFields": [
              "TotalRevenue"
            ],
            "message": "2026-09财季来源缺营业收入"
          },
          {
            "symbol": "AMAT",
            "period": "2026-10",
            "missingFields": [
              "TotalRevenue",
              "NetIncome"
            ],
            "message": "2026-10财季来源缺营业收入、净利润"
          },
          {
            "symbol": "NVDA",
            "period": "2026-10",
            "missingFields": [
              "TotalRevenue",
              "NetIncome"
            ],
            "message": "2026-10财季来源缺营业收入、净利润"
          },
          {
            "symbol": "TSM",
            "period": "2026-09",
            "missingFields": [
              "TotalRevenue"
            ],
            "message": "2026-09财季来源缺营业收入"
          }
        ],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：NEE 2026-09财季来源缺营业收入；DUK 2026-09财季来源缺营业收入；AMAT 2026-10财季来源缺营业收入、净利润；NVDA 2026-10财季来源缺营业收入、净利润；TSM 2026-09财季来源缺营业收入",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 28.38
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:55:21+00:00",
      "exitCode": 0,
      "seconds": 0.17,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:55:21+00:00",
        "exitCode": 0,
        "seconds": 0.17,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:55:24+00:00",
      "exitCode": 0,
      "seconds": 2.63,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:55:24+00:00",
        "exitCode": 0,
        "seconds": 2.63,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:55:23+00:00",
      "exitCode": 0,
      "seconds": 1.91,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:55:23+00:00",
        "exitCode": 0,
        "seconds": 1.91,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:55:32+00:00",
      "exitCode": 0,
      "seconds": 3.17,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:55:32+00:00",
        "exitCode": 0,
        "seconds": 3.17,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:55:25+00:00",
      "exitCode": 0,
      "seconds": 3.51,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:55:25+00:00",
        "exitCode": 0,
        "seconds": 3.51,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "partial",
      "attemptedAt": "2026-12-08T03:55:29+00:00",
      "records": 305,
      "historyFailures": {
        "158042": {
          "error": "成交价历史：行情观测不足：158042.SZ",
          "asOf": "2026-12-03"
        }
      },
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 7.53
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-08T03:55:29+00:00",
        "records": 305,
        "historyFailures": {
          "158042": {
            "error": "成交价历史：行情观测不足：158042.SZ",
            "asOf": "2026-12-03"
          }
        },
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 7.53
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-08T03:51:35+00:00",
      "mode": "online",
      "records": 1684,
      "requested": 1690,
      "failures": {
        "000970": "could not convert string to float: '--'",
        "001728": "could not convert string to float: '--'",
        "002924": "could not convert string to float: '--'",
        "006111": "could not convert string to float: '--'",
        "006158": "could not convert string to float: '--'",
        "506009": "could not convert string to float: '--'"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-08T03:51:35+00:00",
        "mode": "online",
        "records": 1684,
        "requested": 1690,
        "failures": {
          "000970": "could not convert string to float: '--'",
          "001728": "could not convert string to float: '--'",
          "002924": "could not convert string to float: '--'",
          "006111": "could not convert string to float: '--'",
          "006158": "could not convert string to float: '--'",
          "506009": "could not convert string to float: '--'"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:55:18+00:00",
      "exitCode": 0,
      "seconds": 2.36,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:55:18+00:00",
        "exitCode": 0,
        "seconds": 2.36,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:55:15+00:00",
      "exitCode": 0,
      "seconds": 45.38,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:55:15+00:00",
        "exitCode": 0,
        "seconds": 45.38,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:55:23+00:00",
      "exitCode": 0,
      "seconds": 1.37,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:55:23+00:00",
        "exitCode": 0,
        "seconds": 1.37,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-08T03:55:22+00:00",
      "exitCode": 1,
      "seconds": 0.91,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-08T03:55:22+00:00",
        "exitCode": 1,
        "seconds": 0.91,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:55:34+00:00",
      "exitCode": 0,
      "seconds": 1.65,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:55:34+00:00",
        "exitCode": 0,
        "seconds": 1.65,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-08T03:55:22+00:00",
      "exitCode": 0,
      "seconds": 0.83,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-08T03:55:22+00:00",
        "exitCode": 0,
        "seconds": 0.83,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-08T03:55:35+00:00"
};
