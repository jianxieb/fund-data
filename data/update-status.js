var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:07:15+00:00",
      "asOf": "2026-12-18",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 83.86
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:07:15+00:00",
        "asOf": "2026-12-18",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 83.86
        }
      }
    },
    "indices": {
      "status": "timeout",
      "attemptedAt": "2026-12-21T21:07:21+00:00",
      "exitCode": 124,
      "seconds": 90.1,
      "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
      "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "timeout",
        "attemptedAt": "2026-12-21T21:07:21+00:00",
        "exitCode": 124,
        "seconds": 90.1,
        "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
        "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
        "mode": "online"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-21T21:09:56+00:00",
      "exitCode": 0,
      "seconds": 2.43,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-21T21:09:56+00:00",
        "exitCode": 0,
        "seconds": 2.43,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-21T21:10:09+00:00",
      "exitCode": 0,
      "seconds": 0.8,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-21T21:10:09+00:00",
        "exitCode": 0,
        "seconds": 0.8,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "partial",
      "attemptedAt": "2026-12-21T21:09:56+00:00",
      "records": 395,
      "asOf": "2026-12-21",
      "failures": {
        "001678": "已取得2026-12-21净值，收益历史仍截至2026-12-18"
      },
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 2.35
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-21T21:09:56+00:00",
        "records": 395,
        "asOf": "2026-12-21",
        "failures": {
          "001678": "已取得2026-12-21净值，收益历史仍截至2026-12-18"
        },
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 2.35
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-21T21:09:51+00:00",
      "mode": "online",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:001678": {
          "error": "The read operation timed out",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001678.html"
        },
        "fund:519003": {
          "error": "The read operation timed out",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519003.html"
        },
        "fund:580009": {
          "error": "Remote end closed connection without response",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580009.html"
        },
        "fx:CNY": {
          "error": "本次汇率历史刷新尚未完成",
          "asOf": "2026-12-18",
          "sourceUrl": null
        }
      },
      "navUpdated": 1633,
      "navWarnings": {},
      "returnsUpdated": 1679,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-21T21:09:51+00:00",
        "mode": "online",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:001678": {
            "error": "The read operation timed out",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001678.html"
          },
          "fund:519003": {
            "error": "The read operation timed out",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519003.html"
          },
          "fund:580009": {
            "error": "Remote end closed connection without response",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_580009.html"
          },
          "fx:CNY": {
            "error": "本次汇率历史刷新尚未完成",
            "asOf": "2026-12-18",
            "sourceUrl": null
          }
        },
        "navUpdated": 1633,
        "navWarnings": {},
        "returnsUpdated": 1679,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:06:22+00:00",
      "asOf": "2026-12-21",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 30.41
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:06:22+00:00",
        "asOf": "2026-12-21",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 30.41
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:09:57+00:00",
      "exitCode": 0,
      "seconds": 0.15,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:09:57+00:00",
        "exitCode": 0,
        "seconds": 0.15,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:10:04+00:00",
      "exitCode": 0,
      "seconds": 6.62,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:10:04+00:00",
        "exitCode": 0,
        "seconds": 6.62,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:09:59+00:00",
      "exitCode": 0,
      "seconds": 1.51,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:09:59+00:00",
        "exitCode": 0,
        "seconds": 1.51,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:10:07+00:00",
      "exitCode": 0,
      "seconds": 3.07,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:10:07+00:00",
        "exitCode": 0,
        "seconds": 3.07,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:10:01+00:00",
      "exitCode": 0,
      "seconds": 3.97,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:10:01+00:00",
        "exitCode": 0,
        "seconds": 3.97,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:10:04+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 6.44
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:10:04+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 6.44
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-21T21:05:51+00:00",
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
        "attemptedAt": "2026-12-21T21:05:51+00:00",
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
      "attemptedAt": "2026-12-21T21:09:54+00:00",
      "exitCode": 0,
      "seconds": 2.26,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:09:54+00:00",
        "exitCode": 0,
        "seconds": 2.26,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:09:52+00:00",
      "exitCode": 0,
      "seconds": 45.87,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:09:52+00:00",
        "exitCode": 0,
        "seconds": 45.87,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:09:58+00:00",
      "exitCode": 0,
      "seconds": 0.91,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:09:58+00:00",
        "exitCode": 0,
        "seconds": 0.91,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-21T21:09:58+00:00",
      "exitCode": 1,
      "seconds": 0.88,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-21T21:09:58+00:00",
        "exitCode": 1,
        "seconds": 0.88,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:10:08+00:00",
      "exitCode": 0,
      "seconds": 1.37,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:10:08+00:00",
        "exitCode": 0,
        "seconds": 1.37,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-21T21:09:58+00:00",
      "exitCode": 0,
      "seconds": 0.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-21T21:09:58+00:00",
        "exitCode": 0,
        "seconds": 0.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-21T21:10:09+00:00"
};
