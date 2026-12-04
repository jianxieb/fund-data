var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "partial",
      "attemptedAt": "2026-12-04T11:04:59+00:00",
      "asOf": "2026-12-03",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [
        "159612:manager"
      ],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 73.75
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-04T11:04:59+00:00",
        "asOf": "2026-12-03",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [
          "159612:manager"
        ],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 73.75
        }
      }
    },
    "indices": {
      "status": "timeout",
      "attemptedAt": "2026-12-04T11:05:15+00:00",
      "exitCode": 124,
      "seconds": 90.09,
      "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
      "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "timeout",
        "attemptedAt": "2026-12-04T11:05:15+00:00",
        "exitCode": 124,
        "seconds": 90.09,
        "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
        "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
        "mode": "online"
      }
    },
    "stocks": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:05:05+00:00",
      "records": 71,
      "failures": [],
      "metadataWarnings": [],
      "asOf": "2026-12-04",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 79.86
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:05:05+00:00",
        "records": 71,
        "failures": [],
        "metadataWarnings": [],
        "asOf": "2026-12-04",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 79.86
        }
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-04T11:06:00+00:00",
      "exitCode": 0,
      "seconds": 1.27,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-04T11:06:00+00:00",
        "exitCode": 0,
        "seconds": 1.27,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-04T11:06:20+00:00",
      "exitCode": 0,
      "seconds": 0.6,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-04T11:06:20+00:00",
        "exitCode": 0,
        "seconds": 0.6,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:00+00:00",
      "records": 395,
      "asOf": "2026-12-03",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.25
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:00+00:00",
        "records": 395,
        "asOf": "2026-12-03",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.25
        }
      }
    },
    "portfolio": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:05:56+00:00",
      "records": 1873,
      "total": 1873,
      "available": 1873,
      "missing": 0,
      "historyFailures": {},
      "navUpdated": 74,
      "navWarnings": {},
      "returnsUpdated": 120,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 40.83
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:05:56+00:00",
        "records": 1873,
        "total": 1873,
        "available": 1873,
        "missing": 0,
        "historyFailures": {},
        "navUpdated": 74,
        "navWarnings": {},
        "returnsUpdated": 120,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 40.83
        }
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2026-12-04T11:04:15+00:00",
      "asOf": "2026-12-03",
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
        "seconds": 29.49
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-04T11:04:15+00:00",
        "asOf": "2026-12-03",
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
          "seconds": 29.49
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:01+00:00",
      "exitCode": 0,
      "seconds": 0.14,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:01+00:00",
        "exitCode": 0,
        "seconds": 0.14,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:02+00:00",
      "exitCode": 0,
      "seconds": 1.09,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:02+00:00",
        "exitCode": 0,
        "seconds": 1.09,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:02+00:00",
      "exitCode": 0,
      "seconds": 1.78,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:02+00:00",
        "exitCode": 0,
        "seconds": 1.78,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:19+00:00",
      "exitCode": 0,
      "seconds": 3.61,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:19+00:00",
        "exitCode": 0,
        "seconds": 3.61,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:03+00:00",
      "exitCode": 0,
      "seconds": 2.92,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:03+00:00",
        "exitCode": 0,
        "seconds": 2.92,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:09+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 7.98
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:09+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 7.98
        }
      }
    },
    "market_history": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:15+00:00",
      "exitCode": 0,
      "seconds": 6.36,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:15+00:00",
        "exitCode": 0,
        "seconds": 6.36,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-04T11:03:45+00:00",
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
        "attemptedAt": "2026-12-04T11:03:45+00:00",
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
      "attemptedAt": "2026-12-04T11:05:59+00:00",
      "exitCode": 0,
      "seconds": 1.33,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:05:59+00:00",
        "exitCode": 0,
        "seconds": 1.33,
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
      "attemptedAt": "2026-12-04T11:06:02+00:00",
      "exitCode": 0,
      "seconds": 1.18,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:02+00:00",
        "exitCode": 0,
        "seconds": 1.18,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:01+00:00",
      "exitCode": 0,
      "seconds": 0.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:01+00:00",
        "exitCode": 0,
        "seconds": 0.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:20+00:00",
      "exitCode": 0,
      "seconds": 1.09,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:20+00:00",
        "exitCode": 0,
        "seconds": 1.09,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "market_history_pe": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:02+00:00",
      "exitCode": 0,
      "seconds": 1.24,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:02+00:00",
        "exitCode": 0,
        "seconds": 1.24,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-04T11:06:01+00:00",
      "exitCode": 0,
      "seconds": 0.53,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-04T11:06:01+00:00",
        "exitCode": 0,
        "seconds": 0.53,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-04T11:06:20+00:00"
};
