var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "partial",
      "attemptedAt": "2026-12-18T02:38:49+00:00",
      "asOf": "2026-12-16",
      "records": 46,
      "requested": 46,
      "failures": [
        "benchmarks"
      ],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 3,
        "seconds": 35.14
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-18T02:38:49+00:00",
        "asOf": "2026-12-16",
        "records": 46,
        "requested": 46,
        "failures": [
          "benchmarks"
        ],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 3,
          "seconds": 35.14
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-18T02:38:36+00:00",
      "exitCode": 0,
      "seconds": 23.0,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:38:36+00:00",
        "exitCode": 0,
        "seconds": 23.0,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-18T02:39:58+00:00",
      "exitCode": 0,
      "seconds": 2.14,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-18T02:39:58+00:00",
        "exitCode": 0,
        "seconds": 2.14,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-18T02:40:12+00:00",
      "exitCode": 0,
      "seconds": 0.75,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-18T02:40:12+00:00",
        "exitCode": 0,
        "seconds": 0.75,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-18T02:39:58+00:00",
      "records": 395,
      "asOf": "2026-12-17",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 2.1
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:39:58+00:00",
        "records": 395,
        "asOf": "2026-12-17",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 2.1
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-18T02:39:54+00:00",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "us:QQQM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQM/history/"
        },
        "us:QUAL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/QUAL/history/"
        },
        "us:QQQI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQI/history/"
        },
        "us:SPYI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/SPYI/history/"
        },
        "us:QYLD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/QYLD/history/"
        },
        "us:JEPI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/JEPI/history/"
        },
        "us:JEPQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/JEPQ/history/"
        },
        "us:SPMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/SPMO/history/"
        },
        "us:MTUM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/MTUM/history/"
        },
        "us:FDMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/FDMO/history/"
        },
        "us:BOXX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/BOXX/history/"
        },
        "us:SGOV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/SGOV/history/"
        },
        "us:GOVT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/GOVT/history/"
        },
        "stock:META": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
        },
        "stock:ABBV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
        },
        "stock:GEV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
        },
        "stock:ANET": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
        },
        "stock:PLTR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
        },
        "stock:CRWD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
        },
        "stock:APP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
        },
        "stock:HOOD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
        },
        "stock:ALAB": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
        },
        "stock:LITE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
        },
        "stock:SPCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
        },
        "stock:RDDT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
        },
        "stock:VRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
        },
        "stock:NOW": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-17",
          "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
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
        "seconds": 65.01
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-18T02:39:54+00:00",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "us:QQQM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQM/history/"
          },
          "us:QUAL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/QUAL/history/"
          },
          "us:QQQI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQI/history/"
          },
          "us:SPYI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/SPYI/history/"
          },
          "us:QYLD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/QYLD/history/"
          },
          "us:JEPI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/JEPI/history/"
          },
          "us:JEPQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/JEPQ/history/"
          },
          "us:SPMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/SPMO/history/"
          },
          "us:MTUM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/MTUM/history/"
          },
          "us:FDMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/FDMO/history/"
          },
          "us:BOXX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/BOXX/history/"
          },
          "us:SGOV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/SGOV/history/"
          },
          "us:GOVT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/GOVT/history/"
          },
          "stock:META": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
          },
          "stock:ABBV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
          },
          "stock:GEV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
          },
          "stock:ANET": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
          },
          "stock:PLTR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
          },
          "stock:CRWD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
          },
          "stock:APP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
          },
          "stock:HOOD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
          },
          "stock:ALAB": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
          },
          "stock:LITE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
          },
          "stock:SPCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
          },
          "stock:RDDT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
          },
          "stock:VRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
          },
          "stock:NOW": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-17",
            "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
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
          "seconds": 65.01
        }
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2026-12-18T02:38:46+00:00",
      "asOf": "2026-12-17",
      "records": 79,
      "metadataWarnings": [
        {
          "symbol": "META",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "ABBV",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "GEV",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "ANET",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "PLTR",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "CRWD",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "APP",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "HOOD",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "ALAB",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "LITE",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "SPCX",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "RDDT",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "VRT",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        },
        {
          "symbol": "NOW",
          "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
        }
      ],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：META priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；ABBV priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；GEV priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；ANET priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；PLTR priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；CRWD priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；APP priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；HOOD priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；ALAB priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；LITE priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；SPCX priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；RDDT priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；VRT priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；NOW priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 33.09
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-18T02:38:46+00:00",
        "asOf": "2026-12-17",
        "records": 79,
        "metadataWarnings": [
          {
            "symbol": "META",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "ABBV",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "GEV",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "ANET",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "PLTR",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "CRWD",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "APP",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "HOOD",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "ALAB",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "LITE",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "SPCX",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "RDDT",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "VRT",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          },
          {
            "symbol": "NOW",
            "message": "priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版"
          }
        ],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：META priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；ABBV priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；GEV priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；ANET priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；PLTR priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；CRWD priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；APP priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；HOOD priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；ALAB priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；LITE priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；SPCX priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；RDDT priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；VRT priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版；NOW priceAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；returnAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；riskAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；valuationAsOf 来源返回 2026-12-16，早于已发布的 2026-12-17；保留上一版",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 33.09
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-18T02:39:59+00:00",
      "exitCode": 0,
      "seconds": 0.14,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:39:59+00:00",
        "exitCode": 0,
        "seconds": 0.14,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-18T02:40:02+00:00",
      "exitCode": 0,
      "seconds": 2.53,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:40:02+00:00",
        "exitCode": 0,
        "seconds": 2.53,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-18T02:40:01+00:00",
      "exitCode": 0,
      "seconds": 1.92,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:40:01+00:00",
        "exitCode": 0,
        "seconds": 1.92,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-18T02:40:10+00:00",
      "exitCode": 0,
      "seconds": 3.7,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:40:10+00:00",
        "exitCode": 0,
        "seconds": 3.7,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-18T02:40:03+00:00",
      "exitCode": 0,
      "seconds": 3.77,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:40:03+00:00",
        "exitCode": 0,
        "seconds": 3.77,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "partial",
      "attemptedAt": "2026-12-18T02:40:07+00:00",
      "records": 305,
      "historyFailures": {
        "158042": {
          "error": "成交价历史：行情观测不足：158042.SZ",
          "asOf": "2026-12-16"
        }
      },
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 7.55
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-18T02:40:07+00:00",
        "records": 305,
        "historyFailures": {
          "158042": {
            "error": "成交价历史：行情观测不足：158042.SZ",
            "asOf": "2026-12-16"
          }
        },
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 7.55
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-18T02:38:13+00:00",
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
        "attemptedAt": "2026-12-18T02:38:13+00:00",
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
      "attemptedAt": "2026-12-18T02:39:56+00:00",
      "exitCode": 0,
      "seconds": 2.07,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:39:56+00:00",
        "exitCode": 0,
        "seconds": 2.07,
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
      "attemptedAt": "2026-12-18T02:40:01+00:00",
      "exitCode": 0,
      "seconds": 1.87,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:40:01+00:00",
        "exitCode": 0,
        "seconds": 1.87,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-18T02:40:00+00:00",
      "exitCode": 1,
      "seconds": 0.99,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-18T02:40:00+00:00",
        "exitCode": 1,
        "seconds": 0.99,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-18T02:40:12+00:00",
      "exitCode": 0,
      "seconds": 1.36,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:40:12+00:00",
        "exitCode": 0,
        "seconds": 1.36,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-18T02:40:00+00:00",
      "exitCode": 0,
      "seconds": 0.82,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-18T02:40:00+00:00",
        "exitCode": 0,
        "seconds": 0.82,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-18T02:40:12+00:00"
};
