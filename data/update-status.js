var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:23:34+00:00",
      "asOf": "2026-12-15",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 87.73
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:23:34+00:00",
        "asOf": "2026-12-15",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 87.73
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:22:29+00:00",
      "exitCode": 0,
      "seconds": 22.19,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:22:29+00:00",
        "exitCode": 0,
        "seconds": 22.19,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-17T02:24:45+00:00",
      "exitCode": 0,
      "seconds": 1.93,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-17T02:24:45+00:00",
        "exitCode": 0,
        "seconds": 1.93,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-17T02:24:58+00:00",
      "exitCode": 0,
      "seconds": 0.74,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-17T02:24:58+00:00",
        "exitCode": 0,
        "seconds": 0.74,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:24:45+00:00",
      "records": 395,
      "asOf": "2026-12-16",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.87
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:45+00:00",
        "records": 395,
        "asOf": "2026-12-16",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.87
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-17T02:24:41+00:00",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:004848": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-11",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004848.html"
        }
      },
      "navUpdated": 0,
      "navWarnings": {},
      "returnsUpdated": 46,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 66.76
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-17T02:24:41+00:00",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:004848": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-11",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004848.html"
          }
        },
        "navUpdated": 0,
        "navWarnings": {},
        "returnsUpdated": 46,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 66.76
        }
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:22:40+00:00",
      "asOf": "2026-12-16",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 33.38
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:22:40+00:00",
        "asOf": "2026-12-16",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 33.38
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:24:46+00:00",
      "exitCode": 0,
      "seconds": 0.14,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:46+00:00",
        "exitCode": 0,
        "seconds": 0.14,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:24:55+00:00",
      "exitCode": 0,
      "seconds": 8.38,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:55+00:00",
        "exitCode": 0,
        "seconds": 8.38,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:24:48+00:00",
      "exitCode": 0,
      "seconds": 1.99,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:48+00:00",
        "exitCode": 0,
        "seconds": 1.99,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:24:57+00:00",
      "exitCode": 0,
      "seconds": 2.11,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:57+00:00",
        "exitCode": 0,
        "seconds": 2.11,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:24:51+00:00",
      "exitCode": 0,
      "seconds": 5.37,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:51+00:00",
        "exitCode": 0,
        "seconds": 5.37,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:24:52+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 5.55
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:52+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 5.55
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-17T02:22:06+00:00",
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
        "attemptedAt": "2026-12-17T02:22:06+00:00",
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
      "attemptedAt": "2026-12-17T02:24:43+00:00",
      "exitCode": 0,
      "seconds": 2.01,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:43+00:00",
        "exitCode": 0,
        "seconds": 2.01,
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
      "status": "success",
      "attemptedAt": "2026-12-17T02:24:47+00:00",
      "exitCode": 0,
      "seconds": 0.91,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:47+00:00",
        "exitCode": 0,
        "seconds": 0.91,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-17T02:24:47+00:00",
      "exitCode": 1,
      "seconds": 0.72,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-17T02:24:47+00:00",
        "exitCode": 1,
        "seconds": 0.72,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:24:58+00:00",
      "exitCode": 0,
      "seconds": 0.99,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:58+00:00",
        "exitCode": 0,
        "seconds": 0.99,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-17T02:24:47+00:00",
      "exitCode": 0,
      "seconds": 0.53,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-17T02:24:47+00:00",
        "exitCode": 0,
        "seconds": 0.53,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-17T02:24:58+00:00"
};
