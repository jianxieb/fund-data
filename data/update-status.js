var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:47:47+00:00",
      "asOf": "2026-12-09",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 38.46
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:47:47+00:00",
        "asOf": "2026-12-09",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 38.46
        }
      }
    },
    "indices": {
      "status": "timeout",
      "attemptedAt": "2026-12-10T14:48:38+00:00",
      "exitCode": 124,
      "seconds": 90.1,
      "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
      "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "timeout",
        "attemptedAt": "2026-12-10T14:48:38+00:00",
        "exitCode": 124,
        "seconds": 90.1,
        "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
        "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
        "mode": "online"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-10T14:49:32+00:00",
      "exitCode": 0,
      "seconds": 1.43,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-10T14:49:32+00:00",
        "exitCode": 0,
        "seconds": 1.43,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-10T14:49:54+00:00",
      "exitCode": 0,
      "seconds": 0.59,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-10T14:49:54+00:00",
        "exitCode": 0,
        "seconds": 0.59,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:49:32+00:00",
      "records": 395,
      "asOf": "2026-12-09",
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
        "attemptedAt": "2026-12-10T14:49:32+00:00",
        "records": 395,
        "asOf": "2026-12-09",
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
      "attemptedAt": "2026-12-10T14:49:29+00:00",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {},
      "navUpdated": 151,
      "navWarnings": {},
      "returnsUpdated": 197,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 50.31
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:29+00:00",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {},
        "navUpdated": 151,
        "navWarnings": {},
        "returnsUpdated": 197,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 50.31
        }
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:47:41+00:00",
      "asOf": "2026-12-09",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 32.63
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:47:41+00:00",
        "asOf": "2026-12-09",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 32.63
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:49:33+00:00",
      "exitCode": 0,
      "seconds": 0.1,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:33+00:00",
        "exitCode": 0,
        "seconds": 0.1,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:49:48+00:00",
      "exitCode": 0,
      "seconds": 15.36,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:48+00:00",
        "exitCode": 0,
        "seconds": 15.36,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:49:34+00:00",
      "exitCode": 0,
      "seconds": 1.71,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:34+00:00",
        "exitCode": 0,
        "seconds": 1.71,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:49:52+00:00",
      "exitCode": 0,
      "seconds": 3.74,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:52+00:00",
        "exitCode": 0,
        "seconds": 3.74,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:49:37+00:00",
      "exitCode": 0,
      "seconds": 4.1,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:37+00:00",
        "exitCode": 0,
        "seconds": 4.1,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:49:40+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 7.4
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:40+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 7.4
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-10T14:47:08+00:00",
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
        "attemptedAt": "2026-12-10T14:47:08+00:00",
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
      "attemptedAt": "2026-12-10T14:49:31+00:00",
      "exitCode": 0,
      "seconds": 1.47,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:31+00:00",
        "exitCode": 0,
        "seconds": 1.47,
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
      "attemptedAt": "2026-12-10T14:49:34+00:00",
      "exitCode": 0,
      "seconds": 0.86,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:34+00:00",
        "exitCode": 0,
        "seconds": 0.86,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-10T14:49:33+00:00",
      "exitCode": 1,
      "seconds": 0.62,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-10T14:49:33+00:00",
        "exitCode": 1,
        "seconds": 0.62,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:49:53+00:00",
      "exitCode": 0,
      "seconds": 1.2,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:53+00:00",
        "exitCode": 0,
        "seconds": 1.2,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-10T14:49:33+00:00",
      "exitCode": 0,
      "seconds": 0.49,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-10T14:49:33+00:00",
        "exitCode": 0,
        "seconds": 0.49,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-10T14:49:54+00:00"
};
