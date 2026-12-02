var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:28:57+00:00",
      "asOf": "2026-12-01",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 44.68
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:28:57+00:00",
        "asOf": "2026-12-01",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 44.68
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:28:39+00:00",
      "exitCode": 0,
      "seconds": 25.81,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:28:39+00:00",
        "exitCode": 0,
        "seconds": 25.81,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "stocks": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:29:20+00:00",
      "records": 71,
      "failures": [],
      "metadataWarnings": [],
      "asOf": "2026-12-02",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 67.09
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:29:20+00:00",
        "records": 71,
        "failures": [],
        "metadataWarnings": [],
        "asOf": "2026-12-02",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 67.09
        }
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-02T17:31:41+00:00",
      "exitCode": 0,
      "seconds": 1.88,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-02T17:31:41+00:00",
        "exitCode": 0,
        "seconds": 1.88,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-02T17:32:01+00:00",
      "exitCode": 0,
      "seconds": 0.82,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-02T17:32:01+00:00",
        "exitCode": 0,
        "seconds": 0.82,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "partial",
      "attemptedAt": "2026-12-02T17:31:41+00:00",
      "records": 395,
      "asOf": "2026-12-02",
      "failures": {
        "022326": "已取得2026-12-02净值，收益历史仍截至2026-11-30",
        "159740": "已取得2026-12-02净值，收益历史仍截至2026-11-30"
      },
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.83
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-02T17:31:41+00:00",
        "records": 395,
        "asOf": "2026-12-02",
        "failures": {
          "022326": "已取得2026-12-02净值，收益历史仍截至2026-11-30",
          "159740": "已取得2026-12-02净值，收益历史仍截至2026-11-30"
        },
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.83
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-02T17:31:37+00:00",
      "mode": "online",
      "records": 1873,
      "total": 1873,
      "available": 1873,
      "missing": 0,
      "historyFailures": {
        "fund:163415": {
          "error": "The read operation timed out",
          "asOf": "2026-11-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163415.html"
        },
        "fund:001892": {
          "error": "Remote end closed connection without response",
          "asOf": "2026-11-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001892.html"
        },
        "fund:110005": {
          "error": "The read operation timed out",
          "asOf": "2026-11-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110005.html"
        },
        "fund:005821": {
          "error": "The read operation timed out",
          "asOf": "2026-11-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005821.html"
        },
        "fund:002256": {
          "error": "Remote end closed connection without response",
          "asOf": "2026-11-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002256.html"
        },
        "fund:200012": {
          "error": "Remote end closed connection without response",
          "asOf": "2026-11-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200012.html"
        },
        "fund:160626": {
          "error": "The read operation timed out",
          "asOf": "2026-11-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160626.html"
        },
        "fund:022326": {
          "error": "The read operation timed out",
          "asOf": "2026-11-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022326.html"
        },
        "fund:159740": {
          "error": "The read operation timed out",
          "asOf": "2026-11-30",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159740.html"
        },
        "fx:CNY": {
          "error": "本次汇率历史刷新尚未完成",
          "asOf": "2026-11-30",
          "sourceUrl": null
        }
      },
      "navUpdated": 1629,
      "navWarnings": {},
      "returnsUpdated": 1675,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-02T17:31:37+00:00",
        "mode": "online",
        "records": 1873,
        "total": 1873,
        "available": 1873,
        "missing": 0,
        "historyFailures": {
          "fund:163415": {
            "error": "The read operation timed out",
            "asOf": "2026-11-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163415.html"
          },
          "fund:001892": {
            "error": "Remote end closed connection without response",
            "asOf": "2026-11-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001892.html"
          },
          "fund:110005": {
            "error": "The read operation timed out",
            "asOf": "2026-11-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110005.html"
          },
          "fund:005821": {
            "error": "The read operation timed out",
            "asOf": "2026-11-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005821.html"
          },
          "fund:002256": {
            "error": "Remote end closed connection without response",
            "asOf": "2026-11-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002256.html"
          },
          "fund:200012": {
            "error": "Remote end closed connection without response",
            "asOf": "2026-11-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200012.html"
          },
          "fund:160626": {
            "error": "The read operation timed out",
            "asOf": "2026-11-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_160626.html"
          },
          "fund:022326": {
            "error": "The read operation timed out",
            "asOf": "2026-11-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022326.html"
          },
          "fund:159740": {
            "error": "The read operation timed out",
            "asOf": "2026-11-30",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_159740.html"
          },
          "fx:CNY": {
            "error": "本次汇率历史刷新尚未完成",
            "asOf": "2026-11-30",
            "sourceUrl": null
          }
        },
        "navUpdated": 1629,
        "navWarnings": {},
        "returnsUpdated": 1675,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2026-12-02T17:28:44+00:00",
      "asOf": "2026-12-01",
      "records": 79,
      "metadataWarnings": [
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
        }
      ],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：AMAT 2026-10财季来源缺营业收入、净利润；NVDA 2026-10财季来源缺营业收入、净利润",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 30.96
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-02T17:28:44+00:00",
        "asOf": "2026-12-01",
        "records": 79,
        "metadataWarnings": [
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
          }
        ],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：AMAT 2026-10财季来源缺营业收入、净利润；NVDA 2026-10财季来源缺营业收入、净利润",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 30.96
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:42+00:00",
      "exitCode": 0,
      "seconds": 0.21,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:42+00:00",
        "exitCode": 0,
        "seconds": 0.21,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:44+00:00",
      "exitCode": 0,
      "seconds": 1.74,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:44+00:00",
        "exitCode": 0,
        "seconds": 1.74,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:43+00:00",
      "exitCode": 0,
      "seconds": 1.41,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:43+00:00",
        "exitCode": 0,
        "seconds": 1.41,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:59+00:00",
      "exitCode": 0,
      "seconds": 2.66,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:59+00:00",
        "exitCode": 0,
        "seconds": 2.66,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:47+00:00",
      "exitCode": 0,
      "seconds": 5.4,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:47+00:00",
        "exitCode": 0,
        "seconds": 5.4,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:48+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 6.07
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:48+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 6.07
        }
      }
    },
    "market_history": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:56+00:00",
      "exitCode": 0,
      "seconds": 8.31,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:56+00:00",
        "exitCode": 0,
        "seconds": 8.31,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-02T17:28:13+00:00",
      "mode": "online",
      "records": 1685,
      "requested": 1690,
      "failures": {
        "000970": "could not convert string to float: '--'",
        "002924": "could not convert string to float: '--'",
        "006111": "could not convert string to float: '--'",
        "006158": "could not convert string to float: '--'",
        "506009": "could not convert string to float: '--'"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-02T17:28:13+00:00",
        "mode": "online",
        "records": 1685,
        "requested": 1690,
        "failures": {
          "000970": "could not convert string to float: '--'",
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
      "attemptedAt": "2026-12-02T17:31:39+00:00",
      "exitCode": 0,
      "seconds": 1.93,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:39+00:00",
        "exitCode": 0,
        "seconds": 1.93,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:37+00:00",
      "exitCode": 0,
      "seconds": 35.89,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:37+00:00",
        "exitCode": 0,
        "seconds": 35.89,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:43+00:00",
      "exitCode": 0,
      "seconds": 1.2,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:43+00:00",
        "exitCode": 0,
        "seconds": 1.2,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:42+00:00",
      "exitCode": 0,
      "seconds": 0.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:42+00:00",
        "exitCode": 0,
        "seconds": 0.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:32:00+00:00",
      "exitCode": 0,
      "seconds": 0.84,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:32:00+00:00",
        "exitCode": 0,
        "seconds": 0.84,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "market_history_pe": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:43+00:00",
      "exitCode": 0,
      "seconds": 0.88,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:43+00:00",
        "exitCode": 0,
        "seconds": 0.88,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-02T17:31:42+00:00",
      "exitCode": 0,
      "seconds": 0.52,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-02T17:31:42+00:00",
        "exitCode": 0,
        "seconds": 0.52,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-02T17:32:01+00:00"
};
