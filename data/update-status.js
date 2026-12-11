var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:52:05+00:00",
      "asOf": "2026-12-09",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 58.59
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:52:05+00:00",
        "asOf": "2026-12-09",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 58.59
        }
      }
    },
    "indices": {
      "status": "timeout",
      "attemptedAt": "2026-12-11T10:52:36+00:00",
      "exitCode": 124,
      "seconds": 90.08,
      "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
      "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "timeout",
        "attemptedAt": "2026-12-11T10:52:36+00:00",
        "exitCode": 124,
        "seconds": 90.08,
        "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
        "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
        "mode": "online"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-11T10:54:57+00:00",
      "exitCode": 0,
      "seconds": 1.85,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-11T10:54:57+00:00",
        "exitCode": 0,
        "seconds": 1.85,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-11T10:55:09+00:00",
      "exitCode": 0,
      "seconds": 0.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-11T10:55:09+00:00",
        "exitCode": 0,
        "seconds": 0.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "partial",
      "attemptedAt": "2026-12-11T10:54:57+00:00",
      "records": 395,
      "asOf": "2026-12-10",
      "failures": {
        "004206": "已取得2026-12-10净值，收益历史仍截至2026-12-07"
      },
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.79
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-11T10:54:57+00:00",
        "records": 395,
        "asOf": "2026-12-10",
        "failures": {
          "004206": "已取得2026-12-10净值，收益历史仍截至2026-12-07"
        },
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.79
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-11T10:54:53+00:00",
      "mode": "online",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:004206": {
          "error": "The read operation timed out",
          "asOf": "2026-12-07",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004206.html"
        },
        "fund:020009": {
          "error": "The read operation timed out",
          "asOf": "2026-12-07",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020009.html"
        },
        "fund:240011": {
          "error": "The read operation timed out",
          "asOf": "2026-12-07",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240011.html"
        },
        "fund:162102": {
          "error": "The read operation timed out",
          "asOf": "2026-12-07",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162102.html"
        },
        "fund:519918": {
          "error": "The read operation timed out",
          "asOf": "2026-12-07",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519918.html"
        },
        "fund:006336": {
          "error": "The read operation timed out",
          "asOf": "2026-12-07",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006336.html"
        },
        "fx:CNY": {
          "error": "本次汇率历史刷新尚未完成",
          "asOf": "2026-12-09",
          "sourceUrl": null
        }
      },
      "navUpdated": 1557,
      "navWarnings": {},
      "returnsUpdated": 1603,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-11T10:54:53+00:00",
        "mode": "online",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:004206": {
            "error": "The read operation timed out",
            "asOf": "2026-12-07",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004206.html"
          },
          "fund:020009": {
            "error": "The read operation timed out",
            "asOf": "2026-12-07",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020009.html"
          },
          "fund:240011": {
            "error": "The read operation timed out",
            "asOf": "2026-12-07",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_240011.html"
          },
          "fund:162102": {
            "error": "The read operation timed out",
            "asOf": "2026-12-07",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_162102.html"
          },
          "fund:519918": {
            "error": "The read operation timed out",
            "asOf": "2026-12-07",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519918.html"
          },
          "fund:006336": {
            "error": "The read operation timed out",
            "asOf": "2026-12-07",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006336.html"
          },
          "fx:CNY": {
            "error": "本次汇率历史刷新尚未完成",
            "asOf": "2026-12-09",
            "sourceUrl": null
          }
        },
        "navUpdated": 1557,
        "navWarnings": {},
        "returnsUpdated": 1603,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:51:42+00:00",
      "asOf": "2026-12-10",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 36.0
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:51:42+00:00",
        "asOf": "2026-12-10",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 36.0
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:54:58+00:00",
      "exitCode": 0,
      "seconds": 0.12,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:54:58+00:00",
        "exitCode": 0,
        "seconds": 0.12,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:55:05+00:00",
      "exitCode": 0,
      "seconds": 7.51,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:55:05+00:00",
        "exitCode": 0,
        "seconds": 7.51,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:54:59+00:00",
      "exitCode": 0,
      "seconds": 1.14,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:54:59+00:00",
        "exitCode": 0,
        "seconds": 1.14,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:55:07+00:00",
      "exitCode": 0,
      "seconds": 1.93,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:55:07+00:00",
        "exitCode": 0,
        "seconds": 1.93,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:55:02+00:00",
      "exitCode": 0,
      "seconds": 4.05,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:55:02+00:00",
        "exitCode": 0,
        "seconds": 4.05,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:55:02+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 4.66
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:55:02+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 4.66
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-11T10:51:06+00:00",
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
        "attemptedAt": "2026-12-11T10:51:06+00:00",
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
      "attemptedAt": "2026-12-11T10:54:55+00:00",
      "exitCode": 0,
      "seconds": 1.84,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:54:55+00:00",
        "exitCode": 0,
        "seconds": 1.84,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:54:53+00:00",
      "exitCode": 0,
      "seconds": 35.88,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:54:53+00:00",
        "exitCode": 0,
        "seconds": 35.88,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:54:58+00:00",
      "exitCode": 0,
      "seconds": 0.82,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:54:58+00:00",
        "exitCode": 0,
        "seconds": 0.82,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-11T10:54:58+00:00",
      "exitCode": 1,
      "seconds": 0.58,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-11T10:54:58+00:00",
        "exitCode": 1,
        "seconds": 0.58,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:55:08+00:00",
      "exitCode": 0,
      "seconds": 0.78,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:55:08+00:00",
        "exitCode": 0,
        "seconds": 0.78,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-11T10:54:58+00:00",
      "exitCode": 0,
      "seconds": 0.46,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-11T10:54:58+00:00",
        "exitCode": 0,
        "seconds": 0.46,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-11T10:55:09+00:00"
};
