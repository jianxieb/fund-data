var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "timeout",
      "attemptedAt": "2026-12-30T02:39:25+00:00",
      "exitCode": 124,
      "seconds": 90.02,
      "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
      "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "timeout",
        "attemptedAt": "2026-12-30T02:39:25+00:00",
        "exitCode": 124,
        "seconds": 90.02,
        "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
        "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
        "mode": "online"
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:38:13+00:00",
      "exitCode": 0,
      "seconds": 18.81,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:38:13+00:00",
        "exitCode": 0,
        "seconds": 18.81,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-30T02:40:11+00:00",
      "exitCode": 0,
      "seconds": 1.48,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-30T02:40:11+00:00",
        "exitCode": 0,
        "seconds": 1.48,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-30T02:40:20+00:00",
      "exitCode": 0,
      "seconds": 0.54,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-30T02:40:20+00:00",
        "exitCode": 0,
        "seconds": 0.54,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:11+00:00",
      "records": 395,
      "asOf": "2026-12-29",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.38
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:11+00:00",
        "records": 395,
        "asOf": "2026-12-29",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.38
        }
      }
    },
    "portfolio": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:07+00:00",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {},
      "navUpdated": 0,
      "navWarnings": {},
      "returnsUpdated": 0,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 42.73
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:07+00:00",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {},
        "navUpdated": 0,
        "navWarnings": {},
        "returnsUpdated": 0,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 42.73
        }
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:38:26+00:00",
      "asOf": "2026-12-29",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 31.55
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:38:26+00:00",
        "asOf": "2026-12-29",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 31.55
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:11+00:00",
      "exitCode": 0,
      "seconds": 0.1,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:11+00:00",
        "exitCode": 0,
        "seconds": 0.1,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:17+00:00",
      "exitCode": 0,
      "seconds": 5.41,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:17+00:00",
        "exitCode": 0,
        "seconds": 5.41,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:12+00:00",
      "exitCode": 0,
      "seconds": 0.99,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:12+00:00",
        "exitCode": 0,
        "seconds": 0.99,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:19+00:00",
      "exitCode": 0,
      "seconds": 1.77,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:19+00:00",
        "exitCode": 0,
        "seconds": 1.77,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:14+00:00",
      "exitCode": 0,
      "seconds": 2.3,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:14+00:00",
        "exitCode": 0,
        "seconds": 2.3,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "partial",
      "attemptedAt": "2026-12-30T02:40:15+00:00",
      "records": 305,
      "historyFailures": {
        "158042": {
          "error": "成交价历史：行情观测不足：158042.SZ",
          "asOf": "2026-12-28"
        }
      },
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 4.12
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-30T02:40:15+00:00",
        "records": 305,
        "historyFailures": {
          "158042": {
            "error": "成交价历史：行情观测不足：158042.SZ",
            "asOf": "2026-12-28"
          }
        },
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 4.12
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-30T02:37:55+00:00",
      "mode": "online",
      "records": 1677,
      "requested": 1690,
      "failures": {
        "000970": "could not convert string to float: '--'",
        "001728": "could not convert string to float: '--'",
        "002924": "could not convert string to float: '--'",
        "004848": "could not convert string to float: '--'",
        "006111": "could not convert string to float: '--'",
        "006158": "could not convert string to float: '--'",
        "012752": "could not convert string to float: '--'",
        "016701": "could not convert string to float: '--'",
        "023422": "could not convert string to float: '--'",
        "159822": "could not convert string to float: '--'",
        "506009": "could not convert string to float: '--'",
        "539001": "could not convert string to float: '--'",
        "539002": "could not convert string to float: '--'"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-30T02:37:55+00:00",
        "mode": "online",
        "records": 1677,
        "requested": 1690,
        "failures": {
          "000970": "could not convert string to float: '--'",
          "001728": "could not convert string to float: '--'",
          "002924": "could not convert string to float: '--'",
          "004848": "could not convert string to float: '--'",
          "006111": "could not convert string to float: '--'",
          "006158": "could not convert string to float: '--'",
          "012752": "could not convert string to float: '--'",
          "016701": "could not convert string to float: '--'",
          "023422": "could not convert string to float: '--'",
          "159822": "could not convert string to float: '--'",
          "506009": "could not convert string to float: '--'",
          "539001": "could not convert string to float: '--'",
          "539002": "could not convert string to float: '--'"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:09+00:00",
      "exitCode": 0,
      "seconds": 1.47,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:09+00:00",
        "exitCode": 0,
        "seconds": 1.47,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-29T21:09:37+00:00",
      "exitCode": 0,
      "seconds": 48.36,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-29T21:09:37+00:00",
        "exitCode": 0,
        "seconds": 48.36,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:12+00:00",
      "exitCode": 0,
      "seconds": 1.16,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:12+00:00",
        "exitCode": 0,
        "seconds": 1.16,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:12+00:00",
      "exitCode": 0,
      "seconds": 0.49,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:12+00:00",
        "exitCode": 0,
        "seconds": 0.49,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:19+00:00",
      "exitCode": 0,
      "seconds": 0.58,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:19+00:00",
        "exitCode": 0,
        "seconds": 0.58,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-30T02:40:12+00:00",
      "exitCode": 0,
      "seconds": 0.4,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-30T02:40:12+00:00",
        "exitCode": 0,
        "seconds": 0.4,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-30T02:40:20+00:00"
};
