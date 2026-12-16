var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-16T02:17:18+00:00",
      "asOf": "2026-12-14",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 88.14
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:17:18+00:00",
        "asOf": "2026-12-14",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 88.14
        }
      }
    },
    "indices": {
      "status": "timeout",
      "attemptedAt": "2026-12-16T02:17:20+00:00",
      "exitCode": 124,
      "seconds": 90.09,
      "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
      "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "timeout",
        "attemptedAt": "2026-12-16T02:17:20+00:00",
        "exitCode": 124,
        "seconds": 90.09,
        "message": "\n执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。\n",
        "error": "执行超过 90 秒，子进程已终止；该数据集不能视为更新成功。",
        "mode": "online"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-16T02:18:12+00:00",
      "exitCode": 0,
      "seconds": 1.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-16T02:18:12+00:00",
        "exitCode": 0,
        "seconds": 1.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-16T02:18:26+00:00",
      "exitCode": 0,
      "seconds": 0.63,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-16T02:18:26+00:00",
        "exitCode": 0,
        "seconds": 0.63,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-16T02:18:12+00:00",
      "records": 395,
      "asOf": "2026-12-15",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 1.61
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:12+00:00",
        "records": 395,
        "asOf": "2026-12-15",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 1.61
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-16T02:18:09+00:00",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "us:SPY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SPY/history/"
        },
        "us:VOO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/VOO/history/"
        },
        "us:IVV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/IVV/history/"
        },
        "us:SSO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SSO/history/"
        },
        "us:UPRO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/UPRO/history/"
        },
        "us:QQQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQ/history/"
        },
        "us:QQQM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQM/history/"
        },
        "us:QLD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/QLD/history/"
        },
        "us:TQQQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/TQQQ/history/"
        },
        "us:VTI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/VTI/history/"
        },
        "us:VXUS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/VXUS/history/"
        },
        "us:SCHG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SCHG/history/"
        },
        "us:QUAL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/QUAL/history/"
        },
        "us:SCHD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SCHD/history/"
        },
        "us:VGT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/VGT/history/"
        },
        "us:XLK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/XLK/history/"
        },
        "us:SOXX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SOXX/history/"
        },
        "us:SMH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SMH/history/"
        },
        "us:USD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/USD/history/"
        },
        "us:SOXL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SOXL/history/"
        },
        "us:QQQI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQI/history/"
        },
        "us:SPYI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SPYI/history/"
        },
        "us:QYLD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/QYLD/history/"
        },
        "us:JEPI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/JEPI/history/"
        },
        "us:JEPQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/JEPQ/history/"
        },
        "us:SPMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SPMO/history/"
        },
        "us:MTUM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/MTUM/history/"
        },
        "us:XMMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/XMMO/history/"
        },
        "us:FDMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/FDMO/history/"
        },
        "us:BOXX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/BOXX/history/"
        },
        "us:SGOV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SGOV/history/"
        },
        "us:SHY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SHY/history/"
        },
        "us:IEI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/IEI/history/"
        },
        "us:IEF": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/IEF/history/"
        },
        "us:TLH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/TLH/history/"
        },
        "us:TLT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/TLT/history/"
        },
        "us:GOVT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/GOVT/history/"
        },
        "us:TIP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/TIP/history/"
        },
        "stock:AAPL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/AAPL/history/"
        },
        "stock:MSFT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/MSFT/history/"
        },
        "stock:GOOGL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/GOOGL/history/"
        },
        "stock:AMZN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/AMZN/history/"
        },
        "stock:META": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
        },
        "stock:AVGO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/AVGO/history/"
        },
        "stock:NFLX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/NFLX/history/"
        },
        "stock:ORCL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ORCL/history/"
        },
        "stock:CRM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/CRM/history/"
        },
        "stock:ADBE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ADBE/history/"
        },
        "stock:INTU": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/INTU/history/"
        },
        "stock:ADP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ADP/history/"
        },
        "stock:V": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/V/history/"
        },
        "stock:MA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/MA/history/"
        },
        "stock:SPGI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SPGI/history/"
        },
        "stock:COST": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/COST/history/"
        },
        "stock:WMT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/WMT/history/"
        },
        "stock:PG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/PG/history/"
        },
        "stock:KO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/KO/history/"
        },
        "stock:PEP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/PEP/history/"
        },
        "stock:MCD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/MCD/history/"
        },
        "stock:HD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/HD/history/"
        },
        "stock:JPM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/JPM/history/"
        },
        "stock:BRK-B": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/BRK-B/history/"
        },
        "stock:LLY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/LLY/history/"
        },
        "stock:JNJ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/JNJ/history/"
        },
        "stock:ABBV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
        },
        "stock:UNH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/UNH/history/"
        },
        "stock:ISRG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ISRG/history/"
        },
        "stock:ABT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ABT/history/"
        },
        "stock:XOM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/XOM/history/"
        },
        "stock:CVX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/CVX/history/"
        },
        "stock:NEE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/NEE/history/"
        },
        "stock:DUK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/DUK/history/"
        },
        "stock:PM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/PM/history/"
        },
        "stock:O": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/O/history/"
        },
        "stock:VZ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/VZ/history/"
        },
        "stock:CAT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/CAT/history/"
        },
        "stock:DE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/DE/history/"
        },
        "stock:GE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/GE/history/"
        },
        "stock:ETN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ETN/history/"
        },
        "stock:GEV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
        },
        "stock:AMD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/AMD/history/"
        },
        "stock:ANET": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
        },
        "stock:PLTR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
        },
        "stock:CRWD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
        },
        "stock:APP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
        },
        "stock:HOOD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
        },
        "stock:ALAB": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
        },
        "stock:TXN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/TXN/history/"
        },
        "stock:QCOM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/QCOM/history/"
        },
        "stock:AMAT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/AMAT/history/"
        },
        "stock:LRCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/LRCX/history/"
        },
        "stock:NVDA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/NVDA/history/"
        },
        "stock:TSM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/TSM/history/"
        },
        "stock:MU": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/MU/history/"
        },
        "stock:LITE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
        },
        "stock:TSLA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/TSLA/history/"
        },
        "stock:SPCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
        },
        "stock:COHR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/COHR/history/"
        },
        "stock:RDDT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
        },
        "stock:VRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
        },
        "stock:CDNS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/CDNS/history/"
        },
        "stock:KLAC": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/KLAC/history/"
        },
        "stock:FTNT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/FTNT/history/"
        },
        "stock:NOW": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
        },
        "stock:MCO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/MCO/history/"
        },
        "stock:MSCI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/MSCI/history/"
        },
        "stock:CTAS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/CTAS/history/"
        },
        "stock:ROP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ROP/history/"
        },
        "stock:PH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/PH/history/"
        },
        "stock:FAST": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/FAST/history/"
        },
        "stock:CPRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/CPRT/history/"
        },
        "stock:ADSK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ADSK/history/"
        },
        "stock:JBL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/JBL/history/"
        },
        "stock:LIN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/LIN/history/"
        },
        "stock:WM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/WM/history/"
        },
        "stock:APH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/APH/history/"
        },
        "stock:ODFL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-15",
          "sourceUrl": "https://finance.yahoo.com/quote/ODFL/history/"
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
        "seconds": 48.1
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-16T02:18:09+00:00",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "us:SPY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SPY/history/"
          },
          "us:VOO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/VOO/history/"
          },
          "us:IVV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/IVV/history/"
          },
          "us:SSO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SSO/history/"
          },
          "us:UPRO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/UPRO/history/"
          },
          "us:QQQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQ/history/"
          },
          "us:QQQM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQM/history/"
          },
          "us:QLD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/QLD/history/"
          },
          "us:TQQQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/TQQQ/history/"
          },
          "us:VTI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/VTI/history/"
          },
          "us:VXUS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/VXUS/history/"
          },
          "us:SCHG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SCHG/history/"
          },
          "us:QUAL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/QUAL/history/"
          },
          "us:SCHD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SCHD/history/"
          },
          "us:VGT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/VGT/history/"
          },
          "us:XLK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/XLK/history/"
          },
          "us:SOXX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SOXX/history/"
          },
          "us:SMH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SMH/history/"
          },
          "us:USD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/USD/history/"
          },
          "us:SOXL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SOXL/history/"
          },
          "us:QQQI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQI/history/"
          },
          "us:SPYI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SPYI/history/"
          },
          "us:QYLD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/QYLD/history/"
          },
          "us:JEPI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/JEPI/history/"
          },
          "us:JEPQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/JEPQ/history/"
          },
          "us:SPMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SPMO/history/"
          },
          "us:MTUM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/MTUM/history/"
          },
          "us:XMMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/XMMO/history/"
          },
          "us:FDMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/FDMO/history/"
          },
          "us:BOXX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/BOXX/history/"
          },
          "us:SGOV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SGOV/history/"
          },
          "us:SHY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SHY/history/"
          },
          "us:IEI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/IEI/history/"
          },
          "us:IEF": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/IEF/history/"
          },
          "us:TLH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/TLH/history/"
          },
          "us:TLT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/TLT/history/"
          },
          "us:GOVT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/GOVT/history/"
          },
          "us:TIP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/TIP/history/"
          },
          "stock:AAPL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/AAPL/history/"
          },
          "stock:MSFT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/MSFT/history/"
          },
          "stock:GOOGL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/GOOGL/history/"
          },
          "stock:AMZN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/AMZN/history/"
          },
          "stock:META": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
          },
          "stock:AVGO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/AVGO/history/"
          },
          "stock:NFLX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/NFLX/history/"
          },
          "stock:ORCL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ORCL/history/"
          },
          "stock:CRM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/CRM/history/"
          },
          "stock:ADBE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ADBE/history/"
          },
          "stock:INTU": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/INTU/history/"
          },
          "stock:ADP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ADP/history/"
          },
          "stock:V": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/V/history/"
          },
          "stock:MA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/MA/history/"
          },
          "stock:SPGI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SPGI/history/"
          },
          "stock:COST": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/COST/history/"
          },
          "stock:WMT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/WMT/history/"
          },
          "stock:PG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/PG/history/"
          },
          "stock:KO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/KO/history/"
          },
          "stock:PEP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/PEP/history/"
          },
          "stock:MCD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/MCD/history/"
          },
          "stock:HD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/HD/history/"
          },
          "stock:JPM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/JPM/history/"
          },
          "stock:BRK-B": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/BRK-B/history/"
          },
          "stock:LLY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/LLY/history/"
          },
          "stock:JNJ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/JNJ/history/"
          },
          "stock:ABBV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
          },
          "stock:UNH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/UNH/history/"
          },
          "stock:ISRG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ISRG/history/"
          },
          "stock:ABT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ABT/history/"
          },
          "stock:XOM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/XOM/history/"
          },
          "stock:CVX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/CVX/history/"
          },
          "stock:NEE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/NEE/history/"
          },
          "stock:DUK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/DUK/history/"
          },
          "stock:PM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/PM/history/"
          },
          "stock:O": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/O/history/"
          },
          "stock:VZ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/VZ/history/"
          },
          "stock:CAT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/CAT/history/"
          },
          "stock:DE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/DE/history/"
          },
          "stock:GE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/GE/history/"
          },
          "stock:ETN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ETN/history/"
          },
          "stock:GEV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
          },
          "stock:AMD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/AMD/history/"
          },
          "stock:ANET": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
          },
          "stock:PLTR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
          },
          "stock:CRWD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
          },
          "stock:APP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
          },
          "stock:HOOD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
          },
          "stock:ALAB": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
          },
          "stock:TXN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/TXN/history/"
          },
          "stock:QCOM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/QCOM/history/"
          },
          "stock:AMAT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/AMAT/history/"
          },
          "stock:LRCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/LRCX/history/"
          },
          "stock:NVDA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/NVDA/history/"
          },
          "stock:TSM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/TSM/history/"
          },
          "stock:MU": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/MU/history/"
          },
          "stock:LITE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
          },
          "stock:TSLA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/TSLA/history/"
          },
          "stock:SPCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
          },
          "stock:COHR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/COHR/history/"
          },
          "stock:RDDT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
          },
          "stock:VRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
          },
          "stock:CDNS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/CDNS/history/"
          },
          "stock:KLAC": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/KLAC/history/"
          },
          "stock:FTNT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/FTNT/history/"
          },
          "stock:NOW": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
          },
          "stock:MCO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/MCO/history/"
          },
          "stock:MSCI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/MSCI/history/"
          },
          "stock:CTAS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/CTAS/history/"
          },
          "stock:ROP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ROP/history/"
          },
          "stock:PH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/PH/history/"
          },
          "stock:FAST": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/FAST/history/"
          },
          "stock:CPRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/CPRT/history/"
          },
          "stock:ADSK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ADSK/history/"
          },
          "stock:JBL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/JBL/history/"
          },
          "stock:LIN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/LIN/history/"
          },
          "stock:WM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/WM/history/"
          },
          "stock:APH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/APH/history/"
          },
          "stock:ODFL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-15",
            "sourceUrl": "https://finance.yahoo.com/quote/ODFL/history/"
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
          "seconds": 48.1
        }
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2026-12-16T02:16:18+00:00",
      "asOf": "2026-12-15",
      "records": 79,
      "metadataWarnings": [
        {
          "symbol": "AAPL",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "MSFT",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "GOOGL",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "AMZN",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "META",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "AVGO",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "NFLX",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ORCL",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "CRM",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ADBE",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "INTU",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ADP",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "V",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "MA",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "SPGI",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "COST",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "WMT",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "PG",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "KO",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "PEP",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "MCD",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "HD",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "JPM",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "BRK-B",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "LLY",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "JNJ",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ABBV",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "UNH",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ISRG",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ABT",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "XOM",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "CVX",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "NEE",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "DUK",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "PM",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "O",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "VZ",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "CAT",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "DE",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "GE",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ETN",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "GEV",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "AMD",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ANET",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "PLTR",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "CRWD",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "APP",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "HOOD",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ALAB",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "TXN",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "QCOM",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "AMAT",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "LRCX",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "NVDA",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "TSM",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "MU",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "LITE",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "TSLA",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "SPCX",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "COHR",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "RDDT",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "VRT",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "CDNS",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "KLAC",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "FTNT",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "NOW",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "MCO",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "MSCI",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "CTAS",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ROP",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "PH",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "FAST",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "CPRT",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ADSK",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "JBL",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "LIN",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "WM",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "APH",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        },
        {
          "symbol": "ODFL",
          "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
        }
      ],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：AAPL priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MSFT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；GOOGL priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；AMZN priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；META priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；AVGO priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；NFLX priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ORCL priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CRM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ADBE priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；INTU priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ADP priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；V priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MA priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；SPGI priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；COST priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；WMT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；PG priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；KO priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；PEP priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MCD priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；HD priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；JPM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；BRK-B priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；LLY priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；JNJ priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ABBV priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；UNH priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ISRG priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ABT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；XOM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CVX priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；NEE priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；DUK priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；PM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；O priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；VZ priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CAT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；DE priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；GE priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ETN priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；GEV priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；AMD priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ANET priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；PLTR priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CRWD priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；APP priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；HOOD priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ALAB priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；TXN priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；QCOM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；AMAT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；LRCX priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；NVDA priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；TSM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MU priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；LITE priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；TSLA priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；SPCX priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；COHR priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；RDDT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；VRT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CDNS priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；KLAC priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；FTNT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；NOW priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MCO priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MSCI priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CTAS priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ROP priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；PH priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；FAST priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CPRT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ADSK priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；JBL priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；LIN priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；WM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；APH priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ODFL priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 27.33
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-16T02:16:18+00:00",
        "asOf": "2026-12-15",
        "records": 79,
        "metadataWarnings": [
          {
            "symbol": "AAPL",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "MSFT",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "GOOGL",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "AMZN",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "META",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "AVGO",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "NFLX",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ORCL",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "CRM",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ADBE",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "INTU",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ADP",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "V",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "MA",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "SPGI",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "COST",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "WMT",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "PG",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "KO",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "PEP",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "MCD",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "HD",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "JPM",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "BRK-B",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "LLY",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "JNJ",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ABBV",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "UNH",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ISRG",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ABT",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "XOM",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "CVX",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "NEE",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "DUK",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "PM",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "O",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "VZ",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "CAT",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "DE",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "GE",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ETN",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "GEV",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "AMD",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ANET",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "PLTR",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "CRWD",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "APP",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "HOOD",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ALAB",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "TXN",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "QCOM",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "AMAT",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "LRCX",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "NVDA",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "TSM",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "MU",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "LITE",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "TSLA",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "SPCX",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "COHR",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "RDDT",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "VRT",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "CDNS",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "KLAC",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "FTNT",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "NOW",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "MCO",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "MSCI",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "CTAS",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ROP",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "PH",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "FAST",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "CPRT",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ADSK",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "JBL",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "LIN",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "WM",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "APH",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          },
          {
            "symbol": "ODFL",
            "message": "priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版"
          }
        ],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：AAPL priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MSFT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；GOOGL priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；AMZN priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；META priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；AVGO priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；NFLX priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ORCL priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CRM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ADBE priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；INTU priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ADP priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；V priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MA priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；SPGI priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；COST priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；WMT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；PG priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；KO priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；PEP priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MCD priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；HD priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；JPM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；BRK-B priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；LLY priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；JNJ priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ABBV priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；UNH priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ISRG priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ABT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；XOM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CVX priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；NEE priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；DUK priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；PM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；O priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；VZ priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CAT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；DE priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；GE priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ETN priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；GEV priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；AMD priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ANET priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；PLTR priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CRWD priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；APP priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；HOOD priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ALAB priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；TXN priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；QCOM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；AMAT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；LRCX priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；NVDA priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；TSM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MU priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；LITE priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；TSLA priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；SPCX priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；COHR priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；RDDT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；VRT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CDNS priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；KLAC priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；FTNT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；NOW priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MCO priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；MSCI priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CTAS priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ROP priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；PH priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；FAST priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；CPRT priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ADSK priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；JBL priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；LIN priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；WM priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；APH priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版；ODFL priceAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；returnAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；riskAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；valuationAsOf 来源返回 2026-12-14，早于已发布的 2026-12-15；保留上一版",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 27.33
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-16T02:18:13+00:00",
      "exitCode": 0,
      "seconds": 0.12,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:13+00:00",
        "exitCode": 0,
        "seconds": 0.12,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-16T02:18:15+00:00",
      "exitCode": 0,
      "seconds": 2.05,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:15+00:00",
        "exitCode": 0,
        "seconds": 2.05,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-16T02:18:15+00:00",
      "exitCode": 0,
      "seconds": 1.8,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:15+00:00",
        "exitCode": 0,
        "seconds": 1.8,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-16T02:18:25+00:00",
      "exitCode": 0,
      "seconds": 3.47,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:25+00:00",
        "exitCode": 0,
        "seconds": 3.47,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-16T02:18:18+00:00",
      "exitCode": 0,
      "seconds": 4.79,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:18+00:00",
        "exitCode": 0,
        "seconds": 4.79,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-16T02:18:21+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 8.15
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:21+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 8.15
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-16T02:15:50+00:00",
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
        "attemptedAt": "2026-12-16T02:15:50+00:00",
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
      "attemptedAt": "2026-12-16T02:18:11+00:00",
      "exitCode": 0,
      "seconds": 1.73,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:11+00:00",
        "exitCode": 0,
        "seconds": 1.73,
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
      "attemptedAt": "2026-12-16T02:18:14+00:00",
      "exitCode": 0,
      "seconds": 1.19,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:14+00:00",
        "exitCode": 0,
        "seconds": 1.19,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-16T02:18:14+00:00",
      "exitCode": 1,
      "seconds": 0.75,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-16T02:18:14+00:00",
        "exitCode": 1,
        "seconds": 0.75,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-16T02:18:26+00:00",
      "exitCode": 0,
      "seconds": 1.0,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:26+00:00",
        "exitCode": 0,
        "seconds": 1.0,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-16T02:18:14+00:00",
      "exitCode": 0,
      "seconds": 0.56,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-16T02:18:14+00:00",
        "exitCode": 0,
        "seconds": 0.56,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-16T02:18:26+00:00"
};
