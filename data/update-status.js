var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "partial",
      "attemptedAt": "2026-11-30T03:27:21+00:00",
      "asOf": "2026-11-26",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [
        "513650:manager",
        "161130:manager",
        "539001:manager",
        "015299:manager",
        "016055:manager",
        "016532:manager",
        "016452:manager",
        "018043:manager",
        "019172:manager",
        "019547:manager",
        "019524:manager",
        "018966:manager",
        "019441:manager",
        "017091:manager",
        "017894:manager",
        "017436:manager",
        "513100:manager",
        "159941:manager",
        "513300:manager",
        "513390:manager",
        "513110:manager",
        "159660:manager",
        "159501:manager",
        "159659:manager",
        "159513:manager",
        "159696:manager",
        "159632:manager",
        "513870:manager",
        "159509:manager",
        "513290:manager",
        "519981:manager",
        "513850:manager",
        "159577:manager"
      ],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 55.73
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-11-30T03:27:21+00:00",
        "asOf": "2026-11-26",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [
          "513650:manager",
          "161130:manager",
          "539001:manager",
          "015299:manager",
          "016055:manager",
          "016532:manager",
          "016452:manager",
          "018043:manager",
          "019172:manager",
          "019547:manager",
          "019524:manager",
          "018966:manager",
          "019441:manager",
          "017091:manager",
          "017894:manager",
          "017436:manager",
          "513100:manager",
          "159941:manager",
          "513300:manager",
          "513390:manager",
          "513110:manager",
          "159660:manager",
          "159501:manager",
          "159659:manager",
          "159513:manager",
          "159696:manager",
          "159632:manager",
          "513870:manager",
          "159509:manager",
          "513290:manager",
          "519981:manager",
          "513850:manager",
          "159577:manager"
        ],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 55.73
        }
      }
    },
    "indices": {
      "status": "timeout",
      "attemptedAt": "2026-11-30T03:27:55+00:00",
      "exitCode": 124,
      "seconds": 90.03,
      "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
      "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "timeout",
        "attemptedAt": "2026-11-30T03:27:55+00:00",
        "exitCode": 124,
        "seconds": 90.03,
        "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
        "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
        "mode": "online"
      }
    },
    "stocks": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:27:49+00:00",
      "records": 71,
      "failures": [],
      "metadataWarnings": [],
      "asOf": "2026-11-30",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 83.56
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:27:49+00:00",
        "records": 71,
        "failures": [],
        "metadataWarnings": [],
        "asOf": "2026-11-30",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 83.56
        }
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-11-30T03:28:44+00:00",
      "exitCode": 0,
      "seconds": 1.44,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-11-30T03:28:44+00:00",
        "exitCode": 0,
        "seconds": 1.44,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-11-30T03:29:03+00:00",
      "exitCode": 0,
      "seconds": 0.71,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-11-30T03:29:03+00:00",
        "exitCode": 0,
        "seconds": 0.71,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:44+00:00",
      "records": 395,
      "asOf": "2026-11-27",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.39
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:44+00:00",
        "records": 395,
        "asOf": "2026-11-27",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.39
        }
      }
    },
    "portfolio": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:40+00:00",
      "records": 1873,
      "total": 1873,
      "available": 1873,
      "missing": 0,
      "historyFailures": {},
      "navUpdated": 1,
      "navWarnings": {},
      "returnsUpdated": 46,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 45.17
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:40+00:00",
        "records": 1873,
        "total": 1873,
        "available": 1873,
        "missing": 0,
        "historyFailures": {},
        "navUpdated": 1,
        "navWarnings": {},
        "returnsUpdated": 46,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 45.17
        }
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2026-11-30T03:26:56+00:00",
      "asOf": "2026-11-27",
      "records": 79,
      "metadataWarnings": [
        {
          "symbol": "WMT",
          "period": "2026-10",
          "missingFields": [
            "TotalRevenue",
            "NetIncome"
          ],
          "message": "2026-10财季来源缺营业收入、净利润"
        },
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
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：WMT 2026-10财季来源缺营业收入、净利润；AMAT 2026-10财季来源缺营业收入、净利润；NVDA 2026-10财季来源缺营业收入、净利润",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 30.52
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-11-30T03:26:56+00:00",
        "asOf": "2026-11-27",
        "records": 79,
        "metadataWarnings": [
          {
            "symbol": "WMT",
            "period": "2026-10",
            "missingFields": [
              "TotalRevenue",
              "NetIncome"
            ],
            "message": "2026-10财季来源缺营业收入、净利润"
          },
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
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：WMT 2026-10财季来源缺营业收入、净利润；AMAT 2026-10财季来源缺营业收入、净利润；NVDA 2026-10财季来源缺营业收入、净利润",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 30.52
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:45+00:00",
      "exitCode": 0,
      "seconds": 0.16,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:45+00:00",
        "exitCode": 0,
        "seconds": 0.16,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:46+00:00",
      "exitCode": 0,
      "seconds": 1.55,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:46+00:00",
        "exitCode": 0,
        "seconds": 1.55,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:46+00:00",
      "exitCode": 0,
      "seconds": 1.64,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:46+00:00",
        "exitCode": 0,
        "seconds": 1.64,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:29:01+00:00",
      "exitCode": 0,
      "seconds": 2.38,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:29:01+00:00",
        "exitCode": 0,
        "seconds": 2.38,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:49+00:00",
      "exitCode": 0,
      "seconds": 4.16,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:49+00:00",
        "exitCode": 0,
        "seconds": 4.16,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:52+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 7.67
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:52+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 7.67
        }
      }
    },
    "market_history": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:59+00:00",
      "exitCode": 0,
      "seconds": 6.76,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:59+00:00",
        "exitCode": 0,
        "seconds": 6.76,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-11-30T03:26:25+00:00",
      "mode": "online",
      "records": 1685,
      "requested": 1690,
      "failures": {
        "000970": "could not convert string to float: '--'",
        "002924": "could not convert string to float: '--'",
        "006111": "could not convert string to float: '--'",
        "006158": "could not convert string to float: '--'",
        "506009": "could not convert string to float: '--'"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-11-30T03:26:25+00:00",
        "mode": "online",
        "records": 1685,
        "requested": 1690,
        "failures": {
          "000970": "could not convert string to float: '--'",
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
      "attemptedAt": "2026-11-30T03:28:42+00:00",
      "exitCode": 0,
      "seconds": 1.55,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:42+00:00",
        "exitCode": 0,
        "seconds": 1.55,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-11-24T06:06:03+00:00",
      "exitCode": 0,
      "seconds": 47.76,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-24T06:06:03+00:00",
        "exitCode": 0,
        "seconds": 47.76,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:46+00:00",
      "exitCode": 0,
      "seconds": 1.0,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:46+00:00",
        "exitCode": 0,
        "seconds": 1.0,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:45+00:00",
      "exitCode": 0,
      "seconds": 0.65,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:45+00:00",
        "exitCode": 0,
        "seconds": 0.65,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:29:02+00:00",
      "exitCode": 0,
      "seconds": 0.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:29:02+00:00",
        "exitCode": 0,
        "seconds": 0.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "market_history_pe": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:46+00:00",
      "exitCode": 0,
      "seconds": 1.34,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:46+00:00",
        "exitCode": 0,
        "seconds": 1.34,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-11-30T03:28:45+00:00",
      "exitCode": 0,
      "seconds": 0.45,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-11-30T03:28:45+00:00",
        "exitCode": 0,
        "seconds": 0.45,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-11-30T03:29:03+00:00"
};
