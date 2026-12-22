var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:27:26+00:00",
      "asOf": "2026-12-18",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 47.25
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:27:26+00:00",
        "asOf": "2026-12-18",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 47.25
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:26:59+00:00",
      "exitCode": 0,
      "seconds": 20.27,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:26:59+00:00",
        "exitCode": 0,
        "seconds": 20.27,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-22T02:28:35+00:00",
      "exitCode": 0,
      "seconds": 2.46,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-22T02:28:35+00:00",
        "exitCode": 0,
        "seconds": 2.46,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-22T02:28:48+00:00",
      "exitCode": 0,
      "seconds": 0.8,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-22T02:28:48+00:00",
        "exitCode": 0,
        "seconds": 0.8,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:28:35+00:00",
      "records": 395,
      "asOf": "2026-12-21",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 2.35
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:28:35+00:00",
        "records": 395,
        "asOf": "2026-12-21",
        "failures": {},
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
      "attemptedAt": "2026-12-22T02:28:30+00:00",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:000970": {
          "error": "本次历史接口未更新：<urlopen error [Errno 104] Connection reset by peer>",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000970.html"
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
        "seconds": 63.47
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-22T02:28:30+00:00",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:000970": {
            "error": "本次历史接口未更新：<urlopen error [Errno 104] Connection reset by peer>",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000970.html"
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
          "seconds": 63.47
        }
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:27:04+00:00",
      "asOf": "2026-12-21",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 24.6
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:27:04+00:00",
        "asOf": "2026-12-21",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 24.6
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:28:36+00:00",
      "exitCode": 0,
      "seconds": 0.15,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:28:36+00:00",
        "exitCode": 0,
        "seconds": 0.15,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:28:44+00:00",
      "exitCode": 0,
      "seconds": 8.2,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:28:44+00:00",
        "exitCode": 0,
        "seconds": 8.2,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:28:37+00:00",
      "exitCode": 0,
      "seconds": 1.49,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:28:37+00:00",
        "exitCode": 0,
        "seconds": 1.49,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:28:46+00:00",
      "exitCode": 0,
      "seconds": 2.22,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:28:46+00:00",
        "exitCode": 0,
        "seconds": 2.22,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:28:40+00:00",
      "exitCode": 0,
      "seconds": 4.07,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:28:40+00:00",
        "exitCode": 0,
        "seconds": 4.07,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "partial",
      "attemptedAt": "2026-12-22T02:28:42+00:00",
      "records": 305,
      "historyFailures": {
        "158042": {
          "error": "成交价历史：行情观测不足：158042.SZ",
          "asOf": "2026-12-18"
        }
      },
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 5.69
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-22T02:28:42+00:00",
        "records": 305,
        "historyFailures": {
          "158042": {
            "error": "成交价历史：行情观测不足：158042.SZ",
            "asOf": "2026-12-18"
          }
        },
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 5.69
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-22T02:26:39+00:00",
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
        "attemptedAt": "2026-12-22T02:26:39+00:00",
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
      "attemptedAt": "2026-12-22T02:28:32+00:00",
      "exitCode": 0,
      "seconds": 2.26,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:28:32+00:00",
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
      "attemptedAt": "2026-12-22T02:28:38+00:00",
      "exitCode": 0,
      "seconds": 1.77,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:28:38+00:00",
        "exitCode": 0,
        "seconds": 1.77,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-22T02:28:37+00:00",
      "exitCode": 1,
      "seconds": 0.78,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-22T02:28:37+00:00",
        "exitCode": 1,
        "seconds": 0.78,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:28:47+00:00",
      "exitCode": 0,
      "seconds": 0.83,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:28:47+00:00",
        "exitCode": 0,
        "seconds": 0.83,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-22T02:28:37+00:00",
      "exitCode": 0,
      "seconds": 0.69,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T02:28:37+00:00",
        "exitCode": 0,
        "seconds": 0.69,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-22T02:28:48+00:00"
};
