var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:06:36+00:00",
      "asOf": "2026-12-25",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 25.84
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:06:36+00:00",
        "asOf": "2026-12-25",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 25.84
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:06:29+00:00",
      "exitCode": 0,
      "seconds": 19.4,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:06:29+00:00",
        "exitCode": 0,
        "seconds": 19.4,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-28T21:08:13+00:00",
      "exitCode": 0,
      "seconds": 1.83,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-28T21:08:13+00:00",
        "exitCode": 0,
        "seconds": 1.83,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-28T21:08:34+00:00",
      "exitCode": 0,
      "seconds": 0.65,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-28T21:08:34+00:00",
        "exitCode": 0,
        "seconds": 0.65,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:13+00:00",
      "records": 395,
      "asOf": "2026-12-28",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.76
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:13+00:00",
        "records": 395,
        "asOf": "2026-12-28",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.76
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-28T21:08:08+00:00",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:006314": {
          "error": "The read operation timed out",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006314.html"
        },
        "fund:005741": {
          "error": "The read operation timed out",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005741.html"
        },
        "fund:450001": {
          "error": "The read operation timed out",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450001.html"
        },
        "fund:519198": {
          "error": "Remote end closed connection without response",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519198.html"
        },
        "fund:070002": {
          "error": "Remote end closed connection without response",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070002.html"
        },
        "fund:003133": {
          "error": "Remote end closed connection without response",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003133.html"
        },
        "fund:016558": {
          "error": "The read operation timed out",
          "asOf": "2026-12-25",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016558.html"
        },
        "fx:CNY": {
          "error": "本次汇率历史刷新尚未完成",
          "asOf": "2026-12-25",
          "sourceUrl": null
        }
      },
      "navUpdated": 1623,
      "navWarnings": {},
      "returnsUpdated": 1669,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 86.14
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-28T21:08:08+00:00",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:006314": {
            "error": "The read operation timed out",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006314.html"
          },
          "fund:005741": {
            "error": "The read operation timed out",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_005741.html"
          },
          "fund:450001": {
            "error": "The read operation timed out",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_450001.html"
          },
          "fund:519198": {
            "error": "Remote end closed connection without response",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519198.html"
          },
          "fund:070002": {
            "error": "Remote end closed connection without response",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_070002.html"
          },
          "fund:003133": {
            "error": "Remote end closed connection without response",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_003133.html"
          },
          "fund:016558": {
            "error": "The read operation timed out",
            "asOf": "2026-12-25",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_016558.html"
          },
          "fx:CNY": {
            "error": "本次汇率历史刷新尚未完成",
            "asOf": "2026-12-25",
            "sourceUrl": null
          }
        },
        "navUpdated": 1623,
        "navWarnings": {},
        "returnsUpdated": 1669,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 86.14
        }
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:06:41+00:00",
      "asOf": "2026-12-28",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 31.56
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:06:41+00:00",
        "asOf": "2026-12-28",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 31.56
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:14+00:00",
      "exitCode": 0,
      "seconds": 0.12,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:14+00:00",
        "exitCode": 0,
        "seconds": 0.12,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:18+00:00",
      "exitCode": 0,
      "seconds": 3.92,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:18+00:00",
        "exitCode": 0,
        "seconds": 3.92,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:16+00:00",
      "exitCode": 0,
      "seconds": 1.79,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:16+00:00",
        "exitCode": 0,
        "seconds": 1.79,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:32+00:00",
      "exitCode": 0,
      "seconds": 1.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:32+00:00",
        "exitCode": 0,
        "seconds": 1.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:20+00:00",
      "exitCode": 0,
      "seconds": 5.39,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:20+00:00",
        "exitCode": 0,
        "seconds": 5.39,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "partial",
      "attemptedAt": "2026-12-28T21:08:19+00:00",
      "records": 305,
      "historyFailures": {
        "158042": {
          "error": "成交价历史：行情观测不足：158042.SZ",
          "asOf": "2026-12-25"
        }
      },
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 4.67
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-28T21:08:19+00:00",
        "records": 305,
        "historyFailures": {
          "158042": {
            "error": "成交价历史：行情观测不足：158042.SZ",
            "asOf": "2026-12-25"
          }
        },
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 4.67
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-28T21:06:10+00:00",
      "mode": "online",
      "records": 1679,
      "requested": 1690,
      "failures": {
        "000970": "could not convert string to float: '--'",
        "001728": "could not convert string to float: '--'",
        "002924": "could not convert string to float: '--'",
        "004848": "could not convert string to float: '--'",
        "006111": "could not convert string to float: '--'",
        "006158": "could not convert string to float: '--'",
        "012570": "could not convert string to float: '--'",
        "012571": "could not convert string to float: '--'",
        "025330": "could not convert string to float: '--'",
        "161831": "could not convert string to float: '--'",
        "506009": "could not convert string to float: '--'"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-28T21:06:10+00:00",
        "mode": "online",
        "records": 1679,
        "requested": 1690,
        "failures": {
          "000970": "could not convert string to float: '--'",
          "001728": "could not convert string to float: '--'",
          "002924": "could not convert string to float: '--'",
          "004848": "could not convert string to float: '--'",
          "006111": "could not convert string to float: '--'",
          "006158": "could not convert string to float: '--'",
          "012570": "could not convert string to float: '--'",
          "012571": "could not convert string to float: '--'",
          "025330": "could not convert string to float: '--'",
          "161831": "could not convert string to float: '--'",
          "506009": "could not convert string to float: '--'"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:12+00:00",
      "exitCode": 0,
      "seconds": 1.82,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:12+00:00",
        "exitCode": 0,
        "seconds": 1.82,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-27T21:10:03+00:00",
      "exitCode": 0,
      "seconds": 48.14,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-27T21:10:03+00:00",
        "exitCode": 0,
        "seconds": 48.14,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:31+00:00",
      "exitCode": 0,
      "seconds": 16.36,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:31+00:00",
        "exitCode": 0,
        "seconds": 16.36,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:15+00:00",
      "exitCode": 0,
      "seconds": 0.69,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:15+00:00",
        "exitCode": 0,
        "seconds": 0.69,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:33+00:00",
      "exitCode": 0,
      "seconds": 0.71,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:33+00:00",
        "exitCode": 0,
        "seconds": 0.71,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-28T21:08:15+00:00",
      "exitCode": 0,
      "seconds": 0.46,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-28T21:08:15+00:00",
        "exitCode": 0,
        "seconds": 0.46,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-28T21:08:34+00:00"
};
