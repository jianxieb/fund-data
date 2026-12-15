var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:06:41+00:00",
      "asOf": "2026-12-14",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 59.6
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:06:41+00:00",
        "asOf": "2026-12-14",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 59.6
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:07:04+00:00",
      "exitCode": 0,
      "seconds": 82.74,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:07:04+00:00",
        "exitCode": 0,
        "seconds": 82.74,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-15T21:09:38+00:00",
      "exitCode": 0,
      "seconds": 2.38,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-15T21:09:38+00:00",
        "exitCode": 0,
        "seconds": 2.38,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-15T21:10:03+00:00",
      "exitCode": 0,
      "seconds": 0.84,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-15T21:10:03+00:00",
        "exitCode": 0,
        "seconds": 0.84,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:09:38+00:00",
      "records": 395,
      "asOf": "2026-12-15",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 2.25
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:09:38+00:00",
        "records": 395,
        "asOf": "2026-12-15",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 2.25
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-15T21:09:33+00:00",
      "mode": "online",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:009108": {
          "error": "<urlopen error [Errno 104] Connection reset by peer>",
          "asOf": "2026-12-11",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009108.html"
        }
      },
      "navUpdated": 0,
      "navWarnings": {},
      "returnsUpdated": 1681,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-15T21:09:33+00:00",
        "mode": "online",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:009108": {
            "error": "<urlopen error [Errno 104] Connection reset by peer>",
            "asOf": "2026-12-11",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009108.html"
          }
        },
        "navUpdated": 0,
        "navWarnings": {},
        "returnsUpdated": 1681,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:06:07+00:00",
      "asOf": "2026-12-15",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 25.48
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:06:07+00:00",
        "asOf": "2026-12-15",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 25.48
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:09:39+00:00",
      "exitCode": 0,
      "seconds": 0.16,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:09:39+00:00",
        "exitCode": 0,
        "seconds": 0.16,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:09:44+00:00",
      "exitCode": 0,
      "seconds": 4.86,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:09:44+00:00",
        "exitCode": 0,
        "seconds": 4.86,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:09:40+00:00",
      "exitCode": 0,
      "seconds": 1.29,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:09:40+00:00",
        "exitCode": 0,
        "seconds": 1.29,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:10:01+00:00",
      "exitCode": 0,
      "seconds": 2.09,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:10:01+00:00",
        "exitCode": 0,
        "seconds": 2.09,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:09:42+00:00",
      "exitCode": 0,
      "seconds": 3.27,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:09:42+00:00",
        "exitCode": 0,
        "seconds": 3.27,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:09:45+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 5.66
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:09:45+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 5.66
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-15T21:05:41+00:00",
      "mode": "online",
      "records": 1683,
      "requested": 1690,
      "failures": {
        "000970": "could not convert string to float: '--'",
        "001728": "could not convert string to float: '--'",
        "002924": "could not convert string to float: '--'",
        "004848": "could not convert string to float: '--'",
        "006111": "could not convert string to float: '--'",
        "006158": "could not convert string to float: '--'",
        "506009": "could not convert string to float: '--'"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-15T21:05:41+00:00",
        "mode": "online",
        "records": 1683,
        "requested": 1690,
        "failures": {
          "000970": "could not convert string to float: '--'",
          "001728": "could not convert string to float: '--'",
          "002924": "could not convert string to float: '--'",
          "004848": "could not convert string to float: '--'",
          "006111": "could not convert string to float: '--'",
          "006158": "could not convert string to float: '--'",
          "506009": "could not convert string to float: '--'"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:09:36+00:00",
      "exitCode": 0,
      "seconds": 2.34,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:09:36+00:00",
        "exitCode": 0,
        "seconds": 2.34,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:09:33+00:00",
      "exitCode": 0,
      "seconds": 44.88,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:09:33+00:00",
        "exitCode": 0,
        "seconds": 44.88,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "failed",
      "attemptedAt": "2026-12-15T21:09:59+00:00",
      "exitCode": 1,
      "seconds": 19.53,
      "message": "Benchmark valuations unchanged: USD: HTTP Error 500: Internal Server Error\n",
      "error": "Benchmark valuations unchanged: USD: HTTP Error 500: Internal Server Error",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-15T21:09:59+00:00",
        "exitCode": 1,
        "seconds": 19.53,
        "message": "Benchmark valuations unchanged: USD: HTTP Error 500: Internal Server Error\n",
        "error": "Benchmark valuations unchanged: USD: HTTP Error 500: Internal Server Error",
        "mode": "online"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-15T21:09:40+00:00",
      "exitCode": 1,
      "seconds": 0.7,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-15T21:09:40+00:00",
        "exitCode": 1,
        "seconds": 0.7,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:10:02+00:00",
      "exitCode": 0,
      "seconds": 1.19,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:10:02+00:00",
        "exitCode": 0,
        "seconds": 1.19,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-15T21:09:40+00:00",
      "exitCode": 0,
      "seconds": 0.51,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-15T21:09:40+00:00",
        "exitCode": 0,
        "seconds": 0.51,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-15T21:10:03+00:00"
};
