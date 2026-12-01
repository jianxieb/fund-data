var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:56:17+00:00",
      "asOf": "2026-11-30",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 69.39
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:56:17+00:00",
        "asOf": "2026-11-30",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 69.39
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:56:15+00:00",
      "exitCode": 0,
      "seconds": 67.69,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:56:15+00:00",
        "exitCode": 0,
        "seconds": 67.69,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "stocks": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:56:22+00:00",
      "records": 71,
      "failures": [],
      "metadataWarnings": [],
      "asOf": "2026-12-01",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 74.51
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:56:22+00:00",
        "records": 71,
        "failures": [],
        "metadataWarnings": [],
        "asOf": "2026-12-01",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 74.51
        }
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-01T10:58:38+00:00",
      "exitCode": 0,
      "seconds": 1.55,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-01T10:58:38+00:00",
        "exitCode": 0,
        "seconds": 1.55,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-01T10:58:56+00:00",
      "exitCode": 0,
      "seconds": 0.72,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-01T10:58:56+00:00",
        "exitCode": 0,
        "seconds": 0.72,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:38+00:00",
      "records": 395,
      "asOf": "2026-11-30",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.46
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:38+00:00",
        "records": 395,
        "asOf": "2026-11-30",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.46
        }
      }
    },
    "portfolio": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:35+00:00",
      "mode": "online",
      "records": 1873,
      "total": 1873,
      "available": 1873,
      "missing": 0,
      "historyFailures": {},
      "navUpdated": 1622,
      "navWarnings": {},
      "returnsUpdated": 1667,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:35+00:00",
        "mode": "online",
        "records": 1873,
        "total": 1873,
        "available": 1873,
        "missing": 0,
        "historyFailures": {},
        "navUpdated": 1622,
        "navWarnings": {},
        "returnsUpdated": 1667,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2026-12-01T10:55:30+00:00",
      "asOf": "2026-11-30",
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
        "seconds": 22.53
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-01T10:55:30+00:00",
        "asOf": "2026-11-30",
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
          "seconds": 22.53
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:39+00:00",
      "exitCode": 0,
      "seconds": 0.16,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:39+00:00",
        "exitCode": 0,
        "seconds": 0.16,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:45+00:00",
      "exitCode": 0,
      "seconds": 6.23,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:45+00:00",
        "exitCode": 0,
        "seconds": 6.23,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:40+00:00",
      "exitCode": 0,
      "seconds": 1.06,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:40+00:00",
        "exitCode": 0,
        "seconds": 1.06,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:55+00:00",
      "exitCode": 0,
      "seconds": 2.04,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:55+00:00",
        "exitCode": 0,
        "seconds": 2.04,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:41+00:00",
      "exitCode": 0,
      "seconds": 2.54,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:41+00:00",
        "exitCode": 0,
        "seconds": 2.54,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "partial",
      "attemptedAt": "2026-12-01T10:58:44+00:00",
      "records": 305,
      "historyFailures": {
        "158042": {
          "error": "成交价历史：行情观测不足：158042.SZ",
          "asOf": "2026-11-27"
        }
      },
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 4.7
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-01T10:58:44+00:00",
        "records": 305,
        "historyFailures": {
          "158042": {
            "error": "成交价历史：行情观测不足：158042.SZ",
            "asOf": "2026-11-27"
          }
        },
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 4.7
        }
      }
    },
    "market_history": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:53+00:00",
      "exitCode": 0,
      "seconds": 7.85,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:53+00:00",
        "exitCode": 0,
        "seconds": 7.85,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-01T10:55:07+00:00",
      "mode": "online",
      "records": 1681,
      "requested": 1690,
      "failures": {
        "000970": "could not convert string to float: '--'",
        "002924": "could not convert string to float: '--'",
        "006111": "could not convert string to float: '--'",
        "006158": "could not convert string to float: '--'",
        "012752": "could not convert string to float: '--'",
        "023422": "could not convert string to float: '--'",
        "506009": "could not convert string to float: '--'",
        "539001": "could not convert string to float: '--'",
        "539002": "could not convert string to float: '--'"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-01T10:55:07+00:00",
        "mode": "online",
        "records": 1681,
        "requested": 1690,
        "failures": {
          "000970": "could not convert string to float: '--'",
          "002924": "could not convert string to float: '--'",
          "006111": "could not convert string to float: '--'",
          "006158": "could not convert string to float: '--'",
          "012752": "could not convert string to float: '--'",
          "023422": "could not convert string to float: '--'",
          "506009": "could not convert string to float: '--'",
          "539001": "could not convert string to float: '--'",
          "539002": "could not convert string to float: '--'"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:36+00:00",
      "exitCode": 0,
      "seconds": 1.57,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:36+00:00",
        "exitCode": 0,
        "seconds": 1.57,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:35+00:00",
      "exitCode": 0,
      "seconds": 32.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:35+00:00",
        "exitCode": 0,
        "seconds": 32.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:40+00:00",
      "exitCode": 0,
      "seconds": 1.1,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:40+00:00",
        "exitCode": 0,
        "seconds": 1.1,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:39+00:00",
      "exitCode": 0,
      "seconds": 0.51,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:39+00:00",
        "exitCode": 0,
        "seconds": 0.51,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:56+00:00",
      "exitCode": 0,
      "seconds": 0.69,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:56+00:00",
        "exitCode": 0,
        "seconds": 0.69,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "market_history_pe": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:40+00:00",
      "exitCode": 0,
      "seconds": 1.25,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:40+00:00",
        "exitCode": 0,
        "seconds": 1.25,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-01T10:58:39+00:00",
      "exitCode": 0,
      "seconds": 0.49,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-01T10:58:39+00:00",
        "exitCode": 0,
        "seconds": 0.49,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-01T10:58:56+00:00"
};
