var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:39:32+00:00",
      "asOf": "2026-12-03",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 36.71
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:39:32+00:00",
        "asOf": "2026-12-03",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 36.71
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:39:15+00:00",
      "exitCode": 0,
      "seconds": 19.01,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:39:15+00:00",
        "exitCode": 0,
        "seconds": 19.01,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "stocks": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:40:03+00:00",
      "records": 71,
      "failures": [],
      "metadataWarnings": [],
      "asOf": "2026-12-04",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 67.59
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:40:03+00:00",
        "records": 71,
        "failures": [],
        "metadataWarnings": [],
        "asOf": "2026-12-04",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 67.59
        }
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-05T03:41:12+00:00",
      "exitCode": 0,
      "seconds": 1.42,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-05T03:41:12+00:00",
        "exitCode": 0,
        "seconds": 1.42,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-05T03:41:33+00:00",
      "exitCode": 0,
      "seconds": 0.69,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-05T03:41:33+00:00",
        "exitCode": 0,
        "seconds": 0.69,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:11+00:00",
      "records": 395,
      "asOf": "2026-12-04",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.37
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:11+00:00",
        "records": 395,
        "asOf": "2026-12-04",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.37
        }
      }
    },
    "portfolio": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:08+00:00",
      "records": 1873,
      "total": 1873,
      "available": 1873,
      "missing": 0,
      "historyFailures": {},
      "navUpdated": 1570,
      "navWarnings": {},
      "returnsUpdated": 1616,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 64.96
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:08+00:00",
        "records": 1873,
        "total": 1873,
        "available": 1873,
        "missing": 0,
        "historyFailures": {},
        "navUpdated": 1570,
        "navWarnings": {},
        "returnsUpdated": 1616,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 64.96
        }
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2026-12-05T03:39:26+00:00",
      "asOf": "2026-12-04",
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
        "seconds": 30.18
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-05T03:39:26+00:00",
        "asOf": "2026-12-04",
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
          "seconds": 30.18
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:12+00:00",
      "exitCode": 0,
      "seconds": 0.16,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:12+00:00",
        "exitCode": 0,
        "seconds": 0.16,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:14+00:00",
      "exitCode": 0,
      "seconds": 1.25,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:14+00:00",
        "exitCode": 0,
        "seconds": 1.25,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:14+00:00",
      "exitCode": 0,
      "seconds": 1.9,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:14+00:00",
        "exitCode": 0,
        "seconds": 1.9,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:31+00:00",
      "exitCode": 0,
      "seconds": 3.61,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:31+00:00",
        "exitCode": 0,
        "seconds": 3.61,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:16+00:00",
      "exitCode": 0,
      "seconds": 3.67,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:16+00:00",
        "exitCode": 0,
        "seconds": 3.67,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:21+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 8.22
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:21+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 8.22
        }
      }
    },
    "market_history": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:27+00:00",
      "exitCode": 0,
      "seconds": 6.75,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:27+00:00",
        "exitCode": 0,
        "seconds": 6.75,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-05T03:38:55+00:00",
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
        "attemptedAt": "2026-12-05T03:38:55+00:00",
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
      "attemptedAt": "2026-12-05T03:41:10+00:00",
      "exitCode": 0,
      "seconds": 1.52,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:10+00:00",
        "exitCode": 0,
        "seconds": 1.52,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-03T21:38:03+00:00",
      "exitCode": 0,
      "seconds": 48.11,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-03T21:38:03+00:00",
        "exitCode": 0,
        "seconds": 48.11,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:14+00:00",
      "exitCode": 0,
      "seconds": 1.14,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:14+00:00",
        "exitCode": 0,
        "seconds": 1.14,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:13+00:00",
      "exitCode": 0,
      "seconds": 0.77,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:13+00:00",
        "exitCode": 0,
        "seconds": 0.77,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:32+00:00",
      "exitCode": 0,
      "seconds": 1.23,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:32+00:00",
        "exitCode": 0,
        "seconds": 1.23,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "market_history_pe": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:14+00:00",
      "exitCode": 0,
      "seconds": 1.45,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:14+00:00",
        "exitCode": 0,
        "seconds": 1.45,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-05T03:41:13+00:00",
      "exitCode": 0,
      "seconds": 0.61,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-05T03:41:13+00:00",
        "exitCode": 0,
        "seconds": 0.61,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-05T03:41:33+00:00"
};
