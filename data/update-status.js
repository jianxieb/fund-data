var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:21:32+00:00",
      "asOf": "2026-12-23",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 70.11
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:21:32+00:00",
        "asOf": "2026-12-23",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 70.11
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:20:41+00:00",
      "exitCode": 0,
      "seconds": 18.97,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:20:41+00:00",
        "exitCode": 0,
        "seconds": 18.97,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-25T01:23:53+00:00",
      "exitCode": 0,
      "seconds": 1.85,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-25T01:23:53+00:00",
        "exitCode": 0,
        "seconds": 1.85,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-25T01:24:07+00:00",
      "exitCode": 0,
      "seconds": 0.67,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-25T01:24:07+00:00",
        "exitCode": 0,
        "seconds": 0.67,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:23:53+00:00",
      "records": 395,
      "asOf": "2026-12-24",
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
        "attemptedAt": "2026-12-25T01:23:53+00:00",
        "records": 395,
        "asOf": "2026-12-24",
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
      "attemptedAt": "2026-12-25T01:23:50+00:00",
      "mode": "online",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "us:SPY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SPY/history/"
        },
        "us:VOO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/VOO/history/"
        },
        "us:IVV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/IVV/history/"
        },
        "us:SSO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SSO/history/"
        },
        "us:UPRO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/UPRO/history/"
        },
        "us:QQQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQ/history/"
        },
        "us:QQQM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQM/history/"
        },
        "us:QLD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/QLD/history/"
        },
        "us:TQQQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/TQQQ/history/"
        },
        "us:VTI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/VTI/history/"
        },
        "us:VXUS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/VXUS/history/"
        },
        "us:SCHG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SCHG/history/"
        },
        "us:QUAL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/QUAL/history/"
        },
        "us:SCHD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SCHD/history/"
        },
        "us:VGT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/VGT/history/"
        },
        "us:XLK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/XLK/history/"
        },
        "us:SOXX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SOXX/history/"
        },
        "us:SMH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SMH/history/"
        },
        "us:USD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/USD/history/"
        },
        "us:SOXL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SOXL/history/"
        },
        "us:QQQI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQI/history/"
        },
        "us:SPYI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SPYI/history/"
        },
        "us:QYLD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/QYLD/history/"
        },
        "us:JEPI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/JEPI/history/"
        },
        "us:JEPQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/JEPQ/history/"
        },
        "us:SPMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SPMO/history/"
        },
        "us:MTUM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/MTUM/history/"
        },
        "us:XMMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/XMMO/history/"
        },
        "us:FDMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/FDMO/history/"
        },
        "us:BOXX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/BOXX/history/"
        },
        "us:SGOV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SGOV/history/"
        },
        "us:SHY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SHY/history/"
        },
        "us:IEI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/IEI/history/"
        },
        "us:IEF": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/IEF/history/"
        },
        "us:TLH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/TLH/history/"
        },
        "us:TLT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/TLT/history/"
        },
        "us:GOVT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/GOVT/history/"
        },
        "us:TIP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/TIP/history/"
        },
        "stock:AAPL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/AAPL/history/"
        },
        "stock:MSFT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/MSFT/history/"
        },
        "stock:GOOGL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/GOOGL/history/"
        },
        "stock:AMZN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/AMZN/history/"
        },
        "stock:META": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
        },
        "stock:AVGO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/AVGO/history/"
        },
        "stock:NFLX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/NFLX/history/"
        },
        "stock:ORCL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ORCL/history/"
        },
        "stock:CRM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/CRM/history/"
        },
        "stock:ADBE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ADBE/history/"
        },
        "stock:INTU": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/INTU/history/"
        },
        "stock:ADP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ADP/history/"
        },
        "stock:V": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/V/history/"
        },
        "stock:MA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/MA/history/"
        },
        "stock:SPGI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SPGI/history/"
        },
        "stock:COST": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/COST/history/"
        },
        "stock:WMT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/WMT/history/"
        },
        "stock:PG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/PG/history/"
        },
        "stock:KO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/KO/history/"
        },
        "stock:PEP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/PEP/history/"
        },
        "stock:MCD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/MCD/history/"
        },
        "stock:HD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/HD/history/"
        },
        "stock:JPM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/JPM/history/"
        },
        "stock:BRK-B": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/BRK-B/history/"
        },
        "stock:LLY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/LLY/history/"
        },
        "stock:JNJ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/JNJ/history/"
        },
        "stock:ABBV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
        },
        "stock:UNH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/UNH/history/"
        },
        "stock:ISRG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ISRG/history/"
        },
        "stock:ABT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ABT/history/"
        },
        "stock:XOM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/XOM/history/"
        },
        "stock:CVX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/CVX/history/"
        },
        "stock:NEE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/NEE/history/"
        },
        "stock:DUK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/DUK/history/"
        },
        "stock:PM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/PM/history/"
        },
        "stock:O": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/O/history/"
        },
        "stock:VZ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/VZ/history/"
        },
        "stock:CAT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/CAT/history/"
        },
        "stock:DE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/DE/history/"
        },
        "stock:GE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/GE/history/"
        },
        "stock:ETN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ETN/history/"
        },
        "stock:GEV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
        },
        "stock:AMD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/AMD/history/"
        },
        "stock:ANET": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
        },
        "stock:PLTR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
        },
        "stock:CRWD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
        },
        "stock:APP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
        },
        "stock:HOOD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
        },
        "stock:ALAB": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
        },
        "stock:TXN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/TXN/history/"
        },
        "stock:QCOM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/QCOM/history/"
        },
        "stock:AMAT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/AMAT/history/"
        },
        "stock:LRCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/LRCX/history/"
        },
        "stock:NVDA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/NVDA/history/"
        },
        "stock:TSM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/TSM/history/"
        },
        "stock:MU": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/MU/history/"
        },
        "stock:LITE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
        },
        "stock:TSLA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/TSLA/history/"
        },
        "stock:SPCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
        },
        "stock:COHR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/COHR/history/"
        },
        "stock:RDDT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
        },
        "stock:VRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
        },
        "stock:CDNS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/CDNS/history/"
        },
        "stock:KLAC": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/KLAC/history/"
        },
        "stock:FTNT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/FTNT/history/"
        },
        "stock:NOW": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
        },
        "stock:MCO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/MCO/history/"
        },
        "stock:MSCI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/MSCI/history/"
        },
        "stock:CTAS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/CTAS/history/"
        },
        "stock:ROP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ROP/history/"
        },
        "stock:PH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/PH/history/"
        },
        "stock:FAST": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/FAST/history/"
        },
        "stock:CPRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/CPRT/history/"
        },
        "stock:ADSK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ADSK/history/"
        },
        "stock:JBL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/JBL/history/"
        },
        "stock:LIN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/LIN/history/"
        },
        "stock:WM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/WM/history/"
        },
        "stock:APH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/APH/history/"
        },
        "stock:ODFL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-24",
          "sourceUrl": "https://finance.yahoo.com/quote/ODFL/history/"
        },
        "fund:001437": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001437.html"
        },
        "fund:519196": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519196.html"
        },
        "fund:001856": {
          "error": "本次历史接口未更新：Remote end closed connection without response",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001856.html"
        },
        "fund:166301": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166301.html"
        },
        "fund:007343": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007343.html"
        },
        "fund:001480": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001480.html"
        },
        "fund:163415": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163415.html"
        },
        "fund:501079": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501079.html"
        },
        "fund:519702": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519702.html"
        },
        "fund:167002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_167002.html"
        },
        "fund:007497": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007497.html"
        },
        "fund:519191": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519191.html"
        },
        "fund:519674": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519674.html"
        },
        "fund:007490": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007490.html"
        },
        "fund:202213": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202213.html"
        },
        "fund:001892": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001892.html"
        },
        "fund:519181": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519181.html"
        },
        "fund:007685": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007685.html"
        },
        "fund:519185": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519185.html"
        },
        "fund:001718": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001718.html"
        },
        "fund:020009": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020009.html"
        },
        "fund:001753": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001753.html"
        },
        "fund:481001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481001.html"
        },
        "fund:519773": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519773.html"
        },
        "fund:202023": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202023.html"
        },
        "fund:001536": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001536.html"
        },
        "fund:519688": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519688.html"
        },
        "fund:001603": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001603.html"
        },
        "fund:165516": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165516.html"
        },
        "fund:519091": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519091.html"
        },
        "fund:001538": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001538.html"
        },
        "fund:481015": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481015.html"
        },
        "fund:519712": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519712.html"
        },
        "fund:001677": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001677.html"
        },
        "fund:007146": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007146.html"
        },
        "fund:519700": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519700.html"
        },
        "fund:519697": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519697.html"
        },
        "fund:007777": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007777.html"
        },
        "fund:210002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210002.html"
        },
        "fund:001667": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001667.html"
        },
        "fund:163804": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163804.html"
        },
        "fund:501075": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501075.html"
        },
        "fund:007353": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007353.html"
        },
        "fund:006879": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006879.html"
        },
        "fund:501070": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501070.html"
        },
        "fund:001801": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001801.html"
        },
        "fund:001694": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001694.html"
        },
        "fund:519909": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519909.html"
        },
        "fund:001808": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001808.html"
        },
        "fund:163406": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163406.html"
        },
        "fund:006868": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006868.html"
        },
        "fund:006158": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006158.html"
        },
        "fund:001581": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001581.html"
        },
        "fund:519727": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519727.html"
        },
        "fund:165531": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165531.html"
        },
        "fund:001702": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001702.html"
        },
        "fund:001650": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001650.html"
        },
        "fund:007460": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007460.html"
        },
        "fund:169104": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169104.html"
        },
        "fund:217021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217021.html"
        },
        "fund:001476": {
          "error": "本次历史接口未更新：Remote end closed connection without response",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001476.html"
        },
        "fund:202001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202001.html"
        },
        "fund:001511": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001511.html"
        },
        "fund:200012": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200012.html"
        },
        "fund:202002": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202002.html"
        },
        "fund:501077": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501077.html"
        },
        "fund:217013": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217013.html"
        },
        "fund:519935": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519935.html"
        },
        "fund:519198": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519198.html"
        },
        "fund:519736": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519736.html"
        },
        "fund:519756": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519756.html"
        },
        "fund:470098": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470098.html"
        },
        "fund:481017": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481017.html"
        },
        "fund:483003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_483003.html"
        },
        "fund:206012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206012.html"
        },
        "fund:007549": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007549.html"
        },
        "fund:519033": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519033.html"
        },
        "fund:001345": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001345.html"
        },
        "fund:001535": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001535.html"
        },
        "fund:001433": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001433.html"
        },
        "fund:001741": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001741.html"
        },
        "fund:001613": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001613.html"
        },
        "fund:001714": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001714.html"
        },
        "fund:001541": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001541.html"
        },
        "fund:519035": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519035.html"
        },
        "fund:001562": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001562.html"
        },
        "fund:001692": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001692.html"
        },
        "fund:165313": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165313.html"
        },
        "fund:519019": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519019.html"
        },
        "fund:001342": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001342.html"
        },
        "fund:001765": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001765.html"
        },
        "fund:519979": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519979.html"
        },
        "fund:519013": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519013.html"
        },
        "fund:001534": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001534.html"
        },
        "fund:180012": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180012.html"
        },
        "fund:180010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180010.html"
        },
        "fund:202011": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202011.html"
        },
        "fund:519668": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519668.html"
        },
        "fund:519929": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519929.html"
        },
        "fund:004848": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004848.html"
        },
        "fund:169101": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169101.html"
        },
        "fund:001815": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001815.html"
        },
        "fund:519975": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519975.html"
        },
        "fund:217010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217010.html"
        },
        "fund:519772": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519772.html"
        },
        "fund:501051": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501051.html"
        },
        "fund:001605": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001605.html"
        },
        "fund:001822": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001822.html"
        },
        "fund:501083": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501083.html"
        },
        "fund:001728": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-18",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001728.html"
        },
        "fund:007137": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007137.html"
        },
        "fund:001703": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001703.html"
        },
        "fund:501054": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501054.html"
        },
        "fund:001858": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001858.html"
        },
        "fund:001558": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001558.html"
        },
        "fund:163803": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163803.html"
        },
        "fund:519679": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519679.html"
        },
        "fund:001875": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001875.html"
        },
        "fund:519018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519018.html"
        },
        "fund:001616": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001616.html"
        },
        "fund:001490": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001490.html"
        },
        "fund:001852": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001852.html"
        },
        "fund:001790": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001790.html"
        },
        "fund:200001": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200001.html"
        },
        "fund:007139": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007139.html"
        },
        "fund:519655": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519655.html"
        },
        "fund:519068": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519068.html"
        },
        "fund:020003": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020003.html"
        },
        "fund:519690": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519690.html"
        },
        "fund:470021": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470021.html"
        },
        "fund:001417": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001417.html"
        },
        "fund:001542": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001542.html"
        },
        "fund:007484": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007484.html"
        },
        "fund:163801": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163801.html"
        },
        "fund:213001": {
          "error": "IncompleteRead(97893 bytes read, 603488 more expected)",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213001.html"
        },
        "fund:001668": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001668.html"
        },
        "fund:501018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501018.html"
        },
        "fund:519696": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519696.html"
        },
        "fund:007431": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007431.html"
        },
        "fund:006748": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006748.html"
        },
        "fund:006729": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006729.html"
        },
        "fund:007300": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007300.html"
        },
        "fund:519677": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519677.html"
        },
        "fund:501025": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501025.html"
        },
        "fund:007873": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007873.html"
        },
        "fund:163116": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163116.html"
        },
        "fund:007664": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007664.html"
        },
        "fund:001426": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001426.html"
        },
        "fund:501057": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501057.html"
        },
        "fund:217016": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217016.html"
        },
        "fund:515880": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515880.html"
        },
        "fund:512190": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512190.html"
        },
        "fund:515000": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515000.html"
        },
        "fund:513880": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513880.html"
        },
        "fund:512220": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512220.html"
        },
        "fund:512770": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512770.html"
        },
        "fund:512090": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512090.html"
        },
        "fund:510630": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510630.html"
        },
        "fund:217024": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217024.html"
        },
        "fund:202107": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202107.html"
        },
        "fund:485111": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485111.html"
        },
        "fund:470018": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470018.html"
        },
        "fund:217023": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217023.html"
        },
        "fund:485107": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485107.html"
        },
        "fund:164703": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164703.html"
        },
        "fund:165509": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165509.html"
        },
        "fund:163819": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163819.html"
        },
        "fund:519030": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519030.html"
        },
        "fund:519726": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519726.html"
        },
        "fund:513310": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513310.html"
        },
        "fund:018993": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018993.html"
        },
        "fund:018504": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018504.html"
        },
        "fund:501312": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501312.html"
        },
        "fund:019071": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019071.html"
        },
        "fund:010115": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010115.html"
        },
        "fund:009049": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009049.html"
        },
        "fund:018442": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018442.html"
        },
        "fund:009707": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009707.html"
        },
        "fund:018177": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018177.html"
        },
        "fund:018300": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018300.html"
        },
        "fund:018611": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018611.html"
        },
        "fund:008988": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008988.html"
        },
        "fund:009931": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009931.html"
        },
        "fund:018294": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018294.html"
        },
        "fund:010761": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010761.html"
        },
        "fund:007872": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007872.html"
        },
        "fund:007305": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007305.html"
        },
        "fund:018194": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018194.html"
        },
        "fund:018124": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018124.html"
        },
        "fund:010391": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010391.html"
        },
        "fund:008980": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008980.html"
        },
        "fund:011144": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_011144.html"
        },
        "fund:018122": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018122.html"
        },
        "fund:009891": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009891.html"
        },
        "fund:009062": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009062.html"
        },
        "fund:501099": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501099.html"
        },
        "fund:009644": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009644.html"
        },
        "fund:009008": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009008.html"
        },
        "fund:510050": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510050.html"
        },
        "fund:512010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512010.html"
        },
        "fund:512170": {
          "error": "本次历史接口未更新：The read operation timed out",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512170.html"
        },
        "fund:512290": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512290.html"
        },
        "fund:512800": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512800.html"
        },
        "fund:512000": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512000.html"
        },
        "fund:515230": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515230.html"
        },
        "fund:516800": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516800.html"
        },
        "fund:515790": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515790.html"
        },
        "fund:515700": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515700.html"
        },
        "fund:516150": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516150.html"
        },
        "fund:512400": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512400.html"
        },
        "fund:515210": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515210.html"
        },
        "fund:512450": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512450.html"
        },
        "fund:515150": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515150.html"
        },
        "fund:512070": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512070.html"
        },
        "fund:007844": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007844.html"
        },
        "fund:008971": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008971.html"
        },
        "fund:009225": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009225.html"
        },
        "fund:009975": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009975.html"
        },
        "fund:012804": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012804.html"
        },
        "fund:012860": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012860.html"
        },
        "fund:018079": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018079.html"
        },
        "fund:018200": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018200.html"
        },
        "fund:018201": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018201.html"
        },
        "fund:018475": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018475.html"
        },
        "fund:018476": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018476.html"
        },
        "fund:018524": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018524.html"
        },
        "fund:018738": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018738.html"
        },
        "fund:018851": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018851.html"
        },
        "fund:018853": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018853.html"
        },
        "fund:018967": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018967.html"
        },
        "fund:019173": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019173.html"
        },
        "fund:019454": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019454.html"
        },
        "fund:019455": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019455.html"
        },
        "fund:019495": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019495.html"
        },
        "fund:019736": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019736.html"
        },
        "fund:019737": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019737.html"
        },
        "fund:020621": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020621.html"
        },
        "fund:020622": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020622.html"
        },
        "fund:020634": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020634.html"
        },
        "fund:020635": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020635.html"
        },
        "fund:020713": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020713.html"
        },
        "fund:020744": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020744.html"
        },
        "fund:020988": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020988.html"
        },
        "fund:020989": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020989.html"
        },
        "fund:021044": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021044.html"
        },
        "fund:021045": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021045.html"
        },
        "fund:021190": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-22",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021190.html"
        },
        "fund:021540": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021540.html"
        },
        "fund:021584": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021584.html"
        },
        "fund:021634": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021634.html"
        },
        "fund:021658": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021658.html"
        },
        "fund:022121": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022121.html"
        },
        "fund:022122": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022122.html"
        },
        "fund:022326": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022326.html"
        },
        "fund:022647": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022647.html"
        },
        "fund:164906": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164906.html"
        },
        "fund:513030": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513030.html"
        },
        "fund:513060": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513060.html"
        },
        "fund:513080": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513080.html"
        },
        "fund:513120": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513120.html"
        },
        "fund:513170": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513170.html"
        },
        "fund:513330": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513330.html"
        },
        "fund:513360": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513360.html"
        },
        "fund:513380": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513380.html"
        },
        "fund:513530": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513530.html"
        },
        "fund:513580": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513580.html"
        },
        "fund:513730": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513730.html"
        },
        "fund:513810": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513810.html"
        },
        "fund:019710": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019710.html"
        },
        "fund:007721": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007721.html"
        },
        "fund:019172": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019172.html"
        },
        "fund:019524": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019524.html"
        },
        "fund:018966": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018966.html"
        },
        "fund:513100": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513100.html"
        },
        "fund:513110": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513110.html"
        },
        "fund:513850": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-23",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513850.html"
        },
        "fund:006611": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006611.html"
        },
        "fund:006682": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006682.html"
        },
        "fund:001556": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001556.html"
        },
        "fund:007044": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007044.html"
        },
        "fund:007275": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007275.html"
        },
        "fund:213010": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213010.html"
        },
        "fund:519100": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519100.html"
        },
        "fund:001879": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001879.html"
        },
        "fund:001420": {
          "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
          "asOf": "2026-12-24",
          "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001420.html"
        }
      },
      "navUpdated": 0,
      "navWarnings": {},
      "returnsUpdated": 287,
      "returnsRetained": {},
      "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-25T01:23:50+00:00",
        "mode": "online",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "us:SPY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SPY/history/"
          },
          "us:VOO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/VOO/history/"
          },
          "us:IVV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/IVV/history/"
          },
          "us:SSO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SSO/history/"
          },
          "us:UPRO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/UPRO/history/"
          },
          "us:QQQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQ/history/"
          },
          "us:QQQM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQM/history/"
          },
          "us:QLD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/QLD/history/"
          },
          "us:TQQQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/TQQQ/history/"
          },
          "us:VTI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/VTI/history/"
          },
          "us:VXUS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/VXUS/history/"
          },
          "us:SCHG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SCHG/history/"
          },
          "us:QUAL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/QUAL/history/"
          },
          "us:SCHD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SCHD/history/"
          },
          "us:VGT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/VGT/history/"
          },
          "us:XLK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/XLK/history/"
          },
          "us:SOXX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SOXX/history/"
          },
          "us:SMH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SMH/history/"
          },
          "us:USD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/USD/history/"
          },
          "us:SOXL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SOXL/history/"
          },
          "us:QQQI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQI/history/"
          },
          "us:SPYI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SPYI/history/"
          },
          "us:QYLD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/QYLD/history/"
          },
          "us:JEPI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/JEPI/history/"
          },
          "us:JEPQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/JEPQ/history/"
          },
          "us:SPMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SPMO/history/"
          },
          "us:MTUM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/MTUM/history/"
          },
          "us:XMMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/XMMO/history/"
          },
          "us:FDMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/FDMO/history/"
          },
          "us:BOXX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/BOXX/history/"
          },
          "us:SGOV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SGOV/history/"
          },
          "us:SHY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SHY/history/"
          },
          "us:IEI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/IEI/history/"
          },
          "us:IEF": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/IEF/history/"
          },
          "us:TLH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/TLH/history/"
          },
          "us:TLT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/TLT/history/"
          },
          "us:GOVT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/GOVT/history/"
          },
          "us:TIP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/TIP/history/"
          },
          "stock:AAPL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/AAPL/history/"
          },
          "stock:MSFT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/MSFT/history/"
          },
          "stock:GOOGL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/GOOGL/history/"
          },
          "stock:AMZN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/AMZN/history/"
          },
          "stock:META": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
          },
          "stock:AVGO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/AVGO/history/"
          },
          "stock:NFLX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/NFLX/history/"
          },
          "stock:ORCL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ORCL/history/"
          },
          "stock:CRM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/CRM/history/"
          },
          "stock:ADBE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ADBE/history/"
          },
          "stock:INTU": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/INTU/history/"
          },
          "stock:ADP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ADP/history/"
          },
          "stock:V": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/V/history/"
          },
          "stock:MA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/MA/history/"
          },
          "stock:SPGI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SPGI/history/"
          },
          "stock:COST": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/COST/history/"
          },
          "stock:WMT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/WMT/history/"
          },
          "stock:PG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/PG/history/"
          },
          "stock:KO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/KO/history/"
          },
          "stock:PEP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/PEP/history/"
          },
          "stock:MCD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/MCD/history/"
          },
          "stock:HD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/HD/history/"
          },
          "stock:JPM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/JPM/history/"
          },
          "stock:BRK-B": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/BRK-B/history/"
          },
          "stock:LLY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/LLY/history/"
          },
          "stock:JNJ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/JNJ/history/"
          },
          "stock:ABBV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
          },
          "stock:UNH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/UNH/history/"
          },
          "stock:ISRG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ISRG/history/"
          },
          "stock:ABT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ABT/history/"
          },
          "stock:XOM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/XOM/history/"
          },
          "stock:CVX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/CVX/history/"
          },
          "stock:NEE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/NEE/history/"
          },
          "stock:DUK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/DUK/history/"
          },
          "stock:PM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/PM/history/"
          },
          "stock:O": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/O/history/"
          },
          "stock:VZ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/VZ/history/"
          },
          "stock:CAT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/CAT/history/"
          },
          "stock:DE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/DE/history/"
          },
          "stock:GE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/GE/history/"
          },
          "stock:ETN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ETN/history/"
          },
          "stock:GEV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
          },
          "stock:AMD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/AMD/history/"
          },
          "stock:ANET": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
          },
          "stock:PLTR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
          },
          "stock:CRWD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
          },
          "stock:APP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
          },
          "stock:HOOD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
          },
          "stock:ALAB": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
          },
          "stock:TXN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/TXN/history/"
          },
          "stock:QCOM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/QCOM/history/"
          },
          "stock:AMAT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/AMAT/history/"
          },
          "stock:LRCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/LRCX/history/"
          },
          "stock:NVDA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/NVDA/history/"
          },
          "stock:TSM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/TSM/history/"
          },
          "stock:MU": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/MU/history/"
          },
          "stock:LITE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
          },
          "stock:TSLA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/TSLA/history/"
          },
          "stock:SPCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
          },
          "stock:COHR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/COHR/history/"
          },
          "stock:RDDT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
          },
          "stock:VRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
          },
          "stock:CDNS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/CDNS/history/"
          },
          "stock:KLAC": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/KLAC/history/"
          },
          "stock:FTNT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/FTNT/history/"
          },
          "stock:NOW": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
          },
          "stock:MCO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/MCO/history/"
          },
          "stock:MSCI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/MSCI/history/"
          },
          "stock:CTAS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/CTAS/history/"
          },
          "stock:ROP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ROP/history/"
          },
          "stock:PH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/PH/history/"
          },
          "stock:FAST": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/FAST/history/"
          },
          "stock:CPRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/CPRT/history/"
          },
          "stock:ADSK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ADSK/history/"
          },
          "stock:JBL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/JBL/history/"
          },
          "stock:LIN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/LIN/history/"
          },
          "stock:WM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/WM/history/"
          },
          "stock:APH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/APH/history/"
          },
          "stock:ODFL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-24",
            "sourceUrl": "https://finance.yahoo.com/quote/ODFL/history/"
          },
          "fund:001437": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001437.html"
          },
          "fund:519196": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519196.html"
          },
          "fund:001856": {
            "error": "本次历史接口未更新：Remote end closed connection without response",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001856.html"
          },
          "fund:166301": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_166301.html"
          },
          "fund:007343": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007343.html"
          },
          "fund:001480": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001480.html"
          },
          "fund:163415": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163415.html"
          },
          "fund:501079": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501079.html"
          },
          "fund:519702": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519702.html"
          },
          "fund:167002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_167002.html"
          },
          "fund:007497": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007497.html"
          },
          "fund:519191": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519191.html"
          },
          "fund:519674": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519674.html"
          },
          "fund:007490": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007490.html"
          },
          "fund:202213": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202213.html"
          },
          "fund:001892": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001892.html"
          },
          "fund:519181": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519181.html"
          },
          "fund:007685": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007685.html"
          },
          "fund:519185": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519185.html"
          },
          "fund:001718": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001718.html"
          },
          "fund:020009": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020009.html"
          },
          "fund:001753": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001753.html"
          },
          "fund:481001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481001.html"
          },
          "fund:519773": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519773.html"
          },
          "fund:202023": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202023.html"
          },
          "fund:001536": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001536.html"
          },
          "fund:519688": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519688.html"
          },
          "fund:001603": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001603.html"
          },
          "fund:165516": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165516.html"
          },
          "fund:519091": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519091.html"
          },
          "fund:001538": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001538.html"
          },
          "fund:481015": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481015.html"
          },
          "fund:519712": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519712.html"
          },
          "fund:001677": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001677.html"
          },
          "fund:007146": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007146.html"
          },
          "fund:519700": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519700.html"
          },
          "fund:519697": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519697.html"
          },
          "fund:007777": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007777.html"
          },
          "fund:210002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_210002.html"
          },
          "fund:001667": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001667.html"
          },
          "fund:163804": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163804.html"
          },
          "fund:501075": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501075.html"
          },
          "fund:007353": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007353.html"
          },
          "fund:006879": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006879.html"
          },
          "fund:501070": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501070.html"
          },
          "fund:001801": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001801.html"
          },
          "fund:001694": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001694.html"
          },
          "fund:519909": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519909.html"
          },
          "fund:001808": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001808.html"
          },
          "fund:163406": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163406.html"
          },
          "fund:006868": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006868.html"
          },
          "fund:006158": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006158.html"
          },
          "fund:001581": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001581.html"
          },
          "fund:519727": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519727.html"
          },
          "fund:165531": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165531.html"
          },
          "fund:001702": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001702.html"
          },
          "fund:001650": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001650.html"
          },
          "fund:007460": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007460.html"
          },
          "fund:169104": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169104.html"
          },
          "fund:217021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217021.html"
          },
          "fund:001476": {
            "error": "本次历史接口未更新：Remote end closed connection without response",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001476.html"
          },
          "fund:202001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202001.html"
          },
          "fund:001511": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001511.html"
          },
          "fund:200012": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200012.html"
          },
          "fund:202002": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202002.html"
          },
          "fund:501077": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501077.html"
          },
          "fund:217013": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217013.html"
          },
          "fund:519935": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519935.html"
          },
          "fund:519198": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519198.html"
          },
          "fund:519736": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519736.html"
          },
          "fund:519756": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519756.html"
          },
          "fund:470098": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470098.html"
          },
          "fund:481017": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_481017.html"
          },
          "fund:483003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_483003.html"
          },
          "fund:206012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_206012.html"
          },
          "fund:007549": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007549.html"
          },
          "fund:519033": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519033.html"
          },
          "fund:001345": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001345.html"
          },
          "fund:001535": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001535.html"
          },
          "fund:001433": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001433.html"
          },
          "fund:001741": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001741.html"
          },
          "fund:001613": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001613.html"
          },
          "fund:001714": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001714.html"
          },
          "fund:001541": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001541.html"
          },
          "fund:519035": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519035.html"
          },
          "fund:001562": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001562.html"
          },
          "fund:001692": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001692.html"
          },
          "fund:165313": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165313.html"
          },
          "fund:519019": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519019.html"
          },
          "fund:001342": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001342.html"
          },
          "fund:001765": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001765.html"
          },
          "fund:519979": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519979.html"
          },
          "fund:519013": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519013.html"
          },
          "fund:001534": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001534.html"
          },
          "fund:180012": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180012.html"
          },
          "fund:180010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_180010.html"
          },
          "fund:202011": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202011.html"
          },
          "fund:519668": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519668.html"
          },
          "fund:519929": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519929.html"
          },
          "fund:004848": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_004848.html"
          },
          "fund:169101": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_169101.html"
          },
          "fund:001815": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001815.html"
          },
          "fund:519975": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519975.html"
          },
          "fund:217010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217010.html"
          },
          "fund:519772": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519772.html"
          },
          "fund:501051": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501051.html"
          },
          "fund:001605": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001605.html"
          },
          "fund:001822": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001822.html"
          },
          "fund:501083": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501083.html"
          },
          "fund:001728": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-18",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001728.html"
          },
          "fund:007137": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007137.html"
          },
          "fund:001703": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001703.html"
          },
          "fund:501054": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501054.html"
          },
          "fund:001858": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001858.html"
          },
          "fund:001558": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001558.html"
          },
          "fund:163803": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163803.html"
          },
          "fund:519679": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519679.html"
          },
          "fund:001875": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001875.html"
          },
          "fund:519018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519018.html"
          },
          "fund:001616": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001616.html"
          },
          "fund:001490": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001490.html"
          },
          "fund:001852": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001852.html"
          },
          "fund:001790": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001790.html"
          },
          "fund:200001": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_200001.html"
          },
          "fund:007139": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007139.html"
          },
          "fund:519655": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519655.html"
          },
          "fund:519068": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519068.html"
          },
          "fund:020003": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020003.html"
          },
          "fund:519690": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519690.html"
          },
          "fund:470021": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470021.html"
          },
          "fund:001417": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001417.html"
          },
          "fund:001542": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001542.html"
          },
          "fund:007484": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007484.html"
          },
          "fund:163801": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163801.html"
          },
          "fund:213001": {
            "error": "IncompleteRead(97893 bytes read, 603488 more expected)",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213001.html"
          },
          "fund:001668": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001668.html"
          },
          "fund:501018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501018.html"
          },
          "fund:519696": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519696.html"
          },
          "fund:007431": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007431.html"
          },
          "fund:006748": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006748.html"
          },
          "fund:006729": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006729.html"
          },
          "fund:007300": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007300.html"
          },
          "fund:519677": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519677.html"
          },
          "fund:501025": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501025.html"
          },
          "fund:007873": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007873.html"
          },
          "fund:163116": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163116.html"
          },
          "fund:007664": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007664.html"
          },
          "fund:001426": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001426.html"
          },
          "fund:501057": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501057.html"
          },
          "fund:217016": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217016.html"
          },
          "fund:515880": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515880.html"
          },
          "fund:512190": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512190.html"
          },
          "fund:515000": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515000.html"
          },
          "fund:513880": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513880.html"
          },
          "fund:512220": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512220.html"
          },
          "fund:512770": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512770.html"
          },
          "fund:512090": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512090.html"
          },
          "fund:510630": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510630.html"
          },
          "fund:217024": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217024.html"
          },
          "fund:202107": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_202107.html"
          },
          "fund:485111": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485111.html"
          },
          "fund:470018": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_470018.html"
          },
          "fund:217023": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_217023.html"
          },
          "fund:485107": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_485107.html"
          },
          "fund:164703": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164703.html"
          },
          "fund:165509": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_165509.html"
          },
          "fund:163819": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_163819.html"
          },
          "fund:519030": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519030.html"
          },
          "fund:519726": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519726.html"
          },
          "fund:513310": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513310.html"
          },
          "fund:018993": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018993.html"
          },
          "fund:018504": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018504.html"
          },
          "fund:501312": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501312.html"
          },
          "fund:019071": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019071.html"
          },
          "fund:010115": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010115.html"
          },
          "fund:009049": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009049.html"
          },
          "fund:018442": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018442.html"
          },
          "fund:009707": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009707.html"
          },
          "fund:018177": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018177.html"
          },
          "fund:018300": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018300.html"
          },
          "fund:018611": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018611.html"
          },
          "fund:008988": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008988.html"
          },
          "fund:009931": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009931.html"
          },
          "fund:018294": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018294.html"
          },
          "fund:010761": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010761.html"
          },
          "fund:007872": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007872.html"
          },
          "fund:007305": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007305.html"
          },
          "fund:018194": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018194.html"
          },
          "fund:018124": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018124.html"
          },
          "fund:010391": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_010391.html"
          },
          "fund:008980": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008980.html"
          },
          "fund:011144": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_011144.html"
          },
          "fund:018122": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018122.html"
          },
          "fund:009891": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009891.html"
          },
          "fund:009062": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009062.html"
          },
          "fund:501099": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_501099.html"
          },
          "fund:009644": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009644.html"
          },
          "fund:009008": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009008.html"
          },
          "fund:510050": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_510050.html"
          },
          "fund:512010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512010.html"
          },
          "fund:512170": {
            "error": "本次历史接口未更新：The read operation timed out",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512170.html"
          },
          "fund:512290": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512290.html"
          },
          "fund:512800": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512800.html"
          },
          "fund:512000": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512000.html"
          },
          "fund:515230": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515230.html"
          },
          "fund:516800": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516800.html"
          },
          "fund:515790": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515790.html"
          },
          "fund:515700": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515700.html"
          },
          "fund:516150": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_516150.html"
          },
          "fund:512400": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512400.html"
          },
          "fund:515210": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515210.html"
          },
          "fund:512450": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512450.html"
          },
          "fund:515150": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_515150.html"
          },
          "fund:512070": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_512070.html"
          },
          "fund:007844": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007844.html"
          },
          "fund:008971": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_008971.html"
          },
          "fund:009225": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009225.html"
          },
          "fund:009975": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_009975.html"
          },
          "fund:012804": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012804.html"
          },
          "fund:012860": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_012860.html"
          },
          "fund:018079": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018079.html"
          },
          "fund:018200": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018200.html"
          },
          "fund:018201": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018201.html"
          },
          "fund:018475": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018475.html"
          },
          "fund:018476": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018476.html"
          },
          "fund:018524": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018524.html"
          },
          "fund:018738": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018738.html"
          },
          "fund:018851": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018851.html"
          },
          "fund:018853": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018853.html"
          },
          "fund:018967": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018967.html"
          },
          "fund:019173": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019173.html"
          },
          "fund:019454": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019454.html"
          },
          "fund:019455": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019455.html"
          },
          "fund:019495": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019495.html"
          },
          "fund:019736": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019736.html"
          },
          "fund:019737": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019737.html"
          },
          "fund:020621": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020621.html"
          },
          "fund:020622": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020622.html"
          },
          "fund:020634": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020634.html"
          },
          "fund:020635": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020635.html"
          },
          "fund:020713": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020713.html"
          },
          "fund:020744": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020744.html"
          },
          "fund:020988": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020988.html"
          },
          "fund:020989": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_020989.html"
          },
          "fund:021044": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021044.html"
          },
          "fund:021045": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021045.html"
          },
          "fund:021190": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-22",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021190.html"
          },
          "fund:021540": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021540.html"
          },
          "fund:021584": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021584.html"
          },
          "fund:021634": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021634.html"
          },
          "fund:021658": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_021658.html"
          },
          "fund:022121": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022121.html"
          },
          "fund:022122": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022122.html"
          },
          "fund:022326": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022326.html"
          },
          "fund:022647": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_022647.html"
          },
          "fund:164906": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_164906.html"
          },
          "fund:513030": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513030.html"
          },
          "fund:513060": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513060.html"
          },
          "fund:513080": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513080.html"
          },
          "fund:513120": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513120.html"
          },
          "fund:513170": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513170.html"
          },
          "fund:513330": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513330.html"
          },
          "fund:513360": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513360.html"
          },
          "fund:513380": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513380.html"
          },
          "fund:513530": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513530.html"
          },
          "fund:513580": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513580.html"
          },
          "fund:513730": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513730.html"
          },
          "fund:513810": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513810.html"
          },
          "fund:019710": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019710.html"
          },
          "fund:007721": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007721.html"
          },
          "fund:019172": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019172.html"
          },
          "fund:019524": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_019524.html"
          },
          "fund:018966": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_018966.html"
          },
          "fund:513100": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513100.html"
          },
          "fund:513110": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513110.html"
          },
          "fund:513850": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-23",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_513850.html"
          },
          "fund:006611": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006611.html"
          },
          "fund:006682": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_006682.html"
          },
          "fund:001556": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001556.html"
          },
          "fund:007044": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007044.html"
          },
          "fund:007275": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_007275.html"
          },
          "fund:213010": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_213010.html"
          },
          "fund:519100": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_519100.html"
          },
          "fund:001879": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001879.html"
          },
          "fund:001420": {
            "error": "本次历史接口未更新：HTTP Error 403: Forbidden",
            "asOf": "2026-12-24",
            "sourceUrl": "https://fundf10.eastmoney.com/jjjz_001420.html"
          }
        },
        "navUpdated": 0,
        "navWarnings": {},
        "returnsUpdated": 287,
        "returnsRetained": {},
        "message": "逐标的保存已验证历史；失败项保留原日期，收益与净值按同一份历史同步。"
      }
    },
    "overseas_stocks": {
      "status": "partial",
      "attemptedAt": "2026-12-25T01:20:49+00:00",
      "asOf": "2026-12-24",
      "records": 79,
      "metadataWarnings": [
        {
          "symbol": "AAPL",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "MSFT",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "GOOGL",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "AMZN",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "META",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "AVGO",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "NFLX",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ORCL",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "CRM",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ADBE",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "INTU",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ADP",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "V",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "MA",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "SPGI",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "COST",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "WMT",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "PG",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "KO",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "PEP",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "MCD",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "HD",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "JPM",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "BRK-B",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "LLY",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "JNJ",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ABBV",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "UNH",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ISRG",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ABT",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "XOM",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "CVX",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "NEE",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "DUK",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "PM",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "O",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "VZ",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "CAT",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "DE",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "GE",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ETN",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "GEV",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "AMD",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ANET",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "PLTR",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "CRWD",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "APP",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "HOOD",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ALAB",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "TXN",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "QCOM",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "AMAT",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "LRCX",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "NVDA",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "TSM",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "MU",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "LITE",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "TSLA",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "SPCX",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "COHR",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "RDDT",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "VRT",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "CDNS",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "KLAC",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "FTNT",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "NOW",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "MCO",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "MSCI",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "CTAS",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ROP",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "PH",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "FAST",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "CPRT",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ADSK",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "JBL",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "LIN",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "WM",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "APH",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        },
        {
          "symbol": "ODFL",
          "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
        }
      ],
      "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：AAPL priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MSFT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；GOOGL priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；AMZN priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；META priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；AVGO priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；NFLX priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ORCL priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CRM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ADBE priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；INTU priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ADP priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；V priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MA priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；SPGI priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；COST priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；WMT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；PG priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；KO priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；PEP priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MCD priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；HD priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；JPM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；BRK-B priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；LLY priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；JNJ priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ABBV priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；UNH priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ISRG priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ABT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；XOM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CVX priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；NEE priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；DUK priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；PM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；O priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；VZ priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CAT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；DE priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；GE priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ETN priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；GEV priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；AMD priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ANET priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；PLTR priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CRWD priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；APP priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；HOOD priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ALAB priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；TXN priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；QCOM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；AMAT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；LRCX priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；NVDA priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；TSM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MU priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；LITE priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；TSLA priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；SPCX priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；COHR priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；RDDT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；VRT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CDNS priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；KLAC priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；FTNT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；NOW priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MCO priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MSCI priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CTAS priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ROP priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；PH priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；FAST priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CPRT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ADSK priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；JBL priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；LIN priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；WM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；APH priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ODFL priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 27.16
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-25T01:20:49+00:00",
        "asOf": "2026-12-24",
        "records": 79,
        "metadataWarnings": [
          {
            "symbol": "AAPL",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "MSFT",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "GOOGL",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "AMZN",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "META",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "AVGO",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "NFLX",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ORCL",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "CRM",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ADBE",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "INTU",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ADP",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "V",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "MA",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "SPGI",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "COST",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "WMT",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "PG",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "KO",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "PEP",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "MCD",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "HD",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "JPM",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "BRK-B",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "LLY",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "JNJ",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ABBV",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "UNH",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ISRG",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ABT",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "XOM",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "CVX",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "NEE",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "DUK",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "PM",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "O",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "VZ",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "CAT",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "DE",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "GE",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ETN",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "GEV",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "AMD",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ANET",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "PLTR",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "CRWD",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "APP",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "HOOD",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ALAB",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "TXN",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "QCOM",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "AMAT",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "LRCX",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "NVDA",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "TSM",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "MU",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "LITE",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "TSLA",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "SPCX",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "COHR",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "RDDT",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "VRT",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "CDNS",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "KLAC",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "FTNT",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "NOW",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "MCO",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "MSCI",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "CTAS",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ROP",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "PH",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "FAST",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "CPRT",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ADSK",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "JBL",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "LIN",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "WM",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "APH",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          },
          {
            "symbol": "ODFL",
            "message": "priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版"
          }
        ],
        "message": "发行人、股票类型、币种及上市历史已核对；财报与估值分别标注日期。待补财报：AAPL priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MSFT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；GOOGL priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；AMZN priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；META priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；AVGO priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；NFLX priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ORCL priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CRM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ADBE priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；INTU priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ADP priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；V priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MA priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；SPGI priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；COST priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；WMT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；PG priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；KO priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；PEP priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MCD priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；HD priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；JPM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；BRK-B priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；LLY priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；JNJ priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ABBV priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；UNH priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ISRG priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ABT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；XOM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CVX priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；NEE priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；DUK priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；PM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；O priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；VZ priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CAT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；DE priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；GE priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ETN priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；GEV priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；AMD priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ANET priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；PLTR priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CRWD priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；APP priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；HOOD priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ALAB priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；TXN priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；QCOM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；AMAT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；LRCX priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；NVDA priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；TSM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MU priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；LITE priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；TSLA priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；SPCX priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；COHR priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；RDDT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；VRT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CDNS priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；KLAC priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；FTNT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；NOW priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MCO priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；MSCI priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CTAS priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ROP priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；PH priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；FAST priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；CPRT priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ADSK priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；JBL priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；LIN priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；WM priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；APH priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版；ODFL priceAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；returnAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；riskAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；valuationAsOf 来源返回 2026-12-23，早于已发布的 2026-12-24；保留上一版",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 27.16
        }
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:23:54+00:00",
      "exitCode": 0,
      "seconds": 0.12,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:23:54+00:00",
        "exitCode": 0,
        "seconds": 0.12,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:23:57+00:00",
      "exitCode": 0,
      "seconds": 2.21,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:23:57+00:00",
        "exitCode": 0,
        "seconds": 2.21,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:23:56+00:00",
      "exitCode": 0,
      "seconds": 1.87,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:23:56+00:00",
        "exitCode": 0,
        "seconds": 1.87,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:24:06+00:00",
      "exitCode": 0,
      "seconds": 3.34,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:24:06+00:00",
        "exitCode": 0,
        "seconds": 3.34,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:23:59+00:00",
      "exitCode": 0,
      "seconds": 5.1,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:23:59+00:00",
        "exitCode": 0,
        "seconds": 5.1,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:24:02+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 7.93
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:24:02+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 7.93
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-25T01:20:22+00:00",
      "mode": "online",
      "records": 1085,
      "requested": 1690,
      "failures": {
        "000970": "could not convert string to float: '--'",
        "001342": "HTTP Error 403: Forbidden",
        "001345": "HTTP Error 403: Forbidden",
        "001366": "HTTP Error 403: Forbidden",
        "001370": "HTTP Error 403: Forbidden",
        "001373": "HTTP Error 403: Forbidden",
        "001382": "HTTP Error 403: Forbidden",
        "001396": "HTTP Error 403: Forbidden",
        "001397": "HTTP Error 403: Forbidden",
        "001404": "HTTP Error 403: Forbidden",
        "001410": "HTTP Error 403: Forbidden",
        "001411": "HTTP Error 403: Forbidden",
        "001417": "HTTP Error 403: Forbidden",
        "001420": "HTTP Error 403: Forbidden",
        "001426": "HTTP Error 403: Forbidden",
        "001433": "HTTP Error 403: Forbidden",
        "001437": "HTTP Error 403: Forbidden",
        "001445": "HTTP Error 403: Forbidden",
        "001471": "HTTP Error 403: Forbidden",
        "001473": "HTTP Error 403: Forbidden",
        "001475": "HTTP Error 403: Forbidden",
        "001476": "HTTP Error 403: Forbidden",
        "001480": "HTTP Error 403: Forbidden",
        "001487": "HTTP Error 403: Forbidden",
        "001490": "HTTP Error 403: Forbidden",
        "001496": "HTTP Error 403: Forbidden",
        "001500": "HTTP Error 403: Forbidden",
        "001508": "HTTP Error 403: Forbidden",
        "001511": "HTTP Error 403: Forbidden",
        "001513": "HTTP Error 403: Forbidden",
        "001528": "HTTP Error 403: Forbidden",
        "001532": "HTTP Error 403: Forbidden",
        "001534": "HTTP Error 403: Forbidden",
        "001535": "HTTP Error 403: Forbidden",
        "001536": "HTTP Error 403: Forbidden",
        "001538": "HTTP Error 403: Forbidden",
        "001541": "HTTP Error 403: Forbidden",
        "001542": "HTTP Error 403: Forbidden",
        "001556": "HTTP Error 403: Forbidden",
        "001558": "HTTP Error 403: Forbidden",
        "001562": "HTTP Error 403: Forbidden",
        "001564": "HTTP Error 403: Forbidden",
        "001576": "HTTP Error 403: Forbidden",
        "001577": "HTTP Error 403: Forbidden",
        "001581": "HTTP Error 403: Forbidden",
        "001603": "HTTP Error 403: Forbidden",
        "001605": "HTTP Error 403: Forbidden",
        "001606": "HTTP Error 403: Forbidden",
        "001613": "HTTP Error 403: Forbidden",
        "001616": "HTTP Error 403: Forbidden",
        "001617": "HTTP Error 403: Forbidden",
        "001637": "HTTP Error 403: Forbidden",
        "001650": "HTTP Error 403: Forbidden",
        "001651": "HTTP Error 403: Forbidden",
        "001656": "HTTP Error 403: Forbidden",
        "001664": "HTTP Error 403: Forbidden",
        "001667": "HTTP Error 403: Forbidden",
        "001668": "HTTP Error 403: Forbidden",
        "001672": "HTTP Error 403: Forbidden",
        "001677": "HTTP Error 403: Forbidden",
        "001678": "HTTP Error 403: Forbidden",
        "001692": "HTTP Error 403: Forbidden",
        "001694": "HTTP Error 403: Forbidden",
        "001702": "HTTP Error 403: Forbidden",
        "001703": "HTTP Error 403: Forbidden",
        "001704": "HTTP Error 403: Forbidden",
        "001705": "HTTP Error 403: Forbidden",
        "001712": "HTTP Error 403: Forbidden",
        "001714": "HTTP Error 403: Forbidden",
        "001717": "HTTP Error 403: Forbidden",
        "001718": "HTTP Error 403: Forbidden",
        "001723": "HTTP Error 403: Forbidden",
        "001725": "HTTP Error 403: Forbidden",
        "001728": "HTTP Error 403: Forbidden",
        "001736": "HTTP Error 403: Forbidden",
        "001740": "HTTP Error 403: Forbidden",
        "001741": "HTTP Error 403: Forbidden",
        "001743": "HTTP Error 403: Forbidden",
        "001749": "HTTP Error 403: Forbidden",
        "001751": "HTTP Error 403: Forbidden",
        "001753": "HTTP Error 403: Forbidden",
        "001759": "HTTP Error 403: Forbidden",
        "001765": "HTTP Error 403: Forbidden",
        "001790": "HTTP Error 403: Forbidden",
        "001801": "HTTP Error 403: Forbidden",
        "001808": "HTTP Error 403: Forbidden",
        "001810": "HTTP Error 403: Forbidden",
        "001811": "HTTP Error 403: Forbidden",
        "001815": "HTTP Error 403: Forbidden",
        "001822": "HTTP Error 403: Forbidden",
        "001832": "HTTP Error 403: Forbidden",
        "001852": "HTTP Error 403: Forbidden",
        "001856": "HTTP Error 403: Forbidden",
        "001858": "HTTP Error 403: Forbidden",
        "001862": "HTTP Error 403: Forbidden",
        "001875": "HTTP Error 403: Forbidden",
        "001878": "HTTP Error 403: Forbidden",
        "001879": "HTTP Error 403: Forbidden",
        "001892": "HTTP Error 403: Forbidden",
        "001898": "HTTP Error 403: Forbidden",
        "001915": "HTTP Error 403: Forbidden",
        "002924": "could not convert string to float: '--'",
        "004848": "could not convert string to float: '--'",
        "006111": "could not convert string to float: '--'",
        "006158": "could not convert string to float: '--'",
        "006611": "HTTP Error 403: Forbidden",
        "006624": "HTTP Error 403: Forbidden",
        "006648": "HTTP Error 403: Forbidden",
        "006682": "HTTP Error 403: Forbidden",
        "006729": "HTTP Error 403: Forbidden",
        "006748": "HTTP Error 403: Forbidden",
        "006751": "HTTP Error 403: Forbidden",
        "006769": "HTTP Error 403: Forbidden",
        "006796": "HTTP Error 403: Forbidden",
        "006809": "HTTP Error 403: Forbidden",
        "006868": "HTTP Error 403: Forbidden",
        "006879": "HTTP Error 403: Forbidden",
        "006881": "HTTP Error 403: Forbidden",
        "006887": "HTTP Error 403: Forbidden",
        "006904": "HTTP Error 403: Forbidden",
        "006909": "HTTP Error 403: Forbidden",
        "006921": "HTTP Error 403: Forbidden",
        "006976": "HTTP Error 403: Forbidden",
        "007028": "HTTP Error 403: Forbidden",
        "007044": "HTTP Error 403: Forbidden",
        "007119": "HTTP Error 403: Forbidden",
        "007126": "HTTP Error 403: Forbidden",
        "007137": "HTTP Error 403: Forbidden",
        "007139": "HTTP Error 403: Forbidden",
        "007146": "HTTP Error 403: Forbidden",
        "007271": "HTTP Error 403: Forbidden",
        "007275": "HTTP Error 403: Forbidden",
        "007280": "HTTP Error 403: Forbidden",
        "007300": "HTTP Error 403: Forbidden",
        "007305": "HTTP Error 403: Forbidden",
        "007340": "HTTP Error 403: Forbidden",
        "007343": "HTTP Error 403: Forbidden",
        "007345": "HTTP Error 403: Forbidden",
        "007346": "HTTP Error 403: Forbidden",
        "007349": "HTTP Error 403: Forbidden",
        "007353": "HTTP Error 403: Forbidden",
        "007355": "HTTP Error 403: Forbidden",
        "007431": "HTTP Error 403: Forbidden",
        "007449": "HTTP Error 403: Forbidden",
        "007460": "HTTP Error 403: Forbidden",
        "007466": "HTTP Error 403: Forbidden",
        "007470": "HTTP Error 403: Forbidden",
        "007474": "HTTP Error 403: Forbidden",
        "007484": "HTTP Error 403: Forbidden",
        "007490": "HTTP Error 403: Forbidden",
        "007497": "HTTP Error 403: Forbidden",
        "007549": "HTTP Error 403: Forbidden",
        "007593": "HTTP Error 403: Forbidden",
        "007639": "HTTP Error 403: Forbidden",
        "007664": "HTTP Error 403: Forbidden",
        "007685": "HTTP Error 403: Forbidden",
        "007721": "HTTP Error 403: Forbidden",
        "007737": "HTTP Error 403: Forbidden",
        "007751": "HTTP Error 403: Forbidden",
        "007777": "HTTP Error 403: Forbidden",
        "007817": "HTTP Error 403: Forbidden",
        "007844": "HTTP Error 403: Forbidden",
        "007872": "HTTP Error 403: Forbidden",
        "007873": "HTTP Error 403: Forbidden",
        "007937": "HTTP Error 403: Forbidden",
        "008009": "HTTP Error 403: Forbidden",
        "008253": "HTTP Error 403: Forbidden",
        "008326": "HTTP Error 403: Forbidden",
        "008401": "HTTP Error 403: Forbidden",
        "008528": "HTTP Error 403: Forbidden",
        "008657": "HTTP Error 403: Forbidden",
        "008706": "HTTP Error 403: Forbidden",
        "008971": "HTTP Error 403: Forbidden",
        "008980": "HTTP Error 403: Forbidden",
        "008988": "HTTP Error 403: Forbidden",
        "009008": "HTTP Error 403: Forbidden",
        "009049": "HTTP Error 403: Forbidden",
        "009062": "HTTP Error 403: Forbidden",
        "009108": "HTTP Error 403: Forbidden",
        "009189": "HTTP Error 403: Forbidden",
        "009225": "HTTP Error 403: Forbidden",
        "009226": "HTTP Error 403: Forbidden",
        "009644": "HTTP Error 403: Forbidden",
        "009707": "HTTP Error 403: Forbidden",
        "009891": "HTTP Error 403: Forbidden",
        "009931": "HTTP Error 403: Forbidden",
        "009975": "HTTP Error 403: Forbidden",
        "010115": "HTTP Error 403: Forbidden",
        "010391": "HTTP Error 403: Forbidden",
        "010761": "HTTP Error 403: Forbidden",
        "010789": "HTTP Error 403: Forbidden",
        "011144": "HTTP Error 403: Forbidden",
        "011369": "HTTP Error 403: Forbidden",
        "011891": "HTTP Error 403: Forbidden",
        "012348": "HTTP Error 403: Forbidden",
        "012349": "HTTP Error 403: Forbidden",
        "012570": "HTTP Error 403: Forbidden",
        "012571": "HTTP Error 403: Forbidden",
        "012752": "HTTP Error 403: Forbidden",
        "012804": "HTTP Error 403: Forbidden",
        "012805": "HTTP Error 403: Forbidden",
        "012860": "HTTP Error 403: Forbidden",
        "012864": "HTTP Error 403: Forbidden",
        "012866": "HTTP Error 403: Forbidden",
        "012868": "HTTP Error 403: Forbidden",
        "018078": "HTTP Error 403: Forbidden",
        "018079": "HTTP Error 403: Forbidden",
        "018122": "HTTP Error 403: Forbidden",
        "018124": "HTTP Error 403: Forbidden",
        "018167": "HTTP Error 403: Forbidden",
        "018177": "HTTP Error 403: Forbidden",
        "018194": "HTTP Error 403: Forbidden",
        "018200": "HTTP Error 403: Forbidden",
        "018201": "HTTP Error 403: Forbidden",
        "018287": "HTTP Error 403: Forbidden",
        "018294": "HTTP Error 403: Forbidden",
        "018300": "HTTP Error 403: Forbidden",
        "018325": "HTTP Error 403: Forbidden",
        "018411": "HTTP Error 403: Forbidden",
        "018432": "HTTP Error 403: Forbidden",
        "018433": "HTTP Error 403: Forbidden",
        "018442": "HTTP Error 403: Forbidden",
        "018475": "HTTP Error 403: Forbidden",
        "018476": "HTTP Error 403: Forbidden",
        "018504": "HTTP Error 403: Forbidden",
        "018523": "HTTP Error 403: Forbidden",
        "018524": "HTTP Error 403: Forbidden",
        "018577": "HTTP Error 403: Forbidden",
        "018578": "HTTP Error 403: Forbidden",
        "018611": "HTTP Error 403: Forbidden",
        "018738": "HTTP Error 403: Forbidden",
        "018851": "HTTP Error 403: Forbidden",
        "018853": "HTTP Error 403: Forbidden",
        "018868": "HTTP Error 403: Forbidden",
        "018876": "HTTP Error 403: Forbidden",
        "018966": "HTTP Error 403: Forbidden",
        "018967": "HTTP Error 403: Forbidden",
        "018993": "HTTP Error 403: Forbidden",
        "019071": "HTTP Error 403: Forbidden",
        "019102": "HTTP Error 403: Forbidden",
        "019103": "HTTP Error 403: Forbidden",
        "019118": "HTTP Error 403: Forbidden",
        "019172": "HTTP Error 403: Forbidden",
        "019173": "HTTP Error 403: Forbidden",
        "019228": "HTTP Error 403: Forbidden",
        "019305": "HTTP Error 403: Forbidden",
        "019441": "HTTP Error 403: Forbidden",
        "019442": "HTTP Error 403: Forbidden",
        "019454": "HTTP Error 403: Forbidden",
        "019455": "HTTP Error 403: Forbidden",
        "019495": "HTTP Error 403: Forbidden",
        "019524": "HTTP Error 403: Forbidden",
        "019525": "HTTP Error 403: Forbidden",
        "019547": "HTTP Error 403: Forbidden",
        "019548": "HTTP Error 403: Forbidden",
        "019670": "HTTP Error 403: Forbidden",
        "019671": "HTTP Error 403: Forbidden",
        "019710": "HTTP Error 403: Forbidden",
        "019736": "HTTP Error 403: Forbidden",
        "019737": "HTTP Error 403: Forbidden",
        "019936": "HTTP Error 403: Forbidden",
        "019937": "HTTP Error 403: Forbidden",
        "020003": "HTTP Error 403: Forbidden",
        "020005": "HTTP Error 403: Forbidden",
        "020009": "HTTP Error 403: Forbidden",
        "020010": "HTTP Error 403: Forbidden",
        "020015": "HTTP Error 403: Forbidden",
        "020018": "HTTP Error 403: Forbidden",
        "020023": "HTTP Error 403: Forbidden",
        "020515": "HTTP Error 403: Forbidden",
        "020516": "HTTP Error 403: Forbidden",
        "020621": "HTTP Error 403: Forbidden",
        "020622": "HTTP Error 403: Forbidden",
        "020634": "HTTP Error 403: Forbidden",
        "020635": "HTTP Error 403: Forbidden",
        "020712": "HTTP Error 403: Forbidden",
        "020713": "HTTP Error 403: Forbidden",
        "020743": "HTTP Error 403: Forbidden",
        "020744": "HTTP Error 403: Forbidden",
        "020988": "HTTP Error 403: Forbidden",
        "020989": "HTTP Error 403: Forbidden",
        "021000": "HTTP Error 403: Forbidden",
        "021044": "HTTP Error 403: Forbidden",
        "021045": "HTTP Error 403: Forbidden",
        "021053": "HTTP Error 403: Forbidden",
        "021189": "HTTP Error 403: Forbidden",
        "021190": "HTTP Error 403: Forbidden",
        "021539": "HTTP Error 403: Forbidden",
        "021540": "HTTP Error 403: Forbidden",
        "021583": "HTTP Error 403: Forbidden",
        "021584": "HTTP Error 403: Forbidden",
        "021633": "HTTP Error 403: Forbidden",
        "021634": "HTTP Error 403: Forbidden",
        "021658": "HTTP Error 403: Forbidden",
        "021659": "HTTP Error 403: Forbidden",
        "021773": "HTTP Error 403: Forbidden",
        "021778": "HTTP Error 403: Forbidden",
        "021838": "HTTP Error 403: Forbidden",
        "022005": "HTTP Error 403: Forbidden",
        "022121": "HTTP Error 403: Forbidden",
        "022122": "HTTP Error 403: Forbidden",
        "022325": "HTTP Error 403: Forbidden",
        "022326": "HTTP Error 403: Forbidden",
        "022525": "HTTP Error 403: Forbidden",
        "022647": "HTTP Error 403: Forbidden",
        "163116": "HTTP Error 403: Forbidden",
        "163302": "HTTP Error 403: Forbidden",
        "163402": "HTTP Error 403: Forbidden",
        "163406": "HTTP Error 403: Forbidden",
        "163407": "HTTP Error 403: Forbidden",
        "163411": "HTTP Error 403: Forbidden",
        "163412": "HTTP Error 403: Forbidden",
        "163415": "HTTP Error 403: Forbidden",
        "163417": "HTTP Error 403: Forbidden",
        "163801": "HTTP Error 403: Forbidden",
        "163803": "HTTP Error 403: Forbidden",
        "163804": "HTTP Error 403: Forbidden",
        "163807": "HTTP Error 403: Forbidden",
        "163808": "HTTP Error 403: Forbidden",
        "163810": "HTTP Error 403: Forbidden",
        "163811": "HTTP Error 403: Forbidden",
        "163819": "HTTP Error 403: Forbidden",
        "163822": "HTTP Error 403: Forbidden",
        "164205": "HTTP Error 403: Forbidden",
        "164208": "HTTP Error 403: Forbidden",
        "164210": "HTTP Error 403: Forbidden",
        "164212": "HTTP Error 403: Forbidden",
        "164703": "HTTP Error 403: Forbidden",
        "164705": "HTTP Error 403: Forbidden",
        "164906": "HTTP Error 403: Forbidden",
        "165310": "HTTP Error 403: Forbidden",
        "165312": "HTTP Error 403: Forbidden",
        "165313": "HTTP Error 403: Forbidden",
        "165509": "HTTP Error 403: Forbidden",
        "165516": "HTTP Error 403: Forbidden",
        "165517": "HTTP Error 403: Forbidden",
        "165520": "HTTP Error 403: Forbidden",
        "165531": "HTTP Error 403: Forbidden",
        "166001": "HTTP Error 403: Forbidden",
        "166002": "HTTP Error 403: Forbidden",
        "166005": "HTTP Error 403: Forbidden",
        "166009": "HTTP Error 403: Forbidden",
        "166010": "HTTP Error 403: Forbidden",
        "166011": "HTTP Error 403: Forbidden",
        "166019": "HTTP Error 403: Forbidden",
        "166020": "HTTP Error 403: Forbidden",
        "166301": "HTTP Error 403: Forbidden",
        "166802": "HTTP Error 403: Forbidden",
        "167002": "HTTP Error 403: Forbidden",
        "168401": "HTTP Error 403: Forbidden",
        "168601": "HTTP Error 403: Forbidden",
        "169101": "HTTP Error 403: Forbidden",
        "169102": "HTTP Error 403: Forbidden",
        "169103": "HTTP Error 403: Forbidden",
        "169104": "HTTP Error 403: Forbidden",
        "169105": "HTTP Error 403: Forbidden",
        "180001": "HTTP Error 403: Forbidden",
        "180003": "HTTP Error 403: Forbidden",
        "180010": "HTTP Error 403: Forbidden",
        "180012": "HTTP Error 403: Forbidden",
        "180015": "HTTP Error 403: Forbidden",
        "180018": "HTTP Error 403: Forbidden",
        "180031": "HTTP Error 403: Forbidden",
        "200001": "HTTP Error 403: Forbidden",
        "200002": "HTTP Error 403: Forbidden",
        "200007": "HTTP Error 403: Forbidden",
        "200012": "HTTP Error 403: Forbidden",
        "200015": "HTTP Error 403: Forbidden",
        "202001": "HTTP Error 403: Forbidden",
        "202002": "HTTP Error 403: Forbidden",
        "202011": "HTTP Error 403: Forbidden",
        "202023": "HTTP Error 403: Forbidden",
        "202027": "HTTP Error 403: Forbidden",
        "202105": "HTTP Error 403: Forbidden",
        "202107": "HTTP Error 403: Forbidden",
        "202212": "HTTP Error 403: Forbidden",
        "202213": "HTTP Error 403: Forbidden",
        "206001": "HTTP Error 403: Forbidden",
        "206002": "HTTP Error 403: Forbidden",
        "206009": "HTTP Error 403: Forbidden",
        "206012": "HTTP Error 403: Forbidden",
        "206018": "HTTP Error 403: Forbidden",
        "210002": "HTTP Error 403: Forbidden",
        "210003": "HTTP Error 403: Forbidden",
        "210004": "HTTP Error 403: Forbidden",
        "213001": "HTTP Error 403: Forbidden",
        "213008": "HTTP Error 403: Forbidden",
        "213010": "HTTP Error 403: Forbidden",
        "217001": "HTTP Error 403: Forbidden",
        "217008": "HTTP Error 403: Forbidden",
        "217010": "HTTP Error 403: Forbidden",
        "217011": "HTTP Error 403: Forbidden",
        "217013": "HTTP Error 403: Forbidden",
        "217016": "HTTP Error 403: Forbidden",
        "217018": "HTTP Error 403: Forbidden",
        "217019": "HTTP Error 403: Forbidden",
        "217020": "HTTP Error 403: Forbidden",
        "217021": "HTTP Error 403: Forbidden",
        "217022": "HTTP Error 403: Forbidden",
        "217023": "HTTP Error 403: Forbidden",
        "217024": "HTTP Error 403: Forbidden",
        "217027": "HTTP Error 403: Forbidden",
        "229002": "HTTP Error 403: Forbidden",
        "233005": "HTTP Error 403: Forbidden",
        "233007": "HTTP Error 403: Forbidden",
        "470018": "HTTP Error 403: Forbidden",
        "470021": "HTTP Error 403: Forbidden",
        "470058": "HTTP Error 403: Forbidden",
        "470098": "HTTP Error 403: Forbidden",
        "481001": "HTTP Error 403: Forbidden",
        "481010": "HTTP Error 403: Forbidden",
        "481015": "HTTP Error 403: Forbidden",
        "481017": "HTTP Error 403: Forbidden",
        "483003": "HTTP Error 403: Forbidden",
        "485105": "HTTP Error 403: Forbidden",
        "485107": "HTTP Error 403: Forbidden",
        "485111": "HTTP Error 403: Forbidden",
        "487016": "HTTP Error 403: Forbidden",
        "487021": "HTTP Error 403: Forbidden",
        "501015": "HTTP Error 403: Forbidden",
        "501018": "HTTP Error 403: Forbidden",
        "501022": "HTTP Error 403: Forbidden",
        "501025": "HTTP Error 403: Forbidden",
        "501046": "HTTP Error 403: Forbidden",
        "501051": "HTTP Error 403: Forbidden",
        "501054": "HTTP Error 403: Forbidden",
        "501057": "HTTP Error 403: Forbidden",
        "501059": "HTTP Error 403: Forbidden",
        "501060": "HTTP Error 403: Forbidden",
        "501070": "HTTP Error 403: Forbidden",
        "501073": "HTTP Error 403: Forbidden",
        "501075": "HTTP Error 403: Forbidden",
        "501077": "HTTP Error 403: Forbidden",
        "501078": "HTTP Error 403: Forbidden",
        "501079": "HTTP Error 403: Forbidden",
        "501083": "HTTP Error 403: Forbidden",
        "501099": "HTTP Error 403: Forbidden",
        "501225": "HTTP Error 403: Forbidden",
        "501226": "HTTP Error 403: Forbidden",
        "501312": "HTTP Error 403: Forbidden",
        "506009": "HTTP Error 403: Forbidden",
        "510050": "HTTP Error 403: Forbidden",
        "510180": "HTTP Error 403: Forbidden",
        "510300": "HTTP Error 403: Forbidden",
        "510500": "HTTP Error 403: Forbidden",
        "510630": "HTTP Error 403: Forbidden",
        "510900": "HTTP Error 403: Forbidden",
        "511010": "HTTP Error 403: Forbidden",
        "512000": "HTTP Error 403: Forbidden",
        "512010": "HTTP Error 403: Forbidden",
        "512040": "HTTP Error 403: Forbidden",
        "512070": "HTTP Error 403: Forbidden",
        "512090": "HTTP Error 403: Forbidden",
        "512100": "HTTP Error 403: Forbidden",
        "512170": "HTTP Error 403: Forbidden",
        "512190": "HTTP Error 403: Forbidden",
        "512200": "HTTP Error 403: Forbidden",
        "512220": "HTTP Error 403: Forbidden",
        "512290": "HTTP Error 403: Forbidden",
        "512400": "HTTP Error 403: Forbidden",
        "512450": "HTTP Error 403: Forbidden",
        "512480": "HTTP Error 403: Forbidden",
        "512580": "HTTP Error 403: Forbidden",
        "512600": "HTTP Error 403: Forbidden",
        "512660": "HTTP Error 403: Forbidden",
        "512690": "HTTP Error 403: Forbidden",
        "512760": "HTTP Error 403: Forbidden",
        "512770": "HTTP Error 403: Forbidden",
        "512800": "HTTP Error 403: Forbidden",
        "512890": "HTTP Error 403: Forbidden",
        "513000": "HTTP Error 403: Forbidden",
        "513010": "HTTP Error 403: Forbidden",
        "513030": "HTTP Error 403: Forbidden",
        "513050": "HTTP Error 403: Forbidden",
        "513060": "HTTP Error 403: Forbidden",
        "513080": "HTTP Error 403: Forbidden",
        "513100": "HTTP Error 403: Forbidden",
        "513110": "HTTP Error 403: Forbidden",
        "513120": "HTTP Error 403: Forbidden",
        "513130": "HTTP Error 403: Forbidden",
        "513140": "HTTP Error 403: Forbidden",
        "513170": "HTTP Error 403: Forbidden",
        "513180": "HTTP Error 403: Forbidden",
        "513210": "HTTP Error 403: Forbidden",
        "513220": "HTTP Error 403: Forbidden",
        "513260": "HTTP Error 403: Forbidden",
        "513280": "HTTP Error 403: Forbidden",
        "513290": "HTTP Error 403: Forbidden",
        "513300": "HTTP Error 403: Forbidden",
        "513310": "HTTP Error 403: Forbidden",
        "513330": "HTTP Error 403: Forbidden",
        "513350": "HTTP Error 403: Forbidden",
        "513360": "HTTP Error 403: Forbidden",
        "513380": "HTTP Error 403: Forbidden",
        "513390": "HTTP Error 403: Forbidden",
        "513400": "HTTP Error 403: Forbidden",
        "513500": "HTTP Error 403: Forbidden",
        "513520": "HTTP Error 403: Forbidden",
        "513530": "HTTP Error 403: Forbidden",
        "513580": "HTTP Error 403: Forbidden",
        "513650": "HTTP Error 403: Forbidden",
        "513730": "HTTP Error 403: Forbidden",
        "513800": "HTTP Error 403: Forbidden",
        "513810": "HTTP Error 403: Forbidden",
        "513850": "HTTP Error 403: Forbidden",
        "513870": "HTTP Error 403: Forbidden",
        "513880": "HTTP Error 403: Forbidden",
        "513890": "HTTP Error 403: Forbidden",
        "513950": "HTTP Error 403: Forbidden",
        "513970": "HTTP Error 403: Forbidden",
        "515000": "HTTP Error 403: Forbidden",
        "515050": "HTTP Error 403: Forbidden",
        "515070": "HTTP Error 403: Forbidden",
        "515150": "HTTP Error 403: Forbidden",
        "515170": "HTTP Error 403: Forbidden",
        "515210": "HTTP Error 403: Forbidden",
        "515220": "HTTP Error 403: Forbidden",
        "515230": "HTTP Error 403: Forbidden",
        "515250": "HTTP Error 403: Forbidden",
        "515400": "HTTP Error 403: Forbidden",
        "515700": "HTTP Error 403: Forbidden",
        "515790": "HTTP Error 403: Forbidden",
        "515880": "HTTP Error 403: Forbidden",
        "516070": "HTTP Error 403: Forbidden",
        "516110": "HTTP Error 403: Forbidden",
        "516150": "HTTP Error 403: Forbidden",
        "516160": "HTTP Error 403: Forbidden",
        "516220": "HTTP Error 403: Forbidden",
        "516510": "HTTP Error 403: Forbidden",
        "516550": "HTTP Error 403: Forbidden",
        "516800": "HTTP Error 403: Forbidden",
        "516970": "HTTP Error 403: Forbidden",
        "518880": "HTTP Error 403: Forbidden",
        "519001": "HTTP Error 403: Forbidden",
        "519003": "HTTP Error 403: Forbidden",
        "519005": "HTTP Error 403: Forbidden",
        "519008": "HTTP Error 403: Forbidden",
        "519011": "HTTP Error 403: Forbidden",
        "519013": "HTTP Error 403: Forbidden",
        "519015": "HTTP Error 403: Forbidden",
        "519017": "HTTP Error 403: Forbidden",
        "519018": "HTTP Error 403: Forbidden",
        "519019": "HTTP Error 403: Forbidden",
        "519020": "HTTP Error 403: Forbidden",
        "519025": "HTTP Error 403: Forbidden",
        "519029": "HTTP Error 403: Forbidden",
        "519030": "HTTP Error 403: Forbidden",
        "519033": "HTTP Error 403: Forbidden",
        "519035": "HTTP Error 403: Forbidden",
        "519066": "HTTP Error 403: Forbidden",
        "519068": "HTTP Error 403: Forbidden",
        "519069": "HTTP Error 403: Forbidden",
        "519089": "HTTP Error 403: Forbidden",
        "519091": "HTTP Error 403: Forbidden",
        "519097": "HTTP Error 403: Forbidden",
        "519100": "HTTP Error 403: Forbidden",
        "519116": "HTTP Error 403: Forbidden",
        "519120": "HTTP Error 403: Forbidden",
        "519133": "HTTP Error 403: Forbidden",
        "519150": "HTTP Error 403: Forbidden",
        "519162": "HTTP Error 403: Forbidden",
        "519181": "HTTP Error 403: Forbidden",
        "519185": "HTTP Error 403: Forbidden",
        "519191": "HTTP Error 403: Forbidden",
        "519195": "HTTP Error 403: Forbidden",
        "519196": "HTTP Error 403: Forbidden",
        "519198": "HTTP Error 403: Forbidden",
        "519212": "HTTP Error 403: Forbidden",
        "519644": "HTTP Error 403: Forbidden",
        "519655": "HTTP Error 403: Forbidden",
        "519668": "HTTP Error 403: Forbidden",
        "519669": "HTTP Error 403: Forbidden",
        "519670": "HTTP Error 403: Forbidden",
        "519671": "HTTP Error 403: Forbidden",
        "519672": "HTTP Error 403: Forbidden",
        "519674": "HTTP Error 403: Forbidden",
        "519677": "HTTP Error 403: Forbidden",
        "519679": "HTTP Error 403: Forbidden",
        "519680": "HTTP Error 403: Forbidden",
        "519688": "HTTP Error 403: Forbidden",
        "519690": "HTTP Error 403: Forbidden",
        "519692": "HTTP Error 403: Forbidden",
        "519696": "HTTP Error 403: Forbidden",
        "519697": "HTTP Error 403: Forbidden",
        "519698": "HTTP Error 403: Forbidden",
        "519700": "HTTP Error 403: Forbidden",
        "519702": "HTTP Error 403: Forbidden",
        "519704": "HTTP Error 403: Forbidden",
        "519712": "HTTP Error 403: Forbidden",
        "519714": "HTTP Error 403: Forbidden",
        "519726": "HTTP Error 403: Forbidden",
        "519727": "HTTP Error 403: Forbidden",
        "519736": "HTTP Error 403: Forbidden",
        "519756": "HTTP Error 403: Forbidden",
        "519766": "HTTP Error 403: Forbidden",
        "519772": "HTTP Error 403: Forbidden",
        "519773": "HTTP Error 403: Forbidden",
        "519778": "HTTP Error 403: Forbidden",
        "519908": "HTTP Error 403: Forbidden",
        "519909": "HTTP Error 403: Forbidden",
        "519918": "HTTP Error 403: Forbidden",
        "519929": "HTTP Error 403: Forbidden",
        "519935": "HTTP Error 403: Forbidden",
        "519975": "HTTP Error 403: Forbidden",
        "519979": "HTTP Error 403: Forbidden"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-25T01:20:22+00:00",
        "mode": "online",
        "records": 1085,
        "requested": 1690,
        "failures": {
          "000970": "could not convert string to float: '--'",
          "001342": "HTTP Error 403: Forbidden",
          "001345": "HTTP Error 403: Forbidden",
          "001366": "HTTP Error 403: Forbidden",
          "001370": "HTTP Error 403: Forbidden",
          "001373": "HTTP Error 403: Forbidden",
          "001382": "HTTP Error 403: Forbidden",
          "001396": "HTTP Error 403: Forbidden",
          "001397": "HTTP Error 403: Forbidden",
          "001404": "HTTP Error 403: Forbidden",
          "001410": "HTTP Error 403: Forbidden",
          "001411": "HTTP Error 403: Forbidden",
          "001417": "HTTP Error 403: Forbidden",
          "001420": "HTTP Error 403: Forbidden",
          "001426": "HTTP Error 403: Forbidden",
          "001433": "HTTP Error 403: Forbidden",
          "001437": "HTTP Error 403: Forbidden",
          "001445": "HTTP Error 403: Forbidden",
          "001471": "HTTP Error 403: Forbidden",
          "001473": "HTTP Error 403: Forbidden",
          "001475": "HTTP Error 403: Forbidden",
          "001476": "HTTP Error 403: Forbidden",
          "001480": "HTTP Error 403: Forbidden",
          "001487": "HTTP Error 403: Forbidden",
          "001490": "HTTP Error 403: Forbidden",
          "001496": "HTTP Error 403: Forbidden",
          "001500": "HTTP Error 403: Forbidden",
          "001508": "HTTP Error 403: Forbidden",
          "001511": "HTTP Error 403: Forbidden",
          "001513": "HTTP Error 403: Forbidden",
          "001528": "HTTP Error 403: Forbidden",
          "001532": "HTTP Error 403: Forbidden",
          "001534": "HTTP Error 403: Forbidden",
          "001535": "HTTP Error 403: Forbidden",
          "001536": "HTTP Error 403: Forbidden",
          "001538": "HTTP Error 403: Forbidden",
          "001541": "HTTP Error 403: Forbidden",
          "001542": "HTTP Error 403: Forbidden",
          "001556": "HTTP Error 403: Forbidden",
          "001558": "HTTP Error 403: Forbidden",
          "001562": "HTTP Error 403: Forbidden",
          "001564": "HTTP Error 403: Forbidden",
          "001576": "HTTP Error 403: Forbidden",
          "001577": "HTTP Error 403: Forbidden",
          "001581": "HTTP Error 403: Forbidden",
          "001603": "HTTP Error 403: Forbidden",
          "001605": "HTTP Error 403: Forbidden",
          "001606": "HTTP Error 403: Forbidden",
          "001613": "HTTP Error 403: Forbidden",
          "001616": "HTTP Error 403: Forbidden",
          "001617": "HTTP Error 403: Forbidden",
          "001637": "HTTP Error 403: Forbidden",
          "001650": "HTTP Error 403: Forbidden",
          "001651": "HTTP Error 403: Forbidden",
          "001656": "HTTP Error 403: Forbidden",
          "001664": "HTTP Error 403: Forbidden",
          "001667": "HTTP Error 403: Forbidden",
          "001668": "HTTP Error 403: Forbidden",
          "001672": "HTTP Error 403: Forbidden",
          "001677": "HTTP Error 403: Forbidden",
          "001678": "HTTP Error 403: Forbidden",
          "001692": "HTTP Error 403: Forbidden",
          "001694": "HTTP Error 403: Forbidden",
          "001702": "HTTP Error 403: Forbidden",
          "001703": "HTTP Error 403: Forbidden",
          "001704": "HTTP Error 403: Forbidden",
          "001705": "HTTP Error 403: Forbidden",
          "001712": "HTTP Error 403: Forbidden",
          "001714": "HTTP Error 403: Forbidden",
          "001717": "HTTP Error 403: Forbidden",
          "001718": "HTTP Error 403: Forbidden",
          "001723": "HTTP Error 403: Forbidden",
          "001725": "HTTP Error 403: Forbidden",
          "001728": "HTTP Error 403: Forbidden",
          "001736": "HTTP Error 403: Forbidden",
          "001740": "HTTP Error 403: Forbidden",
          "001741": "HTTP Error 403: Forbidden",
          "001743": "HTTP Error 403: Forbidden",
          "001749": "HTTP Error 403: Forbidden",
          "001751": "HTTP Error 403: Forbidden",
          "001753": "HTTP Error 403: Forbidden",
          "001759": "HTTP Error 403: Forbidden",
          "001765": "HTTP Error 403: Forbidden",
          "001790": "HTTP Error 403: Forbidden",
          "001801": "HTTP Error 403: Forbidden",
          "001808": "HTTP Error 403: Forbidden",
          "001810": "HTTP Error 403: Forbidden",
          "001811": "HTTP Error 403: Forbidden",
          "001815": "HTTP Error 403: Forbidden",
          "001822": "HTTP Error 403: Forbidden",
          "001832": "HTTP Error 403: Forbidden",
          "001852": "HTTP Error 403: Forbidden",
          "001856": "HTTP Error 403: Forbidden",
          "001858": "HTTP Error 403: Forbidden",
          "001862": "HTTP Error 403: Forbidden",
          "001875": "HTTP Error 403: Forbidden",
          "001878": "HTTP Error 403: Forbidden",
          "001879": "HTTP Error 403: Forbidden",
          "001892": "HTTP Error 403: Forbidden",
          "001898": "HTTP Error 403: Forbidden",
          "001915": "HTTP Error 403: Forbidden",
          "002924": "could not convert string to float: '--'",
          "004848": "could not convert string to float: '--'",
          "006111": "could not convert string to float: '--'",
          "006158": "could not convert string to float: '--'",
          "006611": "HTTP Error 403: Forbidden",
          "006624": "HTTP Error 403: Forbidden",
          "006648": "HTTP Error 403: Forbidden",
          "006682": "HTTP Error 403: Forbidden",
          "006729": "HTTP Error 403: Forbidden",
          "006748": "HTTP Error 403: Forbidden",
          "006751": "HTTP Error 403: Forbidden",
          "006769": "HTTP Error 403: Forbidden",
          "006796": "HTTP Error 403: Forbidden",
          "006809": "HTTP Error 403: Forbidden",
          "006868": "HTTP Error 403: Forbidden",
          "006879": "HTTP Error 403: Forbidden",
          "006881": "HTTP Error 403: Forbidden",
          "006887": "HTTP Error 403: Forbidden",
          "006904": "HTTP Error 403: Forbidden",
          "006909": "HTTP Error 403: Forbidden",
          "006921": "HTTP Error 403: Forbidden",
          "006976": "HTTP Error 403: Forbidden",
          "007028": "HTTP Error 403: Forbidden",
          "007044": "HTTP Error 403: Forbidden",
          "007119": "HTTP Error 403: Forbidden",
          "007126": "HTTP Error 403: Forbidden",
          "007137": "HTTP Error 403: Forbidden",
          "007139": "HTTP Error 403: Forbidden",
          "007146": "HTTP Error 403: Forbidden",
          "007271": "HTTP Error 403: Forbidden",
          "007275": "HTTP Error 403: Forbidden",
          "007280": "HTTP Error 403: Forbidden",
          "007300": "HTTP Error 403: Forbidden",
          "007305": "HTTP Error 403: Forbidden",
          "007340": "HTTP Error 403: Forbidden",
          "007343": "HTTP Error 403: Forbidden",
          "007345": "HTTP Error 403: Forbidden",
          "007346": "HTTP Error 403: Forbidden",
          "007349": "HTTP Error 403: Forbidden",
          "007353": "HTTP Error 403: Forbidden",
          "007355": "HTTP Error 403: Forbidden",
          "007431": "HTTP Error 403: Forbidden",
          "007449": "HTTP Error 403: Forbidden",
          "007460": "HTTP Error 403: Forbidden",
          "007466": "HTTP Error 403: Forbidden",
          "007470": "HTTP Error 403: Forbidden",
          "007474": "HTTP Error 403: Forbidden",
          "007484": "HTTP Error 403: Forbidden",
          "007490": "HTTP Error 403: Forbidden",
          "007497": "HTTP Error 403: Forbidden",
          "007549": "HTTP Error 403: Forbidden",
          "007593": "HTTP Error 403: Forbidden",
          "007639": "HTTP Error 403: Forbidden",
          "007664": "HTTP Error 403: Forbidden",
          "007685": "HTTP Error 403: Forbidden",
          "007721": "HTTP Error 403: Forbidden",
          "007737": "HTTP Error 403: Forbidden",
          "007751": "HTTP Error 403: Forbidden",
          "007777": "HTTP Error 403: Forbidden",
          "007817": "HTTP Error 403: Forbidden",
          "007844": "HTTP Error 403: Forbidden",
          "007872": "HTTP Error 403: Forbidden",
          "007873": "HTTP Error 403: Forbidden",
          "007937": "HTTP Error 403: Forbidden",
          "008009": "HTTP Error 403: Forbidden",
          "008253": "HTTP Error 403: Forbidden",
          "008326": "HTTP Error 403: Forbidden",
          "008401": "HTTP Error 403: Forbidden",
          "008528": "HTTP Error 403: Forbidden",
          "008657": "HTTP Error 403: Forbidden",
          "008706": "HTTP Error 403: Forbidden",
          "008971": "HTTP Error 403: Forbidden",
          "008980": "HTTP Error 403: Forbidden",
          "008988": "HTTP Error 403: Forbidden",
          "009008": "HTTP Error 403: Forbidden",
          "009049": "HTTP Error 403: Forbidden",
          "009062": "HTTP Error 403: Forbidden",
          "009108": "HTTP Error 403: Forbidden",
          "009189": "HTTP Error 403: Forbidden",
          "009225": "HTTP Error 403: Forbidden",
          "009226": "HTTP Error 403: Forbidden",
          "009644": "HTTP Error 403: Forbidden",
          "009707": "HTTP Error 403: Forbidden",
          "009891": "HTTP Error 403: Forbidden",
          "009931": "HTTP Error 403: Forbidden",
          "009975": "HTTP Error 403: Forbidden",
          "010115": "HTTP Error 403: Forbidden",
          "010391": "HTTP Error 403: Forbidden",
          "010761": "HTTP Error 403: Forbidden",
          "010789": "HTTP Error 403: Forbidden",
          "011144": "HTTP Error 403: Forbidden",
          "011369": "HTTP Error 403: Forbidden",
          "011891": "HTTP Error 403: Forbidden",
          "012348": "HTTP Error 403: Forbidden",
          "012349": "HTTP Error 403: Forbidden",
          "012570": "HTTP Error 403: Forbidden",
          "012571": "HTTP Error 403: Forbidden",
          "012752": "HTTP Error 403: Forbidden",
          "012804": "HTTP Error 403: Forbidden",
          "012805": "HTTP Error 403: Forbidden",
          "012860": "HTTP Error 403: Forbidden",
          "012864": "HTTP Error 403: Forbidden",
          "012866": "HTTP Error 403: Forbidden",
          "012868": "HTTP Error 403: Forbidden",
          "018078": "HTTP Error 403: Forbidden",
          "018079": "HTTP Error 403: Forbidden",
          "018122": "HTTP Error 403: Forbidden",
          "018124": "HTTP Error 403: Forbidden",
          "018167": "HTTP Error 403: Forbidden",
          "018177": "HTTP Error 403: Forbidden",
          "018194": "HTTP Error 403: Forbidden",
          "018200": "HTTP Error 403: Forbidden",
          "018201": "HTTP Error 403: Forbidden",
          "018287": "HTTP Error 403: Forbidden",
          "018294": "HTTP Error 403: Forbidden",
          "018300": "HTTP Error 403: Forbidden",
          "018325": "HTTP Error 403: Forbidden",
          "018411": "HTTP Error 403: Forbidden",
          "018432": "HTTP Error 403: Forbidden",
          "018433": "HTTP Error 403: Forbidden",
          "018442": "HTTP Error 403: Forbidden",
          "018475": "HTTP Error 403: Forbidden",
          "018476": "HTTP Error 403: Forbidden",
          "018504": "HTTP Error 403: Forbidden",
          "018523": "HTTP Error 403: Forbidden",
          "018524": "HTTP Error 403: Forbidden",
          "018577": "HTTP Error 403: Forbidden",
          "018578": "HTTP Error 403: Forbidden",
          "018611": "HTTP Error 403: Forbidden",
          "018738": "HTTP Error 403: Forbidden",
          "018851": "HTTP Error 403: Forbidden",
          "018853": "HTTP Error 403: Forbidden",
          "018868": "HTTP Error 403: Forbidden",
          "018876": "HTTP Error 403: Forbidden",
          "018966": "HTTP Error 403: Forbidden",
          "018967": "HTTP Error 403: Forbidden",
          "018993": "HTTP Error 403: Forbidden",
          "019071": "HTTP Error 403: Forbidden",
          "019102": "HTTP Error 403: Forbidden",
          "019103": "HTTP Error 403: Forbidden",
          "019118": "HTTP Error 403: Forbidden",
          "019172": "HTTP Error 403: Forbidden",
          "019173": "HTTP Error 403: Forbidden",
          "019228": "HTTP Error 403: Forbidden",
          "019305": "HTTP Error 403: Forbidden",
          "019441": "HTTP Error 403: Forbidden",
          "019442": "HTTP Error 403: Forbidden",
          "019454": "HTTP Error 403: Forbidden",
          "019455": "HTTP Error 403: Forbidden",
          "019495": "HTTP Error 403: Forbidden",
          "019524": "HTTP Error 403: Forbidden",
          "019525": "HTTP Error 403: Forbidden",
          "019547": "HTTP Error 403: Forbidden",
          "019548": "HTTP Error 403: Forbidden",
          "019670": "HTTP Error 403: Forbidden",
          "019671": "HTTP Error 403: Forbidden",
          "019710": "HTTP Error 403: Forbidden",
          "019736": "HTTP Error 403: Forbidden",
          "019737": "HTTP Error 403: Forbidden",
          "019936": "HTTP Error 403: Forbidden",
          "019937": "HTTP Error 403: Forbidden",
          "020003": "HTTP Error 403: Forbidden",
          "020005": "HTTP Error 403: Forbidden",
          "020009": "HTTP Error 403: Forbidden",
          "020010": "HTTP Error 403: Forbidden",
          "020015": "HTTP Error 403: Forbidden",
          "020018": "HTTP Error 403: Forbidden",
          "020023": "HTTP Error 403: Forbidden",
          "020515": "HTTP Error 403: Forbidden",
          "020516": "HTTP Error 403: Forbidden",
          "020621": "HTTP Error 403: Forbidden",
          "020622": "HTTP Error 403: Forbidden",
          "020634": "HTTP Error 403: Forbidden",
          "020635": "HTTP Error 403: Forbidden",
          "020712": "HTTP Error 403: Forbidden",
          "020713": "HTTP Error 403: Forbidden",
          "020743": "HTTP Error 403: Forbidden",
          "020744": "HTTP Error 403: Forbidden",
          "020988": "HTTP Error 403: Forbidden",
          "020989": "HTTP Error 403: Forbidden",
          "021000": "HTTP Error 403: Forbidden",
          "021044": "HTTP Error 403: Forbidden",
          "021045": "HTTP Error 403: Forbidden",
          "021053": "HTTP Error 403: Forbidden",
          "021189": "HTTP Error 403: Forbidden",
          "021190": "HTTP Error 403: Forbidden",
          "021539": "HTTP Error 403: Forbidden",
          "021540": "HTTP Error 403: Forbidden",
          "021583": "HTTP Error 403: Forbidden",
          "021584": "HTTP Error 403: Forbidden",
          "021633": "HTTP Error 403: Forbidden",
          "021634": "HTTP Error 403: Forbidden",
          "021658": "HTTP Error 403: Forbidden",
          "021659": "HTTP Error 403: Forbidden",
          "021773": "HTTP Error 403: Forbidden",
          "021778": "HTTP Error 403: Forbidden",
          "021838": "HTTP Error 403: Forbidden",
          "022005": "HTTP Error 403: Forbidden",
          "022121": "HTTP Error 403: Forbidden",
          "022122": "HTTP Error 403: Forbidden",
          "022325": "HTTP Error 403: Forbidden",
          "022326": "HTTP Error 403: Forbidden",
          "022525": "HTTP Error 403: Forbidden",
          "022647": "HTTP Error 403: Forbidden",
          "163116": "HTTP Error 403: Forbidden",
          "163302": "HTTP Error 403: Forbidden",
          "163402": "HTTP Error 403: Forbidden",
          "163406": "HTTP Error 403: Forbidden",
          "163407": "HTTP Error 403: Forbidden",
          "163411": "HTTP Error 403: Forbidden",
          "163412": "HTTP Error 403: Forbidden",
          "163415": "HTTP Error 403: Forbidden",
          "163417": "HTTP Error 403: Forbidden",
          "163801": "HTTP Error 403: Forbidden",
          "163803": "HTTP Error 403: Forbidden",
          "163804": "HTTP Error 403: Forbidden",
          "163807": "HTTP Error 403: Forbidden",
          "163808": "HTTP Error 403: Forbidden",
          "163810": "HTTP Error 403: Forbidden",
          "163811": "HTTP Error 403: Forbidden",
          "163819": "HTTP Error 403: Forbidden",
          "163822": "HTTP Error 403: Forbidden",
          "164205": "HTTP Error 403: Forbidden",
          "164208": "HTTP Error 403: Forbidden",
          "164210": "HTTP Error 403: Forbidden",
          "164212": "HTTP Error 403: Forbidden",
          "164703": "HTTP Error 403: Forbidden",
          "164705": "HTTP Error 403: Forbidden",
          "164906": "HTTP Error 403: Forbidden",
          "165310": "HTTP Error 403: Forbidden",
          "165312": "HTTP Error 403: Forbidden",
          "165313": "HTTP Error 403: Forbidden",
          "165509": "HTTP Error 403: Forbidden",
          "165516": "HTTP Error 403: Forbidden",
          "165517": "HTTP Error 403: Forbidden",
          "165520": "HTTP Error 403: Forbidden",
          "165531": "HTTP Error 403: Forbidden",
          "166001": "HTTP Error 403: Forbidden",
          "166002": "HTTP Error 403: Forbidden",
          "166005": "HTTP Error 403: Forbidden",
          "166009": "HTTP Error 403: Forbidden",
          "166010": "HTTP Error 403: Forbidden",
          "166011": "HTTP Error 403: Forbidden",
          "166019": "HTTP Error 403: Forbidden",
          "166020": "HTTP Error 403: Forbidden",
          "166301": "HTTP Error 403: Forbidden",
          "166802": "HTTP Error 403: Forbidden",
          "167002": "HTTP Error 403: Forbidden",
          "168401": "HTTP Error 403: Forbidden",
          "168601": "HTTP Error 403: Forbidden",
          "169101": "HTTP Error 403: Forbidden",
          "169102": "HTTP Error 403: Forbidden",
          "169103": "HTTP Error 403: Forbidden",
          "169104": "HTTP Error 403: Forbidden",
          "169105": "HTTP Error 403: Forbidden",
          "180001": "HTTP Error 403: Forbidden",
          "180003": "HTTP Error 403: Forbidden",
          "180010": "HTTP Error 403: Forbidden",
          "180012": "HTTP Error 403: Forbidden",
          "180015": "HTTP Error 403: Forbidden",
          "180018": "HTTP Error 403: Forbidden",
          "180031": "HTTP Error 403: Forbidden",
          "200001": "HTTP Error 403: Forbidden",
          "200002": "HTTP Error 403: Forbidden",
          "200007": "HTTP Error 403: Forbidden",
          "200012": "HTTP Error 403: Forbidden",
          "200015": "HTTP Error 403: Forbidden",
          "202001": "HTTP Error 403: Forbidden",
          "202002": "HTTP Error 403: Forbidden",
          "202011": "HTTP Error 403: Forbidden",
          "202023": "HTTP Error 403: Forbidden",
          "202027": "HTTP Error 403: Forbidden",
          "202105": "HTTP Error 403: Forbidden",
          "202107": "HTTP Error 403: Forbidden",
          "202212": "HTTP Error 403: Forbidden",
          "202213": "HTTP Error 403: Forbidden",
          "206001": "HTTP Error 403: Forbidden",
          "206002": "HTTP Error 403: Forbidden",
          "206009": "HTTP Error 403: Forbidden",
          "206012": "HTTP Error 403: Forbidden",
          "206018": "HTTP Error 403: Forbidden",
          "210002": "HTTP Error 403: Forbidden",
          "210003": "HTTP Error 403: Forbidden",
          "210004": "HTTP Error 403: Forbidden",
          "213001": "HTTP Error 403: Forbidden",
          "213008": "HTTP Error 403: Forbidden",
          "213010": "HTTP Error 403: Forbidden",
          "217001": "HTTP Error 403: Forbidden",
          "217008": "HTTP Error 403: Forbidden",
          "217010": "HTTP Error 403: Forbidden",
          "217011": "HTTP Error 403: Forbidden",
          "217013": "HTTP Error 403: Forbidden",
          "217016": "HTTP Error 403: Forbidden",
          "217018": "HTTP Error 403: Forbidden",
          "217019": "HTTP Error 403: Forbidden",
          "217020": "HTTP Error 403: Forbidden",
          "217021": "HTTP Error 403: Forbidden",
          "217022": "HTTP Error 403: Forbidden",
          "217023": "HTTP Error 403: Forbidden",
          "217024": "HTTP Error 403: Forbidden",
          "217027": "HTTP Error 403: Forbidden",
          "229002": "HTTP Error 403: Forbidden",
          "233005": "HTTP Error 403: Forbidden",
          "233007": "HTTP Error 403: Forbidden",
          "470018": "HTTP Error 403: Forbidden",
          "470021": "HTTP Error 403: Forbidden",
          "470058": "HTTP Error 403: Forbidden",
          "470098": "HTTP Error 403: Forbidden",
          "481001": "HTTP Error 403: Forbidden",
          "481010": "HTTP Error 403: Forbidden",
          "481015": "HTTP Error 403: Forbidden",
          "481017": "HTTP Error 403: Forbidden",
          "483003": "HTTP Error 403: Forbidden",
          "485105": "HTTP Error 403: Forbidden",
          "485107": "HTTP Error 403: Forbidden",
          "485111": "HTTP Error 403: Forbidden",
          "487016": "HTTP Error 403: Forbidden",
          "487021": "HTTP Error 403: Forbidden",
          "501015": "HTTP Error 403: Forbidden",
          "501018": "HTTP Error 403: Forbidden",
          "501022": "HTTP Error 403: Forbidden",
          "501025": "HTTP Error 403: Forbidden",
          "501046": "HTTP Error 403: Forbidden",
          "501051": "HTTP Error 403: Forbidden",
          "501054": "HTTP Error 403: Forbidden",
          "501057": "HTTP Error 403: Forbidden",
          "501059": "HTTP Error 403: Forbidden",
          "501060": "HTTP Error 403: Forbidden",
          "501070": "HTTP Error 403: Forbidden",
          "501073": "HTTP Error 403: Forbidden",
          "501075": "HTTP Error 403: Forbidden",
          "501077": "HTTP Error 403: Forbidden",
          "501078": "HTTP Error 403: Forbidden",
          "501079": "HTTP Error 403: Forbidden",
          "501083": "HTTP Error 403: Forbidden",
          "501099": "HTTP Error 403: Forbidden",
          "501225": "HTTP Error 403: Forbidden",
          "501226": "HTTP Error 403: Forbidden",
          "501312": "HTTP Error 403: Forbidden",
          "506009": "HTTP Error 403: Forbidden",
          "510050": "HTTP Error 403: Forbidden",
          "510180": "HTTP Error 403: Forbidden",
          "510300": "HTTP Error 403: Forbidden",
          "510500": "HTTP Error 403: Forbidden",
          "510630": "HTTP Error 403: Forbidden",
          "510900": "HTTP Error 403: Forbidden",
          "511010": "HTTP Error 403: Forbidden",
          "512000": "HTTP Error 403: Forbidden",
          "512010": "HTTP Error 403: Forbidden",
          "512040": "HTTP Error 403: Forbidden",
          "512070": "HTTP Error 403: Forbidden",
          "512090": "HTTP Error 403: Forbidden",
          "512100": "HTTP Error 403: Forbidden",
          "512170": "HTTP Error 403: Forbidden",
          "512190": "HTTP Error 403: Forbidden",
          "512200": "HTTP Error 403: Forbidden",
          "512220": "HTTP Error 403: Forbidden",
          "512290": "HTTP Error 403: Forbidden",
          "512400": "HTTP Error 403: Forbidden",
          "512450": "HTTP Error 403: Forbidden",
          "512480": "HTTP Error 403: Forbidden",
          "512580": "HTTP Error 403: Forbidden",
          "512600": "HTTP Error 403: Forbidden",
          "512660": "HTTP Error 403: Forbidden",
          "512690": "HTTP Error 403: Forbidden",
          "512760": "HTTP Error 403: Forbidden",
          "512770": "HTTP Error 403: Forbidden",
          "512800": "HTTP Error 403: Forbidden",
          "512890": "HTTP Error 403: Forbidden",
          "513000": "HTTP Error 403: Forbidden",
          "513010": "HTTP Error 403: Forbidden",
          "513030": "HTTP Error 403: Forbidden",
          "513050": "HTTP Error 403: Forbidden",
          "513060": "HTTP Error 403: Forbidden",
          "513080": "HTTP Error 403: Forbidden",
          "513100": "HTTP Error 403: Forbidden",
          "513110": "HTTP Error 403: Forbidden",
          "513120": "HTTP Error 403: Forbidden",
          "513130": "HTTP Error 403: Forbidden",
          "513140": "HTTP Error 403: Forbidden",
          "513170": "HTTP Error 403: Forbidden",
          "513180": "HTTP Error 403: Forbidden",
          "513210": "HTTP Error 403: Forbidden",
          "513220": "HTTP Error 403: Forbidden",
          "513260": "HTTP Error 403: Forbidden",
          "513280": "HTTP Error 403: Forbidden",
          "513290": "HTTP Error 403: Forbidden",
          "513300": "HTTP Error 403: Forbidden",
          "513310": "HTTP Error 403: Forbidden",
          "513330": "HTTP Error 403: Forbidden",
          "513350": "HTTP Error 403: Forbidden",
          "513360": "HTTP Error 403: Forbidden",
          "513380": "HTTP Error 403: Forbidden",
          "513390": "HTTP Error 403: Forbidden",
          "513400": "HTTP Error 403: Forbidden",
          "513500": "HTTP Error 403: Forbidden",
          "513520": "HTTP Error 403: Forbidden",
          "513530": "HTTP Error 403: Forbidden",
          "513580": "HTTP Error 403: Forbidden",
          "513650": "HTTP Error 403: Forbidden",
          "513730": "HTTP Error 403: Forbidden",
          "513800": "HTTP Error 403: Forbidden",
          "513810": "HTTP Error 403: Forbidden",
          "513850": "HTTP Error 403: Forbidden",
          "513870": "HTTP Error 403: Forbidden",
          "513880": "HTTP Error 403: Forbidden",
          "513890": "HTTP Error 403: Forbidden",
          "513950": "HTTP Error 403: Forbidden",
          "513970": "HTTP Error 403: Forbidden",
          "515000": "HTTP Error 403: Forbidden",
          "515050": "HTTP Error 403: Forbidden",
          "515070": "HTTP Error 403: Forbidden",
          "515150": "HTTP Error 403: Forbidden",
          "515170": "HTTP Error 403: Forbidden",
          "515210": "HTTP Error 403: Forbidden",
          "515220": "HTTP Error 403: Forbidden",
          "515230": "HTTP Error 403: Forbidden",
          "515250": "HTTP Error 403: Forbidden",
          "515400": "HTTP Error 403: Forbidden",
          "515700": "HTTP Error 403: Forbidden",
          "515790": "HTTP Error 403: Forbidden",
          "515880": "HTTP Error 403: Forbidden",
          "516070": "HTTP Error 403: Forbidden",
          "516110": "HTTP Error 403: Forbidden",
          "516150": "HTTP Error 403: Forbidden",
          "516160": "HTTP Error 403: Forbidden",
          "516220": "HTTP Error 403: Forbidden",
          "516510": "HTTP Error 403: Forbidden",
          "516550": "HTTP Error 403: Forbidden",
          "516800": "HTTP Error 403: Forbidden",
          "516970": "HTTP Error 403: Forbidden",
          "518880": "HTTP Error 403: Forbidden",
          "519001": "HTTP Error 403: Forbidden",
          "519003": "HTTP Error 403: Forbidden",
          "519005": "HTTP Error 403: Forbidden",
          "519008": "HTTP Error 403: Forbidden",
          "519011": "HTTP Error 403: Forbidden",
          "519013": "HTTP Error 403: Forbidden",
          "519015": "HTTP Error 403: Forbidden",
          "519017": "HTTP Error 403: Forbidden",
          "519018": "HTTP Error 403: Forbidden",
          "519019": "HTTP Error 403: Forbidden",
          "519020": "HTTP Error 403: Forbidden",
          "519025": "HTTP Error 403: Forbidden",
          "519029": "HTTP Error 403: Forbidden",
          "519030": "HTTP Error 403: Forbidden",
          "519033": "HTTP Error 403: Forbidden",
          "519035": "HTTP Error 403: Forbidden",
          "519066": "HTTP Error 403: Forbidden",
          "519068": "HTTP Error 403: Forbidden",
          "519069": "HTTP Error 403: Forbidden",
          "519089": "HTTP Error 403: Forbidden",
          "519091": "HTTP Error 403: Forbidden",
          "519097": "HTTP Error 403: Forbidden",
          "519100": "HTTP Error 403: Forbidden",
          "519116": "HTTP Error 403: Forbidden",
          "519120": "HTTP Error 403: Forbidden",
          "519133": "HTTP Error 403: Forbidden",
          "519150": "HTTP Error 403: Forbidden",
          "519162": "HTTP Error 403: Forbidden",
          "519181": "HTTP Error 403: Forbidden",
          "519185": "HTTP Error 403: Forbidden",
          "519191": "HTTP Error 403: Forbidden",
          "519195": "HTTP Error 403: Forbidden",
          "519196": "HTTP Error 403: Forbidden",
          "519198": "HTTP Error 403: Forbidden",
          "519212": "HTTP Error 403: Forbidden",
          "519644": "HTTP Error 403: Forbidden",
          "519655": "HTTP Error 403: Forbidden",
          "519668": "HTTP Error 403: Forbidden",
          "519669": "HTTP Error 403: Forbidden",
          "519670": "HTTP Error 403: Forbidden",
          "519671": "HTTP Error 403: Forbidden",
          "519672": "HTTP Error 403: Forbidden",
          "519674": "HTTP Error 403: Forbidden",
          "519677": "HTTP Error 403: Forbidden",
          "519679": "HTTP Error 403: Forbidden",
          "519680": "HTTP Error 403: Forbidden",
          "519688": "HTTP Error 403: Forbidden",
          "519690": "HTTP Error 403: Forbidden",
          "519692": "HTTP Error 403: Forbidden",
          "519696": "HTTP Error 403: Forbidden",
          "519697": "HTTP Error 403: Forbidden",
          "519698": "HTTP Error 403: Forbidden",
          "519700": "HTTP Error 403: Forbidden",
          "519702": "HTTP Error 403: Forbidden",
          "519704": "HTTP Error 403: Forbidden",
          "519712": "HTTP Error 403: Forbidden",
          "519714": "HTTP Error 403: Forbidden",
          "519726": "HTTP Error 403: Forbidden",
          "519727": "HTTP Error 403: Forbidden",
          "519736": "HTTP Error 403: Forbidden",
          "519756": "HTTP Error 403: Forbidden",
          "519766": "HTTP Error 403: Forbidden",
          "519772": "HTTP Error 403: Forbidden",
          "519773": "HTTP Error 403: Forbidden",
          "519778": "HTTP Error 403: Forbidden",
          "519908": "HTTP Error 403: Forbidden",
          "519909": "HTTP Error 403: Forbidden",
          "519918": "HTTP Error 403: Forbidden",
          "519929": "HTTP Error 403: Forbidden",
          "519935": "HTTP Error 403: Forbidden",
          "519975": "HTTP Error 403: Forbidden",
          "519979": "HTTP Error 403: Forbidden"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:23:52+00:00",
      "exitCode": 0,
      "seconds": 1.87,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:23:52+00:00",
        "exitCode": 0,
        "seconds": 1.87,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:23:50+00:00",
      "exitCode": 0,
      "seconds": 36.78,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:23:50+00:00",
        "exitCode": 0,
        "seconds": 36.78,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:23:56+00:00",
      "exitCode": 0,
      "seconds": 1.45,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:23:56+00:00",
        "exitCode": 0,
        "seconds": 1.45,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "failed",
      "attemptedAt": "2026-12-25T01:23:55+00:00",
      "exitCode": 1,
      "seconds": 0.66,
      "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
      "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-25T01:23:55+00:00",
        "exitCode": 1,
        "seconds": 0.66,
        "message": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history\n",
        "error": "Entry context unchanged: refresh revised saved closes on 2026-11-27; review the source revision before replacing history",
        "mode": "online"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:24:07+00:00",
      "exitCode": 0,
      "seconds": 1.06,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:24:07+00:00",
        "exitCode": 0,
        "seconds": 1.06,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-25T01:23:55+00:00",
      "exitCode": 0,
      "seconds": 0.43,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-25T01:23:55+00:00",
        "exitCode": 0,
        "seconds": 0.43,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-25T01:24:07+00:00"
};
