var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:06:21+00:00",
      "asOf": "2026-12-11",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 40.77
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:06:21+00:00",
        "asOf": "2026-12-11",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 40.77
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:05:58+00:00",
      "exitCode": 0,
      "seconds": 17.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:05:58+00:00",
        "exitCode": 0,
        "seconds": 17.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-14T21:08:43+00:00",
      "exitCode": 0,
      "seconds": 1.84,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-14T21:08:43+00:00",
        "exitCode": 0,
        "seconds": 1.84,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-14T21:08:51+00:00",
      "exitCode": 0,
      "seconds": 0.67,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-14T21:08:51+00:00",
        "exitCode": 0,
        "seconds": 0.67,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:08:43+00:00",
      "records": 395,
      "asOf": "2026-12-14",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.83
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:43+00:00",
        "records": 395,
        "asOf": "2026-12-14",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.83
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-14T21:08:39+00:00",
      "mode": "online",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "fund:720001": {
          "error": "The read operation timed out",
          "asOf": "2026-12-11",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_720001.html"
        },
        "fund:000418": {
          "error": "The read operation timed out",
          "asOf": "2026-12-11",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000418.html"
        },
        "fund:110012": {
          "error": "The read operation timed out",
          "asOf": "2026-12-11",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110012.html"
        },
        "fund:002125": {
          "error": "<urlopen error [Errno 104] Connection reset by peer>",
          "asOf": "2026-12-11",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002125.html"
        },
        "fund:002420": {
          "error": "The read operation timed out",
          "asOf": "2026-12-11",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002420.html"
        },
        "fund:000601": {
          "error": "The read operation timed out",
          "asOf": "2026-12-11",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000601.html"
        },
        "fund:202002": {
          "error": "The read operation timed out",
          "asOf": "2026-12-11",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202002.html"
        },
        "fund:161217": {
          "error": "The read operation timed out",
          "asOf": "2026-12-11",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161217.html"
        }
      },
      "navUpdated": 1628,
      "navWarnings": {},
      "returnsUpdated": 1674,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-14T21:08:39+00:00",
        "mode": "online",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "fund:720001": {
            "error": "The read operation timed out",
            "asOf": "2026-12-11",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_720001.html"
          },
          "fund:000418": {
            "error": "The read operation timed out",
            "asOf": "2026-12-11",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000418.html"
          },
          "fund:110012": {
            "error": "The read operation timed out",
            "asOf": "2026-12-11",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_110012.html"
          },
          "fund:002125": {
            "error": "<urlopen error [Errno 104] Connection reset by peer>",
            "asOf": "2026-12-11",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002125.html"
          },
          "fund:002420": {
            "error": "The read operation timed out",
            "asOf": "2026-12-11",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_002420.html"
          },
          "fund:000601": {
            "error": "The read operation timed out",
            "asOf": "2026-12-11",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_000601.html"
          },
          "fund:202002": {
            "error": "The read operation timed out",
            "asOf": "2026-12-11",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202002.html"
          },
          "fund:161217": {
            "error": "The read operation timed out",
            "asOf": "2026-12-11",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_161217.html"
          }
        },
        "navUpdated": 1628,
        "navWarnings": {},
        "returnsUpdated": 1674,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:06:11+00:00",
      "asOf": "2026-12-14",
      "records": 79,
      "metadataWarnings": [],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 30.59
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:06:11+00:00",
        "asOf": "2026-12-14",
        "records": 79,
        "metadataWarnings": [],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 30.59
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:08:43+00:00",
      "exitCode": 0,
      "seconds": 0.13,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:43+00:00",
        "exitCode": 0,
        "seconds": 0.13,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:08:48+00:00",
      "exitCode": 0,
      "seconds": 4.15,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:48+00:00",
        "exitCode": 0,
        "seconds": 4.15,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:08:45+00:00",
      "exitCode": 0,
      "seconds": 1.21,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:45+00:00",
        "exitCode": 0,
        "seconds": 1.21,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:08:50+00:00",
      "exitCode": 0,
      "seconds": 1.85,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:50+00:00",
        "exitCode": 0,
        "seconds": 1.85,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:08:47+00:00",
      "exitCode": 0,
      "seconds": 3.32,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:47+00:00",
        "exitCode": 0,
        "seconds": 3.32,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "partial",
      "attemptedAt": "2026-12-14T21:08:48+00:00",
      "records": 305,
      "historyFailures": {
        "158042": {
          "error": "成交价历史：行情观测不足：158042.SZ",
          "asOf": "2026-12-10"
        }
      },
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 4.48
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-14T21:08:48+00:00",
        "records": 305,
        "historyFailures": {
          "158042": {
            "error": "成交价历史：行情观测不足：158042.SZ",
            "asOf": "2026-12-10"
          }
        },
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 4.48
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-14T21:05:40+00:00",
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
        "attemptedAt": "2026-12-14T21:05:40+00:00",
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
      "attemptedAt": "2026-12-14T21:08:41+00:00",
      "exitCode": 0,
      "seconds": 2.06,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:41+00:00",
        "exitCode": 0,
        "seconds": 2.06,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:08:39+00:00",
      "exitCode": 0,
      "seconds": 36.37,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:39+00:00",
        "exitCode": 0,
        "seconds": 36.37,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:08:44+00:00",
      "exitCode": 0,
      "seconds": 0.87,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:44+00:00",
        "exitCode": 0,
        "seconds": 0.87,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-14T21:08:44+00:00",
      "exitCode": 1,
      "seconds": 0.65,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-14T21:08:44+00:00",
        "exitCode": 1,
        "seconds": 0.65,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:08:51+00:00",
      "exitCode": 0,
      "seconds": 0.75,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:51+00:00",
        "exitCode": 0,
        "seconds": 0.75,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-14T21:08:44+00:00",
      "exitCode": 0,
      "seconds": 0.47,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-14T21:08:44+00:00",
        "exitCode": 0,
        "seconds": 0.47,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-14T21:08:51+00:00"
};
