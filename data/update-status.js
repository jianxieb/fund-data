var UPDATE_STATUS={
  "schemaVersion": 1,
  "datasets": {
    "funds": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:43:42+00:00",
      "asOf": "2026-12-29",
      "records": 46,
      "requested": 46,
      "failures": [],
      "metadataWarnings": [],
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 30.93
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:43:42+00:00",
        "asOf": "2026-12-29",
        "records": 46,
        "requested": 46,
        "failures": [],
        "metadataWarnings": [],
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 30.93
        }
      }
    },
    "indices": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:43:33+00:00",
      "exitCode": 0,
      "seconds": 21.86,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:43:33+00:00",
        "exitCode": 0,
        "seconds": 21.86,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "screening": {
      "status": "checked",
      "attemptedAt": "2026-12-31T01:44:51+00:00",
      "exitCode": 0,
      "seconds": 2.4,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-31T01:44:51+00:00",
        "exitCode": 0,
        "seconds": 2.4,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "quality": {
      "status": "checked",
      "attemptedAt": "2026-12-31T01:45:02+00:00",
      "exitCode": 0,
      "seconds": 0.79,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "checked",
        "attemptedAt": "2026-12-31T01:45:02+00:00",
        "exitCode": 0,
        "seconds": 0.79,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "research_funds": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:44:51+00:00",
      "records": 395,
      "asOf": "2026-12-30",
      "failures": {},
      "refreshedCodes": null,
      "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 2.33
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:44:51+00:00",
        "records": 395,
        "asOf": "2026-12-30",
        "failures": {},
        "refreshedCodes": null,
        "message": "复用本轮已更新的行情曲线；原费率和研究核验日期保持独立",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 2.33
        }
      }
    },
    "portfolio": {
      "status": "partial",
      "attemptedAt": "2026-12-31T01:44:46+00:00",
      "records": 1807,
      "total": 1807,
      "available": 1807,
      "missing": 0,
      "historyFailures": {
        "us:SPY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SPY/history/"
        },
        "us:VOO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/VOO/history/"
        },
        "us:IVV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/IVV/history/"
        },
        "us:SSO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SSO/history/"
        },
        "us:UPRO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/UPRO/history/"
        },
        "us:QQQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQ/history/"
        },
        "us:QQQM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQM/history/"
        },
        "us:QLD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/QLD/history/"
        },
        "us:TQQQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/TQQQ/history/"
        },
        "us:VTI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/VTI/history/"
        },
        "us:VXUS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/VXUS/history/"
        },
        "us:SCHG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SCHG/history/"
        },
        "us:QUAL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/QUAL/history/"
        },
        "us:SCHD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SCHD/history/"
        },
        "us:VGT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/VGT/history/"
        },
        "us:XLK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/XLK/history/"
        },
        "us:SOXX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SOXX/history/"
        },
        "us:SMH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SMH/history/"
        },
        "us:USD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/USD/history/"
        },
        "us:SOXL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SOXL/history/"
        },
        "us:QQQI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/QQQI/history/"
        },
        "us:SPYI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SPYI/history/"
        },
        "us:QYLD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/QYLD/history/"
        },
        "us:JEPI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/JEPI/history/"
        },
        "us:JEPQ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/JEPQ/history/"
        },
        "us:SPMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SPMO/history/"
        },
        "us:MTUM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/MTUM/history/"
        },
        "us:XMMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/XMMO/history/"
        },
        "us:FDMO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/FDMO/history/"
        },
        "us:BOXX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/BOXX/history/"
        },
        "us:SGOV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SGOV/history/"
        },
        "us:SHY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SHY/history/"
        },
        "us:IEI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/IEI/history/"
        },
        "us:IEF": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/IEF/history/"
        },
        "us:TLH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/TLH/history/"
        },
        "us:TLT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/TLT/history/"
        },
        "us:GOVT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/GOVT/history/"
        },
        "us:TIP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/TIP/history/"
        },
        "stock:AAPL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/AAPL/history/"
        },
        "stock:MSFT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/MSFT/history/"
        },
        "stock:GOOGL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/GOOGL/history/"
        },
        "stock:AMZN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/AMZN/history/"
        },
        "stock:META": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
        },
        "stock:AVGO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/AVGO/history/"
        },
        "stock:NFLX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/NFLX/history/"
        },
        "stock:ORCL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ORCL/history/"
        },
        "stock:CRM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/CRM/history/"
        },
        "stock:ADBE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ADBE/history/"
        },
        "stock:INTU": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/INTU/history/"
        },
        "stock:ADP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ADP/history/"
        },
        "stock:V": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/V/history/"
        },
        "stock:MA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/MA/history/"
        },
        "stock:SPGI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SPGI/history/"
        },
        "stock:COST": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/COST/history/"
        },
        "stock:WMT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/WMT/history/"
        },
        "stock:PG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/PG/history/"
        },
        "stock:KO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/KO/history/"
        },
        "stock:PEP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/PEP/history/"
        },
        "stock:MCD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/MCD/history/"
        },
        "stock:HD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/HD/history/"
        },
        "stock:JPM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/JPM/history/"
        },
        "stock:BRK-B": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/BRK-B/history/"
        },
        "stock:LLY": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/LLY/history/"
        },
        "stock:JNJ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/JNJ/history/"
        },
        "stock:ABBV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
        },
        "stock:UNH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/UNH/history/"
        },
        "stock:ISRG": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ISRG/history/"
        },
        "stock:ABT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ABT/history/"
        },
        "stock:XOM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/XOM/history/"
        },
        "stock:CVX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/CVX/history/"
        },
        "stock:NEE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/NEE/history/"
        },
        "stock:DUK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/DUK/history/"
        },
        "stock:PM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/PM/history/"
        },
        "stock:O": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/O/history/"
        },
        "stock:VZ": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/VZ/history/"
        },
        "stock:CAT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/CAT/history/"
        },
        "stock:DE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/DE/history/"
        },
        "stock:GE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/GE/history/"
        },
        "stock:ETN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ETN/history/"
        },
        "stock:GEV": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
        },
        "stock:AMD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/AMD/history/"
        },
        "stock:ANET": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
        },
        "stock:PLTR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
        },
        "stock:CRWD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
        },
        "stock:APP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
        },
        "stock:HOOD": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
        },
        "stock:ALAB": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
        },
        "stock:TXN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/TXN/history/"
        },
        "stock:QCOM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/QCOM/history/"
        },
        "stock:AMAT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/AMAT/history/"
        },
        "stock:LRCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/LRCX/history/"
        },
        "stock:NVDA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/NVDA/history/"
        },
        "stock:TSM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/TSM/history/"
        },
        "stock:MU": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/MU/history/"
        },
        "stock:LITE": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
        },
        "stock:TSLA": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/TSLA/history/"
        },
        "stock:SPCX": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
        },
        "stock:COHR": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/COHR/history/"
        },
        "stock:RDDT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
        },
        "stock:VRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
        },
        "stock:CDNS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/CDNS/history/"
        },
        "stock:KLAC": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/KLAC/history/"
        },
        "stock:FTNT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/FTNT/history/"
        },
        "stock:NOW": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
        },
        "stock:MCO": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/MCO/history/"
        },
        "stock:MSCI": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/MSCI/history/"
        },
        "stock:CTAS": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/CTAS/history/"
        },
        "stock:ROP": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ROP/history/"
        },
        "stock:PH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/PH/history/"
        },
        "stock:FAST": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/FAST/history/"
        },
        "stock:CPRT": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/CPRT/history/"
        },
        "stock:ADSK": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/ADSK/history/"
        },
        "stock:JBL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/JBL/history/"
        },
        "stock:LIN": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/LIN/history/"
        },
        "stock:WM": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/WM/history/"
        },
        "stock:APH": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
          "sourceUrl": "https://finance.yahoo.com/quote/APH/history/"
        },
        "stock:ODFL": {
          "error": "本次历史末日倒退，保留上一版已验证序列",
          "asOf": "2026-12-30",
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
        "seconds": 64.08
      },
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-31T01:44:46+00:00",
        "records": 1807,
        "total": 1807,
        "available": 1807,
        "missing": 0,
        "historyFailures": {
          "us:SPY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SPY/history/"
          },
          "us:VOO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/VOO/history/"
          },
          "us:IVV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/IVV/history/"
          },
          "us:SSO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SSO/history/"
          },
          "us:UPRO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/UPRO/history/"
          },
          "us:QQQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQ/history/"
          },
          "us:QQQM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQM/history/"
          },
          "us:QLD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/QLD/history/"
          },
          "us:TQQQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/TQQQ/history/"
          },
          "us:VTI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/VTI/history/"
          },
          "us:VXUS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/VXUS/history/"
          },
          "us:SCHG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SCHG/history/"
          },
          "us:QUAL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/QUAL/history/"
          },
          "us:SCHD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SCHD/history/"
          },
          "us:VGT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/VGT/history/"
          },
          "us:XLK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/XLK/history/"
          },
          "us:SOXX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SOXX/history/"
          },
          "us:SMH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SMH/history/"
          },
          "us:USD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/USD/history/"
          },
          "us:SOXL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SOXL/history/"
          },
          "us:QQQI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/QQQI/history/"
          },
          "us:SPYI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SPYI/history/"
          },
          "us:QYLD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/QYLD/history/"
          },
          "us:JEPI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/JEPI/history/"
          },
          "us:JEPQ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/JEPQ/history/"
          },
          "us:SPMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SPMO/history/"
          },
          "us:MTUM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/MTUM/history/"
          },
          "us:XMMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/XMMO/history/"
          },
          "us:FDMO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/FDMO/history/"
          },
          "us:BOXX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/BOXX/history/"
          },
          "us:SGOV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SGOV/history/"
          },
          "us:SHY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SHY/history/"
          },
          "us:IEI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/IEI/history/"
          },
          "us:IEF": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/IEF/history/"
          },
          "us:TLH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/TLH/history/"
          },
          "us:TLT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/TLT/history/"
          },
          "us:GOVT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/GOVT/history/"
          },
          "us:TIP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/TIP/history/"
          },
          "stock:AAPL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/AAPL/history/"
          },
          "stock:MSFT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/MSFT/history/"
          },
          "stock:GOOGL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/GOOGL/history/"
          },
          "stock:AMZN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/AMZN/history/"
          },
          "stock:META": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/META/history/"
          },
          "stock:AVGO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/AVGO/history/"
          },
          "stock:NFLX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/NFLX/history/"
          },
          "stock:ORCL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ORCL/history/"
          },
          "stock:CRM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/CRM/history/"
          },
          "stock:ADBE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ADBE/history/"
          },
          "stock:INTU": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/INTU/history/"
          },
          "stock:ADP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ADP/history/"
          },
          "stock:V": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/V/history/"
          },
          "stock:MA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/MA/history/"
          },
          "stock:SPGI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SPGI/history/"
          },
          "stock:COST": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/COST/history/"
          },
          "stock:WMT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/WMT/history/"
          },
          "stock:PG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/PG/history/"
          },
          "stock:KO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/KO/history/"
          },
          "stock:PEP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/PEP/history/"
          },
          "stock:MCD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/MCD/history/"
          },
          "stock:HD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/HD/history/"
          },
          "stock:JPM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/JPM/history/"
          },
          "stock:BRK-B": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/BRK-B/history/"
          },
          "stock:LLY": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/LLY/history/"
          },
          "stock:JNJ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/JNJ/history/"
          },
          "stock:ABBV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ABBV/history/"
          },
          "stock:UNH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/UNH/history/"
          },
          "stock:ISRG": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ISRG/history/"
          },
          "stock:ABT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ABT/history/"
          },
          "stock:XOM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/XOM/history/"
          },
          "stock:CVX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/CVX/history/"
          },
          "stock:NEE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/NEE/history/"
          },
          "stock:DUK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/DUK/history/"
          },
          "stock:PM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/PM/history/"
          },
          "stock:O": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/O/history/"
          },
          "stock:VZ": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/VZ/history/"
          },
          "stock:CAT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/CAT/history/"
          },
          "stock:DE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/DE/history/"
          },
          "stock:GE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/GE/history/"
          },
          "stock:ETN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ETN/history/"
          },
          "stock:GEV": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/GEV/history/"
          },
          "stock:AMD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/AMD/history/"
          },
          "stock:ANET": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ANET/history/"
          },
          "stock:PLTR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/PLTR/history/"
          },
          "stock:CRWD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/CRWD/history/"
          },
          "stock:APP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/APP/history/"
          },
          "stock:HOOD": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/HOOD/history/"
          },
          "stock:ALAB": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ALAB/history/"
          },
          "stock:TXN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/TXN/history/"
          },
          "stock:QCOM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/QCOM/history/"
          },
          "stock:AMAT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/AMAT/history/"
          },
          "stock:LRCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/LRCX/history/"
          },
          "stock:NVDA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/NVDA/history/"
          },
          "stock:TSM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/TSM/history/"
          },
          "stock:MU": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/MU/history/"
          },
          "stock:LITE": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/LITE/history/"
          },
          "stock:TSLA": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/TSLA/history/"
          },
          "stock:SPCX": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/SPCX/history/"
          },
          "stock:COHR": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/COHR/history/"
          },
          "stock:RDDT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/RDDT/history/"
          },
          "stock:VRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/VRT/history/"
          },
          "stock:CDNS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/CDNS/history/"
          },
          "stock:KLAC": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/KLAC/history/"
          },
          "stock:FTNT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/FTNT/history/"
          },
          "stock:NOW": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/NOW/history/"
          },
          "stock:MCO": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/MCO/history/"
          },
          "stock:MSCI": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/MSCI/history/"
          },
          "stock:CTAS": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/CTAS/history/"
          },
          "stock:ROP": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ROP/history/"
          },
          "stock:PH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/PH/history/"
          },
          "stock:FAST": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/FAST/history/"
          },
          "stock:CPRT": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/CPRT/history/"
          },
          "stock:ADSK": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/ADSK/history/"
          },
          "stock:JBL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/JBL/history/"
          },
          "stock:LIN": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/LIN/history/"
          },
          "stock:WM": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/WM/history/"
          },
          "stock:APH": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
            "sourceUrl": "https://finance.yahoo.com/quote/APH/history/"
          },
          "stock:ODFL": {
            "error": "本次历史末日倒退，保留上一版已验证序列",
            "asOf": "2026-12-30",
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
          "seconds": 64.08
        }
      }
    },
    "overseas_stocks": {
      "status": "failed",
      "attemptedAt": "2026-12-31T01:43:20+00:00",
      "exitCode": 1,
      "seconds": 9.54,
      "message": "IncompleteRead: 海外数据源访问失败\n",
      "error": "IncompleteRead: 海外数据源访问失败",
      "mode": "online",
      "lastOnlineAttempt": {
        "status": "failed",
        "attemptedAt": "2026-12-31T01:43:20+00:00",
        "exitCode": 1,
        "seconds": 9.54,
        "message": "IncompleteRead: 海外数据源访问失败\n",
        "error": "IncompleteRead: 海外数据源访问失败",
        "mode": "online"
      }
    },
    "fund_actions": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:44:52+00:00",
      "exitCode": 0,
      "seconds": 0.15,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:44:52+00:00",
        "exitCode": 0,
        "seconds": 0.15,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "etf_distributions": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:44:55+00:00",
      "exitCode": 0,
      "seconds": 2.89,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:44:55+00:00",
        "exitCode": 0,
        "seconds": 2.89,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "return_indices": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:44:53+00:00",
      "exitCode": 0,
      "seconds": 1.66,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:44:53+00:00",
        "exitCode": 0,
        "seconds": 1.66,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "financial_events": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:45:00+00:00",
      "exitCode": 0,
      "seconds": 2.17,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:45:00+00:00",
        "exitCode": 0,
        "seconds": 2.17,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "bank_fx": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:44:56+00:00",
      "exitCode": 0,
      "seconds": 4.55,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:44:56+00:00",
        "exitCode": 0,
        "seconds": 4.55,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "crossborder": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:44:58+00:00",
      "records": 305,
      "historyFailures": {},
      "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
      "mode": "online",
      "execution": {
        "exitCode": 0,
        "seconds": 5.99
      },
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:44:58+00:00",
        "records": 305,
        "historyFailures": {},
        "message": "净值复用已发布且哈希核对的曲线；成交价失败保留原同期比较及日期。",
        "mode": "online",
        "execution": {
          "exitCode": 0,
          "seconds": 5.99
        }
      }
    },
    "fund_batch": {
      "status": "partial",
      "attemptedAt": "2026-12-31T01:43:11+00:00",
      "mode": "online",
      "records": 1680,
      "requested": 1690,
      "failures": {
        "000970": "could not convert string to float: '--'",
        "001728": "could not convert string to float: '--'",
        "002924": "could not convert string to float: '--'",
        "004848": "could not convert string to float: '--'",
        "006111": "could not convert string to float: '--'",
        "006158": "could not convert string to float: '--'",
        "008706": "could not convert string to float: '--'",
        "023373": "could not convert string to float: '--'",
        "506009": "could not convert string to float: '--'",
        "539003": "could not convert string to float: '--'"
      },
      "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口",
      "lastOnlineAttempt": {
        "status": "partial",
        "attemptedAt": "2026-12-31T01:43:11+00:00",
        "mode": "online",
        "records": 1680,
        "requested": 1690,
        "failures": {
          "000970": "could not convert string to float: '--'",
          "001728": "could not convert string to float: '--'",
          "002924": "could not convert string to float: '--'",
          "004848": "could not convert string to float: '--'",
          "006111": "could not convert string to float: '--'",
          "006158": "could not convert string to float: '--'",
          "008706": "could not convert string to float: '--'",
          "023373": "could not convert string to float: '--'",
          "506009": "could not convert string to float: '--'",
          "539003": "could not convert string to float: '--'"
        },
        "message": "批量取得最新净值及其原日期；缺项基金使用独立历史接口"
      }
    },
    "benchmark_sync": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:44:48+00:00",
      "exitCode": 0,
      "seconds": 2.24,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:44:48+00:00",
        "exitCode": 0,
        "seconds": 2.24,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_sync": {
      "status": "success",
      "attemptedAt": "2026-12-29T21:09:37+00:00",
      "exitCode": 0,
      "seconds": 48.36,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-29T21:09:37+00:00",
        "exitCode": 0,
        "seconds": 48.36,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "benchmark_valuations": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:44:53+00:00",
      "exitCode": 0,
      "seconds": 0.75,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:44:53+00:00",
        "exitCode": 0,
        "seconds": 0.75,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "portfolio_stress": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:44:53+00:00",
      "exitCode": 0,
      "seconds": 0.9,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:44:53+00:00",
        "exitCode": 0,
        "seconds": 0.9,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "drop_highs": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:45:01+00:00",
      "exitCode": 0,
      "seconds": 1.16,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:45:01+00:00",
        "exitCode": 0,
        "seconds": 1.16,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    },
    "condition_vix": {
      "status": "success",
      "attemptedAt": "2026-12-31T01:44:53+00:00",
      "exitCode": 0,
      "seconds": 0.68,
      "mode": "online",
      "message": "执行成功；数据准确性与日期由质量报告单独说明。",
      "lastOnlineAttempt": {
        "status": "success",
        "attemptedAt": "2026-12-31T01:44:53+00:00",
        "exitCode": 0,
        "seconds": 0.68,
        "mode": "online",
        "message": "执行成功；数据准确性与日期由质量报告单独说明。"
      }
    }
  },
  "checkedAt": "2026-12-31T01:45:02+00:00"
};
