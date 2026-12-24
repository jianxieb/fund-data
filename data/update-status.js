var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "timeout",
      "attemptedAt": "2026-12-24T01:30:00+00:00",
      "exitCode": 124,
      "seconds": 90.1,
      "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
      "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "timeout",
        "attemptedAt": "2026-12-24T01:30:00+00:00",
        "exitCode": 124,
        "seconds": 90.1,
        "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
        "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
        "mode": "online"
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:28:52+00:00",
      "exitCode": 0,
      "seconds": 22.52,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:28:52+00:00",
        "exitCode": 0,
        "seconds": 22.52,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-24T01:30:52+00:00",
      "exitCode": 0,
      "seconds": 1.42,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-24T01:30:52+00:00",
        "exitCode": 0,
        "seconds": 1.42,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-24T01:31:06+00:00",
      "exitCode": 0,
      "seconds": 0.62,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-24T01:31:06+00:00",
        "exitCode": 0,
        "seconds": 0.62,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:30:52+00:00",
      "records": 395,
      "asOf": "2026-12-23",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.34
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:30:52+00:00",
        "records": 395,
        "asOf": "2026-12-23",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.34
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-24T01:30:49+00:00",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "stock:AAPL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/AAPL/history/"
        },
        "stock:MSFT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/MSFT/history/"
        },
        "stock:GOOGL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/GOOGL/history/"
        },
        "stock:AMZN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/AMZN/history/"
        },
        "stock:META": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
        },
        "stock:AVGO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/AVGO/history/"
        },
        "stock:NFLX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/NFLX/history/"
        },
        "stock:ORCL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ORCL/history/"
        },
        "stock:CRM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/CRM/history/"
        },
        "stock:ADBE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ADBE/history/"
        },
        "stock:INTU": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/INTU/history/"
        },
        "stock:ADP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ADP/history/"
        },
        "stock:V": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/V/history/"
        },
        "stock:MA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/MA/history/"
        },
        "stock:SPGI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/SPGI/history/"
        },
        "stock:COST": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/COST/history/"
        },
        "stock:WMT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/WMT/history/"
        },
        "stock:PG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/PG/history/"
        },
        "stock:KO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/KO/history/"
        },
        "stock:PEP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/PEP/history/"
        },
        "stock:MCD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/MCD/history/"
        },
        "stock:HD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/HD/history/"
        },
        "stock:JPM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/JPM/history/"
        },
        "stock:BRK-B": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/BRK-B/history/"
        },
        "stock:LLY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/LLY/history/"
        },
        "stock:JNJ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/JNJ/history/"
        },
        "stock:ABBV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
        },
        "stock:UNH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/UNH/history/"
        },
        "stock:ISRG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ISRG/history/"
        },
        "stock:ABT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ABT/history/"
        },
        "stock:XOM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/XOM/history/"
        },
        "stock:CVX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/CVX/history/"
        },
        "stock:NEE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/NEE/history/"
        },
        "stock:DUK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/DUK/history/"
        },
        "stock:PM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/PM/history/"
        },
        "stock:O": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/O/history/"
        },
        "stock:VZ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/VZ/history/"
        },
        "stock:CAT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/CAT/history/"
        },
        "stock:DE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/DE/history/"
        },
        "stock:GE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/GE/history/"
        },
        "stock:ETN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ETN/history/"
        },
        "stock:GEV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
        },
        "stock:AMD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/AMD/history/"
        },
        "stock:ANET": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
        },
        "stock:PLTR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
        },
        "stock:CRWD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
        },
        "stock:APP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
        },
        "stock:HOOD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
        },
        "stock:ALAB": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
        },
        "stock:TXN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/TXN/history/"
        },
        "stock:QCOM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/QCOM/history/"
        },
        "stock:AMAT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/AMAT/history/"
        },
        "stock:LRCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/LRCX/history/"
        },
        "stock:NVDA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/NVDA/history/"
        },
        "stock:TSM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/TSM/history/"
        },
        "stock:MU": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/MU/history/"
        },
        "stock:LITE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
        },
        "stock:TSLA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/TSLA/history/"
        },
        "stock:SPCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
        },
        "stock:COHR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/COHR/history/"
        },
        "stock:RDDT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
        },
        "stock:VRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
        },
        "stock:CDNS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/CDNS/history/"
        },
        "stock:KLAC": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/KLAC/history/"
        },
        "stock:FTNT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/FTNT/history/"
        },
        "stock:NOW": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
        },
        "stock:MCO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/MCO/history/"
        },
        "stock:MSCI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/MSCI/history/"
        },
        "stock:CTAS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/CTAS/history/"
        },
        "stock:ROP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ROP/history/"
        },
        "stock:PH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/PH/history/"
        },
        "stock:FAST": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/FAST/history/"
        },
        "stock:CPRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/CPRT/history/"
        },
        "stock:ADSK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ADSK/history/"
        },
        "stock:JBL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/JBL/history/"
        },
        "stock:LIN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/LIN/history/"
        },
        "stock:WM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/WM/history/"
        },
        "stock:APH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/APH/history/"
        },
        "stock:ODFL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-23",
          "sourceUrl": "https://finance.yahoo.com/quote/ODFL/history/"
        },
        "fund:001728": {
          "error": "本次历史接口未更新：Remote end closed connection without response",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001728.html"
        }
      },
      "navUpdated": 0,
      "navWarnings": {},
      "returnsUpdated": 73,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 48.85
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-24T01:30:49+00:00",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "stock:AAPL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/AAPL/history/"
          },
          "stock:MSFT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/MSFT/history/"
          },
          "stock:GOOGL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/GOOGL/history/"
          },
          "stock:AMZN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/AMZN/history/"
          },
          "stock:META": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
          },
          "stock:AVGO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/AVGO/history/"
          },
          "stock:NFLX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/NFLX/history/"
          },
          "stock:ORCL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ORCL/history/"
          },
          "stock:CRM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/CRM/history/"
          },
          "stock:ADBE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ADBE/history/"
          },
          "stock:INTU": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/INTU/history/"
          },
          "stock:ADP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ADP/history/"
          },
          "stock:V": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/V/history/"
          },
          "stock:MA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/MA/history/"
          },
          "stock:SPGI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/SPGI/history/"
          },
          "stock:COST": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/COST/history/"
          },
          "stock:WMT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/WMT/history/"
          },
          "stock:PG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/PG/history/"
          },
          "stock:KO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/KO/history/"
          },
          "stock:PEP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/PEP/history/"
          },
          "stock:MCD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/MCD/history/"
          },
          "stock:HD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/HD/history/"
          },
          "stock:JPM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/JPM/history/"
          },
          "stock:BRK-B": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/BRK-B/history/"
          },
          "stock:LLY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/LLY/history/"
          },
          "stock:JNJ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/JNJ/history/"
          },
          "stock:ABBV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
          },
          "stock:UNH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/UNH/history/"
          },
          "stock:ISRG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ISRG/history/"
          },
          "stock:ABT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ABT/history/"
          },
          "stock:XOM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/XOM/history/"
          },
          "stock:CVX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/CVX/history/"
          },
          "stock:NEE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/NEE/history/"
          },
          "stock:DUK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/DUK/history/"
          },
          "stock:PM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/PM/history/"
          },
          "stock:O": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/O/history/"
          },
          "stock:VZ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/VZ/history/"
          },
          "stock:CAT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/CAT/history/"
          },
          "stock:DE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/DE/history/"
          },
          "stock:GE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/GE/history/"
          },
          "stock:ETN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ETN/history/"
          },
          "stock:GEV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
          },
          "stock:AMD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/AMD/history/"
          },
          "stock:ANET": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
          },
          "stock:PLTR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
          },
          "stock:CRWD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
          },
          "stock:APP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
          },
          "stock:HOOD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
          },
          "stock:ALAB": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
          },
          "stock:TXN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/TXN/history/"
          },
          "stock:QCOM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/QCOM/history/"
          },
          "stock:AMAT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/AMAT/history/"
          },
          "stock:LRCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/LRCX/history/"
          },
          "stock:NVDA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/NVDA/history/"
          },
          "stock:TSM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/TSM/history/"
          },
          "stock:MU": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/MU/history/"
          },
          "stock:LITE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
          },
          "stock:TSLA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/TSLA/history/"
          },
          "stock:SPCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
          },
          "stock:COHR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/COHR/history/"
          },
          "stock:RDDT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
          },
          "stock:VRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
          },
          "stock:CDNS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/CDNS/history/"
          },
          "stock:KLAC": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/KLAC/history/"
          },
          "stock:FTNT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/FTNT/history/"
          },
          "stock:NOW": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
          },
          "stock:MCO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/MCO/history/"
          },
          "stock:MSCI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/MSCI/history/"
          },
          "stock:CTAS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/CTAS/history/"
          },
          "stock:ROP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ROP/history/"
          },
          "stock:PH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/PH/history/"
          },
          "stock:FAST": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/FAST/history/"
          },
          "stock:CPRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/CPRT/history/"
          },
          "stock:ADSK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ADSK/history/"
          },
          "stock:JBL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/JBL/history/"
          },
          "stock:LIN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/LIN/history/"
          },
          "stock:WM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/WM/history/"
          },
          "stock:APH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/APH/history/"
          },
          "stock:ODFL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-23",
            "sourceUrl": "https://finance.yahoo.com/quote/ODFL/history/"
          },
          "fund:001728": {
            "error": "本次历史接口未更新：Remote end closed connection without response",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001728.html"
          }
        },
        "navUpdated": 0,
        "navWarnings": {},
        "returnsUpdated": 73,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 48.85
        }
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2026-12-24T01:29:03+00:00",
      "asOf": "2026-12-23",
      "records": 79,
      "metadataWarnings": [
        {
          "symbol": "AAPL",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "MSFT",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "GOOGL",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "AMZN",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "META",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "AVGO",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "NFLX",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ORCL",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "CRM",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ADBE",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "INTU",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ADP",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "V",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "MA",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "SPGI",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "COST",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "WMT",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "PG",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "KO",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "PEP",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "MCD",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "HD",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "JPM",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "BRK-B",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "LLY",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "JNJ",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ABBV",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "UNH",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ISRG",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ABT",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "XOM",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "CVX",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "NEE",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "DUK",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "PM",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "O",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "VZ",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "CAT",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "DE",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "GE",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ETN",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "GEV",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "AMD",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ANET",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "PLTR",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "CRWD",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "APP",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "HOOD",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ALAB",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "TXN",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "QCOM",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "AMAT",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "LRCX",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "NVDA",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "TSM",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "MU",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "LITE",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "TSLA",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "SPCX",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "COHR",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "RDDT",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "VRT",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "CDNS",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "KLAC",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "FTNT",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "NOW",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "MCO",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "MSCI",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "CTAS",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ROP",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "PH",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "FAST",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "CPRT",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ADSK",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "JBL",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "LIN",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "WM",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "APH",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        },
        {
          "symbol": "ODFL",
          "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
        }
      ],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：AAPL priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MSFT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；GOOGL priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；AMZN priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；META priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；AVGO priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；NFLX priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ORCL priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CRM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ADBE priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；INTU priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ADP priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；V priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MA priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；SPGI priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；COST priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；WMT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；PG priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；KO priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；PEP priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MCD priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；HD priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；JPM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；BRK-B priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；LLY priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；JNJ priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ABBV priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；UNH priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ISRG priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ABT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；XOM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CVX priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；NEE priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；DUK priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；PM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；O priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；VZ priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CAT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；DE priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；GE priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ETN priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；GEV priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；AMD priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ANET priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；PLTR priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CRWD priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；APP priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；HOOD priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ALAB priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；TXN priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；QCOM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；AMAT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；LRCX priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；NVDA priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；TSM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MU priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；LITE priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；TSLA priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；SPCX priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；COHR priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；RDDT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；VRT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CDNS priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；KLAC priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；FTNT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；NOW priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MCO priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MSCI priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CTAS priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ROP priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；PH priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；FAST priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CPRT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ADSK priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；JBL priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；LIN priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；WM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；APH priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ODFL priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 33.63
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-24T01:29:03+00:00",
        "asOf": "2026-12-23",
        "records": 79,
        "metadataWarnings": [
          {
            "symbol": "AAPL",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "MSFT",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "GOOGL",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "AMZN",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "META",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "AVGO",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "NFLX",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ORCL",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "CRM",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ADBE",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "INTU",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ADP",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "V",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "MA",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "SPGI",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "COST",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "WMT",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "PG",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "KO",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "PEP",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "MCD",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "HD",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "JPM",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "BRK-B",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "LLY",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "JNJ",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ABBV",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "UNH",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ISRG",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ABT",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "XOM",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "CVX",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "NEE",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "DUK",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "PM",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "O",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "VZ",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "CAT",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "DE",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "GE",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ETN",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "GEV",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "AMD",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ANET",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "PLTR",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "CRWD",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "APP",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "HOOD",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ALAB",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "TXN",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "QCOM",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "AMAT",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "LRCX",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "NVDA",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "TSM",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "MU",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "LITE",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "TSLA",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "SPCX",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "COHR",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "RDDT",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "VRT",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "CDNS",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "KLAC",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "FTNT",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "NOW",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "MCO",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "MSCI",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "CTAS",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ROP",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "PH",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "FAST",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "CPRT",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ADSK",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "JBL",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "LIN",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "WM",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "APH",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          },
          {
            "symbol": "ODFL",
            "message": "priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版"
          }
        ],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：AAPL priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MSFT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；GOOGL priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；AMZN priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；META priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；AVGO priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；NFLX priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ORCL priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CRM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ADBE priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；INTU priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ADP priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；V priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MA priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；SPGI priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；COST priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；WMT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；PG priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；KO priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；PEP priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MCD priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；HD priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；JPM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；BRK-B priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；LLY priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；JNJ priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ABBV priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；UNH priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ISRG priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ABT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；XOM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CVX priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；NEE priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；DUK priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；PM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；O priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；VZ priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CAT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；DE priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；GE priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ETN priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；GEV priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；AMD priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ANET priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；PLTR priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CRWD priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；APP priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；HOOD priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ALAB priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；TXN priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；QCOM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；AMAT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；LRCX priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；NVDA priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；TSM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MU priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；LITE priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；TSLA priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；SPCX priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；COHR priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；RDDT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；VRT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CDNS priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；KLAC priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；FTNT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；NOW priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MCO priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；MSCI priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CTAS priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ROP priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；PH priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；FAST priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；CPRT priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ADSK priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；JBL priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；LIN priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；WM priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；APH priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版；ODFL priceAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；returnAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；riskAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；valuationAsOf 来源返回 2026-12-22，早于已发布的 2026-12-23；保留上一版",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 33.63
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:30:53+00:00",
      "exitCode": 0,
      "seconds": 0.11,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:30:53+00:00",
        "exitCode": 0,
        "seconds": 0.11,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:30:55+00:00",
      "exitCode": 0,
      "seconds": 1.85,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:30:55+00:00",
        "exitCode": 0,
        "seconds": 1.85,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:30:54+00:00",
      "exitCode": 0,
      "seconds": 1.7,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:30:54+00:00",
        "exitCode": 0,
        "seconds": 1.7,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:31:05+00:00",
      "exitCode": 0,
      "seconds": 3.79,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:31:05+00:00",
        "exitCode": 0,
        "seconds": 3.79,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:30:56+00:00",
      "exitCode": 0,
      "seconds": 3.14,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:30:56+00:00",
        "exitCode": 0,
        "seconds": 3.14,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:31:01+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 8.12
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:31:01+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 8.12
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-24T01:28:30+00:00",
      "mode": "online",
      "records": 1583,
      "requested": 1690,
      "failures": {
        "000970": "could not convert string to float: '--'",
        "001728": "could not convert string to float: '--'",
        "002924": "could not convert string to float: '--'",
        "004848": "could not convert string to float: '--'",
        "006111": "could not convert string to float: '--'",
        "006158": "could not convert string to float: '--'",
        "012870": "The read operation timed out",
        "012920": "The read operation timed out",
        "012979": "The read operation timed out",
        "012980": "The read operation timed out",
        "013107": "The read operation timed out",
        "013127": "The read operation timed out",
        "013128": "The read operation timed out",
        "013171": "The read operation timed out",
        "013172": "The read operation timed out",
        "013238": "The read operation timed out",
        "013308": "The read operation timed out",
        "013309": "The read operation timed out",
        "013369": "The read operation timed out",
        "013402": "The read operation timed out",
        "013403": "The read operation timed out",
        "013721": "The read operation timed out",
        "013840": "The read operation timed out",
        "013945": "The read operation timed out",
        "014023": "The read operation timed out",
        "014191": "The read operation timed out",
        "014341": "The read operation timed out",
        "014424": "The read operation timed out",
        "014425": "The read operation timed out",
        "014438": "The read operation timed out",
        "014439": "The read operation timed out",
        "014611": "The read operation timed out",
        "014727": "The read operation timed out",
        "014736": "The read operation timed out",
        "014807": "The read operation timed out",
        "014854": "The read operation timed out",
        "014915": "The read operation timed out",
        "014978": "The read operation timed out",
        "014982": "The read operation timed out",
        "015016": "The read operation timed out",
        "015096": "The read operation timed out",
        "015282": "The read operation timed out",
        "015283": "The read operation timed out",
        "015299": "The read operation timed out",
        "015300": "The read operation timed out",
        "015310": "The read operation timed out",
        "015311": "The read operation timed out",
        "015368": "The read operation timed out",
        "015546": "The read operation timed out",
        "015967": "The read operation timed out",
        "016055": "The read operation timed out",
        "016057": "The read operation timed out",
        "016157": "The read operation timed out",
        "016237": "The read operation timed out",
        "016278": "The read operation timed out",
        "016280": "The read operation timed out",
        "016370": "The read operation timed out",
        "016372": "The read operation timed out",
        "016452": "The read operation timed out",
        "016453": "The read operation timed out",
        "016470": "The read operation timed out",
        "016485": "The read operation timed out",
        "016500": "The read operation timed out",
        "016507": "The read operation timed out",
        "016532": "The read operation timed out",
        "016533": "The read operation timed out",
        "016558": "The read operation timed out",
        "016664": "The read operation timed out",
        "016668": "The read operation timed out",
        "016701": "The read operation timed out",
        "016729": "The read operation timed out",
        "016970": "The read operation timed out",
        "016971": "The read operation timed out",
        "017028": "The read operation timed out",
        "017030": "The read operation timed out",
        "017075": "The read operation timed out",
        "017086": "The read operation timed out",
        "017091": "The read operation timed out",
        "017093": "The read operation timed out",
        "017102": "The read operation timed out",
        "017192": "The read operation timed out",
        "017436": "The read operation timed out",
        "017469": "The read operation timed out",
        "017488": "The read operation timed out",
        "017490": "The read operation timed out",
        "017559": "The read operation timed out",
        "017573": "The read operation timed out",
        "017639": "The read operation timed out",
        "017641": "The read operation timed out",
        "017644": "The read operation timed out",
        "017723": "The read operation timed out",
        "017730": "The read operation timed out",
        "017737": "The read operation timed out",
        "017744": "The read operation timed out",
        "017746": "The read operation timed out",
        "017794": "The read operation timed out",
        "017801": "The read operation timed out",
        "017828": "The read operation timed out",
        "017894": "The read operation timed out",
        "017895": "The read operation timed out",
        "017960": "The read operation timed out",
        "018000": "The read operation timed out",
        "018043": "The read operation timed out",
        "018044": "The read operation timed out",
        "018064": "The read operation timed out",
        "018065": "The read operation timed out",
        "506009": "could not convert string to float: '--'"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-24T01:28:30+00:00",
        "mode": "online",
        "records": 1583,
        "requested": 1690,
        "failures": {
          "000970": "could not convert string to float: '--'",
          "001728": "could not convert string to float: '--'",
          "002924": "could not convert string to float: '--'",
          "004848": "could not convert string to float: '--'",
          "006111": "could not convert string to float: '--'",
          "006158": "could not convert string to float: '--'",
          "012870": "The read operation timed out",
          "012920": "The read operation timed out",
          "012979": "The read operation timed out",
          "012980": "The read operation timed out",
          "013107": "The read operation timed out",
          "013127": "The read operation timed out",
          "013128": "The read operation timed out",
          "013171": "The read operation timed out",
          "013172": "The read operation timed out",
          "013238": "The read operation timed out",
          "013308": "The read operation timed out",
          "013309": "The read operation timed out",
          "013369": "The read operation timed out",
          "013402": "The read operation timed out",
          "013403": "The read operation timed out",
          "013721": "The read operation timed out",
          "013840": "The read operation timed out",
          "013945": "The read operation timed out",
          "014023": "The read operation timed out",
          "014191": "The read operation timed out",
          "014341": "The read operation timed out",
          "014424": "The read operation timed out",
          "014425": "The read operation timed out",
          "014438": "The read operation timed out",
          "014439": "The read operation timed out",
          "014611": "The read operation timed out",
          "014727": "The read operation timed out",
          "014736": "The read operation timed out",
          "014807": "The read operation timed out",
          "014854": "The read operation timed out",
          "014915": "The read operation timed out",
          "014978": "The read operation timed out",
          "014982": "The read operation timed out",
          "015016": "The read operation timed out",
          "015096": "The read operation timed out",
          "015282": "The read operation timed out",
          "015283": "The read operation timed out",
          "015299": "The read operation timed out",
          "015300": "The read operation timed out",
          "015310": "The read operation timed out",
          "015311": "The read operation timed out",
          "015368": "The read operation timed out",
          "015546": "The read operation timed out",
          "015967": "The read operation timed out",
          "016055": "The read operation timed out",
          "016057": "The read operation timed out",
          "016157": "The read operation timed out",
          "016237": "The read operation timed out",
          "016278": "The read operation timed out",
          "016280": "The read operation timed out",
          "016370": "The read operation timed out",
          "016372": "The read operation timed out",
          "016452": "The read operation timed out",
          "016453": "The read operation timed out",
          "016470": "The read operation timed out",
          "016485": "The read operation timed out",
          "016500": "The read operation timed out",
          "016507": "The read operation timed out",
          "016532": "The read operation timed out",
          "016533": "The read operation timed out",
          "016558": "The read operation timed out",
          "016664": "The read operation timed out",
          "016668": "The read operation timed out",
          "016701": "The read operation timed out",
          "016729": "The read operation timed out",
          "016970": "The read operation timed out",
          "016971": "The read operation timed out",
          "017028": "The read operation timed out",
          "017030": "The read operation timed out",
          "017075": "The read operation timed out",
          "017086": "The read operation timed out",
          "017091": "The read operation timed out",
          "017093": "The read operation timed out",
          "017102": "The read operation timed out",
          "017192": "The read operation timed out",
          "017436": "The read operation timed out",
          "017469": "The read operation timed out",
          "017488": "The read operation timed out",
          "017490": "The read operation timed out",
          "017559": "The read operation timed out",
          "017573": "The read operation timed out",
          "017639": "The read operation timed out",
          "017641": "The read operation timed out",
          "017644": "The read operation timed out",
          "017723": "The read operation timed out",
          "017730": "The read operation timed out",
          "017737": "The read operation timed out",
          "017744": "The read operation timed out",
          "017746": "The read operation timed out",
          "017794": "The read operation timed out",
          "017801": "The read operation timed out",
          "017828": "The read operation timed out",
          "017894": "The read operation timed out",
          "017895": "The read operation timed out",
          "017960": "The read operation timed out",
          "018000": "The read operation timed out",
          "018043": "The read operation timed out",
          "018044": "The read operation timed out",
          "018064": "The read operation timed out",
          "018065": "The read operation timed out",
          "506009": "could not convert string to float: '--'"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:30:51+00:00",
      "exitCode": 0,
      "seconds": 1.49,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:30:51+00:00",
        "exitCode": 0,
        "seconds": 1.49,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-22T21:09:38+00:00",
      "exitCode": 0,
      "seconds": 45.55,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-22T21:09:38+00:00",
        "exitCode": 0,
        "seconds": 45.55,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:30:55+00:00",
      "exitCode": 0,
      "seconds": 2.03,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:30:55+00:00",
        "exitCode": 0,
        "seconds": 2.03,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-24T01:30:53+00:00",
      "exitCode": 1,
      "seconds": 0.65,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-24T01:30:53+00:00",
        "exitCode": 1,
        "seconds": 0.65,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:31:06+00:00",
      "exitCode": 0,
      "seconds": 1.13,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:31:06+00:00",
        "exitCode": 0,
        "seconds": 1.13,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-24T01:30:53+00:00",
      "exitCode": 0,
      "seconds": 0.47,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-24T01:30:53+00:00",
        "exitCode": 0,
        "seconds": 0.47,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-24T01:31:06+00:00"
};
